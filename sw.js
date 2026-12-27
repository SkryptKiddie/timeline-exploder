const CACHE_NAME = `timeline-exploder-v3`;
   
// Use the install event to pre-cache all initial resources.
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll([
      './',
      './index.html',
      './manifest.json',
      './images/favicon.ico',
      './images/timeline-exploder-150px.png',
      './images/timeline-exploder-512px.png',
      './images/timeline-exploder-1000px.png',
      './styles.css',
      './js/app.js',
      './js/app.js?v=4',
      './js/themes.js',
      './js/themes.js?v=3',
      './js/entropy.js',
      './js/sqlite.js',
      './js/xlsx.js',
      './themes/theme-adx.css',
      './themes/theme-dark.css',
      './themes/theme-material.css',
      './themes/theme-cyberpunk.css',
      './themes/theme-ncurses.css',
      './themes/theme-windows-xp.css',
      './themes/theme-strawberry-pink.css'
    ]);
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      const fetchResponse = await fetch(event.request);
      cache.put(event.request, fetchResponse.clone());
      return fetchResponse;
    } catch (error) {
      const cachedResponse = await cache.match(event.request);
      if (cachedResponse) {
        return cachedResponse;
      }
      return Response.error();
    }
  })());
});