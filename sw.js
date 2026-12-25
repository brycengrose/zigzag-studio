// Offline cache for the web studio. Bump CACHE when the app is deployed.
const CACHE = "poo-stitch-web-202612251101";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-32.png",
  "./icons/icon-180.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      // Only our own old caches: other PWAs on this origin share Cache Storage.
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => (k.startsWith("poo-stitch-web-") || k.startsWith("zigzag-web-") || k.startsWith("pool-stitches-")) && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Cache first: the wasm is tens of megabytes and never changes under the
  // same name. A new deployment bumps CACHE.
  event.respondWith(
    // A page (the shell) goes to the network first, so a new deploy shows
    // up on the next reload; everything else is served from the cache.
    request.mode === "navigate"
      ? fetch(request)
          .then((response) => {
            if (response.ok) {
              const copy = response.clone();
              caches.open(CACHE).then((cache) => cache.put(request, copy));
            }
            return response;
          })
          .catch(() => caches.match("./index.html"))
      : caches.match(request, { ignoreSearch: true }).then(
          (hit) =>
            hit ||
            fetch(request)
              .then((response) => {
                if (response.ok) {
                  const copy = response.clone();
                  caches.open(CACHE).then((cache) => cache.put(request, copy));
                }
                return response;
              })
              .catch(() => Response.error()),
        ),
  );
});
