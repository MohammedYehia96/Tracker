const V="2026-12-06-manual-update-1",C="trk-"+V,A=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-512-maskable.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener("message",e=>{if(e.data&&e.data.type==="SKIP_WAITING")self.skipWaiting();});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 const q=e.request;if(q.method!=="GET")return;
 if(q.mode==="navigate"){e.respondWith(fetch(q).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put("index.html",k));}return res;}).catch(()=>caches.match("index.html",{ignoreSearch:true}).then(r=>r||caches.match("./"))));return;}
 e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>{const n=fetch(q).then(res=>{if(res.ok){const k=res.clone();caches.open(C).then(c=>c.put(q,k));}return res;}).catch(()=>r);return r||n;}));
});
