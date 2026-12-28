/* Reading tools on note pages: Listen (text to speech; the word being spoken is shown in bold), text size and Autoscroll.
   Saved choices use the same keys as the old reader: "fs" (text size) and "voice". */
import { ui, getLang } from "./i18n.js";

const SIZES = [0.85, 1, 1.15, 1.3, 1.5, 1.75];
const MARKS = /[✅🟢🟡🟠🔴❌⚠🕯⭐🎯🎬🚶🧎🧍🪑]/gu;
let size = 1;
try { const v = parseFloat(localStorage.getItem("fs")); if (SIZES.includes(v)) size = v; } catch (e) {}

export function applySize() { document.documentElement.style.setProperty("--fs", size); }
applySize();

export function stepSize(d) {
  const i = Math.max(0, Math.min(SIZES.length - 1, SIZES.indexOf(size) + d));
  size = SIZES[i]; applySize();
  try { localStorage.setItem("fs", String(size)); } catch (e) {}
}

/* ---------- Listen ---------- */
const ss = window.speechSynthesis;
let playing = false, queue = [], pos = 0, cur = null, btn = null;
export const canSpeak = () => !!(ss && window.SpeechSynthesisUtterance);

function voiceFor(lang) {
  const vs = ss.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith(lang));
  let saved = "";
  try { saved = localStorage.getItem("voice") || ""; } catch (e) {}
  const pick = vs.find((v) => v.voiceURI === saved);
  if (pick) return pick;
  const rank = (v) => { const x = v.name + " " + v.voiceURI; return /Premium/i.test(x) ? 0 : /Enhanced|Natural|Neural|Online/i.test(x) ? 1 : /Google/i.test(x) ? 2 : 3; };
  return vs.sort((a, b) => rank(a) - rank(b))[0] || null;
}
function mark(el) {
  clearWord();
  if (cur) cur.classList.remove("reading", "reading-all");
  cur = el;
  if (el) { el.classList.add("reading"); el.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
}

/* What is spoken is built from the block's own text nodes, so a position in the spoken text points to a place on the page.
   Emoji labels are replaced by spaces of the same length (not read aloud, positions unchanged). */
const BLOCK = "p, li, h1, h2, h3, h4, td, th, blockquote, div, section";
function speechOf(el) {
  const map = [];
  let text = "", prev = null;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const p = n.parentElement;
      if (p.closest("button, svg, .mermaid, .shr")) return NodeFilter.FILTER_REJECT;
      if (el.tagName === "LI" && p.closest("li") !== el) return NodeFilter.FILTER_REJECT; /* a nested list item is read on its own */
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  let n;
  while ((n = walker.nextNode())) {
    /* a space between pieces of text in different blocks or after a line break, so words do not run together */
    if (prev && (prev.parentElement.closest(BLOCK) !== n.parentElement.closest(BLOCK) || (n.previousSibling && n.previousSibling.nodeName === "BR"))) text += " ";
    map.push({ node: n, start: text.length, len: n.data.length });
    text += n.data.replace(MARKS, (m) => " ".repeat(m.length)).replace(/\s/g, " ");
    prev = n;
  }
  return { text, map };
}
/* the word being spoken: its text is split out into a bold span, and put back exactly as it was afterwards */
let word = null; /* { node, span, rest } */
function clearWord() {
  if (!word) return;
  const { node, span, rest } = word;
  node.data = node.data + span.textContent + (rest ? rest.data : "");
  span.remove(); if (rest) rest.remove();
  word = null;
}
function boldWord(map, at, len) {
  clearWord();
  const e = map.find((x) => at >= x.start && at < x.start + x.len); if (!e) return;
  const off = at - e.start, full = e.node.data, end = Math.min(full.length, off + len);
  if (end <= off || !full.slice(off, end).trim()) return;
  const span = document.createElement("span");
  span.className = "spoken"; span.textContent = full.slice(off, end);
  const rest = end < full.length ? document.createTextNode(full.slice(end)) : null;
  e.node.data = full.slice(0, off);
  e.node.after(span); if (rest) span.after(rest);
  word = { node: e.node, span, rest };
}
function label() {
  if (!btn) return;
  btn.classList.toggle("on", playing);
  btn.querySelector("span").textContent = playing ? ui("stop") : ui("listen");
  btn.setAttribute("aria-pressed", String(playing));
}
export function stop() {
  playing = false; queue = []; mark(null);
  if (ss && (ss.speaking || ss.pending)) ss.cancel();
  label();
}
function next() {
  if (!playing) return;
  if (pos >= queue.length) { stop(); return; }
  const it = queue[pos++], lang = getLang(), sp = speechOf(it.el), u = new SpeechSynthesisUtterance(sp.text), v = voiceFor(lang);
  if (v) u.voice = v;
  u.lang = v ? v.lang : lang === "es" ? "es-MX" : "en-US";
  let words = false, fallback = 0;
  u.onstart = () => { fallback = setTimeout(() => { if (!words && cur === it.el) it.el.classList.add("reading-all"); }, 900); };
  /* most voices say which word they are on; voices that do not: the whole block being read is bold instead */
  u.onboundary = (e) => {
    if (e.name && e.name !== "word") return;
    words = true; it.el.classList.remove("reading-all");
    const len = e.charLength || ((sp.text.slice(e.charIndex).match(/^\S+/) || [""])[0].length);
    boldWord(sp.map, e.charIndex, len);
  };
  const done = () => { clearTimeout(fallback); clearWord(); it.el.classList.remove("reading-all"); };
  u.onend = () => { done(); next(); };
  u.onerror = (e) => { done(); if (e.error !== "interrupted" && e.error !== "canceled") next(); };
  mark(it.el);
  ss.speak(u);
}
/* the text parts of the teaching components (lib/markdown.js, lib/app.css); none of them holds a p or li */
const VX = ".vx-step > div > b, .vx-steps > div > span:not(.vx-n), .vx-tile, .vx-hub, .vx-log, .vx-frame > b, .vx-chip, .vx-col, .vx-flab, .vx-folder > b, pre.vx-prompt, summary, .vx-imp > b, .vx-meta, .vx-barl";
export function bindListen(button, root) {
  btn = button; label();
  button.addEventListener("click", () => {
    if (playing) { stop(); return; }
    /* each block once: a paragraph inside a list item is read by that list item; a nested list item is read on its own */
    queue = [...root.querySelectorAll("h1, h2, h3, h4, p, li, td, th, blockquote > p, " + VX)]
      .filter((el) => !el.closest(".mermaid, .labelbox") && (el.tagName === "LI" || !el.parentElement.closest("li")))
      .filter((el) => speechOf(el).text.trim())
      .map((el) => ({ el }));
    if (!queue.length) return;
    if (ss.speaking || ss.pending) ss.cancel();
    playing = true; pos = 0; label(); next();
  });
}
window.addEventListener("pagehide", stop);

/* ---------- Autoscroll ---------- */
/* The page scrolls by itself at a steady reading speed. A small bar at the bottom of the screen has Slower, Faster
   and Stop, so it stays in reach while the page moves (also on a phone). Scrolling or touching the page yourself
   pauses it; it carries on a moment after you let go. It stops at the end of the note, when the page changes or with Esc.
   The speed is remembered ("scrollSpeed", in pixels per second). */
const SPEEDS = [15, 25, 40, 60, 90, 130];
let speed = 40;
try { const v = +localStorage.getItem("scrollSpeed"); if (SPEEDS.includes(v)) speed = v; } catch (e) {}
let auto = null; /* { raf, last, carry, pausedUntil, bar, button, off } */

function speedLabel() { return (speed / 40).toFixed(speed % 40 ? 2 : 0).replace(/\.?0+$/, "") + "×"; }
function paintAuto() {
  if (!auto) return;
  auto.bar.querySelector(".as-speed").textContent = speedLabel();
  auto.bar.querySelector("[data-as='-1']").disabled = speed === SPEEDS[0];
  auto.bar.querySelector("[data-as='1']").disabled = speed === SPEEDS[SPEEDS.length - 1];
}
function tick(now) {
  if (!auto) return;
  auto.raf = requestAnimationFrame(tick);
  const dt = Math.min(0.1, (now - (auto.last || now)) / 1000); auto.last = now;
  if (now < auto.pausedUntil || document.hidden) return;
  const max = document.documentElement.scrollHeight - innerHeight;
  if (scrollY >= max - 1) { stopAutoscroll(); return; }
  auto.carry += speed * dt;
  const px = Math.floor(auto.carry);
  if (px >= 1) { auto.carry -= px; auto.self = true; scrollBy(0, px); }
}
export function stopAutoscroll() {
  if (!auto) return;
  cancelAnimationFrame(auto.raf);
  auto.off.forEach((f) => f());
  auto.bar.remove();
  auto.button.setAttribute("aria-pressed", "false"); auto.button.classList.remove("on");
  auto = null;
}
function startAutoscroll(button) {
  const bar = document.createElement("div");
  bar.className = "autoscroll"; bar.setAttribute("role", "group"); bar.setAttribute("aria-label", ui("autoscroll"));
  bar.innerHTML =
    '<button type="button" data-as="-1" aria-label="' + ui("slower") + '" title="' + ui("slower") + '">−</button>' +
    '<span class="as-speed" aria-live="polite"></span>' +
    '<button type="button" data-as="1" aria-label="' + ui("faster") + '" title="' + ui("faster") + '">+</button>' +
    '<button type="button" class="as-stop">' + ui("stop") + "</button>";
  document.body.appendChild(bar);
  const pause = () => { if (auto) auto.pausedUntil = performance.now() + 1500; };
  /* our own scrollBy also fires "scroll": only wheel, touch and keys count as the reader taking over */
  const key = (e) => { if (e.key === "Escape") stopAutoscroll(); else if (/^(Arrow|Page|Home|End| )/.test(e.key)) pause(); };
  const on = [["wheel", pause], ["touchstart", pause], ["touchmove", pause], ["keydown", key]];
  on.forEach(([ev, f]) => addEventListener(ev, f, { passive: true }));
  auto = { raf: 0, last: 0, carry: 0, pausedUntil: 0, bar, button, off: on.map(([ev, f]) => () => removeEventListener(ev, f)) };
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("as-stop")) { stopAutoscroll(); button.focus(); return; }
    const i = Math.max(0, Math.min(SPEEDS.length - 1, SPEEDS.indexOf(speed) + +b.dataset.as));
    speed = SPEEDS[i]; try { localStorage.setItem("scrollSpeed", String(speed)); } catch (err) {}
    paintAuto();
  });
  button.setAttribute("aria-pressed", "true"); button.classList.add("on");
  paintAuto();
  auto.raf = requestAnimationFrame(tick);
}
export function bindAutoscroll(button) {
  button.addEventListener("click", () => (auto ? stopAutoscroll() : startAutoscroll(button)));
}
