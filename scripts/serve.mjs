#!/usr/bin/env node
/* Local preview server:  node scripts/serve.mjs  [port, default 8765]  → http://127.0.0.1:8765/
   On the local network too (to test on a phone):  node scripts/serve.mjs --lan  → http://<this Mac's IP>:8765/
   Use this, not "python3 -m http.server": Python's server ignores byte-range requests, and Safari will not play
   a video without them (it shows a crossed-out play button). GitHub Pages supports ranges, so the live site is fine. */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(new URL("..", import.meta.url).pathname);
const LAN = process.argv.includes("--lan");
const PORT = +process.argv.slice(2).find((a) => /^\d+$/.test(a)) || 8765;
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".md": "text/markdown; charset=utf-8", ".txt": "text/plain; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png",
  ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".ico": "image/x-icon", ".mp4": "video/mp4", ".webm": "video/webm",
  ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".pdf": "application/pdf", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2" };

/* /noemi/… is the separate laform-git/noemi repo: served from its clone next to this one (or NOEMI_DIR), as on GitHub Pages. */
const NOEMI = process.env.NOEMI_DIR || path.resolve(ROOT, "..", "noemi");

http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  let base = ROOT, rel = p;
  if ((p === "/noemi" || p.startsWith("/noemi/")) && fs.existsSync(NOEMI)) { base = NOEMI; rel = p.slice(6) || "/"; }
  let file = path.join(base, rel);
  if (!file.startsWith(base)) { res.writeHead(403).end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!p.endsWith("/")) { res.writeHead(301, { Location: p + "/" }).end(); return; }
    file = path.join(file, "index.html");
  }
  if (!fs.existsSync(file)) { res.writeHead(404, { "Content-Type": "text/plain" }).end("404 " + p); log(404); return; }
  const size = fs.statSync(file).size, type = TYPES[path.extname(file).toLowerCase()] || "application/octet-stream";
  const head = { "Content-Type": type, "Accept-Ranges": "bytes", "Cache-Control": "no-cache" };
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || "");
  if (m) {
    let start = m[1] === "" ? size - +m[2] : +m[1], end = m[1] !== "" && m[2] !== "" ? +m[2] : size - 1;
    end = Math.min(end, size - 1);
    if (start > end || start < 0) { res.writeHead(416, { "Content-Range": "bytes */" + size }).end(); log(416); return; }
    res.writeHead(206, { ...head, "Content-Range": "bytes " + start + "-" + end + "/" + size, "Content-Length": end - start + 1 });
    if (req.method === "HEAD") { res.end(); return; }
    fs.createReadStream(file, { start, end }).pipe(res); log(206); return;
  }
  res.writeHead(200, { ...head, "Content-Length": size });
  if (req.method === "HEAD") { res.end(); log(200); return; }
  fs.createReadStream(file).pipe(res); log(200);
  function log(code) { if (process.env.QUIET !== "1") console.log(code + " " + req.method + " " + p + (req.headers.range ? " " + req.headers.range : "")); }
}).listen(PORT, LAN ? "0.0.0.0" : "127.0.0.1", async () => {
  console.log("Study Library: http://127.0.0.1:" + PORT + "/  (Ctrl+C to stop)");
  if (LAN) {
    const os = await import("node:os");
    for (const list of Object.values(os.networkInterfaces())) for (const a of list || []) if (a.family === "IPv4" && !a.internal) console.log("  on the network: http://" + a.address + ":" + PORT + "/");
  }
});
