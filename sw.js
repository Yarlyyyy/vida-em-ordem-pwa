// Service Worker — Vida em Ordem. Cache de todos os arquivos estáticos; abre 100% offline.
// A versão muda sozinha a cada build (hash do index.html), então o cache velho é descartado.
const V='vida-969adc23',ASSETS=["./", "./index.html", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./fonts/patrick-hand-latin-400-normal.woff2", "./fonts/caveat-latin-600-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  const key=r.mode==='navigate'?'./index.html':r;
  // cache primeiro (abre na hora, mesmo sem internet) e atualiza em segundo plano quando há rede
  e.respondWith(caches.match(key,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(key,cp))}return res}).catch(()=>hit);
    return hit||net;
  }));
});
