'use strict';
const {app,BrowserWindow,dialog,session}=require('electron');
const {spawn}=require('node:child_process');
const net=require('node:net'),os=require('node:os'),fs=require('node:fs'),path=require('node:path');
let server,win,shutdown=false,port;const smokeFile=process.env.NEWYEAR_SMOKE_FILE;
app.setName('NewYearParty');
if(smokeFile) app.disableHardwareAcceleration();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function privateIP(ip){return /^10\.|^192\.168\.|^172\.(1[6-9]|2[0-9]|3[01])\./.test(ip)}
function lanAddress(){try {const rows=Object.entries(os.networkInterfaces()).flatMap(([name,addrs])=>(addrs??[]).filter(a=>!a.internal&&(a.family==='IPv4'||a.family===4)&&privateIP(a.address)).map(a=>({name,address:a.address})));rows.sort((a,b)=>Number(/wi.?fi|wlan|беспровод/i.test(b.name))-Number(/wi.?fi|wlan|беспровод/i.test(a.name)));return rows[0]?.address;}catch{return undefined}}
function reservePort(){return new Promise((resolve,reject)=>{const probe=net.createServer();probe.once('error',reject);probe.listen(0,'0.0.0.0',()=>{const p=probe.address().port;probe.close(err=>err?reject(err):resolve(p));})})}
function log(message){const line=new Date().toISOString()+' '+String(message)+'\n'; if(smokeFile){try{fs.appendFileSync(smokeFile+'.log',line)}catch{}}try{const dir=app.getPath('userData');fs.mkdirSync(dir,{recursive:true});fs.appendFileSync(path.join(dir,'newyear.log'),line)}catch{}}
function stop(){if(shutdown)return;shutdown=true;if(server&&!server.killed)server.kill();}
async function launch(){
 log('Starting native launcher; resources='+process.resourcesPath);port=await reservePort();log('Reserved port '+port);
 const root=process.resourcesPath,appRoot=path.join(root,'party-runtime'),node=path.join(root,'runtime','node.exe'),origin='http://127.0.0.1:'+port,ip=lanAddress();
 if(!fs.existsSync(node)||!fs.existsSync(path.join(appRoot,'server','main.cjs')))throw Error('Не найдены компоненты игры. Скачайте полный EXE ещё раз.');
 log('Runtime assets found');const data=app.getPath('userData');fs.mkdirSync(data,{recursive:true});
 server=spawn(node,[path.join(appRoot,'server','main.cjs')],{cwd:data,windowsHide:true,env:{...process.env,NODE_ENV:'production',NODE_PATH:'',NODE_OPTIONS:'',ELECTRON_RUN_AS_NODE:'',HOST:'0.0.0.0',PORT:String(port),RENDER:'false',RENDER_EXTERNAL_URL:'',PUBLIC_CONTROLLER_ORIGIN:'http://'+(ip??'127.0.0.1')+':'+port+'/controller/',OPEN_PARTY_LAB_WEB_ROOT:path.join(appRoot,'web'),JSON_SNAPSHOT_PATH:path.join(data,'room-snapshots.json')},stdio:['ignore','pipe','pipe']});
 let spawnError;server.once('error',e=>{spawnError=e;log(e)});server.stdout.on('data',log);server.stderr.on('data',log);
 let ok=false;
 for(let i=0;i<100&&!spawnError&&server.exitCode===null;i++){try{const r=await fetch(origin+'/health',{signal:AbortSignal.timeout(600)});if(r.ok&&(await r.json()).port===port){ok=true;break}}catch{}await sleep(100)}
 if(!ok)throw Error('Локальный сервер не запустился. Подробности в newyear.log.');log('Server ready '+origin);
 win=new BrowserWindow({title:'Новогодний клуб',width:1280,height:800,minWidth:800,minHeight:500,backgroundColor:'#e8dfcb',show:false,autoHideMenuBar:true,webPreferences:{contextIsolation:true,nodeIntegration:false,sandbox:true,webSecurity:true,devTools:!app.isPackaged}});
 session.defaultSession.setPermissionRequestHandler((_contents,_permission,callback)=>callback(false));
 win.webContents.setWindowOpenHandler(()=>({action:'deny'}));
 win.webContents.on('will-navigate',(e,url)=>{try {if(new URL(url).origin!==origin)e.preventDefault()}catch{e.preventDefault()}});
 win.webContents.on('before-input-event',(e,input)=>{if(input.type==='keyDown'&&input.key==='F11'){e.preventDefault();win.setFullScreen(!win.isFullScreen())}else if(input.type==='keyDown'&&input.key==='Escape'&&win.isFullScreen()){win.setFullScreen(false)}});
 win.once('ready-to-show',()=>win.show());win.on('closed',()=>{win=undefined;app.quit()});
 win.webContents.on('did-fail-load',(_e,code,description,url)=>log('Load failure '+code+' '+description+' '+url));
 win.webContents.on('render-process-gone',(_e,details)=>log('Renderer gone '+JSON.stringify(details)));
 await win.loadURL(origin+'/');log('Window loaded '+win.webContents.getURL()); 
 if(!ip&&!smokeFile)dialog.showMessageBox(win,{type:'info',title:'Подключение телефонов',message:'ПК не подключён к частной локальной сети. Подключите ПК и телефоны к одному Wi-Fi и перезапустите игру.'});
 if(smokeFile){
  const expected=['За звездой','Ледовый след','Новогодний крокодил','Снежный рисунок'];
  let body='',catalog=[];
  for(let i=0;i<60;i++){
   const state=await win.webContents.executeJavaScript(`({body:document.body.innerText,tiles:[...document.querySelectorAll('button.opl-tile[data-game-id]')].filter(el=>el.getBoundingClientRect().width>0&&el.getBoundingClientRect().height>0).map(el=>el.getAttribute('aria-label'))})`);
   body=state.body;catalog=state.tiles;
   if(catalog.length===expected.length&&expected.every(v=>catalog.includes(v))&&body.toLocaleLowerCase('ru').includes('новогодний клуб'))break;
   await sleep(250);
  }
  log('Native DOM: '+body);log('Native catalog: '+JSON.stringify(catalog));
  if(catalog.length!==expected.length||!expected.every(v=>catalog.includes(v))||!body.toLocaleLowerCase('ru').includes('новогодний клуб'))throw Error('Каталог не отобразился: '+body);
  fs.writeFileSync(smokeFile,JSON.stringify({port,origin,catalog:catalog.length,title:win.getTitle(),nativeWindow:true}),{encoding:'utf8'});
 }
}
if(!app.requestSingleInstanceLock()){app.quit()}else{
 app.on('second-instance',()=>{if(win){if(win.isMinimized())win.restore();win.focus()}});
 app.whenReady().then(launch).catch(e=>{log(e.stack);if(smokeFile){try{fs.writeFileSync(smokeFile,JSON.stringify({error:e.message,port,nativeWindow:false}))}catch{}}else dialog.showErrorBox('Новогодний клуб',e.message);stop();app.exit(1)});
 app.on('before-quit',stop);app.on('window-all-closed',()=>app.quit());
}
