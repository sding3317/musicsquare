const CACHE='sah-shell-20261209-v1';
const SHELL=['./','./index.html','./manifest.webmanifest','./assets/sah.css','./assets/sah.svg','./assets/sah-192.png','./assets/sah-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('sah-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;if(!SHELL.some(p=>new URL(p,self.registration.scope).href===u.href))return;e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copy)));}return res;}).catch(()=>caches.match(r).then(res=>res||(r.mode==='navigate'?caches.match('./index.html'):Response.error()))));});
