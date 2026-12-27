/** Real browser UI test: five distinct phone contexts, shared TV, actual server. */
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import {chromium} from 'playwright';
const base=process.env.TEST_BASE??'http://127.0.0.1:3113';
const game=process.env.GAME??'За звездой',tag=process.env.TAG??'race';
const output=process.env.SCREEN_DIR??'/tmp/ny-screens';
await fs.mkdir(output,{recursive:true});
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors=[];const names=['Иней','Север','Снег','Искра','Метель'];
const shot=(p,name)=>p.screenshot({path:output+'/'+name+'.png'});
function track(page,label){page.on('pageerror',e=>errors.push(label+': '+e.message));page.on('response',r=>{if(r.status()>=400)errors.push('HTTP '+r.status()+' '+r.url())});}
try{
 const tv=await browser.newPage({viewport:{width:1280,height:720}});track(tv,'TV');
 await tv.goto(base);await tv.getByText('Новогодний клуб',{exact:true}).waitFor();await shot(tv,'menu-'+tag);
 const phone=[];
 for(let i=0;i<5;i++){
  const ctx=await browser.newContext({viewport:i===1?{width:320,height:640}:{width:390,height:844},isMobile:true,hasTouch:true});
  const p=await ctx.newPage();track(p,names[i]);
  await p.goto(base+'/controller/');await p.getByLabel('Код комнаты').fill('NYEV');await p.getByLabel('Имя').fill(names[i]);await p.getByRole('button',{name:'Войти в игру'}).click();await p.waitForTimeout(250);phone.push(p);
 }
 await tv.waitForTimeout(500);
 for(const n of names)assert(await tv.getByText(n,{exact:true}).count()>0,'Missing joined '+n);
 await tv.setViewportSize({width:1280,height:800});await shot(tv,'menu-16x10-'+tag);await tv.setViewportSize({width:1280,height:720});await shot(tv,'menu-five-'+tag);
 await tv.getByRole('button',{name:game,exact:true}).click();await phone[0].waitForTimeout(650);
 for(const p of phone){const r=p.getByRole('button',{name:/^Готов$/i});if(await r.count())await r.first().click();}
 const start=tv.getByRole('button',{name:'Начать раунд',exact:true});if(await start.count()&&await start.isEnabled())await start.click();
 await tv.waitForTimeout(4800);
 await shot(tv,tag+'-live');await shot(phone[0],tag+'-phone');
 if(tag==='race'){
   const punch=phone[0].getByRole('button',{name:'ВПЕРЁД!',exact:true});await punch.waitFor();
   // A preview of five different real positions, not a fabricated game state.
   if(process.env.RETRO_PREVIEW==='1'){
     await Promise.all(phone.map(async(p,index)=>{const b=p.getByRole('button',{name:'ВПЕРЁД!',exact:true});const counts=[7,14,21,30,39];await b.evaluate(async(el,n)=>{for(let i=0;i<n;i++){if(!el.disabled)el.click();await new Promise(r=>setTimeout(r,70));}},counts[index]);}));
     await tv.waitForTimeout(250);await shot(tv,'race-five-progress');await tv.setViewportSize({width:1280,height:800});await shot(tv,'race-five-progress-16x10');await tv.setViewportSize({width:1280,height:720});
   }
   const result=tv.getByText('Победитель: Иней!',{exact:true});
   let sent=0;
   // Real touchscreen taps, rather than waiting for Playwright's animation
   // stability heuristic on a button that pulses every time it is pressed.
   // Stop only at the authoritative TV result, never on a disabled button.
   for(let i=0;i<130;i++){
     if(await result.isVisible())break;
     if(await punch.isVisible()&&await punch.isEnabled()){
       const box=await punch.boundingBox();assert(box);
       await phone[0].touchscreen.tap(box.x+box.width/2,box.y+box.height/2);sent++;
       if(sent===16)await shot(tv,'race-motion');
     }
     await phone[0].waitForTimeout(70);
   }
   await result.waitFor({timeout:15000});assert(sent>0);await shot(tv,'race-result');
 }else if(tag==='ice'){
   // Actual press/release, five controllers, game running. Server frame shape
   // and scoring are tested separately by the authoritative Socket.IO smoke.
   for(const p of phone){const button=p.getByRole('button',{name:'Влево',exact:true});await button.waitFor();const box=await button.boundingBox();assert(box);await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.waitForTimeout(180);await p.mouse.up();}
   await tv.waitForTimeout(300);await shot(tv,'ice-motion');
 }else if(tag==='panto'){
   let actor=-1;
   for(let i=0;i<phone.length;i++){const r=phone[i].getByRole('button',{name:'Показать первое задание и начать',exact:true});if(await r.count()){actor=i;await r.click();break;}}
   assert(actor>=0,'Actor not selected');await phone[actor].waitForTimeout(300);await shot(phone[actor],'panto-actor');
   let claimed=false;for(let i=0;i<phone.length;i++){if(i===actor)continue;const r=phone[i].getByRole('button',{name:'Угадал!',exact:true});if(await r.count()&&await r.isEnabled()){await r.click();claimed=true;break;}}
   assert(claimed,'No eligible guesser could claim');await tv.waitForTimeout(400);assert(await tv.locator('.pm-row').count()>0);await shot(tv,'panto-action');
 }else if(tag==='draw'){
   let drawer=-1;
   for(let i=0;i<phone.length;i++){if(await phone[i].getByTestId('newyear-drawing-board').count()){drawer=i;break;}}
   assert(drawer>=0,'Drawing player missing');
   const p=phone[drawer],board=p.getByTestId('newyear-drawing-board');const body=await p.locator('body').innerText();const m=body.match(/Твоё слово:\s*([^\n]+)/);assert(m,'Secret word missing: '+body);const word=m[1].trim();
   const box=await board.boundingBox();assert(box&&box.width>120);assert(Math.abs(box.width/box.height-4/3)<.1,'Board aspect inconsistent '+JSON.stringify(box));
   await p.mouse.move(box.x+box.width*.22,box.y+box.height*.65);await p.mouse.down();await p.mouse.move(box.x+box.width*.5,box.y+box.height*.22,{steps:10});await p.mouse.move(box.x+box.width*.78,box.y+box.height*.65,{steps:10});await p.mouse.up();
   await p.waitForTimeout(350);assert((await board.locator('svg path').count())>0,'Drawing was not added');await shot(p,'draw-drawer');await shot(tv,'draw-action');
   const guesser=phone[(drawer+1)%phone.length];const field=guesser.getByPlaceholder('Ваш ответ…');await field.waitFor();await field.fill('абсолютно другой ответ');await guesser.getByRole('button',{name:'Отправить ответ',exact:true}).click();await guesser.waitForTimeout(200);
   assert(await field.isEnabled(),'Wrong answer incorrectly ended round');await field.fill(word);await guesser.getByRole('button',{name:'Отправить ответ',exact:true}).click();await guesser.waitForTimeout(1200);await shot(tv,'draw-result');console.log('Drawing correct word sent:',word);
 }
 assert.deepEqual(errors,[]);console.log('PASS',game,'five actual browser controllers',tag);
} finally{await browser.close()}
