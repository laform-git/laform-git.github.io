#!/usr/bin/env node
/* Checks every photo in data/images.json at the sizes the app uses: HTTP 200 and content-type image/*.
   Also checks that every live section and entry in sites.json has a photo. Usage: node scripts/check-images.mjs */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (f) => JSON.parse(fs.readFileSync(path.join(root, f), "utf8"));
const imgs = read("data/images.json").images, secs = read("data/sections.json"), sites = read("sites.json");
const SIZES = [[640, 400], [1600, 640], [1200, 750], [800, 1000], [1600, 420]];
const src = (i, w, h) => i.source === "unsplash" ? i.url.split("?")[0] + `?w=${w}&h=${h}&fit=crop&crop=entropy&q=70&auto=format` : i.url;

const problems = [];
const byKey = new Map(imgs.map((i) => [i.key, i]));
for (const i of imgs) for (const f of ["key", "source", "url", "alt", "credit", "license", "sourcePage"]) if (!i[f]) problems.push(`${i.key || "?"}: missing ${f}`);
for (const i of imgs) if (!i.alt || !i.alt.en || !i.alt.es) problems.push(`${i.key}: alt text needs en and es`);
const live = sites.filter((s) => s.status !== "Pulled");
const used = new Set(live.map((s) => s.section));
for (const s of secs.sections) if (used.has(s.match) && !byKey.has(s.image)) problems.push(`section ${s.id}: no photo (${s.image})`);
for (const s of live) {
  const id = /^https?:/.test(s.path) ? "noemi/" + s.path.replace(/^https?:\/\/[^/]+\/noemi\//, "").replace(/\/$/, "").replace(/\.html$/, "") : s.path.replace(/^books\//, "").replace(/\/$/, "");
  if (!byKey.has("book/" + id)) problems.push(`entry ${id}: no photo (book/${id})`);
}

/* a book's own logo (source "local"): the file must be in the repo */
for (const i of imgs.filter((x) => x.source === "local")) if (!/\.(png|jpe?g|webp|svg)$/i.test(i.url) || !fs.existsSync(path.join(root, i.url))) problems.push(`${i.key}: local file missing (${i.url})`);
const jobs = imgs.filter((i) => i.source !== "local").flatMap((i) => SIZES.map(([w, h]) => ({ key: i.key, url: src(i, w, h), size: `${w}x${h}` })));
let ok = 0, n = 0;
async function worker() {
  while (jobs.length) {
    const j = jobs.shift();
    try {
      const r = await fetch(j.url, { method: "GET", headers: { Range: "bytes=0-0" } });
      const ct = r.headers.get("content-type") || "";
      if ((r.status === 200 || r.status === 206) && ct.startsWith("image/")) ok++; else problems.push(`${j.key} ${j.size}: HTTP ${r.status} ${ct}`);
    } catch (e) { problems.push(`${j.key} ${j.size}: ${e.message}`); }
    n++;
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
console.log(`${imgs.length} photos (${imgs.filter((i) => i.source === "local").length} local), ${n} sized URLs checked: ${ok} OK`);
if (problems.length) { console.log("PROBLEMS:\n  " + problems.join("\n  ")); process.exit(1); }
console.log("All photos load and every section and entry has one.");
