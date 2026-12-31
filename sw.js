/* NATHSIV TRADE · Business Management — siempre la última versión con conexión; sin conexión, la copia guardada */
const V='nbm-app-2.7.2',IMG='nbm-fotos-1';
const FILES=['./','index.html','pedidos.html','data/catalogo.json','jspdf.umd.min.js','vendor/pdf.min.js','vendor/pdf.worker.min.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>c.add(new Request(f,{cache:'reload'})).catch(()=>{})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('nbm-')&&x!==V&&x!==IMG).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{const a=e.data&&e.data.warm;if(!a)return;
  e.waitUntil(caches.open(IMG).then(async c=>{for(const u of a){if(await c.match(u))continue;try{const r=await fetch(u);if(r.ok)await c.put(u,r)}catch(x){break}}}))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin||!u.pathname.includes('/nathsiv-business/'))return;
  if(/\/(f|fq|fotos|logos)\/[\w-]+\.webp$/.test(u.pathname)){e.respondWith(caches.open(IMG).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(r,res.clone());return res}))));return}
  e.respondWith(caches.open(V).then(async c=>{
    const cached=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match(u.pathname.endsWith('pedidos.html')?'pedidos.html':'index.html'):null);
    const net=fetch(r,{cache:'no-cache'}).then(res=>{if(res.ok)c.put(r,res.clone());return res});
    if(!cached)return net;
    const slow=new Promise(ok=>setTimeout(()=>ok(cached),4000));
    try{return await Promise.race([net.catch(()=>cached),slow])}catch(x){return cached}
  }));
});
