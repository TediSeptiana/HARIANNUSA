const CACHE_NAME = "news-portal-v1";
const STATIC_ASSETS = [
  "/",
  "/index.html",
  "/article.html",
  "/category.html",
  "/search.html",
  "/css/style.css",
  "/js/config.js",
  "/js/utils.js",
  "/js/api.js",
  "/js/components.js",
  "/js/motion.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(STATIC_ASSETS)),
  );
});

self.addEventListener("fetch", (e) => {
  // Network first for API, cache first for static assets
  if (e.request.url.includes("/api/")) {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
  } else {
    e.respondWith(
      caches.match(e.request).then((res) => res || fetch(e.request)),
    );
  }
});
