/* Search. The same matching serves the home page (its big search box replaces the gallery with results, lib/views.js)
   and the search box in the top bar on every other page, which opens a dropdown over the page and leaves the page as it is.
   Choosing a result opens it in the app (no reload), at the heading it was found under. Keyboard: "/" focuses the box, ↑ ↓ move, Enter opens, Esc closes. */
import { ui, tf, getLang } from "./i18n.js";
import * as D from "./data.js";

const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const MAX_BOOKS = 6, MAX_NOTES = 30; /* the dropdown shows at most this many, and scrolls */

/* ---------- matching ----------
   Every word typed must appear (in any order); "text in quotes" must appear as that exact phrase. Case and accents
   are ignored (fold: "Corazón" and "corazon" match). A word matches the start of a word ("grace" finds "graces").
   Notes are searched block by block (each "## " heading, data/search-<lang>.json, built by scripts/search-index.mjs);
   a word counts in the note's title first, then in the block's heading, then in its text, and results rank that way. */
const ACCENT = /[̀-ͯ]/g, folded = new Map();
const fold1 = (c) => {
  let d = folded.get(c);
  if (d === undefined) { d = c.normalize("NFD").replace(ACCENT, "").toLowerCase(); if (d.length !== 1) d = c; folded.set(c, d); }
  return d;
};
/* lower case, no accents, and the same length as the original, so a position found in it is a position in the original */
export const fold = (s) => String(s == null ? "" : s).replace(/[A-Z]|[^\x00-\x7f]/g, fold1);
const W = "\\p{L}\\p{N}", reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function parseQuery(raw) {
  const terms = [];
  fold(raw).replace(/[“”„«»]/g, '"').replace(/"([^"]*)("|$)|[^\s"]+/g, (m, phrase, closed) => {
    const parts = (phrase !== undefined ? phrase : m).split(new RegExp("[^" + W + "]+", "u")).filter(Boolean);
    if (!parts.length) return m;
    /* the phrase's words in order, with only spaces or punctuation between them; a closed phrase must also end a word */
    const src = "(^|[^" + W + "])(" + parts.map(reEsc).join("[^" + W + "]+") + ")" + (closed ? "(?![" + W + "])" : "");
    terms.push({ re: new RegExp(src, "u"), all: new RegExp(src, "gu") });
    return m;
  });
  return terms;
}
const hasAll = (terms, hay) => terms.every((t) => t.re.test(hay));

/* text with every match marked (HTML) */
function marked(text, terms) {
  const f = fold(text), spans = [];
  terms.forEach((t) => { t.all.lastIndex = 0; for (const m of f.matchAll(t.all)) spans.push([m.index + m[1].length, m.index + m[0].length]); });
  spans.sort((a, b) => a[0] - b[0]);
  let html = "", at = 0;
  for (const [a, b] of spans) { if (b <= at) continue; const s = Math.max(a, at); html += esc(text.slice(at, s)) + "<mark>" + esc(text.slice(s, b)) + "</mark>"; at = b; }
  return html + esc(text.slice(at));
}
/* a short piece of the block's text around the first match */
function snippet(b, terms) {
  let pos = -1;
  terms.forEach((t) => { const m = t.re.exec(b.fx); if (m) { const p = m.index + m[1].length; if (pos < 0 || p < pos) pos = p; } });
  const x = b.x; if (!x) return "";
  let a = Math.max(0, pos - 60), z = Math.min(x.length, Math.max(pos, 0) + 160);
  if (a > 0) { const sp = x.indexOf(" ", a); a = sp >= 0 && sp < (pos < 0 ? x.length : pos) ? sp + 1 : a; }
  if (z < x.length) { const sp = x.lastIndexOf(" ", z); if (sp > a) z = sp; }
  return (a > 0 ? "… " : "") + marked(x.slice(a, z), terms) + (z < x.length ? " …" : "");
}

export function matchBooks(raw) {
  const terms = parseQuery(raw); if (!terms.length) return [];
  return D.S.entries.filter((e) => hasAll(terms, fold([e.name, e.name_es, e.blurb, e.blurb_es, e.label, e.label_es, e.section].join(" "))));
}

