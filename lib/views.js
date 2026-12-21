/* The four screens (library → section → book → note) plus search results, not-found and error.
   Each build function loads what it needs FIRST and returns { node, title, sec, crumbs, after }:
   the router swaps the node in only when it is complete, so a screen never flashes half-loaded. */
import { ui, t, tf, getLang, footerFor } from "./i18n.js";
import * as D from "./data.js";
import * as M from "./markdown.js";
import * as R from "./reader.js";
import * as S from "./search.js";

export const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
/* the button at the top of a page that goes up one level: note → its book, book → its section, section → the library */
const backBar = (href, label) => '<nav class="backbar"><a class="backlink" href="' + esc(href) + '">' + BACK + "<span>" + esc(label) + "</span></a></nav>";
/* a book's way up: its section, or in a "direct" section the section's first book (Noemi's cover) */
const upOf = (s, l) => { const h = homeOf(s); return h ? { label: tf(h, "name"), href: D.entryHref(h, l) } : { label: t(s.name), href: D.sectionHref(s.id, l) }; };
const upCrumb = (s, l) => [upOf(s, l)];
const backUp = (s, l) => { const u = upOf(s, l); return backBar(u.href, ui("backTo").replace("{s}", u.label)); };
function frag(html) { const tp = document.createElement("template"); tp.innerHTML = html; return tp.content; }

const ARROW = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const BACK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>';
const OUT = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>';
const LINK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
const SCROLLI = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M6 14l6 6 6-6"/></svg>';
const COPY = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></svg>';
const SPEAK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const SEARCH = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';

/* a photo with explicit size (no layout shift), lazy loading, and the section gradient behind it if it fails */
function media(img, w, h, cls = "", eager = false) {
  const lang = getLang();
  const pic = img ? '<img src="' + esc(D.imgSrc(img, w, h)) + '" srcset="' + esc(D.imgSrc(img, w, h)) + " 1x, " + esc(D.imgSrc(img, w * 2, h * 2)) + ' 2x" width="' + w + '" height="' + h + '" alt="' + esc(t(img.alt, lang)) + '"' +
    (eager ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" onerror="this.remove()">' : "";
  const fit = img && img.fit === "contain" ? " contain" : "", bg = img && img.bg ? ' style="--imgbg:' + esc(img.bg) + '"' : "";
  return '<div class="media ' + cls + fit + '"' + bg + ">" + pic + "</div>";
}
function credit(img) {
  if (!img || !img.credit || img.source === "local") return "";
  const src = img.source === "unsplash" ? "Unsplash" : img.source === "wikimedia" ? "Wikimedia Commons" : "";
  return '<a class="credit" href="' + esc(img.sourcePage || img.creditUrl || "#") + '" target="_blank" rel="noopener">' + esc(ui("photo")) + ": " + esc(img.credit) + (src ? " · " + src : "") + "</a>";
}
const count = (n, one, many) => n + " " + (n === 1 ? one : many);

/* ---------------- library (level 1: section gallery) ---------------- */
export async function library() {
  await D.ready();
  const l = getLang();
  const total = D.S.entries.length;
  const cards = D.S.sections.map((s, i) => {
    const img = D.image(s.image);
    /* a "direct" section (data/sections.json) opens its first book straight away: that book is the section's page */
    const href = s.direct ? D.entryHref(s.entries[0], l) : D.sectionHref(s.id, l);
    return '<a class="seccard" data-sec="' + s.id + '" href="' + esc(href) + '">' +
      media(img, i < 2 ? 1200 : 800, i < 2 ? 750 : 1000, "", i < 2) +
      '<div class="seccard-body"><span class="pill">' + esc(count(s.entries.length, ui("book"), ui("booksN"))) + "</span>" +
      "<h2>" + esc(t(s.name)) + '</h2><p class="sum">' + esc(t(s.summary)) + '</p><span class="go">' + esc(ui("open")) + " " + ARROW + "</span></div></a>";
  }).join("");
  const html =
    '<section class="home-hero"><p class="eyebrow">' + esc(count(total, ui("book"), ui("booksN"))) + " · " + esc(count(D.S.sections.length, ui("sections").toLowerCase().replace(/s$/, ""), ui("sections").toLowerCase())) + "</p>" +
    '<h1 tabindex="-1">' + esc(ui("brand")) + '</h1><p class="lede">' + esc(ui("tagline")) + "</p>" +
    '<label class="search">' + SEARCH + '<span class="vh">' + esc(ui("searchLabel")) + '</span><input id="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="' + esc(ui("search")) + '"><kbd aria-hidden="true">/</kbd></label></section>' +
    '<div id="results" class="results" hidden></div>' +
    '<section class="gallery" aria-label="' + esc(ui("sections")) + '">' + cards + "</section>";
  return {
    node: frag(html), title: ui("brand"), sec: "", crumbs: [],
    after(view) {
      const q = view.querySelector("#q"), res = view.querySelector("#results"), gal = view.querySelector(".gallery");
      let timer = 0;
      const run = () => search(q.value, res, gal);
      q.addEventListener("focus", () => S.preload(), { once: true });
      q.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 120); });
      const key = (e) => { if (e.key === "/" && document.activeElement !== q && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); q.focus(); } };
      document.addEventListener("keydown", key);
      return () => document.removeEventListener("keydown", key);
    }
  };
}

