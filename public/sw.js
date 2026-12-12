const CACHE="dutchflow-offline-v1";
const PUBLIC=new Set(["/","/offline.html","/app-icon.svg","/manifest.webmanifest"]);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(["/offline.html","/app-icon.svg"]))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("dutchflow-offline-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==self.location.origin||url.search||req.headers.has("RSC"))return;
 // Never cache account, API, or personalized data. Only immutable static assets and the offline shell.
 if(req.mode==="navigate"){
  event.respondWith(fetch(req).catch(()=>caches.match("/offline.html").then(r=>r||Response.error())));
  return;
 }
 if(!(PUBLIC.has(url.pathname)||url.pathname.startsWith("/_next/static/")))return;
 if(url.pathname==="/")return;
 event.respondWith(caches.match(req).then(hit=>hit||fetch(req).then(response=>{
  if(response.ok&&response.type==="basic"&&!response.headers.get("Cache-Control")?.includes("private")){
   const copy=response.clone();event.waitUntil(caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{}));
  }return response;
 })));
});
