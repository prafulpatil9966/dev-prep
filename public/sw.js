// Service worker for offline reading.
//
// Strategy:
// - App shell + every known question/answer page is precached on install
//   (the page list comes from /precache-manifest.json, generated at build
//   time from the static export, so it always covers all content).
// - Navigations fall back to the cache, then to /offline when nothing is
//   available.
// - Other same-origin GET requests (JS/CSS/images/fonts) use stale-while-
//   revalidate so the app keeps working offline and quietly updates when
//   a connection is available.
const CACHE_VERSION = "v2";
const CACHE_NAME = `react-interview-prep-${CACHE_VERSION}`;

const CORE_ASSETS = [
  "/",
  "/offline",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(CORE_ASSETS).catch(() => {});

      try {
        const res = await fetch("/precache-manifest.json", { cache: "no-store" });
        if (res.ok) {
          const { routes = [], assets = [] } = await res.json();
          await cache.addAll([...routes, ...assets]).catch(() => {});
        }
      } catch {
        // Manifest not available yet (e.g. first dev run) — core shell is
        // still cached, so this is non-fatal.
      }

      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(networkFirstNavigation(request));
    return;
  }

  event.respondWith(staleWhileRevalidate(request));
});

async function networkFirstNavigation(request) {
  const cache = await caches.open(CACHE_NAME);
  try {
    const fresh = await fetch(request);
    cache.put(request, fresh.clone());
    return fresh;
  } catch {
    const cached = await cache.match(request);
    if (cached) return cached;

    const pathname = new URL(request.url).pathname.replace(/\/$/, "");
    const htmlAlias = await cache.match(`${pathname}.html`);
    if (htmlAlias) return htmlAlias;

    return (await cache.match("/offline.html")) || (await cache.match("/offline")) || Response.error();
  }
}

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  const networkFetch = fetch(request)
    .then((response) => {
      cache.put(request, response.clone());
      return response;
    })
    .catch(() => undefined);

  return cached || (await networkFetch) || Response.error();
}
