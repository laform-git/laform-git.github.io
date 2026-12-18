#!/usr/bin/env node
/* Citation links, build step + report.
   1. For every book, collects the reference entries that carry a link (PubMed, DOI, publisher page …) from all its notes
      and writes books/<id>/refs.json: { "<first author>|<year>": url, "<first>+<second author>|<year>": url }.
      The site uses it to turn "(Petersen & Shulman 2018)" into a link to that source (lib/cite.js).
   2. Counts the citations in parentheses that get a link, by kind, and lists the ones that do not.
   Run after adding or changing notes:   node scripts/citations.mjs            (writes refs.json, prints the report)
                                         node scripts/citations.mjs --check    (writes nothing; fails if a refs.json is out of date)
                                         node scripts/citations.mjs --verify   (also loads every distinct outside link once and reports failures)
                                         node scripts/citations.mjs --unlinked <book>   (lists that book's unlinked citations)
                                         node scripts/citations.mjs --searches (lists the citations that only get a search link)
                                         node scripts/citations.mjs --resolve  (looks up reference entries that have no link: Crossref for articles
                                           and books with a DOI, then Open Library for books; a match must agree on author, year and title.
                                           Results, found or not, are kept in data/resolved-refs.json so each entry is looked up once.) */
import fs from "node:fs";
import crypto from "node:crypto";
import { citationsIn, parenSpans, setCatechismMap, norm, mdCitations } from "../lib/cite.js";

const ROOT = new URL("../", import.meta.url);
const args = process.argv.slice(2);
const CHECK = args.includes("--check"), VERIFY = args.includes("--verify");
const RESOLVE = args.includes("--resolve");
const UNL = args.includes("--unlinked") ? args[args.indexOf("--unlinked") + 1] : null;
setCatechismMap(JSON.parse(fs.readFileSync(new URL("data/ccc.json", ROOT))));
const churchDocs = JSON.parse(fs.readFileSync(new URL("data/church-docs.json", ROOT))).docs;

