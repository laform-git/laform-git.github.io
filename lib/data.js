/* Data layer: the registry (sites.json + data/sections.json), photos (data/images.json), books and notes.
   Everything is fetched once and cached in memory; the service worker keeps copies for offline use. */
import { LANGS } from "./i18n.js";
import { setCatechismMap } from "./cite.js";

/* site root = the folder above lib/ (works on laform-git.github.io and on a local server) */
export const ROOT = new URL("../", import.meta.url).href;
export const ROOT_PATH = new URL(ROOT).pathname;

export const S = { sections: [], entries: [], byId: new Map(), images: new Map(), frozen: [] };

function getJSON(path) {
  return fetch(ROOT + path, { cache: "no-cache" }).then((r) => {
    if (!r.ok) throw new Error(path + " " + r.status);
    return r.json();
  });
}

/* Registry entry kinds:
   book = a booklet in books/<id>/ (book.json + notes/) rendered by this app
   site = a standalone site in books/<id>/ (its own HTML pages): opens as its own page
   link = an absolute address (another site): opens as its own page */
function normalise(x, sectionsByMatch) {
  const abs = /^https?:\/\//.test(x.path);
  const kind = x.kind || (abs ? "link" : "book");
  let id;
  if (abs) id = "noemi/" + x.path.replace(/^https?:\/\/[^/]+\/noemi\//, "").replace(/\/$/, "").replace(/\.html$/, "");
  else id = x.path.replace(/^books\//, "").replace(/\/$/, "");
  const sec = sectionsByMatch.get(x.section);
  return { ...x, id, kind, sectionId: sec ? sec.id : "other", imageKey: "book/" + id };
}

let readyP = null;
export function ready() {
  if (!readyP) {
    readyP = Promise.all([getJSON("sites.json"), getJSON("data/sections.json"), getJSON("data/images.json").catch(() => [])])
      .then(([sites, secs, imgs]) => {
        S.frozen = secs.frozen || [];
        const byMatch = new Map(secs.sections.map((s) => [s.match, s]));
        S.entries = sites.filter((x) => x.status !== "Pulled").map((x) => normalise(x, byMatch));
        S.byId = new Map(S.entries.map((e) => [e.id, e]));
        S.images = new Map((Array.isArray(imgs) ? imgs : imgs.images || []).map((i) => [i.key, i]));
        /* a section is shown only when it has at least one live entry */
        S.sections = secs.sections.map((s) => ({ ...s, entries: S.entries.filter((e) => e.sectionId === s.id) })).filter((s) => s.entries.length);
        return S;
      })
      .catch((e) => { readyP = null; throw e; });
  }
  return readyP;
}

export const section = (id) => S.sections.find((s) => s.id === id) || null;
export const entry = (id) => S.byId.get(id) || null;
export const isFrozen = (pathname) => S.frozen.some((p) => pathname.startsWith(p));
export const image = (key) => S.images.get(key) || null;

/* sized photo URL. Unsplash resizes on the fly; Wikimedia Commons serves fixed-width thumbnails. */
export function imgSrc(img, w, h) {
  if (!img) return "";
  if (img.source === "local") return ROOT + img.url; /* a book's own logo (data/images.json) */
  if (img.source === "unsplash") return img.url.split("?")[0] + "?w=" + w + "&h=" + h + "&fit=crop&crop=entropy&q=70&auto=format";
  if (img.source === "wikimedia") {
    const m = img.url.match(/^(https:\/\/upload\.wikimedia\.org\/wikipedia\/commons)\/(\w\/\w\w)\/([^/]+)$/);
    if (m && !/\.svg$/i.test(m[3])) return m[1] + "/thumb/" + m[2] + "/" + m[3] + "/" + Math.min(w, img.maxThumb || 1280) + "px-" + m[3];
  }
  return img.url;
}

/* where an entry opens */
export function entryHref(e, lang) {
  if (e.kind === "book") return ROOT + (e.page || e.path) + "#" + lang + "/";
  if (e.kind === "site") return ROOT + (lang === "es" && e.path_es ? e.path_es : e.path);
  return e.path;
}
/* library and section links always carry the language (old "#faith" links still work: they use the saved language) */
export function libraryHref(lang) { return ROOT + "#" + lang; }
export function sectionHref(id, lang) { return ROOT + "#" + lang + "/" + id; }
/* a book's page is books/<id>/, or its "page" from sites.json (Noemi: noemi/) */
const pageOf = (id) => { const e = S.byId.get(id); return (e && e.page) || "books/" + id + "/"; };
export function bookHref(id, lang) { return ROOT + pageOf(id) + "#" + lang + "/"; }
export function noteHref(id, lang, note, anchor) { return ROOT + pageOf(id) + "#" + lang + "/" + note + (anchor ? "/" + anchor : ""); }

/* ---------- books ---------- */
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9áéíóúñü]/g, "");
const books = new Map();

