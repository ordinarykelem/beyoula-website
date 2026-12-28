// Shows a friendly page when there is no internet. Everything else always comes fresh, so nobody sees an old version.
const PAGE = "/offline.html", STORE = "beyoula-1";
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(STORE).then((c) => c.add(new Request(PAGE, { cache: "reload" })))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("beyoula-") && k !== STORE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.mode !== "navigate" || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.match(PAGE)) || Response.error()));
});
