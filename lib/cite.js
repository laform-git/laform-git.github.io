/* Citation links: every citation written inside parentheses in a note becomes a link to its source.
   It runs when a note is shown, so the Markdown files stay as written and new notes get links for free.
     (Jn 1:14) (Mt 5,3-12) (1 Cor 13:4–7; Rom 5:8)   → Bible Gateway (English: RSVCE, Spanish: DHH; both include the deuterocanonical books)
     (CCC 1084, 1127) (CEC 1324) (Catecismo 2558) (CIC 1825 in Spanish notes) → that paragraph's page on vatican.va (map: data/ccc.json)
     (ST I-II q.26 a.4) (*Suma Teológica* I-II q.112 a.1) → New Advent · (SCG I.6) (SCG IV, ch.11) → isidore.co
     (D&C 84:2–5) (DyC 130:22) (Alma 11:28) (Moses 4:1) (Abraham 3:22) (Joseph Smith—History 1:19) → churchofjesuschrist.org
     (Ch.3) (Lecture 3) (Cap. 3) (Clase 3) (Lección 3) (Note 2) (Nota 2) → that note of the same book, in the app
     (Petersen & Shulman 2018) (DeFronzo et al., 2009) → the PubMed/DOI/web link of that entry in the book's reference lists (books/<id>/refs.json, built by scripts/citations.mjs);
       with no such entry, a search for that author and year (PubMed for health books, Google Scholar otherwise)
     *Lumen Gentium* 16, *Evangelium Vitae* … (any italic title of a Church document) → vatican.va (data/church-docs.json, built by scripts/church-docs.mjs)
     *Title* (Princeton UP, 1996) · (*Title*, 1927) → the book's record from the reference lists, or an Open Library search for it
   This module has no DOM code at the top level, so scripts/citations.mjs can use the same rules to count and check the links. */

