self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin||r.headers.has('range'))return;
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open('clipper-v1').then(k=>k.put(r,c));return res}).catch(()=>caches.match(r)));
});
