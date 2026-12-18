#!/usr/bin/env node
/* Builds data/church-docs.json: the vatican.va page (English and Spanish) of every Church document a note cites in italics,
   e.g. *Lumen Gentium* 16, *Evangelium Vitae*, (*Humani Generis*, 1950). The site turns those titles into links (lib/cite.js).
   It reads the Vatican's own index pages (popes since Leo XIII, the Second Vatican Council, the doctrine office),
   keeps only documents that the notes cite, and checks that each address loads.
   Run it when a note cites a Church document that is not linked yet:  node scripts/church-docs.mjs */
import fs from "node:fs";
import { norm } from "../lib/cite.js";

const ROOT = new URL("../", import.meta.url);
const V = "https://www.vatican.va";
const UA = { "User-Agent": "Mozilla/5.0 (compatible; StudyLibrary link builder)" };
const get = async (u) => { for (let i = 0; i < 3; i++) { try { const r = await fetch(u, { headers: UA }); if (r.ok) return await r.text(); if (r.status === 404) return ""; } catch {} await new Promise((r) => setTimeout(r, 1000)); } return ""; };
const ok = async (u) => { try { const r = await fetch(u, { headers: UA }); return r.ok; } catch { return false; } };

/* 1. italic titles in the notes */
const sites = JSON.parse(fs.readFileSync(new URL("sites.json", ROOT)));
const cited = new Map(); /* norm(title) → title as written */
for (const s of sites) {
  const m = (s.path || "").match(/^books\/([^/]+)\/$/); if (!m) continue;
  for (const l of ["en", "es"]) {
    const dir = new URL("books/" + m[1] + "/notes/" + l + "/", ROOT);
    if (!fs.existsSync(dir)) continue;
    for (const f of fs.readdirSync(dir)) for (const x of fs.readFileSync(new URL(f, dir), "utf8").matchAll(/\*([A-Z][a-zà-ÿ'’]+(?:\s[A-Za-zà-ÿ'’]+){0,4})\*/g)) cited.set(norm(x[1]), x[1]);
  }
}

/* 2. the Vatican's documents: address → the words of its name */
const POPES = ["leo-xiii", "pius-x", "benedict-xv", "pius-xi", "pius-xii", "john-xxiii", "paul-vi", "john-paul-i", "john-paul-ii", "benedict-xvi", "francesco", "leo-xiv"];
const TYPES = ["encyclicals", "apost_exhortations", "apost_letters", "apost_constitutions", "motu_proprio", "bulls", "letters"];
const docs = new Map(); /* slug words → { en, es } */
const addDoc = (href, base) => {
  const u = new URL(href, base).href.replace(/#.*$/, "");
  const m = u.match(/_(?:\d{8})_([a-z0-9-]+?)(?:_(en|sp|es))?\.html?$/); if (!m) return;
  const lang = /\/es\/|_sp\.htm|_es\.htm/.test(u) ? "es" : /\/en\/|_en\.htm/.test(u) ? "en" : null; if (!lang) return;
  const d = docs.get(m[1]) || {}; d[lang] ||= u; docs.set(m[1], d);
};
const hrefs = (html) => [...html.matchAll(/href="([^"]+?\.html?)"/g)].map((m) => m[1]);
for (const pope of POPES) for (const type of TYPES) {
  const index = V + "/content/" + pope + "/en/" + type + ".index.html";
  const html = await get(index); if (!html) continue;
  const pages = [html];
  for (const h of new Set(hrefs(html).filter((h) => h.includes("/" + type + "/") && /\/\d{4}\.index\.html$/.test(h)))) pages.push(await get(new URL(h, V).href));
  for (const p of pages) for (const h of hrefs(p)) if (h.includes("/documents/")) addDoc(h, index);
}
for (const index of [V + "/archive/hist_councils/ii_vatican_council/index.htm", V + "/archive/hist_councils/ii_vatican_council/index_sp.htm", V + "/roman_curia/congregations/cfaith/doc_doc_index.htm", V + "/roman_curia/congregations/cfaith/doc_doc_index_sp.htm"])
  for (const h of hrefs(await get(index))) addDoc(h, index);
console.log("Vatican documents found: " + docs.size + "; italic titles in the notes: " + cited.size);

/* 3. match: each word of the address is the start of the same word of the title ("eccl-de-euch" = Ecclesia de Eucharistia) */
const words = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/['’]/g, "").split(/[^a-z0-9]+/).filter(Boolean);
const out = {};
/* italic words that happen to match a document's address but mean something else in the notes (a book, a saint, a charity) */
const SKIP = new Set(["escatologia", "juandelacruz", "caritasinternationalis"]);
for (const [key, title] of cited) {
  const tw = words(title);
  if (SKIP.has(key) || tw.length < 2) continue;
  for (const [slug, d] of docs) {
    const sw = slug.split("-");
    if (sw.length !== tw.length || !sw.every((w, i) => tw[i].startsWith(w)) || sw.join("").length < 6) continue;
    const en = d.en || (d.es && d.es.replace("/es/", "/en/").replace(/_sp\.htm/, "_en.htm"));
    const es = d.es || (d.en && d.en.replace("/en/", "/es/").replace(/_en\.htm/, "_sp.htm"));
    const entry = {};
    if (en && (await ok(en))) entry.en = en;
    if (es && (await ok(es))) entry.es = es;
    if (entry.en || entry.es) { out[key] = { title, ...entry }; break; }
  }
}
const sorted = Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]]));
fs.writeFileSync(new URL("data/church-docs.json", ROOT), JSON.stringify({ _doc: "Church documents cited in the notes (italic title) → their vatican.va page. Built by scripts/church-docs.mjs; add a missing one by hand if needed.", docs: sorted }, null, 1) + "\n");
console.log("Linked documents: " + Object.keys(sorted).length + " — " + Object.values(sorted).map((d) => d.title).join(", "));