/* ---------------- Bible ---------------- */
const BOOKS = [
  ["Genesis", "Gen Gn Ge Gén Génesis Genesis"], ["Exodus", "Ex Exod Éx Éxodo Exodus"], ["Leviticus", "Lev Lv Levítico Leviticus"], ["Numbers", "Num Núm Nm Nb Números Numbers"],
  ["Deuteronomy", "Deut Dt Deuteronomio Deuteronomy"], ["Joshua", "Josh Jos Josué Joshua"], ["Judges", "Judg Jue Jc Jueces Judges"], ["Ruth", "Ruth Rut Rt"],
  ["1 Samuel", "1Sam 1Sm 1S 1Samuel"], ["2 Samuel", "2Sam 2Sm 2S 2Samuel"], ["1 Kings", "1Kgs 1Ki 1Re 1R 1Reyes 1Kings"], ["2 Kings", "2Kgs 2Ki 2Re 2R 2Reyes 2Kings"],
  ["1 Chronicles", "1Chr 1Cr 1Crón 1Crónicas 1Chronicles"], ["2 Chronicles", "2Chr 2Cr 2Crón 2Crónicas 2Chronicles"], ["Ezra", "Ezra Esd Esdras"], ["Nehemiah", "Neh Ne Nehemías Nehemiah"],
  ["Tobit", "Tob Tb Tobías Tobit"], ["Judith", "Jdt Judit Judith"], ["Esther", "Esth Est Ester Esther"], ["1 Maccabees", "1Macc 1Mac 1M 1Macabeos 1Maccabees"], ["2 Maccabees", "2Macc 2Mac 2M 2Macabeos 2Maccabees"],
  ["Job", "Job Jb"], ["Psalms", "Ps Pss Psalm Psalms Sal Salmo Salmos Sl"], ["Proverbs", "Prov Prv Pr Proverbios Proverbs"], ["Ecclesiastes", "Eccl Eccles Qo Qoh Ecl Eclesiastés Ecclesiastes"],
  ["Song of Songs", "Song Cant Ct Cantar Cantares"], ["Wisdom", "Wis Sab Sb Sabiduría Wisdom"], ["Sirach", "Sir Si Eclo Eclesiástico Ecclus Sirach"],
  ["Isaiah", "Isa Is Isaías Isaiah"], ["Jeremiah", "Jer Jr Jeremías Jeremiah"], ["Lamentations", "Lam Lm Lamentaciones Lamentations"], ["Baruch", "Bar Ba Baruc Baruch"],
  ["Ezekiel", "Ezek Ez Ezequiel Ezekiel"], ["Daniel", "Dan Dn Daniel"], ["Hosea", "Hos Os Oseas Hosea"], ["Joel", "Joel Jl"], ["Amos", "Amos Am"], ["Obadiah", "Obad Abd Abdías Obadiah"],
  ["Jonah", "Jonah Jon Jonás"], ["Micah", "Mic Mi Miq Miqueas Micah"], ["Nahum", "Nah Na Nahúm Nahum"], ["Habakkuk", "Hab Ha Habacuc Habakkuk"], ["Zephaniah", "Zeph Sof Sofonías Zephaniah"],
  ["Haggai", "Hag Ag Ageo Haggai"], ["Zechariah", "Zech Za Zac Zacarías Zechariah"], ["Malachi", "Mal Ml Malaquías Malachi"],
  ["Matthew", "Mt Matt Matthew Mateo"], ["Mark", "Mk Mc Mark Marcos"], ["Luke", "Lk Lc Luke Lucas"], ["John", "Jn John Juan"], ["Acts", "Acts Hch Hech Hechos"],
  ["Romans", "Rom Rm Romanos Romans"], ["1 Corinthians", "1Cor 1Co 1Corintios 1Corinthians"], ["2 Corinthians", "2Cor 2Co 2Corintios 2Corinthians"], ["Galatians", "Gal Gál Gá Gálatas Galatians"],
  ["Ephesians", "Eph Ef Efesios Ephesians"], ["Philippians", "Phil Flp Fil Filipenses Philippians"], ["Colossians", "Col Colosenses Colossians"],
  ["1 Thessalonians", "1Thess 1Thes 1Tes 1Ts 1Tesalonicenses 1Thessalonians"], ["2 Thessalonians", "2Thess 2Thes 2Tes 2Ts 2Tesalonicenses 2Thessalonians"],
  ["1 Timothy", "1Tim 1Tm 1Timoteo 1Timothy"], ["2 Timothy", "2Tim 2Tm 2Timoteo 2Timothy"], ["Titus", "Titus Tit Ti Tito Tt"], ["Philemon", "Phlm Philem Flm Filemón Philemon"],
  ["Hebrews", "Heb Hb Hebreos Hebrews"], ["James", "Jas St Sant Santiago James"], ["1 Peter", "1Pet 1Pe 1P 1Pd 1Pedro 1Peter"], ["2 Peter", "2Pet 2Pe 2P 2Pd 2Pedro 2Peter"],
  ["1 John", "1Jn 1Jo 1Juan 1John"], ["2 John", "2Jn 2Jo 2Juan 2John"], ["3 John", "3Jn 3Jo 3Juan 3John"], ["Jude", "Jude Jds Judas"], ["Revelation", "Rev Ap Apoc Apocalipsis Revelation"]
];
const BIBLE = new Map(), ABBR = [];
for (const [name, abbr] of BOOKS) for (const a of abbr.split(" ")) { BIBLE.set(a.toLowerCase(), name); ABBR.push(a); }
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/* longest names first so "1 Cor" wins over "Co"; "1Cor" also matches "1 Cor" */
const bookAlt = ABBR.slice().sort((a, b) => b.length - a.length).map((k) => /^\d/.test(k) ? k[0] + "\\s?" + esc(k.slice(1)) : esc(k)).join("|");
const V = "\\d{1,3}[a-c]?(?:\\s?[–-]\\s?\\d{1,3}[a-c]?)?"; /* a verse or verse range */
const BIBLE_RE = new RegExp("(?<![\\p{L}\\d])(" + bookAlt + ")\\.?\\s(\\d{1,3})(?:\\s?([:,])\\s?(" + V + "(?:(?:\\.|,\\s?)" + V + "(?![:\\d]))*))?(?![\\p{L}\\d:])", "gu"); /* case-sensitive: "is 5" is not Isaiah */
const BIBLE_MORE_RE = new RegExp("^\\s*([;,])\\s*(\\d{1,3})([:,])(" + V + "(?:(?:\\.|,\\s?)" + V + "(?![:\\d]))*)(?![\\p{L}\\d:])", "u");
const bibleUrl = (book, ch, vv, lang) =>
  "https://www.biblegateway.com/passage/?search=" + encodeURIComponent(book + " " + ch + (vv ? ":" + vv.replace(/\s/g, "").replace(/\./g, ",").replace(/–/g, "-") : "")) + "&version=" + (lang === "es" ? "DHH" : "RSVCE");

