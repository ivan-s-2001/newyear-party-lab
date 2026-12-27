// Independent audit of the published portable EXE, not a development server.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {spawn,spawnSync} from 'node:child_process';
import {chromium} from 'playwright';
import {PNG} from 'pngjs';
import jsQR from 'jsqr';
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const output=process.env.AUDIT_OUT??path.join(os.tmpdir(),'newyear-lan-audit');
await fs.mkdir(output,{recursive:true});
const marker=path.join(output,'smoke.json');
const exe=path.resolve(process.argv[2]);
const child=spawn(exe,['--remote-debugging-port=9222','--remote-debugging-address=127.0.0.1'],{env:{...process.env,NEWYEAR_SMOKE_FILE:marker},stdio:'ignore',windowsHide:false});
let nativeBrowser,phoneBrowser,tv;
const report={nativeWindow:false,nativeCDP:false,qrDecoded:false,lanNotLoopback:false,phoneClients:0,race:false,sameSessionSwitch:false,touchStroke:false,reloadContinues:false,phoneHost:'not-verified',errors:[]};
try{
 let smoke;for(let i=0;i<120;i++){try{smoke=JSON.parse(await fs.readFile(marker,'utf8'));break}catch{}await delay(1000)}
 assert(smoke?.nativeWindow&&smoke.catalog===4,'Native smoke marker missing');
 report.nativeWindow=true;
 try{nativeBrowser=await chromium.connectOverCDP('http://127.0.0.1:9222',{timeout:10000});tv=nativeBrowser.contexts().flatMap(c=>c.pages()).find(p=>p.url().startsWith(smoke.origin));report.nativeCDP=Boolean(tv)}catch(e){report.cdpNote=String(e)}
 phoneBrowser=await chromium.launch({headless:true,args:['--disable-dev-shm-usage']});
 if(!tv){tv=await phoneBrowser.newPage({viewport:{width:1280,height:720}});await tv.goto(smoke.origin)}
 await tv.locator('.opl-qr').waitFor({timeout:15000});
 const data=await tv.locator('.opl-qr').getAttribute('src');
 assert(data?.startsWith('data:image/png;base64,'));
 const png=PNG.sync.read(Buffer.from(data.split(',')[1],'base64'));
 const decoded=jsQR(new Uint8ClampedArray(png.data),png.width,png.height);
 assert(decoded?.data,'TV QR cannot be decoded');
 report.qrDecoded=true;
 const qr=new URL(decoded.data);
 report.qrURL=qr.toString();
 report.lanNotLoopback=qr.hostname!=='127.0.0.1'&&qr.hostname!=='localhost';
 assert.equal(qr.port,String(smoke.port));
 assert(qr.pathname.startsWith('/controller'),'Unexpected QR route');
 const code=(await tv.locator('.opl-room-code').innerText()).trim();
 assert.equal(code.length,4);report.roomCode=code;
 await tv.screenshot({path:path.join(output,'tv-qr.png')});
 const phones=[];
 for(let i=0;i<5;i++){
  const ctx=await phoneBrowser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
  const p=await ctx.newPage();p.on('pageerror',e=>report.errors.push(e.message));
  await p.goto(qr.href);const room=p.getByLabel('Код комнаты');await room.waitFor({timeout:15000});
  if(!(await room.inputValue()))await room.fill(code);
  await p.getByLabel('Имя').fill('Игрок '+(i+1));await p.getByRole('button',{name:'Войти в игру'}).tap();phones.push(p);
 }
 await delay(700);
 for(let i=1;i<=5;i++)assert(await tv.getByText('Игрок '+i,{exact:true}).count()>0,'QR join missing');
 report.phoneClients=5;
 // Record the actual first-phone host control affordance, without assuming
 // it grants permanent authority or requiring someone else to accept a request.
 const hostButton=phones[0].getByRole('button',{name:/Стать ведущим|Take host control/i});
 report.phoneHost=(await hostButton.count())?'request-available':'not-visible';
 await tv.getByRole('button',{name:'За звездой',exact:true}).click();
 await delay(700);
 for(const p of phones){const r=p.getByRole('button',{name:/^Готов$/i});if(await r.count())await r.first().tap()}
 const start=tv.getByRole('button',{name:'Начать раунд',exact:true});if(await start.count()&&await start.isEnabled())await start.click();
 const tap=phones[0].getByRole('button',{name:'ВПЕРЁД!',exact:true});await tap.waitFor({timeout:15000});
 let sent=0;
 // A visible button can be disabled during the countdown. Count only real
 // taps sent after readiness, and stop if the actual results screen arrives.
 const result=tv.getByText('Победитель: Игрок 1!',{exact:true});
 for(let i=0;i<160;i++){
   if(await result.isVisible())break;
   if(await tap.isVisible() && await tap.isEnabled()){await tap.tap({timeout:1500});sent++;}
   await delay(110);
 }
 report.actualTouchTaps=sent;
 report.tvText=(await tv.locator('body').innerText()).slice(0,2000);
 report.phoneText=(await phones[0].locator('body').innerText()).slice(0,1200);
 await tv.screenshot({path:path.join(output,'tv-race.png')});
 await result.waitFor({timeout:15000});report.race=true;
 // G is the documented host menu shortcut. If unavailable, don't hide that.
 await tv.keyboard.press('g');
 let menu=tv.getByRole('button',{name:'Снежный рисунок',exact:true});
 if(!(await menu.count())){const back=tv.getByRole('button',{name:/В меню \(G\)|Back to menu \(G\)/i});if(await back.count())await back.click()}
 await menu.waitFor({timeout:10000});await menu.click();await delay(800);
 for(const p of phones){const r=p.getByRole('button',{name:/^Готов$/i});if(await r.count())await r.first().tap();}
 if(await start.count()&&await start.isEnabled())await start.click();
 let artist;for(let attempt=0;attempt<30&&!artist;attempt++){for(const p of phones){if(await p.getByTestId('newyear-drawing-board').count()){artist=p;break}}if(!artist)await delay(300)}
 assert(artist,'No drawing controller after switch');
 report.sameSessionSwitch=true;
 const board=artist.getByTestId('newyear-drawing-board');
 const palette=artist.locator('button[aria-pressed][aria-label]').first();
 // A drawing board is rendered in the countdown, before pointer input is accepted.
 for(let i=0;i<60;i++){if(await palette.count()&&await palette.isEnabled())break;await delay(200)}
 assert(await palette.isEnabled(),'Drawing controls never enabled');
 await board.scrollIntoViewIfNeeded();await delay(300);
 const rect=await board.boundingBox();
 assert(rect);report.drawingRect=rect;report.artistText=(await artist.locator('body').innerText()).slice(0,1200);
 const cdp=await artist.context().newCDPSession(artist);
 const x=rect.x+rect.width*.2,y=rect.y+rect.height*.7;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y,id:1}]});
 for(let i=1;i<=12;i++){await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+rect.width*.6*i/12,y:y-rect.height*.4*Math.sin(Math.PI*i/12),id:1}]});await delay(22)}
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(500);
 await artist.screenshot({path:path.join(output,'touch-attempt.png')});
 assert((await board.locator('svg path').count())>0,'Touch stroke missing');
 report.touchStroke=true;await artist.screenshot({path:path.join(output,'phone-touch.png')});await tv.screenshot({path:path.join(output,'tv-touch.png')});
 await artist.reload();let resume=artist.getByRole('button',{name:/Продолжить игру|Resume session/i});if(await resume.count())await resume.first().tap();
 await artist.getByTestId('newyear-drawing-board').waitFor({timeout:15000});
 report.reloadContinues=true;
 assert.deepEqual(report.errors,[]);
 console.log('AUDIT PASS',JSON.stringify(report));
} catch(e){report.errors.push(String(e));console.error('AUDIT DIAGNOSTIC',JSON.stringify(report));process.exitCode=1}
finally{await fs.writeFile(path.join(output,'report.json'),JSON.stringify(report,null,2));await phoneBrowser?.close();await nativeBrowser?.close().catch(()=>{});if(child.pid)spawnSync('taskkill',['/PID',String(child.pid),'/T','/F'],{windowsHide:true,stdio:'ignore'})}
