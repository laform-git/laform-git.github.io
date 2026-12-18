#!/usr/bin/env node
/* Builds data/ccc.json: which vatican.va page holds each paragraph of the Catechism of the Catholic Church,
   in English (vatican.va/archive/ENG0015/) and Spanish (vatican.va/archive/catechism_sp/).
   The site turns "(CCC 1084)", "(CEC 1324)", "(Catecismo 2558)" into links to the right page with it.
   Run once (the Catechism does not change):  node scripts/ccc-map.mjs */
import fs from "node:fs";

const UA = { "User-Agent": "Mozilla/5.0 (compatible; StudyLibrary link builder)" };
const EDITIONS = {
  en: { base: "https://www.vatican.va/archive/ENG0015/", index: "_INDEX.HTM", page: /href="?(__P[0-9A-Z]+\.HTM)/gi, para: /<p[^>]*>\s*(?:<[^>]+>\s*)*(\d{1,4})\b(?!\s*(?:A\.?D|B\.?C))/g },
  es: { base: "https://www.vatican.va/archive/catechism_sp/", index: "index_sp.html", page: /href="([a-z0-9]+_sp\.html)/gi, para: /<b>\s*(\d{1,4})\s*<\/b>/g }
};
const get = async (url) => { for (let i = 0; i < 3; i++) { try { const r = await fetch(url, { headers: UA }); if (r.ok) return Buffer.from(await r.arrayBuffer()).toString("latin1"); } catch {} await new Promise((r) => setTimeout(r, 800)); } throw new Error("could not load " + url); };

const out = { _doc: "Catechism paragraph -> vatican.va page. Each list is [firstParagraph, page] sorted; a paragraph is on the page of the last entry whose firstParagraph <= it. Built by scripts/ccc-map.mjs.", en: { base: EDITIONS.en.base, pages: [] }, es: { base: EDITIONS.es.base, pages: [] } };
for (const [lang, ed] of Object.entries(EDITIONS)) {
  const index = await get(ed.base + ed.index);
  const pages = [...new Set([...index.matchAll(ed.page)].map((m) => m[1]))];
  const seen = new Map();
  for (const p of pages) {
    const html = await get(ed.base + p);
    for (const m of html.matchAll(ed.para)) { const n = +m[1]; if (n >= 1 && n <= 2865 && !seen.has(n)) seen.set(n, p); }
  }
  /* stray numbers (footnotes, dates) would put a paragraph on the wrong page: keep the longest run where
     paragraph order and page order agree (longest non-decreasing subsequence of page positions) */
  const order = new Map(pages.map((p, i) => [p, i]));
  const all = [...seen.keys()].sort((a, b) => a - b), pos = all.map((n) => order.get(seen.get(n)));
  const tails = [], tailIdx = [], prev = new Array(all.length).fill(-1);
  pos.forEach((v, i) => {
    let lo = 0, hi = tails.length; while (lo < hi) { const m = (lo + hi) >> 1; if (tails[m] <= v) lo = m + 1; else hi = m; }
    tails[lo] = v; tailIdx[lo] = i; prev[i] = lo ? tailIdx[lo - 1] : -1;
  });
  const keep = []; for (let i = tailIdx[tails.length - 1]; i >= 0; i = prev[i]) keep.unshift(all[i]);
  const nums = keep;
  let last = null;
  for (const n of nums) { const p = seen.get(n); if (p !== last) { out[lang].pages.push([n, p]); last = p; } }
  console.log(lang + ": " + pages.length + " pages, " + (all.length - nums.length) + " stray numbers dropped, " + nums.length + " of 2865 paragraphs found, " + out[lang].pages.length + " runs");
}
fs.writeFileSync(new URL("../data/ccc.json", import.meta.url), JSON.stringify(out) + "\n");