/* ---------------- Catechism ---------------- */
let CCC = null; /* set by setCatechismMap(data/ccc.json) */
export function setCatechismMap(m) { CCC = m; }
function cccUrl(n, lang) {
  const ed = CCC && (CCC[lang] || CCC.en);
  if (!ed || n < 1 || n > 2865) return null;
  let page = ed.pages[0][1];
  for (const [first, p] of ed.pages) { if (first <= n) page = p; else break; }
  return ed.base + page;
}
const NUM = "\\d{1,4}(?:\\s?[–-]\\s?\\d{1,4})?";
const CCC_RE = new RegExp("\\b(CCC|CEC|CIC|Catechism|Catecismo)(?:\\s(?:of the Catholic Church|de la Iglesia Católica))?,?\\s(?:§§?\\s?|nn?\\.\\s?|nos?\\.\\s?)?(" + NUM + "(?:\\s?,\\s?" + NUM + ")*)(?!\\d|\\s?[:.]\\d)", "g");

/* ---------------- Aquinas ---------------- */
const ST_PART = { "i": 1, "i-ii": 2, "ia-iiae": 2, "ii-ii": 3, "iia-iiae": 3, "iii": 4, "suppl": 5, "supp": 5 };
/* the work's name is optional: in "*ST* I-II q.112" the italic name is a separate piece of text */
const ST_RE = /(?:(?:\bST|\bS\.T\.|\bSTh|Summa Theologiae|Summa Theologica|Suma Teológica|Suma de Teología)\s*,?\s*)?(?<![\w-])(I-II|II-II|Ia-IIae|IIa-IIae|III|I|Suppl?\.?)\s*,?\s*q\.\s?(\d{1,3})(?:\s*,?\s*a(?:rt)?\.\s?(\d{1,2}))?/g;
const SCG_RE = /\bSCG\s(I{1,3}V?|IV)(?:\.|,\s?(?:ch|cap)\.\s?)(\d{1,3})/g;
const ROMAN = { I: 1, II: 2, III: 3, IV: 4 };

/* ---------------- Latter-day Saint scriptures ---------------- */
const LDS = [
  [/\b(?:D&C|DyC|Doctrine and Covenants|Doctrina y Convenios)\s(\d{1,3})(?::(\d{1,3})(?:\s?[–-]\s?\d{1,3})?)?/g, "dc-testament/dc"],
  [/\b(1|2|3|4)\s(?:Ne|Nephi|Nefi)\s(\d{1,2})(?::(\d{1,3})(?:\s?[–-]\s?\d{1,3})?)?/g, "bofm/NE"],
  [/\b(Alma|Mosiah|Mosíah|Helaman|Helamán|Ether|Éter|Moroni|MORONI|Mormon|Mormón|Jacob|Enos|Omni)\s(\d{1,2}):(\d{1,3})(?:\s?[–-]\s?\d{1,3})?/g, "bofm/BOOK"],
  [/\b(?:Moses|Moisés)\s(\d{1,2}):(\d{1,3})(?:\s?[–-]\s?\d{1,3})?/g, "pgp/moses"],
  [/\b(?:Abraham|Libro de Abraham)\s(\d{1,2}):(\d{1,3})(?:\s?[–-]\s?\d{1,3})?/g, "pgp/abr"],
  [/\b(?:Joseph Smith—History|José Smith—Historia|JS—H)\s(\d):(\d{1,3})(?:\s?[–-]\s?\d{1,3})?/g, "pgp/js-h"]
];
const BOFM = { alma: "alma", mosiah: "mosiah", "mosíah": "mosiah", helaman: "hel", "helamán": "hel", ether: "ether", "éter": "ether", moroni: "moro", mormon: "morm", "mormón": "morm", jacob: "jacob", enos: "enos", omni: "omni" };
const ldsUrl = (path, ch, v, lang) => "https://www.churchofjesuschrist.org/study/scriptures/" + path + "/" + ch + "?lang=" + (lang === "es" ? "spa" : "eng") + (v ? "&id=p" + v + "#p" + v : "");