/* citation links: the Catechism page map (all books) and each book's reference links (books/<id>/refs.json, optional) */
let cccMap = null;
export let churchDocs = {};
const optionalJSON = (u) => fetch(u, { cache: "no-cache" }).then((r) => (r.ok ? r.json() : null)).catch(() => null);
export function loadBook(id) {
  if (!books.has(id)) {
    const base = ROOT + "books/" + id + "/";
    cccMap ||= Promise.all([optionalJSON(ROOT + "data/ccc.json"), optionalJSON(ROOT + "data/church-docs.json")]).then(([m, d]) => { if (m) setCatechismMap(m); churchDocs = (d && d.docs) || {}; return m; });
    const p = Promise.all([
      fetch(base + "book.json", { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error("book " + id + " " + r.status); return r.json(); }),
      optionalJSON(base + "refs.json"), cccMap
    ])
      .then(([B, refs]) => {
        const langs = (B.langs || ["en"]).filter((l) => LANGS.includes(l));
        const idx = {}, order = [];
        langs.forEach((l) => (idx[l] = {}));
        B.sections.forEach((s, si) => s.notes.forEach((n) => {
          n._sec = si; order.push(n);
          langs.forEach((l) => {
            if (!n[l]) return;
            /* wiki-link aliases: title, original vault heading (h1), file name, aka[] */
            [n[l].title, n[l].h1, n[l].file.replace(/^.*\//, "").replace(/\.md$/, "")].concat(n[l].aka || []).forEach((k) => { if (k) idx[l][norm(k)] = n.id; });
          });
        }));
        return { id, base, B, langs, idx, order, norm, refs: refs || {}, churchDocs, noteIds: new Set(order.map((n) => n.id)) };
      })
      .catch((e) => { books.delete(id); throw e; });
    books.set(id, p);
  }
  return books.get(id);
}

/* a note's text in language l, or in the language it does exist in (English first, then the book's first language) */
export const pickLang = (n, l, bk) => (n[l] ? l : n.en ? "en" : (bk && bk.langs.find((x) => n[x])) || "en");
export const pick = (n, l, bk) => n[pickLang(n, l, bk)];

const notes = new Map();
export function loadNoteText(book, file) {
  const url = book.base + "notes/" + file;
  if (!notes.has(url)) {
    notes.set(url, fetch(url, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error("note " + r.status); return r.text(); })
      .catch((e) => { notes.delete(url); throw e; }));
  }
  return notes.get(url);
}

/* ---------- search index (loaded on first use: all book.json files, about 280 KB) ---------- */
let indexP = null;
export function searchIndex() {
  if (!indexP) {
    indexP = ready().then(() => Promise.all(S.entries.filter((e) => e.kind === "book").map((e) => loadBook(e.id).then((bk) => {
      const items = [];
      bk.order.forEach((n) => LANGS.forEach((l) => {
        const v = pick(n, l, bk); if (!v) return;
        items.push({ lang: l, book: e, note: n.id, title: v.title, hay: (v.title + " " + (v.h1 || "") + " " + (v.aka || []).join(" ")).toLowerCase() });
      }));
      return items;
    }).catch(() => [])))).then((parts) => parts.flat());
  }
  return indexP;
}
