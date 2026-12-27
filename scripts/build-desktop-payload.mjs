// A single CJS server avoids Electron-builder's node_modules exclusion.
import {build} from 'esbuild';
import {fileURLToPath} from 'node:url';
import {mkdtemp, copyFile, rm} from 'node:fs/promises';
import {spawn,spawnSync} from 'node:child_process';
import {createServer} from 'node:net';
import {tmpdir} from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const payload=path.join(root,'artifacts','Open-Party-Lab-windows-x64');
const bundle=path.join(payload,'app','server','main.cjs');
await build({entryPoints:[path.join(root,'apps','server','dist','main.js')],outfile:bundle,bundle:true,platform:'node',format:'cjs',target:'node22',logLevel:'info'});
const isolated=await mkdtemp(path.join(tmpdir(),'newyear-bundled-server-'));
const copy=path.join(isolated,'main.cjs');await copyFile(bundle,copy);
const listener=createServer();await new Promise((resolve,reject)=>{listener.once('error',reject);listener.listen(0,'127.0.0.1',resolve)});const port=listener.address().port;await new Promise(r=>listener.close(r));
const origin='http://127.0.0.1:'+port;
const node=path.join(payload,'runtime',process.platform==='win32'?'node.exe':'node');
const env={...process.env,NODE_PATH:'',NODE_OPTIONS:'',NODE_ENV:'production',HOST:'127.0.0.1',PORT:String(port),RENDER:'false',RENDER_EXTERNAL_URL:'',PUBLIC_CONTROLLER_ORIGIN:origin+'/controller/',OPEN_PARTY_LAB_WEB_ROOT:path.join(payload,'app','web'),PRIMARY_ROOM_CODE:'NYEV'};
const processServer=spawn(node,[copy],{cwd:isolated,env,stdio:['ignore','inherit','inherit'],windowsHide:true});
try{
 let health=false;for(let i=0;i<80;i++){try{const r=await fetch(origin+'/health',{signal:AbortSignal.timeout(700)});if(r.ok){health=true;break}}catch{}await new Promise(r=>setTimeout(r,150))}
 assert(health,'Isolated CJS bundle did not start');
 const test=spawnSync(process.execPath,[path.join(root,'scripts','smoke-newyear.mjs')],{cwd:root,env:{...process.env,OPEN_PARTY_LAB_SMOKE_LANGUAGE:'en',URL:origin},stdio:'inherit'});
 assert.equal(test.status,0,'Five controllers failed against isolated server bundle');
 console.log('PASS isolated CJS server, no runtime node_modules, 4 games × 5 controllers.');
} finally {processServer.kill();await new Promise(r=>setTimeout(r,300));await rm(isolated,{recursive:true,force:true}).catch(()=>{})}
