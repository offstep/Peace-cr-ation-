const CACHE_NAME='peace-creation-v17';
const CORE_ASSETS=[
 './',
 './index.html',
 './storefront-v2.html?v=17',
 './storefront-v2.css?v=17',
 './storefront-v2.js?v=17',
 './manifest.webmanifest?v=17',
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
 if(request.mode==='navigate'){
  event.respondWith((async()=>{
   try{
    const response=await fetch(request,{cache:'no-store'});
    if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone()).catch(()=>{});}
    return response;
   }catch(error){
    return (await caches.match(request))||(await caches.match('./storefront-v2.html?v=17'))||Response.error();
   }
  })());
  return;
 }
 if(url.pathname.endsWith('.css')||url.pathname.endsWith('.js')||url.pathname.endsWith('.svg')||url.pathname.endsWith('.webmanifest')){
  event.respondWith((async()=>{
   const cached=await caches.match(request);
   if(cached)return cached;
   try{
    const response=await fetch(request,{cache:'no-store'});
    if(response&&response.ok){const cache=await caches.open(CACHE_NAME);cache.put(request,response.clone()).catch(()=>{});}
    return response;
   }catch(error){return Response.error();}
  })());
 }
});