/* ---------------- chapters and notes of the same book ---------------- */
const CHAP_RE = /\b(Lecture|Lectures|Ch\.|Chapter|Cap\.|Capítulo|Clase|Lección|Lesson|Note|Nota)\s?(\d{1,2})\b/g;
function chapterNote(word, n, ctx) {
  const ids = ctx.noteIds; if (!ids) return null;
  const pre = (ctx.noteId || "").match(/^([a-z])\d+$/); /* abnormal-psychology: a1…, b1… are separate courses */
  const cands = /^Not/.test(word) ? ["n" + String(n).padStart(2, "0"), "n" + n] : [pre ? pre[1] + n : null, "ch" + n, "c" + String(n).padStart(2, "0"), "l" + n];
  return cands.find((c) => c && ids.has(c)) || null;
}

/* ---------------- author–year ---------------- */
const NAME = "[A-Z\\u00C0-\\u00DE][\\p{L}'’\\-]+(?:\\s(?:van|de|der|von|du|da|di|le|la|del)\\s[\\p{L}'’\\-]+)?";
const AY_RE = new RegExp("(?<![\\p{L}])(" + NAME + ")(?:\\s(?:&|and|y)\\s(" + NAME + ")|\\set\\.?\\sal\\.?|\\sy\\scols?\\.?|\\sand\\scolleagues)?,?\\s((?:19|20)\\d\\d)[a-z]?((?:\\s?,\\s?(?:19|20)\\d\\d[a-z]?)*)", "gu");
export const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z]/g, "");
/* words that look like a name before a year but are not an author: "(October 2026)", "(Princeton UP, 1996)", "(Vatican II, 1965)" */
const NOT_AUTHOR = new Set(("january february march april may june july august september october november december jan feb mar apr jun jul aug sep sept oct nov dec " +
  "enero febrero marzo abril mayo junio julio agosto septiembre setiembre octubre noviembre diciembre ene " +
  "spring summer fall autumn winter primavera verano otono invierno since until from circa before after early late mid around about updated published founded born died revised " +
  "desde hasta hacia cerca antes despues ano anos publicado fundado nacido murio edicion edition vol volume chapter report census fy " +
  "nobel evali avad daly nhanes up press books university universidad ii iii iv vi vii viii ix xi xii xiii xx xxi council concilio vatican vaticano synod sinodo").split(" "));
export function searchUrl(kind, a1, a2, year) {
  const who = a1 + (a2 ? " " + a2 : "");
  return kind === "pubmed" && !/^[A-Z]{2,6}$/.test(a1) /* an organisation's initials are not a PubMed author */
    ? "https://pubmed.ncbi.nlm.nih.gov/?term=" + encodeURIComponent(who.split(" ").map((w) => w + "[au]").join(" AND ") + " AND " + year + "[dp]")
    : "https://scholar.google.com/scholar?q=" + encodeURIComponent(who + " " + year) + "&as_ylo=" + year + "&as_yhi=" + year;
}
/* the same organisation under its Spanish initials */
const ALIAS = { oms: "who", ops: "paho", fda: "fda", cdc: "cdc", aap: "aap", nih: "nih", ue: "eu", onu: "un", aasm: "aasm" };
export function refUrl(refs, a1, a2, year) {
  if (!refs) return null;
  const n1 = norm(a1), al = ALIAS[n1];
  return (a2 && refs[n1 + "+" + norm(a2) + "|" + year]) || refs[n1 + "|" + year] || (al && refs[al + "|" + year]) || null;
}
const ITEM_START = /(?:^|;\s*|\b(?:e\.g\.|cf\.|see|see also|véase|ver|p\.\s?ej\.),?\s*)$/i;
const NOT_PAIR = /^(?:straus|hill|farrar|simon|harper|little|houghton|random|penguin)$/;

