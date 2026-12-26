
const nameGG='gossip-date-v1';
self.oninstall=e=>e.waitUntil(caches.open(nameGG).then(c=>c.addAll(['./','./app.webmanifest','./gg-180.png','./gg-192.png','./gg-512.png'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{
 const req=e.request,u=new URL(req.url);
 if(req.method!=='GET'||!u.href.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){
  e.respondWith((async()=>{
   const c=await caches.open(nameGG);
   try{
    const r=await fetch(req,{signal:AbortSignal.timeout(3500)});
    if(r.ok){if(['','index.html'].includes(u.href.slice(self.registration.scope.length)))await c.put('./',r.clone());return r}
    return await c.match('./')||r;
   }catch{return c.match('./')}
  })());
 }else e.respondWith(caches.open(nameGG).then(async c=>await c.match(req)||fetch(req)));
};