async function search(raw, res, gal) {
  const v = raw.trim().toLowerCase(), l = getLang();
  if (!v) { res.hidden = true; res.innerHTML = ""; gal.hidden = false; return; }
  const books = S.matchBooks(raw);
  res.hidden = false; gal.hidden = true;
  const draw = (notes) => {
    res.innerHTML = (books.length ? "<h2>" + esc(ui("books")) + '</h2><ul class="hits">' + books.map((e) => S.bookHit(e, l)).join("") + "</ul>" : "") +
      (notes.length ? "<h2>" + esc(ui("notes")) + ' <small>' + notes.length + '</small></h2><ul class="hits">' + notes.slice(0, 40).map((n) => S.noteHit(n, l)).join("") + "</ul>" : "") +
      (!books.length && !notes.length ? '<p class="empty">' + esc(ui("noResults")) + "</p>" : "");
  };
  draw([]);
  const notes = await S.matchNotes(raw, l);
  if (res.isConnected && document.getElementById("q") && document.getElementById("q").value.trim().toLowerCase() === v) draw(notes);
}

/* a "direct" section's first book is the section's own page (Noemi: the cover); the section's other books show as cards under its banner */
const homeOf = (s) => (s && s.direct && s.entries[0] && s.entries[0].kind === "book" ? s.entries[0] : null);

/* ---------------- section (level 2: its books) ---------------- */
function bookCards(entries, l) {
  return entries.map((e) => {
    const ext = e.kind !== "book";
    const meta = e.kind === "link" ? ui("openNoemi") + " " + OUT : e.kind === "site" ? ui("openSite") + " " + OUT : esc(e.langs || "");
    return '<a class="bookcard" data-hero href="' + esc(D.entryHref(e, l)) + '"' + (ext ? ' data-external="1"' : "") + ">" +
      media(D.image(e.imageKey), 640, 400) +
      '<div class="bookcard-body">' + (tf(e, "label") ? '<p class="eyebrow">' + esc(tf(e, "label")) + "</p>" : "") +
      "<h2>" + esc(tf(e, "name")) + "</h2>" + (tf(e, "blurb") ? '<p class="blurb">' + esc(tf(e, "blurb")) + "</p>" : "") +
      '<p class="meta">' + meta + "</p></div></a>";
  }).join("");
}
export async function section(r) {
  await D.ready();
  const s = D.section(r.sec);
  if (!s) return notFound();
  if (homeOf(s)) return book({ book: homeOf(s).id }); /* no separate section page */
  const l = getLang(), img = D.image(s.image);
  const cards = bookCards(s.entries, l);
  const html = backBar(D.libraryHref(l), ui("backHome")) +
    '<header class="banner" data-sec="' + s.id + '">' + media(img, 1600, 640, "hero", true) +
    '<div class="banner-body"><p class="eyebrow">' + esc(count(s.entries.length, ui("book"), ui("booksN"))) + '</p><h1 tabindex="-1">' + esc(t(s.name)) + '</h1><p class="lede">' + esc(t(s.summary)) + "</p></div>" + credit(img) + "</header>" +
    '<section class="cards" aria-label="' + esc(ui("books")) + '">' + cards + "</section>";
  return { node: frag(html), title: t(s.name) + " · " + ui("brand"), sec: s.id, crumbs: [{ label: t(s.name), href: D.sectionHref(s.id, l) }] };
}

