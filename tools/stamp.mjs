// Gives the service worker a new version whenever an app file changed. Usage: node tools/stamp.mjs
import {createHash} from 'node:crypto';import {readFileSync,writeFileSync} from 'node:fs';
const at=f=>new URL('../'+f,import.meta.url),sw=readFileSync(at('sw.js'),'utf8'),files=JSON.parse(/const FILES=(\[.*?\]);/s.exec(sw)[1].replace(/'/g,'"')).filter(f=>f!=='./');
const h=createHash('sha256').update(sw.replace(/const VERSION='.*?'/,''));for(const f of files)h.update(readFileSync(at(f)));
const v=h.digest('hex').slice(0,10);writeFileSync(at('sw.js'),sw.replace(/const VERSION='.*?'/,`const VERSION='${v}'`));console.log('version',v);
