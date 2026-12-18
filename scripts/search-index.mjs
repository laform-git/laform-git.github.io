#!/usr/bin/env node
/* Full-text search index, one file per language: data/search-en.json and data/search-es.json.
   Each note is cut at its "## " headings (the same blocks the page shows); each block keeps its address
   (the "#<lang>/<note>/<heading>" anchor the page gives that heading), its heading and its plain text.
   lib/search.js loads the file for the current language when a search box gets focus.
   A note with no Spanish file is indexed in Spanish from its English text, and a Spanish-only note in English from its Spanish text (the page shows them that way too).

   node scripts/search-index.mjs --all                                   build or rebuild both files (run it the first time)
   node scripts/search-index.mjs books/<book>/notes/<lang>/<note>.md     re-index only that note (also after deleting it:
                                                                          a note no longer in book.json, or whose file is gone, is removed)
   File layout: {"lang":"en","notes":{"<book>/<note>":{"t":title,"k":"h1 + aka","f":"en/<note>.md","s":[[anchor,heading,text],…]},…}}
   one note per line, so a change shows up as a small diff. */
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const LANGS = ["en", "es"];
const out = (l) => path.join(ROOT, "data", "search-" + l + ".json");

/* the same slug() as lib/markdown.js (heading addresses depend on it) */
function slug(s) {
  return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "s";
}

const ENT = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–", hellip: "…", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”" };
const entities = (s) => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) =>
  e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e.toLowerCase()] ?? m);

/* inline Markdown → the text the page shows (what h2.textContent gives in the browser) */
function inline(s, keepUrls) {
  return entities(s
    .replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (m, t, a) => a || t)   /* [[Title#Heading|shown]] */
    .replace(/!\[[^\]]*\]\((?:[^()]|\([^)]*\))*\)/g, "")                                /* images show no text */
    .replace(/\[([^\]]*)\]\((?:[^()]|\([^)]*\))*\)/g, "$1")                             /* [text](url) */
    .replace(/\[([^\]]+)\]\[[^\]]*\]/g, "$1")                                           /* [text][ref] */
    .replace(/<(https?:\/\/[^>\s]+)>/g, keepUrls ? "$1" : "")                           /* <https://…> */
    .replace(/<!--[\s\S]*?-->/g, "").replace(/<\/?[a-z][^>]*>/gi, "")                   /* HTML */
    .replace(/`+([^`]*)`+/g, "$1")
    .replace(/\\([\\`*_{}\[\]()#+\-.!|~<>])/g, "$1")
    .replace(/(\*\*|__|\*|~~)(?=\S)|(?<=\S)(\*\*|__|\*|~~)/g, "")
    .replace(/(^|[\s(])_+(?=\S)|(?<=\S)_+(?=$|[\s).,;:!?])/g, "$1"));
}