/* the index for one language, fetched once, in the background (the search boxes call this on focus) */
const indexes = {};
export function preload(l = getLang()) {
  if (!indexes[l]) {
    indexes[l] = fetch(D.ROOT + "data/search-" + l + ".json", { cache: "no-cache" })
      .then((r) => { if (!r.ok) throw new Error("search index " + r.status); return r.json(); })
      .then((j) => Object.entries(j.notes).map(([key, n], order) => ({
        book: key.slice(0, key.indexOf("/")), note: key.slice(key.indexOf("/") + 1), title: n.t, ft: fold(n.t + " · " + (n.k || "")), order,
        blocks: n.s.map(([a, h, x]) => ({ a, h, x, fh: fold(h), fx: fold(x) }))
      })))
      .catch(() => { delete indexes[l]; return null; }); /* try again next time; meanwhile titles only */
  }
  return indexes[l];
}

export async function matchNotes(raw, l) {
  const terms = parseQuery(raw); if (!terms.length) return [];
  const [notes] = await Promise.all([preload(l), D.ready()]);
  if (!notes) { /* no index file: titles only, from book.json */
    return (await D.searchIndex()).filter((n) => n.lang === l && hasAll(terms, fold(n.hay))).map((n) => ({ book: n.book, note: n.note, title: n.title, terms }));
  }
  const out = [], T = 10000, H = 100;
  for (const n of notes) {
    const book = D.entry(n.book); if (!book) continue;
    const inTitle = terms.map((t) => t.re.test(n.ft));
    if (inTitle.every(Boolean)) {
      /* the title has it all: one result for the note, opened at the top, with the first place its text mentions it */
      const b = n.blocks.find((b) => terms.some((t) => t.re.test(b.fx))) || n.blocks[0];
      out.push({ book, note: n.note, title: n.title, terms, block: b, score: T * terms.length + 1, order: n.order });
      continue;
    }
    for (const b of n.blocks) {
      let score = 0;
      for (let i = 0; i < terms.length && score >= 0; i++)
        score = inTitle[i] ? score + T : terms[i].re.test(b.fh) ? score + H : terms[i].re.test(b.fx) ? score + 1 : -1;
      if (score > 0) out.push({ book, note: n.note, title: n.title, anchor: b.a, heading: b.h, terms, block: b, score, order: n.order });
    }
  }
  return out.sort((a, b) => b.score - a.score || a.order - b.order);
}

export const bookHit = (e, l, extra = "") => '<li><a href="' + esc(D.entryHref(e, l)) + '" data-sec="' + e.sectionId + '"' + extra + '><span class="dot"></span><span class="t">' + esc(tf(e, "name")) + '</span><span class="s">' + esc(tf(e, "blurb")) + "</span></a></li>";
/* a note result: title › heading, the book, and a short snippet with the words marked; it opens at that heading */
export const noteHit = (n, l, extra = "") => {
  const t = n.terms || [], x = n.block ? snippet(n.block, t) : "";
  return '<li><a href="' + esc(D.noteHref(n.book.id, l, n.note, n.anchor)) + '" data-sec="' + n.book.sectionId + '"' + extra + '><span class="dot"></span>' +
    '<span class="t">' + marked(n.title, t) + (n.heading ? ' <span class="qs-sep">›</span> ' + marked(n.heading, t) : "") + "</span>" +
    '<span class="s">' + esc(tf(n.book, "name")) + "</span>" + (x ? '<span class="x">' + x + "</span>" : "") + "</a></li>";
};

