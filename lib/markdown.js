/* Note rendering: Markdown → sanitised HTML, split into one block per <h2>.
   Kept exactly as the old viewer did it (so shared section links keep working):
   frontmatter removed · first "# " line removed (the page shows the title) · [[wiki links]] · marked (gfm, breaks) · split at <h2>.
   New: DOMPurify sanitising, media paths made absolute, tables wrapped for scrolling, outside links open in a new tab.
   Teaching blocks (any book; the Tech books use them most):
     ```prompt Label        a text to copy and paste into an app (shown with its label and a Copy button)
     > [!REMEMBER] Label    a callout box; kinds: REMEMBER, TIP, NOTE, WARNING, GOAL (the label is optional)
     - [ ] step             a checklist the reader can tick (kept on their device)
   and small HTML components with vx-* classes (boxes, steps, flows, tiles…), styled in lib/app.css. */
import { linkCitations, mdCitations } from "./cite.js";
import { addLegend } from "./legend.js";
const CITE_UI = { en: { open: "Open the source", search: "Search for this source" }, es: { open: "Abrir la fuente", search: "Buscar esta fuente" } };
const CALLOUT = { en: { remember: "Remember", tip: "Tip", note: "Note", warning: "Careful", goal: "What you'll have" }, es: { remember: "Recuerda", tip: "Consejo", note: "Nota", warning: "Cuidado", goal: "Lo que tendrás" } };
const escHtml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const MARKED = "https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js";
const PURIFY = "https://cdn.jsdelivr.net/npm/dompurify@3.2.4/dist/purify.min.js";
const MERMAID = "https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js";

const scripts = new Map();
function loadScript(src) {
  if (!scripts.has(src)) {
    scripts.set(src, new Promise((res, rej) => {
      const s = document.createElement("script");
      s.src = src; s.onload = res; s.onerror = () => { scripts.delete(src); rej(new Error("could not load " + src)); };
      document.head.appendChild(s);
    }));
  }
  return scripts.get(src);
}
export const ready = () => Promise.all([loadScript(MARKED), loadScript(PURIFY)]);

/* the section-address slug. DO NOT CHANGE: shared links (#lang/note/section) depend on it */
export function slug(s) {
  return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "s";
}

