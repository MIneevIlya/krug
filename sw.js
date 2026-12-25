const C='krug-30',A=['./','index.html','manifest.json','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C&&n!='krug-data').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const data=/\/(sounds\/|library\.json)/.test(e.request.url);
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(data&&r.ok){const copy=r.clone();e.waitUntil(caches.open('krug-data').then(c=>c.put(e.request,copy)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
