/* Keeps the whole app on the device so it opens without a connection.
   VERSION is set by tools/stamp.mjs. Run it after changing any file listed here, or visitors keep the old copy. */
const VERSION='02bf119cfe';
const FILES=['./','index.html','app.js','board.js','grind.js','care.js','scan.js','data.js','drinks.js','scene.js','views.js','manifest.webmanifest','me.webmanifest','fonts/fraunces.woff2','fonts/plus-jakarta-sans.woff2','fonts/jetbrains-mono.woff2','fonts/atkinson-400.woff2','fonts/atkinson-700.woff2','icons/icon.svg','icons/icon-192.png','icons/icon-512.png','icons/maskable-512.png','icons/apple-touch-icon.png'];
const APP='tasting-notes-'+VERSION,PROFILES='tasting-notes-profiles',READER='tasting-notes-reader-1',here=u=>new URL(u,self.registration.scope).href;
self.addEventListener('install',e=>e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('tasting-notes-')&&k!==APP&&k!==PROFILES&&k!==READER).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 // profiles: newest first, saved copy when offline
 if(u.pathname.includes('/profiles/'))return e.respondWith(caches.open(PROFILES).then(c=>fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>c.match(r).then(x=>x||Response.error()))));
 // the label reader is large, so it is saved the first time someone scans a bag. Rename READER when scan/ changes
 if(u.pathname.includes('/scan/'))return e.respondWith(caches.open(READER).then(c=>c.match(r.url).then(x=>x||fetch(r.url).then(y=>{if(y.ok)c.put(r.url,y.clone());return y}))));
 // the page itself opens from the saved copy whatever follows the ? in its address
 const page=r.mode==='navigate'&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname.endsWith('/index.html'));
 e.respondWith(caches.open(APP).then(c=>c.match(page?here('index.html'):r,{ignoreSearch:true})).then(x=>x||fetch(r)))});
