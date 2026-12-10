const CACHE = "nham-nham-v1";
const SHELL = ["./", "index.html", "style.css", "data.js", "app.js", "mascot.svg", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "favicon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Rede primeiro (sempre a versão mais recente); cache quando estás offline
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const same = new URL(e.request.url).origin === location.origin;
  e.respondWith(
    fetch(same ? new Request(e.request, { cache: "no-cache" }) : e.request).then((res) => {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)).catch(() => {}); return res;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
