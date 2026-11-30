const C='sg-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
e.respondWith((async()=>{const c=await caches.open(C);
try{const n=await fetch(r);if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}
catch(x){const h=await c.match(r,{ignoreSearch:true});return h||(r.mode==='navigate'?c.match('index.html'):Response.error())}})())});
