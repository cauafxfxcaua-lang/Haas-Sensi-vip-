const C="haas-sensi-v3";
const F=["manifest.webmanifest","icon-192.png","icon-512.png"].map(x=>new URL(x,self.registration.scope).href);
self.addEventListener("install",e=>{e.waitUntil(self.skipWaiting());});
self.addEventListener("activate",e=>{e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(x=>x.startsWith("haas-sensi-")&&x!==C).map(x=>caches.delete(x)));await self.clients.claim();})());});
self.addEventListener("fetch",e=>{
  const req=e.request;
  if(req.method!=="GET"||new URL(req.url).origin!==location.origin)return;
  if(req.mode==="navigate"){
    e.respondWith(fetch(req,{cache:"no-store"}).catch(()=>new Response('<!doctype html><html lang="pt-BR"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>HAAS SENSI</title><body style="background:#08040e;color:white;font:18px system-ui;text-align:center;padding:50px"><h1>HAAS SENSI</h1><p>Conecte-se à internet para verificar sua key.</p><button onclick="location.reload()">Tentar novamente</button></body></html>',{status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}})));
    return;
  }
  if(!F.includes(req.url)){e.respondWith(fetch(req,{cache:"no-store"}));return;}
  e.respondWith((async()=>{const c=await caches.open(C);try{const res=await fetch(req);if(res.ok)await c.put(req,res.clone());return res;}catch(e){return (await c.match(req))||Response.error();}})());
});
