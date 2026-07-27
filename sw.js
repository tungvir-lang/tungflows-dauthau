/* Tungflows_AI — service worker: cho phép dùng ngoại tuyến */
const CACHE='tungflows-v1';
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./favicon.ico',
 './nghiep-vu/lap-hsmt.html','./nghiep-vu/lap-hsdt.html','./nghiep-vu/cham-thau.html','./nghiep-vu/tai-mau.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys()
 .then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);
 if(u.origin!==location.origin)return;          // không cache lời gọi API của AI
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
   if(r&&r.status===200&&r.type==='basic'){const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));}
   return r;}).catch(()=>caches.match('./index.html'))));});
