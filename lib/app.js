/* Study Library app: one page, one router.
   Routes (all keep working as shared links):
     /                       library (section gallery)      /#es  → in Spanish
     /#faith  /#es/faith     a section's books
     /books/<id>/            a book's cover + contents        #es/ or #en/ picks the language
     /books/<id>/#es/<note>[/<section>]   a note, optionally scrolled to a section
     /books/<id>/#<note>     old form without language: opens in the book's first language
   Clicks on these addresses never reload the page: the URL changes (history.pushState) and the
   screen is swapped inside a View Transition (a short fade; a photo card grows into the banner).
   Noemi pages (data/sections.json "frozen") and standalone sites are left as normal links. */
import { LANGS, LANG_NAME, getLang, setLang, ui } from "./i18n.js";
import * as D from "./data.js";
import * as V from "./views.js";
import { mountOffline } from "./offline.js";
import { mountSearch } from "./search.js";

const html = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

/* ---------- route parsing ---------- */
function parse(href) {
  const url = new URL(href, location.href);
  if (url.origin !== location.origin || !url.pathname.startsWith(D.ROOT_PATH)) return { view: "outside" };
  const path = url.pathname.slice(D.ROOT_PATH.length);
  let h = url.hash.replace(/^#/, "");
  try { h = decodeURIComponent(h); } catch (e) {}
  const parts = h.split("/");
  if (path === "" || path === "index.html") {
    let lang = null;
    if (LANGS.includes(parts[0])) lang = parts.shift();
    const sec = parts[0] || "";
    if (sec && D.section(sec)) return { view: "section", lang, sec };
    return { view: "library", lang };
  }
  /* a book's own page: books/<id>/, or the "page" an entry sets in sites.json (Noemi: noemi/) */
  const pe = D.S.entries.find((x) => x.page && (path === x.page || path === x.page + "index.html"));
  const m = pe ? [path, pe.id] : path.match(/^books\/([^/]+)\/(index\.html)?$/);
  if (m) {
    const e = D.entry(m[1]);
    if (!e || e.kind !== "book") return { view: "outside" };
    let lang = null, legacy = false;
    if (LANGS.includes(parts[0])) lang = parts.shift(); else if (parts[0]) legacy = true;
    const note = parts[0] || "", anchor = parts[1] || "";
    return note ? { view: "note", book: m[1], lang, note, anchor, legacy } : { view: "book", book: m[1], lang };
  }
  return { view: "outside" };
}

/* the address of the current screen in another language */
function hrefFor(r, l) {
  if (r.view === "section") return D.sectionHref(r.sec, l);
  if (r.view === "book") return D.bookHref(r.book, l);
  if (r.view === "note") return D.noteHref(r.book, l, r.note, r.anchor);
  return D.libraryHref(l);
}

/* ---------- chrome: top bar, live region, toast ---------- */
const app = document.getElementById("app");
app.innerHTML =
  '<a class="skip" href="#view">' + ui("skip") + "</a>" +
  '<header id="topbar"><div class="bar">' +
  '<a class="brand" href="' + D.libraryHref(getLang()) + '"><svg viewBox="0 0 512 512" aria-hidden="true"><path d="M256 150c-40-28-96-36-150-30v240c54-6 110 2 150 30 40-28 96-36 150-30V120c-54-6-110 2-150 30z"/><path class="spine" d="M256 150v240"/></svg><span class="bt"></span></a>' +
  '<nav class="crumbs" aria-label="Breadcrumb"></nav>' +
  '<div class="qs"></div>' +
  '<div class="actions"><button type="button" class="iconbtn tocbtn" hidden aria-expanded="false" aria-controls="toc"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg><span class="lbl"></span></button>' +
  '<div class="seg" role="group"></div>' +
  '<button type="button" class="iconbtn theme"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path class="moon" d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/><g class="sun"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></g></svg></button></div>' +
  '</div><i class="progress" aria-hidden="true"></i></header>' +
  '<main id="main"><div id="view" tabindex="-1"></div></main>' +
  '<footer id="sitefoot"><div class="in"><p class="ft"></p><div id="offline"></div></div></footer>' +
  '<div class="vh" aria-live="polite" id="announce"></div>';
const view = document.getElementById("view");
const bar = document.getElementById("topbar");
const qsearch = mountSearch(bar.querySelector(".qs")); /* the search box of every page but the home page (lib/search.js) */
const crumbs = bar.querySelector(".crumbs"), seg = bar.querySelector(".seg"), themeBtn = bar.querySelector(".theme"), tocBtn = bar.querySelector(".tocbtn");

function toast(msg) {
  const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = msg;
  document.body.appendChild(d); setTimeout(() => d.remove(), 1900);
}
function progress(p) { bar.style.setProperty("--p", p + "%"); }
function closeToc() { const toc = document.getElementById("toc"); if (toc) toc.classList.remove("open"); tocBtn.setAttribute("aria-expanded", "false"); }
function goSection(k, smooth = true) {
  const el = document.getElementById("sec-" + k); if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY - bar.offsetHeight - 16;
  scrollTo({ top, behavior: smooth && !reduced.matches ? "smooth" : "auto" });
  const c = el.closest(".card"); if (c) { c.classList.add("flash"); setTimeout(() => c.classList.remove("flash"), 1600); }
}
const ctx = { toast, progress, closeToc, goSection };

function paintChrome(c, r) {
  const l = getLang();
  bar.querySelector(".brand").href = D.libraryHref(l);
  bar.querySelector(".bt").textContent = ui("brand");
  crumbs.innerHTML = c.crumbs.map((x, i) => '<span class="sep" aria-hidden="true">/</span><a href="' + V.esc(x.href) + '"' + (i === c.crumbs.length - 1 && r.view !== "note" ? ' aria-current="page"' : "") + ">" + V.esc(x.label) + "</a>").join("");
  seg.setAttribute("aria-label", ui("language"));
  /* the language switch: a globe, then each language by its full name (in its own language) */
  seg.innerHTML = '<svg class="ic globe" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>' +
    LANGS.map((x) => '<a href="' + V.esc(hrefFor(r, x)) + '" lang="' + x + '" hreflang="' + x + '" data-lang="' + x + '"' + (x === l ? ' aria-current="true"' : "") + ">" + LANG_NAME[x] + "</a>").join("");
  themeBtn.setAttribute("aria-label", ui("theme")); themeBtn.title = ui("theme");
  bar.classList.toggle("home", r.view === "library"); /* the home page has its own big search box */
  qsearch.paint();
  tocBtn.hidden = !c.toc; tocBtn.querySelector(".lbl").textContent = ui("contents"); tocBtn.setAttribute("aria-label", ui("contents"));
  document.getElementById("sitefoot").querySelector(".ft").textContent = ui("footer");
  mountOffline(document.getElementById("offline"));
}

/* ---------- navigation ---------- */
let route = null, cleanup = null, token = 0, lastHref = location.href;

async function build(r) {
  if (r.view === "library") return V.library(r);
  if (r.view === "section") return V.section(r);
  if (r.view === "book") return V.book(r);
  if (r.view === "note") return V.note(r);
  return V.notFound();
}

async function navigate(href, opts = {}) {
  const url = new URL(href, location.href);
  const r = parse(url.href);
  if (r.view === "outside") { location.assign(url.href); return; }
  /* legacy "#note" with no language: the book's first language */
  if (r.view === "note" && !r.lang && r.legacy) { const bk = await D.loadBook(r.book).catch(() => null); r.lang = bk ? bk.langs[0] : "en"; }
  if (r.lang) setLang(r.lang); else html.lang = getLang();
  r.lang = getLang();

  /* same note, another section: just scroll (no new screen) */
  if (route && r.view === "note" && route.view === "note" && r.book === route.book && r.note === route.note && r.lang === route.lang) {
    if (!opts.pop) history.replaceState(history.state, "", url.href);
    lastHref = location.href; route = r; closeToc();
    if (r.anchor) goSection(r.anchor); else scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" });
    return;
  }
  if (!opts.pop && !opts.first) history.replaceState({ ...(history.state || {}), y: scrollY }, "");
  const my = ++token;
  html.classList.add("busy");
  let c;
  try { c = await build(r); } catch (e) { console.error(e); c = V.failed(() => navigate(url.href, { replace: true })); }
  if (my !== token) return; /* a newer click won */
  html.classList.remove("busy");
  if (opts.first || opts.replace) history.replaceState({ y: 0 }, "", url.href);
  else if (!opts.pop) history.pushState({ y: 0 }, "", url.href);
  lastHref = location.href;
  const y = opts.pop && history.state && history.state.y || 0;
  commit(c, r, opts, y);
}

function commit(c, r, opts, y) {
  const from = opts.from && opts.from.isConnected ? opts.from : null;
  const apply = () => {
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    closeToc();
    view.replaceChildren(c.node);
    /* the page was built off-screen, and a video or audio player made there does not start loading once it is
       moved into the page (it shows an error until a reload): ask each one to load now */
    view.querySelectorAll("video, audio").forEach((m) => m.load());
    route = r;
    document.title = c.title;
    if (c.sec) html.dataset.sec = c.sec; else delete html.dataset.sec;
    paintChrome(c, r);
    if (from) { const hero = view.querySelector(".banner .media"); if (hero) hero.style.viewTransitionName = "hero"; }
    if (!r.anchor) scrollTo(0, y);
    if (c.after) cleanup = c.after(view, ctx) || null;
    if (c.toc) tocBtn.hidden = !view.querySelector("#toc ol"); /* a note with no sub-headings has no contents */
  };
  const focus = () => {
    const h1 = view.querySelector("h1");
    if (!opts.first && h1) h1.focus({ preventScroll: true });
    document.getElementById("announce").textContent = c.title;
  };
  if (!opts.first && document.startViewTransition && !reduced.matches) {
    if (from) from.style.viewTransitionName = "hero";
    const vt = document.startViewTransition(apply);
    vt.updateCallbackDone.then(focus, focus);
    const clear = () => { view.querySelectorAll("[style*=view-transition-name]").forEach((x) => (x.style.viewTransitionName = "")); if (from) from.style.viewTransitionName = ""; };
    vt.ready.catch(() => {}); /* a quick second click skips this animation: that is fine */
    vt.finished.then(clear, clear);
  } else { apply(); focus(); }
}

/* every click on an app address stays in the page */
document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]");
  if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin || D.isFrozen(url.pathname)) return;
  if (parse(url.href).view === "outside") return;
  e.preventDefault();
  navigate(url.href, { from: a.matches(".seccard, .bookcard") ? a.querySelector(".media") : null });
});
addEventListener("popstate", () => { if (location.href !== lastHref) navigate(location.href, { pop: true }); });
addEventListener("hashchange", () => { if (location.href !== lastHref) navigate(location.href, { pop: true }); });
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

/* ---------- theme (shares the old "skin" key: things = light, thingsdark = dark) ---------- */
themeBtn.addEventListener("click", () => {
  const dark = html.dataset.theme !== "dark";
  html.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("skin", dark ? "thingsdark" : "things"); } catch (e) {}
});
tocBtn.addEventListener("click", () => {
  const toc = document.getElementById("toc"); if (!toc) return;
  const open = toc.classList.toggle("open"); tocBtn.setAttribute("aria-expanded", String(open));
  if (open) { const a = toc.querySelector("a.on, a"); if (a) a.focus(); }
});

/* ---------- start ---------- */
D.ready().then(() => navigate(location.href, { first: true })).catch((e) => {
  console.error(e);
  const c = V.failed(() => location.reload()); view.replaceChildren(c.node); c.after(view);
});
if ("serviceWorker" in navigator) navigator.serviceWorker.register(D.ROOT + "sw.js").catch(() => {});
