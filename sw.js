const C='myshop-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const save=(r,q)=>{if(r&&(r.ok||r.type==='opaque')){const k=r.clone();caches.open(C).then(c=>c.put(q,k))}return r};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
if(u.origin===location.origin){
e.respondWith(Promise.race([fetch(q,{cache:'no-store'}).then(r=>save(r,q)),new Promise((_,j)=>setTimeout(j,3000))]).catch(()=>caches.match(q).then(r=>r||fetch(q))))}
else if(['www.gstatic.com','cdn.tailwindcss.com','fonts.googleapis.com','fonts.gstatic.com'].includes(u.hostname)){
e.respondWith(caches.match(q).then(r=>r||fetch(q).then(x=>save(x,q))))}});