/* ---------------- book (cover + contents) ---------------- */
export async function book(r) {
  await D.ready();
  const e = D.entry(r.book);
  if (!e || e.kind !== "book") return notFound();
  const bk = await D.loadBook(e.id), B = bk.B, l = getLang();
  const s = D.section(e.sectionId), img = D.image(e.imageKey);
  const first = bk.order[0], firstT = first && D.pick(first, l, bk);
  const f = B.film && (B.film[l] || B.film.en);
  const film = f ? '<section class="film"><p class="eyebrow">' + esc(f.label || ui("shortIntro")) + '</p><video controls playsinline preload="metadata" poster="' + esc(new URL(f.poster, bk.base).href) + '"><source src="' + esc(new URL(f.src, bk.base).href) + '" type="video/mp4"></video></section>' : "";
  let k = 0;
  /* optional: a part's "summary" and a note's "blurb" (one line under its title) */
  const parts = B.sections.map((sec, i) => '<section class="part"><p class="eyebrow">' + esc(ui("section")) + " " + (i + 1) + "</p><h2>" + esc(t(sec.title)) + "</h2>" + (sec.summary ? '<p class="partsum">' + esc(t(sec.summary)) + "</p>" : "") + '<ol class="notelist">' +
    sec.notes.map((n) => { k++; const v = D.pick(n, l, bk); return '<li><a href="' + esc(D.noteHref(e.id, l, n.id)) + '"><span class="num">' + String(k).padStart(2, "0") + '</span><span class="t">' + esc(v.title) + (n[l] ? "" : ' <em class="badge">' + D.pickLang(n, l, bk).toUpperCase() + "</em>") + (v.blurb ? '<span class="nb">' + esc(v.blurb) + "</span>" : "") + "</span>" + ARROW + "</a></li>"; }).join("") +
    "</ol></section>").join("");
  /* optional "enter": a button to another site served beside this one (Noemi Home), with a bold note above it; such a book has no notes */
  const enter = B.enter ? (B.enter.note ? '<p class="lede"><strong>' + esc(t(B.enter.note)) + "</strong></p>" : "") + '<a class="btn" href="' + esc(D.ROOT + B.enter.href) + '">' + esc(t(B.enter.label)) + " " + ARROW + "</a>" : "";
  /* in a "direct" section: its first book is the section's page (back goes to the library, the other books are cards below);
     the other books go back to that first book */
  const home = homeOf(s), isHome = home && home.id === e.id;
  const more = isHome ? s.entries.slice(1) : [];
  const html = (isHome ? backBar(D.libraryHref(l), ui("backTo").replace("{s}", ui("brand"))) : backUp(s, l)) +
    '<header class="banner book" data-sec="' + e.sectionId + '">' + media(img, 1600, 640, "hero", true) +
    '<div class="banner-body"><p class="eyebrow">' + esc(t(B.eyebrow)) + '</p><h1 tabindex="-1">' + t(B.titleHtml || B.title) + '</h1><p class="lede">' + esc(t(B.lede)) + "</p>" +
    (enter || (first ? '<a class="btn" href="' + esc(D.noteHref(e.id, l, first.id)) + '">' + esc(ui("start")) + ": " + esc(firstT.title) + " " + ARROW + "</a>" : "")) + "</div>" + credit(img) + "</header>" +
    (more.length ? '<section class="cards" aria-label="' + esc(ui("books")) + '">' + bookCards(more, l) + "</section>" : "") +
    film + (parts ? '<div class="contents">' + parts + "</div>" + '<p class="bookfoot">' + esc(footerFor(e.sectionId, B)) + "</p>" : "");
  return {
    node: frag(html), title: t(B.title), sec: e.sectionId,
    crumbs: (isHome ? [] : upCrumb(s, l)).concat({ label: t(B.title), href: D.bookHref(e.id, l) })
  };
}

