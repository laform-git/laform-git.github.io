#!/usr/bin/env node
/* Writes the app shell: index.html (library) and books/<id>/index.html for every booklet in sites.json
   (or <page>/index.html when the entry has a "page", e.g. Noemi's noemi/index.html).
   All shells are identical except <title> and <meta description> (link previews read them without running JS).
   Run after adding a booklet:  node scripts/stubs.mjs        Check only (exit 1 if a shell drifted):  node scripts/stubs.mjs --check */
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const check = process.argv.includes("--check");
const sites = JSON.parse(fs.readFileSync(path.join(root, "sites.json"), "utf8"));
const V = "20261217";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function shell(title, description) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#f6f5f2">
<link rel="icon" href="/lib/icon.svg" type="image/svg+xml">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://images.unsplash.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Literata:ital,opsz,wght@0,7..72,400;0,7..72,600;1,7..72,400&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/lib/app.css?v=${V}">
<script>/* theme, language and text size before the first paint (no flash) */
(function(){var d=document.documentElement,s=null,l=null,f=null;try{s=localStorage.getItem("skin");l=localStorage.getItem("lang");f=parseFloat(localStorage.getItem("fs"))}catch(e){}
d.dataset.theme=(s?s==="thingsdark":matchMedia("(prefers-color-scheme: dark)").matches)?"dark":"light";
var h=location.hash.slice(1,3);d.lang=(h==="es"||h==="en")?h:(l==="es"?"es":"en");if(f)d.style.setProperty("--fs",f)})();</script>
<script type="module" src="/lib/app.js?v=${V}"></script>
</head>
<body>
<div id="app"><noscript><p style="padding:24px;font-family:system-ui">This library needs JavaScript. / Esta biblioteca necesita JavaScript.</p></noscript></div>
</body>
</html>
`;
}

const pages = [{ file: "index.html", title: "Study Library", description: "Study notes in English and Spanish: faith, health, ideas and technology." }];
for (const s of sites) {
  if (s.status === "Pulled" || /^https?:/.test(s.path) || s.kind === "site") continue;
  const dir = path.join(root, s.path);
  if (!fs.existsSync(path.join(dir, "book.json"))) continue;
  const B = JSON.parse(fs.readFileSync(path.join(dir, "book.json"), "utf8"));
  const title = typeof B.title === "string" ? B.title : B.title.en;
  pages.push({ file: path.join(s.page || s.path, "index.html"), title, description: s.description || s.blurb || title });
}
let bad = 0;
for (const p of pages) {
  const want = shell(p.title, p.description), f = path.join(root, p.file);
  const have = fs.existsSync(f) ? fs.readFileSync(f, "utf8") : "";
  if (have === want) continue;
  if (check) { console.error("out of date: " + p.file); bad++; } else { fs.writeFileSync(f, want); console.log("wrote " + p.file); }
}
if (check) { console.log(bad ? bad + " shell(s) out of date" : pages.length + " shells up to date"); process.exit(bad ? 1 : 0); }