/* ---------------- find every citation inside one parenthesis ---------------- */
/* returns [{start, end, href, kind, internal}] with offsets into `s` */
export function citationsIn(s, ctx) {
  const out = [], taken = [];
  const add = (start, end, href, kind, internal) => {
    if (!href || taken.some(([a, b]) => start < b && end > a)) return;
    taken.push([start, end]); out.push({ start, end, href, kind, internal: !!internal });
  };
  const lang = ctx.lang;
  for (const m of s.matchAll(ST_RE)) {
    const part = ST_PART[m[1].toLowerCase().replace(/\.$/, "")]; if (!part) continue;
    add(m.index, m.index + m[0].length, "https://www.newadvent.org/summa/" + part + String(m[2]).padStart(3, "0") + ".htm" + (m[3] ? "#article" + m[3] : ""), "aquinas");
  }
  for (const m of s.matchAll(SCG_RE)) { const b = ROMAN[m[1]]; if (b) add(m.index, m.index + m[0].length, "https://isidore.co/aquinas/english/ContraGentiles" + b + ".htm#" + m[2], "aquinas"); }
  for (const [re, path] of LDS) for (const m of s.matchAll(re)) {
    let p = path, ch = m[1], v = m[2];
    if (path === "bofm/NE") { p = "bofm/" + m[1] + "-ne"; ch = m[2]; v = m[3]; }
    else if (path === "bofm/BOOK") { p = "bofm/" + BOFM[m[1].toLowerCase()]; ch = m[2]; v = m[3]; }
    add(m.index, m.index + m[0].length, ldsUrl(p, ch, v, lang), "lds");
  }
  for (const m of s.matchAll(CCC_RE)) {
    if (m[1] === "CIC" && lang !== "es") continue; /* in English, CIC would be canon law */
    /* the word, then each number on its own link: "CCC 1084" | ", 1127" */
    let off = m.index + m[0].indexOf(m[2]), first = true;
    for (const part of m[2].split(/(\s?,\s?)/)) {
      if (/^\d/.test(part)) {
        const url = cccUrl(parseInt(part, 10), lang);
        if (first) add(m.index, off + part.length, url, "catechism"); else add(off, off + part.length, url, "catechism");
        first = false;
      }
      off += part.length;
    }
  }
  for (const m of s.matchAll(CHAP_RE)) {
    const id = chapterNote(m[1], +m[2], ctx);
    if (id) add(m.index, m.index + m[0].length, ctx.noteHref(id), "chapter", true);
  }
  for (const m of s.matchAll(BIBLE_RE)) {
    const book = BIBLE.get(m[1].replace(/\s/g, "").toLowerCase()); if (!book) continue;
    const ch = +m[2]; if (ch < 1 || ch > 150) continue;
    if (!m[4] && !/^(?:Gen|Gn|Ex|Lev|Num|Dt|Deut|Is|Isa|Jer|Ez|Ezek|Dan|Dn|Mt|Mk|Mc|Lk|Lc|Jn|Rom|Rm|Heb|Ps|Sal|Rev|Ap|Acts|Hch|\d)/.test(m[1])) continue; /* a bare "Job 3" needs a verse */
    add(m.index, m.index + m[0].length, bibleUrl(book, ch, m[4] || "", lang), "bible");
    /* "Jn 1:14; 3:16" — the second part reuses the book */
    let rest = m.index + m[0].length, more;
    while ((more = s.slice(rest).match(BIBLE_MORE_RE))) {
      if (more[1] === "," && more[3] !== ":") break; /* "Mt 5:3, 7:1" yes; a Spanish "5,3, 7" is a verse list */
      const st = rest + more[0].indexOf(more[2], 1);
      add(st, rest + more[0].length, bibleUrl(book, more[2], more[4], lang), "bible");
      rest += more[0].length;
    }
  }
  for (const m of s.matchAll(AY_RE)) {
    const url = refUrl(ctx.refs, m[1], m[2], m[3]);
    if (url) add(m.index, m.index + m[0].length - (m[4] || "").length, url, "reference");
    /* no entry with a link in the book's reference lists: a search for that author and year (PubMed for health books, Google Scholar for the rest) */
    /* a search link needs a clear citation: at the start of the parenthesis (or after ";", "e.g.", "see"), and
       either an organisation's initials (ADA 2026), a name with no comma (Ramsden 2016), or two authors / et al. */
    else if (ctx.search && m[1].length > 1 && !NOT_AUTHOR.has(norm(m[1])) && !(m[2] && (NOT_AUTHOR.has(norm(m[2])) || NOT_PAIR.test(norm(m[1])))) &&
      ITEM_START.test(s.slice(0, m.index)) &&
      (/^[A-Z]{2,6}$/.test(m[1]) || m[2] || /et\.?\sal|cols?\.|colleagues/.test(m[0]) || !/,\s?(?:19|20)\d\d/.test(m[0])))
      add(m.index, m.index + m[0].length - (m[4] || "").length, searchUrl(ctx.search, m[1], m[2], m[3]), "search");
    /* "(Hall 2019, 2021)": the later years of the same author */
    if (m[4]) {
      let off = m.index + m[0].length - m[4].length;
      for (const part of m[4].split(/(\s?,\s?)/)) {
        const y = part.match(/^(\d{4})/);
        if (y) add(off, off + part.length, refUrl(ctx.refs, m[1], m[2], y[1]), "reference");
        off += part.length;
      }
    }
  }
  return out.sort((a, b) => a.start - b.start);
}