/* ---------------- note ---------------- */
export async function note(r) {
  await D.ready();
  const e = D.entry(r.book);
  if (!e || e.kind !== "book") return notFound();
  const bk = await D.loadBook(e.id), B = bk.B, l = getLang();
  const k = bk.order.findIndex((n) => n.id === r.note);
  if (k < 0) return notFound();
  const n = bk.order[k], v = D.pick(n, l, bk), missing = !n[l], shown = D.pickLang(n, l, bk);
  const [md] = await Promise.all([D.loadNoteText(bk, v.file), M.ready()]);
  const body = M.render(md, bk, shown, n.id, e.sectionId);
  const s = D.section(e.sectionId), part = B.sections[n._sec], img = D.image(e.imageKey);
  const inPart = part.notes, pos = inPart.indexOf(n) + 1;
  const prev = bk.order[k - 1], next = bk.order[k + 1];
  const pg = (x, cls, label) => x ? '<a class="' + cls + '" href="' + esc(D.noteHref(e.id, l, x.id)) + '" data-key="' + cls + '"><span class="k">' + esc(label) + '</span><span class="t">' + esc(D.pick(x, l, bk).title) + "</span></a>" : '<span class="' + cls + ' empty"></span>';
  const html = backBar(D.bookHref(e.id, l), ui("backTo").replace("{s}", t(B.title))) +
    '<header class="banner note" data-sec="' + e.sectionId + '">' + media(img, 1600, 420, "hero", true) +
    '<div class="banner-body"><p class="eyebrow"><a href="' + esc(D.bookHref(e.id, l)) + '">' + esc(t(B.title)) + "</a> · " + esc(t(part.title)) + " · " + pos + " " + esc(ui("of")) + " " + inPart.length + "</p>" +
    '<h1 class="nt" tabindex="-1">' + esc(v.title) + "</h1>" + (missing ? '<p class="badge-untr">' + esc(ui(shown === "es" ? "untranslatedEs" : "untranslated")) + "</p>" : "") + "</div></header>" +
    '<div class="notelayout"><article class="note' + (B.layout === "visual" ? " visual" : "") + '"' + (missing ? ' lang="' + shown + '"' : "") + ">" +
    '<div class="tools" role="group" aria-label="' + esc(ui("readAloud")) + '">' +
    (R.canSpeak() ? '<button type="button" class="tool listen" aria-pressed="false" title="' + esc(ui("readAloud")) + '">' + SPEAK + "<span>" + esc(ui("listen")) + "</span></button>" : "") +
    '<button type="button" class="tool copy" title="' + esc(ui("copyPageLong")) + '" aria-label="' + esc(ui("copyPageLong")) + '">' + COPY + "<span>" + esc(ui("copyPage")) + "</span></button>" +
    '<button type="button" class="tool autoscroll-btn" aria-pressed="false" title="' + esc(ui("autoscrollLong")) + '" aria-label="' + esc(ui("autoscrollLong")) + '">' + SCROLLI + "<span>" + esc(ui("autoscroll")) + "</span></button>" +
    '<button type="button" class="tool" data-fs="-1" aria-label="' + esc(ui("smaller")) + '" title="' + esc(ui("smaller")) + '">A−</button><button type="button" class="tool" data-fs="1" aria-label="' + esc(ui("larger")) + '" title="' + esc(ui("larger")) + '">A+</button></div>' +
    '<div id="body" class="prose">' + body + "</div></article>" +
    '<aside class="toc" id="toc" aria-label="' + esc(ui("contents")) + '"></aside></div>' +
    '<nav class="pager" aria-label="' + esc(ui("contents")) + '">' + (prev ? pg(prev, "prev", "← " + ui("prev")) : '<a class="prev" href="' + esc(D.bookHref(e.id, l)) + '"><span class="k">← ' + esc(ui("index")) + '</span><span class="t">' + esc(ui("contents")) + "</span></a>") +
    pg(next, "next", ui("next") + " →") + "</nav>" +
    '<p class="keyhint">' + esc(ui("keyHint")) + '</p><p class="bookfoot">' + esc(footerFor(e.sectionId, B)) + "</p>";
  return {
    node: frag(html), title: v.title + " · " + t(B.title), sec: e.sectionId, toc: true,
    crumbs: upCrumb(s, l).concat({ label: t(B.title), href: D.bookHref(e.id, l) }),
    after(view, ctx) { return noteAfter(view, ctx, { e, n, l, r, shown }); }
  };
}

