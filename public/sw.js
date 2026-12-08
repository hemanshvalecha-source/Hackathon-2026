const cacheName='varshakavach-shell-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('message',event=>{
  if(!Array.isArray(event.data))return;
  const files=event.data.filter(path=>path==='/'||(typeof path==='string'&&path.startsWith('/assets/')));
  event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(files)).then(()=>event.source?.postMessage('shell-ready')));
});
self.addEventListener('fetch',event=>{
  const request=event.request,url=new URL(request.url);
  if (request.method!=='GET'||url.origin!==self.location.origin)return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).catch(()=>caches.match('/')));
  } else if(url.pathname.startsWith('/assets/')){
    event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
  }
});
