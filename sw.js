const CACHE_NAME = "shkaf-osh-v1";
const ASSETS = [
  "/shkaf_osh/",
  "/shkaf_osh/index.html",
  "/shkaf_osh/manifest.json"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
