/* لوحة أسعار المنيو — service worker مستقل (scope: /quds-panel/) */
var CACHE='quds-panel-v1';
var ASSETS=['./','./manifest.webmanifest','https://alquds-manawat.github.io/quds-menu/26-icon-192.png','https://alquds-manawat.github.io/quds-menu/27-icon-512.png'];
self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ASSETS).catch(function(){}); }));
});
self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k.indexOf('quds-panel')===0 && k!==CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch',function(e){
  var req=e.request; if(req.method!=='GET'){ return; }
  var u=new URL(req.url);
  if(u.origin!==location.origin){ return; }
  if(u.pathname.indexOf('/quds-panel/')!==0){ return; }
  e.respondWith(
    fetch(req).then(function(r){
      var cp=r.clone(); caches.open(CACHE).then(function(c){ c.put(req,cp); });
      return r;
    }).catch(function(){ return caches.match(req).then(function(m){ return m || caches.match('./'); }); })
  );
});
