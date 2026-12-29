// Shows a friendly page when there is no internet, and keeps the app's own files so it opens fast.
// A file in /assets/ gets a new name whenever it changes, and pages always come fresh, so nobody sees an old version.
const PAGE = "/offline.html", STORE = "beyoula-2", MOST = 150;
const keep = async (e) => {
  const store = await caches.open(STORE), had = await store.match(e.request);
  if (had) return had;
  const got = await fetch(e.request);
  if (got.ok && got.type === "basic") { const copy = got.clone(); e.waitUntil(store.put(e.request, copy).then(async () => { const all = (await store.keys()).filter((r) => r.url.includes("/assets/")); await Promise.all(all.slice(0, Math.max(0, all.length - MOST)).map((r) => store.delete(r))); }).catch(() => {})); }
  return got;
};
self.addEventListener("install", (e) => { self.skipWaiting(); e.waitUntil(caches.open(STORE).then((c) => c.add(new Request(PAGE, { cache: "reload" })))); });
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith("beyoula-") && k !== STORE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (e.request.method === "GET" && /^\/assets\/.+\.(js|css)$/.test(url.pathname)) return e.respondWith(keep(e));
  if (e.request.mode !== "navigate") return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.match(PAGE)) || Response.error()));
});
