// Works offline. Always tries for the newest page first.
const C="central-7dc6388aaa",F=["./","index.html","archivo.woff2","manifest.webmanifest","icon-192.png","icon-180.png","icon-512.png","intro.js","three.min.js"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith("central-")&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin)return;
e.respondWith(e.request.mode==="navigate"?fetch(e.request,{cache:"no-cache",signal:AbortSignal.timeout(4000)}).then(r=>{if(r.ok&&/\/(index\.html)?$/.test(u.pathname)){const k=r.clone();caches.open(C).then(c=>c.put("./",k))}return r}).catch(()=>caches.match("./")):caches.match(e.request).then(r=>r||fetch(e.request)))});