/* the parenthesised spans of a text: [[start, end]] of the inside of each (…), nested ones included in their parent */
export function parenSpans(text) {
  const spans = [], stack = [];
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === "(") stack.push(i);
    else if (c === ")" && stack.length) { const a = stack.pop(); if (!stack.length) spans.push([a + 1, i]); }
  }
  return spans;
}

/* ---------------- browser: wrap the citations of a rendered note in links ---------------- */
const BLOCKS = "p, li, td, th, blockquote, dd, figcaption, h2, h3, h4, h5, h6";
export function linkCitations(root, ctx) {
  const doc = root.ownerDocument || document;
  let count = 0;
  for (const block of root.querySelectorAll(BLOCKS)) {
    /* only this block's own text: a nested list item is its own block */
    const nodes = [], walker = doc.createTreeWalker(block, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => n.parentElement.closest(BLOCKS) !== block || n.parentElement.closest("a, code, pre, button") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let text = "", n;
    while ((n = walker.nextNode())) { nodes.push([n, text.length]); text += n.data; }
    if (!text.includes("(")) continue;
    const hits = [];
    for (const [a, b] of parenSpans(text)) for (const h of citationsIn(text.slice(a, b), ctx)) hits.push({ ...h, start: h.start + a, end: h.end + a });
    /* wrap from the end so earlier offsets stay valid; a citation split across two text nodes (e.g. half in italics) is left as is */
    for (const h of hits.sort((x, y) => y.start - x.start)) {
      const entry = nodes.findLast(([, at]) => at <= h.start);
      if (!entry) continue;
      const [node, at] = entry;
      if (h.end - at > node.data.length) continue;
      const mid = node.splitText(h.start - at);
      mid.splitText(h.end - h.start);
      const a = doc.createElement("a");
      a.href = h.href; a.className = "cite"; a.dataset.kind = h.kind;
      if (!h.internal) { a.target = "_blank"; a.rel = "noopener"; if (ctx.ui) a.title = h.kind === "search" ? ctx.ui.search : ctx.ui.open; }
      mid.replaceWith(a); a.appendChild(mid);
      count++;
    }
  }
  return count;
}

/* ---------------- Markdown step: Church documents and books (they need the italics, which the page text no longer shows) ---------------- */
const PUBLISHER = /(?:\bUP\b|University Press|Press|Books|Publishing|Publishers|Ignatius|Harper\w*|Penguin|Routledge|Bloomsbury|Knopf|Doubleday|Norton|Schuster|Giroux|Hill (?:&|and) Wang|Vintage|Crossway|Eerdmans|Baker|Zondervan|Sophia|TAN|Image|Basic|Little,? Brown|Macmillan|Random House|Viking|Scribner|Wiley|Springer|Sheed|Herder|Rialp|BAC|Palabra|Encuentro|Sígueme|Ariel|Paidós|Taurus|Alianza|Crítica|Planeta)/;
const escHtml = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const aTag = (href, kind, inner, ui) => '<a class="cite" data-kind="' + kind + '" href="' + escHtml(href) + '" target="_blank" rel="noopener"' + (ui ? ' title="' + escHtml(kind === "booksearch" ? ui.search : ui.open) + '"' : "") + ">" + inner + "</a>";
const bookUrl = (title, ctx) => (ctx.refs && ctx.refs["t:" + norm(title)]) || "https://openlibrary.org/search?q=" + encodeURIComponent(title.replace(/[*_]/g, "")) + "&mode=everything";
export function mdCitations(md, ctx) {
  const docs = ctx.churchDocs || {};
  const isDoc = (t) => docs[norm(t)];
  const docUrl = (t) => { const d = isDoc(t); return d && (d[ctx.lang] || d.en || d.es); };
  const kindOf = (title) => (ctx.refs && ctx.refs["t:" + norm(title)] ? "book" : "booksearch");
  /* (*Title*, 1927) — a Church document or a book named inside the parenthesis */
  md = md.replace(/(?<!\])\((\*{1,2})([^*\n]{3,120}?)\1,?\s((?:1[4-9]|20)\d\d)\)/g, (m, st, title, year) => {
    if (isDoc(title)) return "(" + aTag(docUrl(title), "church", "<em>" + title + "</em>", ctx.ui) + ", " + year + ")";
    if (title.split(/\s+/).length < 2) return m;
    return "(" + aTag(bookUrl(title, ctx), kindOf(title), "<em>" + title + "</em>, " + year, ctx.ui) + ")";
  });
  /* *Title* (Publisher, 1996) or *Title* (1966): the parenthesis becomes the link to that book */
  /* a short "vol. 1" or "4th ed." may sit between the title and the parenthesis when it names a publisher */
  md = md.replace(/(?<![\[\w>])(\*{1,2})([^*\n]{3,120}?)\1((?:,?\s(?:vol\.\s?\d+|\d+(?:st|nd|rd|th|ª|a)\s(?:ed|edn|edition|edición)\.?|rev\.\sed\.))?)(\s\()([^()\n]{0,80}?(?:1[4-9]|20)\d\d)\)/g, (m, st, title, qual, sp, inner) => {
    if (isDoc(title) || title.split(/\s+/).length < 2) return m;
    const plainYear = /^(?:1[4-9]|20)\d\d$/.test(inner.trim());
    if (!PUBLISHER.test(inner) && (!plainYear || qual)) return m;
    return st + title + st + qual + sp + aTag(bookUrl(title, ctx), kindOf(title), inner, ctx.ui) + ")";
  });
  /* any other italic Church document title: *Lumen Gentium* 16 */
  md = md.replace(/(?<![\[\w>"])(\*{1,2})([A-Z][^*\n]{3,60}?)\1(?![\w*])/g, (m, st, title) => isDoc(title) ? aTag(docUrl(title), "church", "<em>" + title + "</em>", ctx.ui) : m);
  return md;
}
