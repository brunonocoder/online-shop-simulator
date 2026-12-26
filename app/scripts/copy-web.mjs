// Copies the built game (../index.html + icons) into www/ for the native app. The service worker is left out: the app is already offline.
import {mkdirSync,copyFileSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
const root=new URL('../../',import.meta.url).pathname,www=new URL('../www/',import.meta.url).pathname;
mkdirSync(www,{recursive:true});
let html=readFileSync(root+'index.html','utf8');
html=html.replace(/<link rel="manifest"[^>]*>/,'');
writeFileSync(www+'index.html',html);
for(const f of ['icon-192.png','icon-512.png','privacy.html'])if(existsSync(root+f))copyFileSync(root+f,www+f);
console.log('www ready:',(html.length/1024).toFixed(0)+' KB');
