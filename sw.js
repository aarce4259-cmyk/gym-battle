const CACHE='gym-battle-v75';
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(['./','./index.html','./manifest.json'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('gym-battle-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;
 const isAppPage=event.request.mode==='navigate'||new URL(event.request.url).pathname.endsWith('/index.html');
 if(isAppPage){
  event.respondWith(fetch(new Request(event.request,{cache:'no-store'})).then(response=>{
   if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
   return response;
  }).catch(()=>caches.match(event.request).then(response=>response||caches.match('./index.html'))));
 }else{
  event.respondWith(caches.match(event.request).then(response=>response||fetch(event.request)));
 }
});
