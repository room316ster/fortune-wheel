const PREFIX='fortune-pro:'+self.registration.scope+':';
const CACHE=PREFIX+'4.0.0';
const FILES=['./','./index.html','./config.js','./assets/style.css','./assets/fortune-data.js','./assets/locale.js','./assets/core.js','./assets/app.js','./assets/qr.js','./assets/wheel.webp','./assets/icon-192.png','./assets/icon-512.png','./manifest.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 const url=new URL(e.request.url),scope=new URL(self.registration.scope);if(!url.pathname.startsWith(scope.pathname))return;
 e.respondWith(fetch(e.request).then(res=>{if(res.ok){const cloned=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cloned));}return res;}).catch(async()=>{const cached=await caches.match(e.request,{ignoreSearch:true});return cached||(e.request.mode==='navigate'?(await caches.match('./index.html')):Response.error());}));});