/* ---------- reference entries → keys ---------- */
const URL_RE = /\]\((https?:\/\/[^)\s]+)\)|<(https?:\/\/[^>\s]+)>|(?<![(\[])(https?:\/\/[^\s)\]>]+)/g;
const INITIALS = /^[A-Z]{1,3}\.?$|^(?:[A-Z]\.){1,3}$/;
function entryKeys(line, inRefs) {
  const urls = [...line.matchAll(URL_RE)].map((m) => m[1] || m[2] || m[3]);
  if (!urls.length && !(inRefs && /^\s*(?:[-*+]|\d+[.)])\s/.test(line))) return null;
  const url = urls.find((u) => /pubmed|doi\.org|ncbi\.nlm|jstor|nature\.com|sciencedirect|wiley|springer|bmj|nejm|thelancet|jamanetwork|academic\.oup|cell\.com|plos/.test(u)) || urls[0];
  let text = line.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").replace(/^\s*\|\s*/, "").replace(/\*\*?|__?/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").trim();
  const year = (text.match(/\b((?:19|20)\d\d)[a-z]?\b/) || [])[1];
  if (!year || !/^[A-ZÀ-Þ]/.test(text)) return null;
  const head = text.split(/\s\(?(?:19|20)\d\d|\.\s/)[0]; /* the authors, roughly: up to the year or the first ". " */
  const people = head.split(/\s*(?:,|;|\s&\s|\sand\s|\sy\s)\s*/).map((p) => p.trim()).filter(Boolean);
  const surname = (p) => { const w = p.split(/\s+/).filter((x) => !INITIALS.test(x) && !/^et$|^al\.?$/.test(x)); return w.length ? w : null; };
  const keys = [], a = surname(people[0] || ""), b = people.length > 1 ? surname(people[1]) : null;
  if (!a) return null;
  /* "Van Cauter E" → vancauter and cauter; "Woods, Thomas E." → woods; an organisation → also its initials (ADA) */
  const firsts = new Set([norm(a.join("")), norm(a[a.length - 1]), norm(a[0])]);
  /* an organisation: also its initials and their first letters ("American Diabetes Association Professional Practice Committee" → adappc, ada) */
  if (a.length >= 2 && a.every((w) => /^[A-Z]/.test(w))) { const ini = norm(a.map((w) => w[0]).join("")); for (let i = 3; i <= ini.length; i++) firsts.add(ini.slice(0, i)); }
  const second = b ? norm(b[b.length - 1]) : "";
  for (const f of firsts) { if (!f) continue; keys.push(f + "|" + year); if (second) keys.push(f + "+" + second + "|" + year); }
  /* the title: in italics or quotes; else the sentence after "(2018). "; else the first real sentence after the authors */
  const title = ((text.match(/\*([^*]{8,})\*|"([^"]{8,})"|“([^”]{8,})”/) || []).slice(1).find(Boolean))
    || (text.match(/\(?(?:19|20)\d\d[a-z]?\)?\.\s+(.+?)(?:[.?!]\s|[.?!]?$)/) || [])[1]
    || text.split(/\.\s/).slice(1).find((x) => !/^\(?\d{4}/.test(x) && x.split(/\s+/).length >= 3) || "";
  return { keys, url: url || null, text: text.replace(URL_RE, "").replace(/\s*\[[^\]]*\]\s*$/, "").trim(), title: title.replace(/\*/g, "").trim(), year, first: [...firsts][0], people: people.length };
}

/* ---------- Markdown → the plain text the reader sees (close enough to count citations) ---------- */
const plain = (md) => md.replace(/^---\n[\s\S]*?\n---\n/, "").replace(/```[\s\S]*?```/g, "").replace(/`[^`]*`/g, "")
  .replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, (m, a, b) => b || a)
  .replace(/<a class="cite" data-kind="(\w+)"[^>]*>([\s\S]*?)<\/a>/g, (m, k, t) => { kinds[k] = (kinds[k] || 0) + 1; totalLinks++; return "⟦" + t + "⟧"; })
  .replace(/\[([^\]]*)\]\([^)]*\)/g, "⟦$1⟧") /* text already inside a link is left alone, as on the page */
  .replace(/\*\*?|__?/g, "").replace(/<[^>]+>/g, "");

/* ---------- looking up entries that have no link ---------- */
const UA = { "User-Agent": "StudyLibrary-citations/1.0 (static study-notes site)" };
const words = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3);
const covered = (title, text) => { const a = words(title), b = new Set(words(text)); return a.length ? a.filter((w) => b.has(w)).length / a.length : 0; };
async function getJSON(u) { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { headers: UA }); if (r.ok) return await r.json(); if (r.status === 404) return null; } catch {} await new Promise((r) => setTimeout(r, 1500 * (i + 1))); } return null; }
async function lookup(e) {
  const q = e.text.slice(0, 300);
  const cr = await getJSON("https://api.crossref.org/works?rows=3&select=DOI,title,issued,author,type&query.bibliographic=" + encodeURIComponent(q));
  for (const it of (cr && cr.message && cr.message.items) || []) {
    const t = (it.title || [])[0] || "", y = (((it.issued || {})["date-parts"] || [[]])[0] || [])[0];
    const fam = norm(((it.author || [])[0] || {}).family || "");
    if (!t || !y || Math.abs(y - +e.year) > 1) continue;
    if (e.people && fam && !e.keys.some((k) => k.startsWith(fam + "|") || k.startsWith(fam + "+"))) continue;
    if (covered(t, e.text) >= 0.8 && words(t).length >= 2 && (words(e.title).length < 3 || covered(e.title, t) >= 0.6 || norm(e.title).startsWith(norm(t)))) return { url: "https://doi.org/" + it.DOI, via: "crossref", title: t };
    /* the note often shortens the title: then the first author and the year must be exact and every title word of the note must be in the real title */
    if (fam && e.keys.some((k) => k === fam + "|" + e.year) && y === +e.year && words(e.title).length >= 3 && covered(e.title, t) >= 0.85) return { url: "https://doi.org/" + it.DOI, via: "crossref", title: t };
  }
  if (e.title && words(e.title).length >= 2) {
    const ol = await getJSON("https://openlibrary.org/search.json?limit=3&fields=key,title,first_publish_year,author_name&title=" + encodeURIComponent(e.title) + (e.first ? "&q=" + encodeURIComponent(e.title) : ""));
    for (const d of (ol && ol.docs) || []) {
      if (covered(d.title || "", e.title) < 0.8 || covered(e.title, d.title || "") < 0.8) continue;
      const names = (d.author_name || []).map((n) => norm(n.split(/\s+/).pop()));
      if (e.people && !names.some((n) => e.keys.some((k) => k.startsWith(n + "|") || k.startsWith(n + "+")))) continue;
      return { url: "https://openlibrary.org" + d.key, via: "openlibrary", title: d.title };
    }
  }
  return null;
}

const sites = JSON.parse(fs.readFileSync(new URL("sites.json", ROOT)));
const books = sites.map((s) => (s.path || "").match(/^books\/([^/]+)\/$/)).filter(Boolean).map((m) => m[1]).filter((id) => fs.existsSync(new URL("books/" + id + "/book.json", ROOT)));
const kinds = {}, unlinked = {}, outside = new Set(), searches = [];
const SECTIONS = JSON.parse(fs.readFileSync(new URL("data/sections.json", ROOT))).sections;
const sectionOf = Object.fromEntries(sites.map((x) => [((x.path || "").match(/^books\/([^/]+)\//) || [])[1], (SECTIONS.find((s) => s.match === x.section) || {}).id]));
const RESOLVED = new URL("data/resolved-refs.json", ROOT);
const resolved = fs.existsSync(RESOLVED) ? JSON.parse(fs.readFileSync(RESOLVED)).entries : {};
const hash = (t) => crypto.createHash("sha1").update(norm(t)).digest("hex").slice(0, 12);
const toResolve = new Map();

let stale = 0, totalLinks = 0;
const LOOKS = /\b[A-Z][\p{L}'’\-]+(?:\s(?:&|and|y)\s[A-Z][\p{L}'’\-]+|\set\.?\sal\.?)?,?\s(?:19|20)\d\d\b|\b\d{1,3}[:,]\d{1,3}\b|\b(?:CCC|CEC|CIC|Catechism|Catecismo)\s\d/u;

for (const id of books) {
  const base = new URL("books/" + id + "/", ROOT);
  const bk = JSON.parse(fs.readFileSync(new URL("book.json", base)));
  const notes = bk.sections.flatMap((s) => s.notes);
  const noteIds = new Set(notes.map((n) => n.id));
  /* 1. refs.json */
  const refs = {};
  const files = [];
  for (const n of notes) for (const l of ["en", "es"]) if (n[l] && n[l].file) { const f = new URL("notes/" + n[l].file, base); if (fs.existsSync(f)) files.push([n, l, fs.readFileSync(f, "utf8")]); }
  for (const [, , md] of files) {
    let inRefs = false;
    for (const line of md.split("\n")) {
      const h = line.match(/^#{2,4}\s+(.*)/);
      if (h) { inRefs = /^(?:\W*)(?:references|referencias|sources|fuentes|bibliograph|bibliograf|further reading|para leer|lecturas|key studies|estudios clave|citations|citas)/i.test(h[1]); continue; }
      const e = entryKeys(line, inRefs); if (!e) continue;
      let url = e.url;
      if (!url) { const r = resolved[hash(e.text)]; url = r && r.url; if (!r) toResolve.set(hash(e.text), e); }
      if (url) { for (const k of e.keys) if (!refs[k]) refs[k] = url; if (e.title && words(e.title).length >= 2 && !refs["t:" + norm(e.title)]) refs["t:" + norm(e.title)] = url; }
    }
  }
  const sorted = Object.fromEntries(Object.keys(refs).sort().map((k) => [k, refs[k]]));
  const file = new URL("refs.json", base), json = Object.keys(sorted).length ? JSON.stringify(sorted, null, 0).replace(/","/g, '",\n"') + "\n" : null;
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (json !== old) {
    if (CHECK) { console.log("out of date: books/" + id + "/refs.json"); stale++; }
    else if (json) fs.writeFileSync(file, json); else fs.rmSync(file);
  }
  /* 2. the report */
  for (const [n, l, md] of files) {
    const ctx = { lang: l, refs: sorted, noteIds, noteId: n.id, noteHref: (x) => "#" + l + "/" + x, search: sectionOf[id] === "health" ? "pubmed" : "scholar" };
    for (const para of plain(mdCitations(md, { ...ctx, churchDocs })).split(/\n/)) {
      for (const [a, b] of parenSpans(para)) {
        /* text already in a link is blanked out (same length), as the page skips links */
        const inner = para.slice(a, b).replace(/⟦[^⟧]*⟧/g, (m) => " ".repeat(m.length));
        const hits = citationsIn(inner, ctx);
        for (const h of hits) { kinds[h.kind] = (kinds[h.kind] || 0) + 1; totalLinks++; if (!h.internal && h.kind !== "search") outside.add(h.href); if (h.kind === "search") searches.push(id + " " + l + "/" + n.id + ": " + inner.slice(h.start, h.end)); }
        if (!hits.length && LOOKS.test(inner)) (unlinked[id] ||= []).push(l + "/" + n.id + ": (" + inner.slice(0, 110) + ")");
      }
    }
  }
}

console.log("Citation links per kind: " + Object.entries(kinds).map(([k, v]) => k + " " + v).join(" · ") + "  (total " + totalLinks + ", " + outside.size + " distinct outside addresses)");
const un = Object.entries(unlinked).sort((a, b) => b[1].length - a[1].length);
console.log("Citation-like parentheses with no link: " + un.reduce((s, [, v]) => s + v.length, 0) + (un.length ? " — " + un.map(([b, v]) => b + " " + v.length).join(", ") : ""));
if (UNL) for (const x of unlinked[UNL] || []) console.log("  " + x);
if (args.includes("--searches")) for (const x of searches) console.log("  search: " + x);

if (VERIFY) {
  /* Bible Gateway answers 200 for any passage, so it is checked by the rules above, not here */
  const list = [...outside].filter((u) => !u.includes("biblegateway.com")).map((u) => u.replace(/#.*$/, ""));
  const uniq = [...new Set(list)];
  let bad = 0, done = 0;
  const one = async (u) => {
    for (let i = 0; i < 2; i++) {
      try { const r = await fetch(u, { method: "GET", redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (compatible; StudyLibrary link check)" } }); if (r.ok) return; if (i) { bad++; console.log("  " + r.status + " " + u); } }
      catch (e) { if (i) { bad++; console.log("  ERR " + u + " " + e.message); } }
    }
  };
  const q = uniq.slice();
  await Promise.all(Array.from({ length: 6 }, async () => { while (q.length) { await one(q.shift()); done++; } }));
  console.log("Outside addresses loaded: " + done + ", failed: " + bad);
  if (bad) process.exitCode = 1;
}
if (CHECK && stale) { console.log(stale + " refs.json file(s) out of date: run node scripts/citations.mjs"); process.exitCode = 1; }

/* --resolve: look up the entries that had no link, keep the answers, then run again to rebuild refs.json */
if (RESOLVE && toResolve.size) {
  const list = [...toResolve.entries()];
  console.log("Looking up " + list.length + " reference entries without a link …");
  let found = 0, i = 0;
  const q = list.slice();
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (q.length) {
      const [h, e] = q.shift();
      const r = await lookup(e).catch(() => null);
      resolved[h] = r ? { entry: e.text.slice(0, 200), url: r.url, via: r.via, matched: r.title } : { entry: e.text.slice(0, 200), url: null };
      if (r) found++;
      if (++i % 50 === 0) console.log("  " + i + " / " + list.length + " (" + found + " found)");
    }
  }));
  const sortedRes = Object.fromEntries(Object.keys(resolved).sort().map((k) => [k, resolved[k]]));
  fs.writeFileSync(RESOLVED, JSON.stringify({ _doc: "Reference entries written without a link, looked up once by scripts/citations.mjs --resolve (Crossref, then Open Library). url null = no trustworthy match. Delete an entry to look it up again; fix a wrong one by putting the right url.", entries: sortedRes }, null, 1) + "\n");
  console.log("Found " + found + " of " + list.length + ". Rebuilding refs.json …");
  const { execFileSync } = await import("node:child_process");
  execFileSync(process.execPath, [new URL(import.meta.url).pathname], { stdio: "inherit" });
}
