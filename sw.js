// Alo, Cobrinha! offline apos primeira abertura/instalacao.
const CACHE='alo-criancada-v4';
const ASSETS=['./','./index.html','./privacidade.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(CACHE);const r=await Promise.allSettled(ASSETS.map(u=>c.add(u)));if(r[1].status!=='fulfilled')throw new Error('index offline');await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const ks=await caches.keys();await Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(req,{ignoreSearch:true})||await c.match('./index.html');const net=fetch(req).then(res=>{if(res&&res.ok)c.put('./index.html',res.clone());return res}).catch(()=>null);return cached||await net||Response.error()})());return}
 e.respondWith((async()=>{const c=await caches.open(CACHE);const cached=await c.match(req,{ignoreSearch:true});if(cached)return cached;const res=await fetch(req);if(res&&res.ok)c.put(req,res.clone());return res})())});
