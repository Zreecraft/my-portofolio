import {spawn} from 'node:child_process';
import './prepare-assets.mjs';
const args=process.argv.slice(2).filter(a=>a!=='--strictPort').map(a=>a==='--host'?'--hostname':a);
const p=spawn(process.execPath,['node_modules/next/dist/bin/next','dev',...args],{stdio:'inherit'});
p.on('exit',code=>process.exit(code??0));
for(const signal of ['SIGTERM','SIGINT'])process.on(signal,()=>p.kill(signal));
