const CACHE_NAME = "pwa-cache-v2";
const API_CACHE = "api-cache-v1";

// Install
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

// Activate
self.addEventListener("activate", (event) => {
  self.clients.claim();
});

// Fetch
self.addEventListener("fetch", (event) => {
  const url = event.request.url;

  // 🔥 API caching (Network First)
  if (url.includes("jsonplaceholder.typicode.com")) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          return caches.open(API_CACHE).then((cache) => {
            cache.put(event.request, response.clone());
            return response;
          });
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  // 🔥 Static files (Cache First)
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});