/* contents panel, section addresses + copy-link buttons, scroll-spy, reading tools, diagrams, ←/→ keys */
function noteAfter(view, ctx, { e, n, l, r, shown }) {
  const bodyEl = view.querySelector("#body"), toc = view.querySelector("#toc"), hs = [...bodyEl.querySelectorAll("h2")];
  M.diagrams(bodyEl);
  const used = {};
  let list = "";
  hs.forEach((h) => {
    const txt = h.textContent, id = M.slug(txt);
    let k = id, j = 2;
    while (used[k]) k = id + "-" + j++;
    used[k] = 1; h.id = "sec-" + k;
    list += '<li><a href="' + esc(D.noteHref(e.id, l, n.id, k)) + '" data-s="' + k + '">' + esc(txt) + "</a></li>";
    h.insertAdjacentHTML("beforeend", '<button class="shr" type="button" data-s="' + k + '" aria-label="' + esc(ui("share")) + '" title="' + esc(ui("share")) + '">' + LINK + "</button>");
  });
  toc.innerHTML = hs.length ? '<p class="eyebrow">' + esc(ui("contents")) + "</p><ol>" + list + "</ol>" : "";
  toc.hidden = !hs.length;
  bodyEl.addEventListener("click", (ev) => {
    const b = ev.target.closest(".shr"); if (!b) return;
    const url = D.noteHref(e.id, l, n.id, b.dataset.s);
    history.replaceState(history.state, "", url);
    const done = () => ctx.toast(ui("copied"));
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => window.prompt("", url)); else window.prompt("", url);
  });
  view.querySelectorAll("[data-fs]").forEach((b) => b.addEventListener("click", () => R.stepSize(+b.dataset.fs)));
  const lb = view.querySelector(".listen"); if (lb) R.bindListen(lb, view.querySelector("article.note"));
  const ab = view.querySelector(".autoscroll-btn"); if (ab) R.bindAutoscroll(ab);
  const cb = view.querySelector(".tool.copy"); if (cb) cb.addEventListener("click", () => copyPage(view, bodyEl, ctx, cb));
  teaching(bodyEl, ctx, e.id + "/" + n.id + "/" + shown);
  const links = [...toc.querySelectorAll("a")], tools = view.querySelector(".tools");
  let raf = 0;
  const spy = () => {
    raf = 0;
    let cur = 0; hs.forEach((h, i) => { if (h.getBoundingClientRect().top < 160) cur = i; });
    if (tools) tools.classList.toggle("stuck", tools.getBoundingClientRect().top <= 64 && scrollY > 200);
    links.forEach((a, i) => a.classList.toggle("on", i === cur));
    const d = document.documentElement;
    ctx.progress(Math.min(100, (scrollY / Math.max(1, d.scrollHeight - innerHeight)) * 100));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(spy); };
  addEventListener("scroll", onScroll, { passive: true }); spy();
  const keys = (ev) => {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const a = ev.key === "ArrowLeft" ? view.querySelector("a.prev") : ev.key === "ArrowRight" ? view.querySelector("a.next") : null;
    if (a) { ev.preventDefault(); a.click(); }
    if (ev.key === "Escape") ctx.closeToc();
  };
  document.addEventListener("keydown", keys);
  if (r.anchor) ctx.goSection(r.anchor, false);
  return () => { removeEventListener("scroll", onScroll); document.removeEventListener("keydown", keys); R.stop(); R.stopAutoscroll(); ctx.progress(0); };
}

