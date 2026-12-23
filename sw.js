const V='dong-v4';
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html','manifest.json','icon.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||!e.request.url.startsWith(self.location.origin))return;
const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=r.clone();await(await caches.open(V)).put(e.request,c)}return r});
e.respondWith(caches.match(e.request).then(m=>m||net));e.waitUntil(net.catch(()=>{}))});
