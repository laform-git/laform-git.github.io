/* "Save library for offline": stores every book, note and the app itself in the cache "study-library-offline".
   sw.js answers from any cache when the network is gone. Noemi pages are never saved (they are another site). */
import { ui, getLang } from "./i18n.js";
import * as D from "./data.js";

const CACHE = "study-library-offline";
const APP = ["", "index.html", "sites.json", "manifest.webmanifest", "data/sections.json", "data/images.json",
  "data/ccc.json", "data/church-docs.json",
  "lib/app.js", "lib/i18n.js", "lib/data.js", "lib/views.js", "lib/markdown.js", "lib/cite.js", "lib/search.js", "lib/reader.js", "lib/offline.js", "lib/app.css", "lib/icon.svg"];
const CDN = ["https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js", "https://cdn.jsdelivr.net/npm/dompurify@3.2.4/dist/purify.min.js"];
const SIZES = [[1200, 750], [800, 1000], [1600, 640], [640, 400], [1600, 420]];

function fmt(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
const text = (u) => fetch(u, { cache: "no-cache" }).then((r) => (r.ok ? r.text() : "")).catch(() => "");
function refs(html, base) {
  const out = [], re = /(?:href|src)\s*=\s*["']([^"'#]+)["']/g;
  let m;
  while ((m = re.exec(html))) { try { const u = new URL(m[1], base); u.hash = ""; if (u.origin === location.origin) out.push(u.href); } catch (e) {} }
  return out;
}

async function collect(set) {
  await D.ready();
  APP.forEach((p) => set.add(D.ROOT + p));
  CDN.forEach((u) => set.add(u));
  const sheet = document.querySelector('link[href*="fonts.googleapis.com/css"]');
  if (sheet) { set.add(sheet.href); const css = await text(sheet.href); (css.match(/https:\/\/fonts\.gstatic\.com[^)]+/g) || []).forEach((u) => set.add(u)); }
  for (const e of D.S.entries) {
    const img = D.image(e.imageKey);
    if (img) SIZES.forEach(([w, h]) => set.add(D.imgSrc(img, w, h)));
    if (e.kind === "book") {
      const bk = await D.loadBook(e.id).catch(() => null); if (!bk) continue;
      const pg = new URL(e.page || e.path, D.ROOT).href; /* the book's page (Noemi's is noemi/) */
      set.add(pg); set.add(pg + "index.html"); set.add(bk.base + "book.json");
      if (Object.keys(bk.refs).length) set.add(bk.base + "refs.json");
      for (const n of bk.order) for (const l of bk.langs) {
        if (!n[l]) continue;
        const u = bk.base + "notes/" + n[l].file; set.add(u);
        const md = await text(u);
        (md.match(/(?:\]\(|src=")((?:media|video)\/[^)"\s]+\.(?:png|jpe?g|webp|gif|svg))/g) || []).forEach((m) => set.add(bk.base + m.replace(/^(\]\(|src=")/, "")));
      }
    } else if (e.kind === "site") {
      const dir = new URL(e.path, D.ROOT).href;
      for (const start of [e.path, e.path_es].filter(Boolean)) {
        const page = new URL(start, D.ROOT).href; set.add(page);
        const h = await text(page);
        for (const u of refs(h, page)) {
          set.add(u);
          if (u.startsWith(dir) && /\.html$/.test(u)) refs(await text(u), u).forEach((x) => set.add(x));
        }
      }
    }
  }
  D.S.sections.forEach((s) => { const img = D.image(s.image); if (img) SIZES.forEach(([w, h]) => set.add(D.imgSrc(img, w, h))); });
  return [...set].filter((u) => !D.isFrozen(new URL(u).pathname) || new URL(u).origin !== location.origin);
}

export function mountOffline(box) {
  if (!box || !("serviceWorker" in navigator) || !window.caches) return;
  if (box.dataset.lang === getLang() && box.firstChild) return;
  box.dataset.lang = getLang();
  box.innerHTML = '<button type="button" class="btn ghost small"></button><span class="omsg" aria-live="polite"></span>';
  const btn = box.querySelector("button"), msg = box.querySelector(".omsg");
  const show = async () => {
    let s = null;
    try { s = JSON.parse(localStorage.getItem("offlineSaved") || "null"); } catch (e) {}
    if (s && !(await caches.has(CACHE))) s = null; /* the old offline cache was replaced: save again */
    btn.textContent = "⬇ " + (s ? ui("updateOffline") : ui("saveOffline"));
    msg.textContent = s ? "✓ " + ui("savedOn") + " · " + s.d + " · " + fmt(s.b) + " · " + s.n : ui("offlineHint");
  };
  show();
  btn.addEventListener("click", async () => {
    btn.disabled = true; msg.textContent = ui("loading");
    try {
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
      const all = await collect(new Set());
      const ca = await caches.open(CACHE);
      let i = 0, done = 0, bytes = 0, fail = 0;
      const worker = async () => {
        while (i < all.length) {
          const u = all[i++], same = u.startsWith(location.origin);
          try {
            const res = await fetch(u, same ? { cache: "no-cache" } : { mode: "no-cors" });
            if (same && !res.ok) fail++;
            else { if (same) bytes += (await res.clone().blob()).size; await ca.put(u, res); }
          } catch (e) { fail++; }
          done++; msg.textContent = ui("saving") + " " + done + " / " + all.length + "…";
        }
      };
      await Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]);
      const d = new Date().toLocaleDateString(getLang(), { month: "short", day: "numeric" });
      try { localStorage.setItem("offlineSaved", JSON.stringify({ d, b: bytes, n: all.length - fail })); } catch (e) {}
      await show();
      if (fail) msg.textContent += " (" + fail + " ✗)";
    } catch (e) { msg.textContent = ui("offlineFail"); }
    btn.disabled = false;
  });
}
