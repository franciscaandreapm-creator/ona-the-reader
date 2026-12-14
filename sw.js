/* Service worker de ONA THE READER: guarda el juego para usarlo sin internet. Versión 16309c9096 */
const CACHE="ona-16309c9096";
const FILES=["./", "addq.js", "avatar.js", "configuracion.js", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "n1m.js", "n2m.js", "n3m.js", "n4m.js", "n7.js", "n8.js", "napod.js", "nepja.js", "nuniv.js", "palabras.js", "palabras2.js", "s1m.js", "s2m.js", "s3m.js", "s4m.js", "s7.js", "s8.js", "sadu.js", "ssup.js", "x1m.js", "x2m.js", "x3m.js", "x4m.js", "x7.js", "x8.js", "xadu.js", "xsup.js"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.startsWith("ona-")).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
  if(e.request.method!=="GET"||u.hostname.endsWith("script.google.com")||u.hostname.endsWith("googleusercontent.com"))return;
  /* Fuentes de Google: se guardan la primera vez que se usan */
  if(u.hostname.includes("fonts.g")){e.respondWith(caches.open("ona-fuentes").then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{c.put(e.request,n.clone());return n}))));return}
  if(u.origin!==location.origin)return;
  /* Archivos del juego: primero la copia guardada; se actualiza en segundo plano */
  e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>{const net=fetch(e.request).then(n=>{if(n.ok)c.put(e.request,n.clone());return n}).catch(()=>r);return r||net})));
});
