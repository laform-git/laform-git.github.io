/* The small key that explains the coloured labels (✅ 🟢 🟡 🟠 🔴), one label per line, on every note that uses them.
   The same mark means different things in different booklets, so each booklet names its set in BOOKS below; the wording is
   written once, in SETS. Only the labels used in the note are listed. A note that already spells out its own key keeps it.
   A booklet that is not in BOOKS shows no key (there the marks are plain ticks). */
const MARK = /✅|🟢|🟡|🟠|🔴/gu;
const ORDER = ["✅", "🟢", "🟡", "🟠", "🔴"];
const TITLE = { teaching: { en: "Teaching labels", es: "Etiquetas de enseñanza" }, evidence: { en: "Evidence labels", es: "Etiquetas de evidencia" } };
const SETS = {
  doctrine: { title: "teaching",
    en: { "✅": "Dogma or settled Church teaching", "🟢": "Common doctrine", "🟡": "Theological opinion, or still debated", "🔴": "Devotional or private revelation" },
    es: { "✅": "Dogma o enseñanza firme de la Iglesia", "🟢": "Doctrina común", "🟡": "Opinión teológica, o aún en debate", "🔴": "Devocional o revelación privada" } },
  aquinas: { title: "teaching",
    en: { "✅": "Taught in the lecture", "🟢": "Common doctrine", "🟡": "The lecturer's interpretation, or debated", "🔴": "Common mistake" },
    es: { "✅": "Enseñado en la clase", "🟢": "Doctrina común", "🟡": "Interpretación del profesor, o en debate", "🔴": "Error común" } },
  lecture: { title: "evidence",
    en: { "✅": "Stated in the lecture", "🟢": "Backed by outside evidence", "🟡": "Uncertain, simplified or without a source", "🔴": "Common mistake, or not supported" },
    es: { "✅": "Dicho en la clase", "🟢": "Con evidencia externa que lo respalda", "🟡": "Incierto, simplificado o sin fuente", "🔴": "Error común, o sin respaldo" } },
  checked: { title: "evidence",
    en: { "✅": "Checked and accurate", "🟢": "Strong evidence", "🟡": "Mixed or uncertain", "🔴": "Opinion or interpretation" },
    es: { "✅": "Verificado y correcto", "🟢": "Evidencia sólida", "🟡": "Evidencia mixta o incierta", "🔴": "Opinión o interpretación" } },
  evidence: { title: "evidence",
    en: { "✅": "Settled", "🟢": "Strong evidence", "🟡": "Mixed or early evidence", "🟠": "Preliminary: small or animal studies", "🔴": "Unproven, disputed or a common mistake" },
    es: { "✅": "Establecido", "🟢": "Evidencia sólida", "🟡": "Evidencia mixta o inicial", "🟠": "Preliminar: estudios pequeños o en animales", "🔴": "Sin comprobar, en disputa o error común" } }
};
const BOOKS = {
  "apologetics-qa": "doctrine", "the-church": "doctrine", "jehovahs-witnesses": "doctrine", "mormonism": "doctrine",
  "god-bible-humanity": "doctrine", "mass-step-by-step": "doctrine", "christianity-and-islam": "doctrine", "aquinas": "aquinas",
  "bikman-biology": "lecture", "bikman-physiology": "lecture", "bikman-endocrinology": "lecture", "nutrition": "lecture",
  "pharma-industry": "lecture", "abnormal-psychology": "lecture",
  "on-narcissism": "checked", "plan-your-life": "checked", "western-civilization": "checked",
  "bikman-why-we-get-sick": "evidence", "insulin-resistance": "evidence", "perfect-sleep": "evidence", "sugars-and-carbs": "evidence", "supplements": "evidence",
  "depression": "evidence", "feel-better-live-better": "evidence"
};
/* the substance notes of Abnormal Psychology (s0–s6) are not lectures */
const setOf = (book, note) => (book === "abnormal-psychology" && /^s\d/.test(note) ? "evidence" : BOOKS[book]);

/* root: the rendered note (a DocumentFragment). Marks the note's own key, or adds one before the first h2. */
export function addLegend(root, bookId, noteId, lang) {
  let own = false;
  root.querySelectorAll("ul").forEach((ul) => {
    const li = [...ul.children].map((x) => x.textContent.trim());
    const first = li.map((x) => (x.match(/^(✅|🟢|🟡|🟠|🔴)/u) || [])[0]);
    if (li.length < 3 || li.length > 5 || first.some((x) => !x) || new Set(first).size !== li.length) return;
    const prev = ul.previousElementSibling, key = /label|marks|etiqueta|marcas|nivel de|^evidence:/i;
    if (!(prev && prev.textContent.length < 90 && key.test(prev.textContent)) && !(bookId === "depression" && noteId === "00")) return;
    ul.classList.add("labelkey"); own = true;
  });
  root.querySelectorAll("table").forEach((t) => {
    const c = [...t.querySelectorAll("tbody tr > td:first-child")].filter((x) => /^(✅|🟢|🟡|🟠|🔴)\s\S/u.test(x.textContent.trim()));
    if (c.length >= 3 && bookId === "feel-better-live-better" && noteId === "00") own = true;
  });
  const set = SETS[setOf(bookId, noteId)];
  if (own || !set) return;
  const words = set[lang] || set.en, used = new Set(root.textContent.match(MARK) || []);
  const list = ORDER.filter((m) => used.has(m) && words[m]);
  if (!list.length) return;
  const box = document.createElement("div");
  box.className = "labelbox";
  const p = document.createElement("p"), b = document.createElement("strong"), ul = document.createElement("ul");
  b.textContent = (TITLE[set.title][lang] || TITLE[set.title].en) + ":"; p.append(b);
  ul.className = "labelkey";
  list.forEach((m) => { const li = document.createElement("li"); li.textContent = m + " " + words[m]; ul.append(li); });
  box.append(p, ul);
  const h = root.querySelector("h2");
  if (h && h.parentNode === root) h.before(box); else if (h) root.prepend(box); else root.append(box);
}