/* ---------- the top-bar search ---------- */
const ICON = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>';
const CLOSE = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
export function mountSearch(host) {
  host.innerHTML =
    '<button type="button" class="iconbtn qs-open" aria-label="">' + ICON + "</button>" +
    '<div class="qs-box" role="search">' + ICON +
    '<input id="qs" type="search" autocomplete="off" enterkeyhint="search" spellcheck="false" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="qs-pop">' +
    '<kbd aria-hidden="true">/</kbd><button type="button" class="qs-close" aria-label="">' + CLOSE + "</button></div>" +
    '<div id="qs-pop" class="qs-pop" role="listbox" hidden></div>';
  const input = host.querySelector("#qs"), pop = host.querySelector("#qs-pop"), openBtn = host.querySelector(".qs-open"), closeBtn = host.querySelector(".qs-close");
  let timer = 0, active = -1, runId = 0;

  const links = () => [...pop.querySelectorAll("a")];
  const setActive = (i) => {
    const ls = links(); if (!ls.length) { active = -1; return; }
    active = (i + ls.length) % ls.length;
    ls.forEach((a, k) => a.setAttribute("aria-selected", String(k === active)));
    input.setAttribute("aria-activedescendant", ls[active].id);
    ls[active].scrollIntoView({ block: "nearest" });
  };
  const show = (on) => { pop.hidden = !on; input.setAttribute("aria-expanded", String(on)); host.classList.toggle("has-pop", on); };
  const close = () => { show(false); active = -1; input.removeAttribute("aria-activedescendant"); };
  const collapse = () => { close(); host.classList.remove("open"); input.value = ""; };

  async function run() {
    const raw = input.value, l = getLang(), my = ++runId;
    if (!raw.trim()) { close(); return; }
    await D.ready();
    const books = matchBooks(raw);
    const draw = (notes, loading) => {
      let k = 0; const id = () => ' id="qs-o' + k++ + '" role="option" aria-selected="false" tabindex="-1"';
      const more = notes.length > MAX_NOTES ? '<p class="qs-more">' + esc(ui("moreResults").replace("{n}", notes.length - MAX_NOTES)) + "</p>" : "";
      pop.innerHTML =
        (books.length ? '<p class="qs-h">' + esc(ui("books")) + '</p><ul class="hits">' + books.slice(0, MAX_BOOKS).map((e) => bookHit(e, l, id())).join("") + "</ul>" : "") +
        (notes.length ? '<p class="qs-h">' + esc(ui("notes")) + " <small>" + notes.length + '</small></p><ul class="hits">' + notes.slice(0, MAX_NOTES).map((n) => noteHit(n, l, id())).join("") + "</ul>" + more : "") +
        (!books.length && !notes.length ? '<p class="qs-empty">' + esc(loading ? ui("loading") : ui("noResults")) + "</p>" : "");
      active = -1; show(true);
    };
    draw([], true);
    const notes = await matchNotes(raw, l);
    if (my === runId && input.value === raw) draw(notes, false);
  }

  input.addEventListener("focus", () => { preload(); if (input.value.trim()) run(); });
  input.addEventListener("input", () => { clearTimeout(timer); timer = setTimeout(run, 120); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (pop.hidden) run(); else setActive(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(active - 1); }
    else if (e.key === "Enter") { const ls = links(); const a = ls[active] || ls[0]; if (a) { e.preventDefault(); a.click(); } }
    else if (e.key === "Escape") { e.preventDefault(); if (!pop.hidden) close(); else { collapse(); input.blur(); } }
  });
  /* a result is an ordinary app link: the app opens it in place; then the box empties and closes */
  pop.addEventListener("click", (e) => { if (e.target.closest("a")) setTimeout(() => { collapse(); input.blur(); }, 0); });
  openBtn.addEventListener("click", () => { host.classList.add("open"); input.focus({ preventScroll: true }); });
  closeBtn.addEventListener("click", () => { collapse(); openBtn.focus(); });
  document.addEventListener("pointerdown", (e) => { if (!host.contains(e.target)) { close(); if (!input.value) host.classList.remove("open"); } });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || host.closest(".home") || /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) || document.activeElement.isContentEditable) return;
    e.preventDefault(); host.classList.add("open"); input.focus({ preventScroll: true });
  });
  return {
    /* new page or language: labels in the right language, the box empty and closed */
    paint() {
      input.placeholder = ui("search"); input.setAttribute("aria-label", ui("searchLabel"));
      openBtn.setAttribute("aria-label", ui("searchLabel")); openBtn.title = ui("searchLabel");
      closeBtn.setAttribute("aria-label", ui("close"));
      collapse();
    }
  };
}