/* body text of one block: plain words, no URLs, tables and lists flattened */
function plain(lines) {
  const keep = [];
  let fence = null;
  for (const ln of lines) {
    const f = ln.match(/^\s*(```+|~~~+)\s*([\w-]*)/);
    if (f) { if (!fence) fence = { mark: f[1][0], skip: f[2] === "mermaid" }; else if (ln.trim()[0] === fence.mark) fence = null; continue; }
    if (fence) { if (!fence.skip) keep.push(ln); continue; }
    if (/^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(ln)) continue; /* table rule */
    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(ln)) continue;                         /* --- */
    keep.push(ln.replace(/^\s*(>\s*)+/, "").replace(/^\s*#{1,6}\s+/, "").replace(/^\s*([-*+]|\d+[.)])\s+(\[[ xX]\]\s+)?/, "").replace(/\|/g, " "));
  }
  return inline(keep.join("\n").replace(/\[!\w+\]/g, ""), false).replace(/https?:\/\/\S+/g, "").replace(/\s+/g, " ").trim();
}

/* one note → [[anchor, heading, text], …]; the first block (before any "## ") has no anchor */
function blocks(md) {
  md = md.replace(/^﻿/, "").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").replace(/^# .*\n/m, "");
  const out = [], used = {};
  let cur = { anchor: "", heading: "", lines: [] }, fence = false;
  const push = () => { const text = plain(cur.lines); if (cur.heading || text) out.push([cur.anchor, cur.heading, text]); };
  for (const ln of md.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(ln)) fence = !fence;
    const h = !fence && ln.match(/^ {0,3}##[ \t]+(.+?)(?:[ \t]+#+)?[ \t]*$/);
    if (h) {
      push();
      const heading = inline(h[1], true).replace(/\s+/g, " ").trim(), id = slug(heading);
      let k = id, j = 2;
      while (used[k]) k = id + "-" + j++;
      used[k] = 1;
      cur = { anchor: k, heading, lines: [] };
    } else cur.lines.push(ln);
  }
  push();
  return out;
}

/* ---------- books, in the site's order ---------- */
const sites = JSON.parse(fs.readFileSync(path.join(ROOT, "sites.json"), "utf8"));
const bookIds = sites.map((e) => (e.path || "").match(/^books\/([^/]+)\/$/)).filter(Boolean).map((m) => m[1])
  .filter((id) => fs.existsSync(path.join(ROOT, "books", id, "book.json")));
const bookJson = new Map(bookIds.map((id) => [id, JSON.parse(fs.readFileSync(path.join(ROOT, "books", id, "book.json"), "utf8"))]));
const notesOf = (id) => bookJson.get(id).sections.flatMap((s) => s.notes);
const ORDER = new Map();
bookIds.forEach((id) => notesOf(id).forEach((n) => ORDER.set(id + "/" + n.id, ORDER.size)));

/* the entry for one note in one language, or null (no text in that language or the file is missing) */
function entry(book, n, l) {
  const v = n[l] || n.en || n.es; if (!v || !v.file) return null;
  const file = path.join(ROOT, "books", book, "notes", v.file);
  if (!fs.existsSync(file)) return null;
  const k = [...new Set([v.h1, ...(v.aka || [])])].filter((x) => x && x !== v.title).join(" · ");
  return { t: v.title, ...(k ? { k } : {}), f: v.file, s: blocks(fs.readFileSync(file, "utf8")) };
}

function write(l, notes) {
  const keys = Object.keys(notes).sort((a, b) => (ORDER.get(a) ?? 1e9) - (ORDER.get(b) ?? 1e9));
  const body = keys.map((k) => JSON.stringify(k) + ":" + JSON.stringify(notes[k])).join(",\n");
  fs.writeFileSync(out(l), '{"lang":' + JSON.stringify(l) + ',"notes":{\n' + body + "\n}}\n");
  const size = fs.statSync(out(l)).size;
  console.log("data/search-" + l + ".json: " + keys.length + " notes, " + keys.reduce((a, k) => a + notes[k].s.length, 0) + " blocks, " + (size / 1024 / 1024).toFixed(2) + " MB");
}

const args = process.argv.slice(2);
if (args.includes("--all")) {
  for (const l of LANGS) {
    const notes = {};
    for (const id of bookIds) for (const n of notesOf(id)) { const e = entry(id, n, l); if (e) notes[id + "/" + n.id] = e; }
    write(l, notes);
  }
} else if (args.length === 1) {
  const rel = path.relative(ROOT, path.resolve(args[0])).split(path.sep).join("/");
  const m = rel.match(/^books\/([^/]+)\/notes\/(.+\.md)$/);
  if (!m) { console.error("Give a note file: books/<book>/notes/<lang>/<note>.md (or --all)"); process.exit(1); }
  const [, book, file] = m;
  if (!LANGS.every((l) => fs.existsSync(out(l)))) { console.error("No index yet: run  node scripts/search-index.mjs --all  first"); process.exit(1); }
  const notes = bookJson.has(book) ? notesOf(book) : [];
  for (const l of LANGS) {
    const idx = JSON.parse(fs.readFileSync(out(l), "utf8")).notes;
    /* the notes this file belongs to: in book.json now, or in the index from before (renamed or deleted) */
    const ids = new Set([...notes.filter((n) => { const v = n[l] || n.en || n.es; return v && v.file === file; }).map((n) => n.id),
      ...Object.keys(idx).filter((k) => k.startsWith(book + "/") && idx[k].f === file).map((k) => k.slice(book.length + 1))]);
    let changed = [];
    for (const id of ids) {
      const n = notes.find((x) => x.id === id), e = n && entry(book, n, l), k = book + "/" + id;
      if (e) { idx[k] = e; changed.push("updated " + k); } else if (idx[k]) { delete idx[k]; changed.push("removed " + k); }
    }
    if (changed.length) { console.log(l + ": " + changed.join(", ")); write(l, idx); } else console.log(l + ": nothing to change");
  }
} else {
  console.error("Usage:\n  node scripts/search-index.mjs --all\n  node scripts/search-index.mjs books/<book>/notes/<lang>/<note>.md");
  process.exit(1);
}
