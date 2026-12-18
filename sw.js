/* Study Library service worker.
   - Same-site files: network first (always fresh when online), saved copy when offline.
   - Any app address (/, /books/<id>/…) works offline: the app shell renders it from the saved data.
   - Fonts, CDN scripts and hotlinked photos: saved copy first, refreshed in the background.
   - NOEMI: requests under FROZEN are never intercepted and never saved (they belong to the laform-git/noemi site).
     FROZEN must match "frozen" in data/sections.json. */
const VERSION = "2026-12-17.3";
const RUNTIME = "study-library-" + VERSION;
const OFFLINE = "study-library-offline"; /* filled by the "Save for offline" button (lib/offline.js) */
const FROZEN = ["/noemi/", "/iphone-y-ios/", "/toca-escucha-y-aprende/", "/mama-aprende-iphone/", "/el-mundo-en-voz-alta/"];
const SHELL = ["./", "index.html", "lib/app.css", "lib/app.js", "lib/i18n.js", "lib/data.js", "lib/views.js", "lib/markdown.js", "lib/cite.js", "lib/search.js", "lib/reader.js", "lib/offline.js", "data/ccc.json", "data/church-docs.json",
  "lib/icon.svg", "sites.json", "data/sections.json", "data/images.json", "manifest.webmanifest"];
const CROSS = /^(fonts\.googleapis\.com|fonts\.gstatic\.com|cdn\.jsdelivr\.net|images\.unsplash\.com|upload\.wikimedia\.org)$/;

const scope = new URL(self.registration.scope);
const frozen = (u) => u.origin === scope.origin && FROZEN.some((p) => u.pathname.startsWith(p));
const key = (u) => { const k = new URL(u); k.hash = ""; k.search = ""; return k.href; };

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(RUNTIME).then((c) => Promise.all(SHELL.map((p) => c.add(new URL(p, scope).href).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name !== RUNTIME && name !== OFFLINE) { await caches.delete(name); continue; } /* includes the old "study-library" cache */
      const c = await caches.open(name);
      for (const req of await c.keys()) if (frozen(new URL(req.url))) await c.delete(req); /* never keep a Noemi copy */
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (frozen(u)) return; /* Noemi: straight to the network, untouched */
  /* video and audio: straight to the network too. Players ask for byte ranges (Safari always does);
     a cached whole file cannot answer them, and a 35 MB film does not belong in the cache */
  if (r.headers.has("range") || r.destination === "video" || r.destination === "audio" || /\.(mp4|m4v|webm|mov|mp3|m4a|ogg|wav)$/i.test(u.pathname)) return;
  if (u.origin === scope.origin) {
    e.respondWith(fetch(r).then((res) => {
      if (res && res.ok && res.type === "basic") { const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(key(r.url), copy)); }
      return res;
    }).catch(async () => {
      const hit = (await caches.match(key(r.url))) || (await caches.match(r.url));
      if (hit) return hit;
      if (r.mode === "navigate") {
        /* an app address (library, section, book, note): the shell renders it */
        const rel = u.pathname.slice(scope.pathname.length);
        if (rel === "" || /^books\/[^/]+\/(index\.html)?$/.test(rel)) return (await caches.match(new URL("index.html", scope).href)) || (await caches.match(scope.href)) || Response.error();
      }
      return Response.error();
    }));
  } else if (CROSS.test(u.host)) {
    e.respondWith(caches.match(r.url).then((hit) => {
      const net = fetch(r).then((res) => { if (res && (res.ok || res.type === "opaque")) { const copy = res.clone(); caches.open(RUNTIME).then((c) => c.put(r.url, copy)); } return res; }).catch(() => hit || Response.error());
      return hit || net;
    }));
  }
});
