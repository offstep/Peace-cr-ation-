const CACHE_NAME='peace-creation-v20';
const CORE_ASSETS=[
 './',
 './index.html',
 './storefront-v4.html',
 './storefront-v4.css?v=2',
 './storefront-v4.js?v=2',
 './manifest.webmanifest',
 './icons/peace-icon.svg'
];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE_NAME);
  await cache.addAll(CORE_ASSETS);
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith('peace-creation-')&&key!==CACHE_NAME).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 const url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(request.mode==='navigate'||/\\.(css|js|svg|webmanifest)$/.test(url.pathname)){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request,{cache:'no-store'});
    if(response&&response.ok){
     const cache=await caches.open(CACHE_NAME);
     cache.put(request,response.clone()).catch(()=>{});
    }
    return response;
   }catch(error){
    return (await caches.match(request))
      ||(request.mode==='navigate'?(await caches.match('./index.html')):null)
      ||Response.error();
   }
  })());
 }
});