/* body = the note's Markdown; book = loaded book (idx, base); lang; returns an HTML string */
export function render(md, book, lang, noteId, sectionId) {
  md = md.replace(/^﻿/, "").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  md = md.replace(/^# .*\n/m, "");
  /* ```prompt Label … ``` → a <pre> kept as it is (a <pre> block may hold blank lines) */
  md = md.replace(/^```prompt[ \t]*(.*)\n([\s\S]*?)\n```[ \t]*$/gm, (m, label, text) =>
    '<pre class="vx-prompt" data-label="' + escHtml(label.trim()) + '">' + escHtml(text) + "</pre>");
  md = md.replace(/\[\[([^\]|#]+)(?:#([^\]|]*))?(?:\|([^\]]+))?\]\]/g, (m, target, heading, alias) => {
    const id = book.idx[lang] && book.idx[lang][book.norm(target)], label = alias || target;
    return id ? "[" + label + "](#" + lang + "/" + id + (heading ? "/" + slug(heading) : "") + ")" : label;
  });
  /* citations in parentheses → links to their sources (lib/cite.js): Church documents and books here, the rest after sanitising */
  const cite = { lang, refs: book.refs, churchDocs: book.churchDocs, noteIds: book.noteIds, noteId, noteHref: (id) => "#" + lang + "/" + id, search: sectionId === "health" ? "pubmed" : "scholar", ui: CITE_UI[lang] || CITE_UI.en };
  md = mdCitations(md, cite);
  const raw = window.marked.parse(md, { gfm: true, breaks: true });
  const clean = window.DOMPurify.sanitize(raw, { ADD_TAGS: ["video", "source"], ADD_ATTR: ["playsinline", "controls", "preload", "poster", "target"] });

  /* absolute media paths and safer links */
  const tpl = document.createElement("template");
  tpl.innerHTML = clean;
  tpl.content.querySelectorAll("img, video, source").forEach((el) => {
    ["src", "poster"].forEach((a) => { const v = el.getAttribute(a); if (v && !/^(https?:|data:|\/)/.test(v)) el.setAttribute(a, new URL(v, book.base).href); });
    if (el.tagName === "IMG") { el.loading = "lazy"; el.decoding = "async"; }
  });
  /* a video with no poster shows its first frame (Safari shows a black box otherwise); it never autoplays */
  tpl.content.querySelectorAll("video").forEach((v) => {
    v.setAttribute("controls", ""); v.setAttribute("playsinline", ""); v.removeAttribute("autoplay");
    if (!v.getAttribute("poster")) [v, ...v.querySelectorAll("source")].forEach((el) => { const src = el.getAttribute("src"); if (src && !src.includes("#")) el.setAttribute("src", src + "#t=0.1"); });
  });
  tpl.content.querySelectorAll("a[href]").forEach((a) => {
    const v = a.getAttribute("href");
    if (/^https?:/.test(v) && !v.startsWith(location.origin)) { a.target = "_blank"; a.rel = "noopener"; }
    else if (!/^(#|\/|mailto:)/.test(v)) a.setAttribute("href", new URL(v, book.base).href);
  });
  tpl.content.querySelectorAll("table").forEach((t) => { const w = document.createElement("div"); w.className = "tablewrap"; t.replaceWith(w); w.appendChild(t); });
  /* prompts: label above, the Copy button is added on the page (lib/views.js) */
  tpl.content.querySelectorAll("pre.vx-prompt").forEach((pre) => {
    const box = document.createElement("div"); box.className = "vx-promptbox";
    const label = pre.getAttribute("data-label"); pre.removeAttribute("data-label");
    if (label) { const p = document.createElement("p"); p.className = "vx-plabel"; p.textContent = label; box.appendChild(p); }
    pre.replaceWith(box); box.appendChild(pre);
  });
  /* callouts: > [!KIND] Label */
  tpl.content.querySelectorAll("blockquote").forEach((bq) => {
    const p = bq.querySelector(":scope > p:first-child"), first = p && p.firstChild;
    const m = first && first.nodeType === 3 && first.textContent.match(/^\s*\[!(\w+)\][ \t]*([^\n]*)\n?/);
    if (!m) return;
    const kind = m[1].toLowerCase();
    first.textContent = first.textContent.slice(m[0].length);
    if (!first.textContent.trim() && first.nextSibling && first.nextSibling.nodeName === "BR") first.nextSibling.remove();
    bq.className = "vx-callout vx-callout-" + kind;
    const label = document.createElement("p"); label.className = "vx-clabel"; label.textContent = m[2].trim() || (CALLOUT[lang] || CALLOUT.en)[kind] || m[1];
    bq.prepend(label);
    if (p && !p.textContent.trim()) p.remove();
  });
  /* checklists: - [ ] item */
  tpl.content.querySelectorAll("li > input[type=checkbox]:first-child").forEach((box) => {
    box.parentElement.classList.add("vx-task"); box.parentElement.parentElement.classList.add("vx-tasks");
  });
  /* citations in parentheses → links to their sources (lib/cite.js) */
  linkCitations(tpl.content, cite);
  /* the small key to the coloured labels (lib/legend.js) */
  addLegend(tpl.content, book.id, noteId, lang);
  const html = tpl.innerHTML;

  /* one block per <h2>, as before */
  const parts = html.split(/(?=<h2[\s>])/);
  let out = "";
  parts.forEach((p, i) => {
    p = p.replace(/<hr\s*\/?>\s*$/, "");
    if (!p.trim() || /^(\s*<hr\s*\/?>\s*)*$/.test(p)) return;
    if (i === 0 && !/^<h2/.test(p)) out += '<section class="card intro">' + p + "</section>";
    else out += '<section class="card c' + ((i - (/^<h2/.test(parts[0]) ? 0 : 1)) % 4) + '">' + p + "</section>";
  });
  return out;
}

/* Mermaid diagrams (```mermaid blocks): the library loads only on pages that have one */
export function diagrams(root) {
  const codes = root.querySelectorAll("pre > code.language-mermaid");
  if (!codes.length) return;
  codes.forEach((c) => { const d = document.createElement("div"); d.className = "mermaid"; d.textContent = c.textContent; c.parentNode.replaceWith(d); });
  loadScript(MERMAID).then(() => {
    const dark = document.documentElement.dataset.theme === "dark";
    window.mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "neutral", securityLevel: "strict", fontFamily: "inherit", flowchart: { useMaxWidth: true, htmlLabels: true } });
    return window.mermaid.run({ nodes: root.querySelectorAll(".mermaid") });
  }).catch(() => {});
}
