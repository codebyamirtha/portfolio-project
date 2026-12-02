const CACHE_NAME = "amirtha-portfolio-v1";
const APP_SHELL = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/script.js",
  "./manifest.webmanifest",
  "./assets/photo.webp",
  "./assets/Amirthavarrshni_S_Resume.docx",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png"
];

self.addEventListener("install",event=>{
  event.waitUntil((async()=>{
    const cache=await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    await self.skipWaiting();
  })());
});

self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(
      keys.filter(key=>key.startsWith("amirtha-portfolio-")&&key!==CACHE_NAME)
        .map(key=>caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch",event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=="GET"||url.origin!==self.location.origin)return;

  if(request.mode==="navigate"){
    event.respondWith((async()=>{
      let response;
      try{
        response=await fetch(request);
      }catch{
        const cached=await caches.match("./index.html");
        return cached||new Response("Portfolio unavailable offline.",{
          status:503,
          headers:{"Content-Type":"text/plain; charset=utf-8"}
        });
      }
      if(response.ok){
        try{
          const cache=await caches.open(CACHE_NAME);
          await cache.put("./index.html",response.clone());
        }catch(error){
          console.error("Could not update the cached portfolio page:",error);
        }
      }
      return response;
    })());
    return;
  }

  event.respondWith((async()=>{
    const cached=await caches.match(request);
    if(cached)return cached;
    const response=await fetch(request);
    if(response.ok){
      try{
        const cache=await caches.open(CACHE_NAME);
        await cache.put(request,response.clone());
      }catch(error){
        console.error("Could not cache portfolio resource:",error);
      }
    }
    return response;
  })());
});
