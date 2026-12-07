const C='gaw-v58';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./favicon.ico','./favicon-32.png','./apple-touch-icon.png','./mark-52.png'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).catch(()=>{}).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  let u; try{ u=new URL(req.url); }catch(err){ return; }
  if(u.origin!==location.origin) return;
  if(req.mode==='navigate'){
    e.respondWith(fetch(req).then(res=>{
      if(res&&res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put('./index.html',cp)).catch(()=>{}); }
      return res;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(r=>r||fetch(req).then(res=>{
    if(res&&res.ok){ const cp=res.clone(); caches.open(C).then(c=>c.put(req,cp)).catch(()=>{}); } return res;
  })));
});