/* teaching blocks (lib/markdown.js): a Copy button on each prompt, and checklists the reader can tick (saved on this device) */
function teaching(bodyEl, ctx, key) {
  bodyEl.querySelectorAll(".vx-promptbox").forEach((box) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "vx-copy"; b.textContent = ui("copyPrompt");
    b.setAttribute("aria-label", ui("copyPrompt") + (box.querySelector(".vx-plabel") ? ": " + box.querySelector(".vx-plabel").textContent : ""));
    b.addEventListener("click", () => {
      const text = box.querySelector("pre").textContent;
      const done = () => { b.textContent = ui("copiedPrompt"); b.classList.add("on"); ctx.toast(ui("copiedPrompt")); setTimeout(() => { b.textContent = ui("copyPrompt"); b.classList.remove("on"); }, 1800); };
      const select = () => { const rg = document.createRange(); rg.selectNodeContents(box.querySelector("pre")); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(rg); ctx.toast(ui("copyFailed")); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, select); else select();
    });
    box.appendChild(b);
  });
  const boxes = [...bodyEl.querySelectorAll(".vx-task > input[type=checkbox]")];
  if (!boxes.length) return;
  const K = "checks:" + key;
  let saved = []; try { saved = JSON.parse(localStorage.getItem(K) || "[]"); } catch (err) {}
  boxes.forEach((x, i) => {
    x.disabled = false; x.checked = saved.includes(i);
    x.setAttribute("aria-label", x.parentElement.textContent.trim().split("\n")[0].slice(0, 80));
    x.parentElement.classList.toggle("done", x.checked);
    x.addEventListener("change", () => {
      x.parentElement.classList.toggle("done", x.checked);
      const on = boxes.map((y, j) => (y.checked ? j : -1)).filter((j) => j >= 0);
      try { on.length ? localStorage.setItem(K, JSON.stringify(on)) : localStorage.removeItem(K); } catch (err) {}
    });
  });
}

/* "Copy": the whole note — title, text and its address — as plain text, and as formatted text where the browser allows,
   so pasting into a document or an email keeps headings, lists and links */
function copyPage(view, bodyEl, ctx, btn) {
  const title = (view.querySelector("h1.nt") || {}).textContent || document.title;
  const url = location.href;
  const clone = bodyEl.cloneNode(true);
  clone.querySelectorAll(".shr, button, input, .tablewrap > :not(table)").forEach((x) => x.remove());
  clone.querySelectorAll("section.card").forEach((sec) => sec.replaceWith(...sec.childNodes));
  clone.querySelectorAll("[class], [style], [data-kind], [id]").forEach((x) => { x.removeAttribute("class"); x.removeAttribute("style"); x.removeAttribute("id"); x.removeAttribute("data-kind"); });
  const html = "<h1>" + esc(title) + "</h1>" + clone.innerHTML + '<p><a href="' + esc(url) + '">' + esc(url) + "</a></p>";
  const text = title + "\n\n" + bodyEl.innerText.replace(/\n{3,}/g, "\n\n").trim() + "\n\n" + url + "\n";
  const done = () => {
    ctx.toast(ui("copiedPage"));
    const lbl = btn.querySelector("span"); btn.classList.add("on"); lbl.textContent = ui("copiedPage");
    setTimeout(() => { btn.classList.remove("on"); lbl.textContent = ui("copyPage"); }, 1800);
  };
  const fallback = () => {
    /* older browsers: copy the selected page text */
    const r = document.createRange(); r.selectNodeContents(bodyEl);
    const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r);
    let ok = false; try { ok = document.execCommand("copy"); } catch (e) {}
    sel.removeAllRanges();
    ok ? done() : ctx.toast(ui("copyFailed"));
  };
  if (navigator.clipboard && window.ClipboardItem && navigator.clipboard.write) {
    navigator.clipboard.write([new ClipboardItem({ "text/plain": new Blob([text], { type: "text/plain" }), "text/html": new Blob([html], { type: "text/html" }) })])
      .then(done, () => navigator.clipboard.writeText(text).then(done, fallback));
  } else if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
}

/* ---------------- not found / error ---------------- */
export function notFound() {
  const html = '<section class="msg"><p class="eyebrow">404</p><h1 tabindex="-1">' + esc(ui("notFound")) + "</h1><p>" + esc(ui("notFoundText")) + '</p><a class="btn" href="' + esc(D.libraryHref(getLang())) + '">' + BACK + " " + esc(ui("backHome")) + "</a></section>";
  return { node: frag(html), title: ui("notFound"), sec: "", crumbs: [] };
}
export function failed(retry) {
  const html = '<section class="msg"><h1 tabindex="-1">' + esc(ui("loading").replace("…", "")) + '</h1><p>' + esc(ui("loadError")) + '</p><button class="btn" type="button">' + esc(ui("retry")) + "</button></section>";
  return { node: frag(html), title: ui("brand"), sec: "", crumbs: [], after(view) { view.querySelector("button").addEventListener("click", retry); } };
}
