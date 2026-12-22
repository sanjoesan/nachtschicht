/* Offline spielen: Spiel immer frisch aus dem Netz, ohne Netz aus dem Speicher */
const LAGER = "nachtschicht-1";
const DATEIEN = ["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maske-512.png", "apple-touch-icon.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(LAGER).then((c) => c.addAll(DATEIEN)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((n) => n.startsWith("nachtschicht-") && n !== LAGER).map((n) => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  const seite = r.mode === "navigate";
  e.respondWith((async () => {
    const c = await caches.open(LAGER), alt = await c.match(seite ? "./" : r);
    const netz = fetch(r).then((a) => { if (a.ok) e.waitUntil(c.put(seite ? "./" : r, a.clone())); return a; });
    if (!seite && alt) { netz.catch(() => {}); return alt; }
    if (!alt) return netz;
    /* schlechtes Netz: nach vier Sekunden die gespeicherte Fassung */
    return Promise.race([netz.catch(() => alt), new Promise((f) => setTimeout(() => f(alt), 4000))]);
  })());
});
