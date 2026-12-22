/* Ausgaben-App: holt immer zuerst die neueste Version, ohne Internet die gespeicherte */
const C='ausgaben-app';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'].map(u=>new Request(u,{cache:'reload'})))).catch(()=>{}))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;
  if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(C),old=await c.match('./');
    const net=fetch(r.url,{cache:'no-store'}).then(async n=>{if(n.ok)await c.put('./',n.clone());return n});net.catch(()=>{});
    if(!old)return net;
    try{const n=await Promise.race([net,new Promise((_,x)=>setTimeout(x,4000))]);return n.ok?n:old}catch(_){return old}})());return}
  if(r.method==='GET'&&new URL(r.url).pathname.endsWith('/icon.png'))e.respondWith(caches.match('icon.png').then(h=>h||fetch(r)))});
