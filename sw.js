// Minimal service worker til GitHub Pages
self.addEventListener('install', (e)=>{
  self.skipWaiting();
  e.waitUntil(caches.open('ska-dan-cache-v1').then(c=>c.addAll(['./'])));
});
self.addEventListener('activate', (e)=>{
  e.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', (e)=>{
  e.respondWith(caches.match(e.request).then(r=> r || fetch(e.request)));
});
