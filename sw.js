// Pega sempre a versão nova; sem internet, abre a última guardada.
const V='agora-1',A=['./','app.js','estilo.css','manifest.webmanifest','inter.woff2','manrope.woff2','icone-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('agora-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const k=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(V).then(async c=>{try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)c.put(k,r.clone());return r}catch{return await c.match(k)||Response.error()}}))});
