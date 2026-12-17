/* Study booklet viewer. Each booklet folder has book.json and notes/<lang>/*.md.
   Pages are the notes word for word (already stripped of personal details before publishing). */
(function () {
  var B = null, LANGS = [], idx = {}, order = {};
  /* the site root is the folder above lib/, so a booklet works at any depth (books/<name>/) */
  var ROOT = new URL("../", (document.currentScript && document.currentScript.src) || new URL("../../lib/book.js", location.href).href).href;
  var HERE = new URL("./", location.href).href, MYPATH = HERE.indexOf(ROOT) === 0 ? HERE.slice(ROOT.length) : "";
  var UI = {
    en: { contents: "Contents", prev: "Previous", next: "Next", index: "Index", start: "Start here", other: "Español", loading: "Loading…", of: "of", section: "Section" },
    es: { contents: "Contenido", prev: "Anterior", next: "Siguiente", index: "Índice", start: "Empieza aquí", other: "English", loading: "Cargando…", of: "de", section: "Sección" }
  };
  function norm(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9áéíóúñü]/g, ""); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function t(o, l) { return typeof o === "string" ? o : (o && (o[l] || o.en)) || ""; }
  function el(id) { return document.getElementById(id); }

  function route() {
    var h = (location.hash || "").replace(/^#/, "").split("/");
    if (h.length === 1 && h[0] && LANGS.indexOf(h[0]) < 0 && order[LANGS[0]] && order[LANGS[0]].some(function (n) { return n.id === h[0]; })) h = [LANGS[0], h[0]];
    var l = LANGS.indexOf(h[0]) > -1 ? h[0] : (localStorage_get("lang") || LANGS[0]);
    if (LANGS.indexOf(l) < 0) l = LANGS[0];
    return { lang: l, id: h[1] || "", sec: h[2] || "" };
  }
  function localStorage_get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function localStorage_set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function langLink(r) {
    if (LANGS.length < 2) return "";
    var NAME = { en: "English", es: "Español" };
    return '<span class="langs" role="group" aria-label="Language">' + LANGS.map(function (l) {
      return l === r.lang ? '<span class="on" aria-current="true">' + NAME[l] + "</span>"
        : '<a href="#' + l + "/" + r.id + '" lang="' + l + '">' + NAME[l] + "</a>";
    }).join("") + "</span>";
  }

  /* the Library button returns to this booklet's own section of the library (Faith, Health…) */
  var LIBSEC = "", ME = null;
  function setSec(x) { var v = String(x || "").toLowerCase().replace(/[^a-z0-9]+/g, "-"); if (!v) return; document.documentElement.setAttribute("data-sec", v); try { localStorage.setItem("sec:" + location.pathname, v); } catch (e) {} }
  try { var cs = localStorage.getItem("sec:" + location.pathname); if (cs) document.documentElement.setAttribute("data-sec", cs); } catch (e) {}
  var TILE = { Faith: ["#a52a2a", "#5e0f0f"], Health: ["#4fb393", "#1f6b55"], Mindforge: ["#a873cc", "#62307f"], Mirabilia: ["#d77aa3", "#8f3561"], Tech: ["#6a95d4", "#28508a"], Noemi: ["#e0a24a", "#9a5a12"] };
  /* periodic-table style tile on the cover: colour = library section, symbol + number from sites.json */
  function addTile() {
    var h = document.querySelector("header.hero"); if (!h || !ME || !(ME.sym || ME.icon) || h.querySelector(".ptile")) return;
    var l = /#es/.test(location.hash) ? "es" : "en", c = TILE[ME.section] || ["#8a8f98", "#4b5059"];
    var nm = l === "es" && ME.name_es ? ME.name_es : ME.name;
    var d = document.createElement("div"); d.className = "ptile"; d.setAttribute("aria-hidden", "true");
    d.style.cssText = "--ta:" + c[0] + ";--tb:" + c[1];
    var x = ME;
    if (x.icon) d.className = "ptile ic";
    d.innerHTML = "<i></i>" + (ME.num ? "<em>" + (ME.num < 10 ? "0" : "") + ME.num + "</em>" : "") + (x.icon ? '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">' + x.icon + "</svg>" : "<b>" + esc(ME.sym) + "</b>") + "<small>" + esc(nm) + "</small>";
    h.insertBefore(d, h.firstChild);
  }
  try {
    fetch(ROOT + "sites.json", { cache: "no-cache" }).then(function (x) { return x.json(); }).then(function (list) {
      var me = list.filter(function (x) { return x.path === MYPATH; })[0]; if (!me) return;
      ME = me; setSec(me.section); addTile();
      LIBSEC = "#" + String(me.section).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      document.querySelectorAll(".libbtn:not(.up)").forEach(function (a) { a.setAttribute("href", ROOT); });
    }).catch(function () {});
  } catch (e) {}
  function libBtn(l) {
    return '<a class="libbtn" href="' + ROOT + '" onclick="try{localStorage.setItem(\'lang\',\'' + l + '\')}catch(e){}">⌂ <span class="lt">' + (l === "es" ? "Notas de estudio" : "Library") + '</span><span class="ls">' + (l === "es" ? "Notas" : "Library") + "</span></a>";
  }

  /* an optional short film on the cover, between the title and the contents (book.json: film.{en,es}.{src,poster,title}) */
  function film(l) {
    var f = B.film && (B.film[l] || B.film.en); if (!f) return "";
    return '<section class="bookfilm" style="margin:8px 0 28px"><div class="eyebrow" style="margin-bottom:10px">' + esc(f.label || (l === "es" ? "Introducción breve" : "Short introduction")) + '</div>' +
      '<video controls playsinline preload="metadata" poster="' + esc(f.poster) + '" style="width:100%;max-width:960px;display:block;border-radius:14px;background:#000"><source src="' + esc(f.src) + '" type="video/mp4"></video></section>';
  }
  function home(r) {
    var l = r.lang, first = order[l][0];
    var cards = B.sections.map(function (s, i) {
      var lis = s.notes.filter(function (n) { return n[l]; }).map(function (n) {
        return '<li><a href="#' + l + "/" + n.id + '">' + esc(n[l].title) + "</a></li>";
      }).join("");
      return '<section class="seccard c' + (i % 4) + '"><div class="eyebrow">' + UI[l].section + " " + (i + 1) + "</div><h2>" + esc(t(s.title, l)) + "</h2><ol>" + lis + "</ol></section>";
    }).join("");
    document.title = t(B.title, l);
    return '<div class="crumbs">' + libBtn(l) + langLink(r) + '</div>' +
      '<header class="hero"><div class="eyebrow">' + esc(t(B.eyebrow, l)) + "</div><h1>" + t(B.titleHtml || B.title, l) + '</h1><p class="lede">' + esc(t(B.lede, l)) + "</p>" +
      (first ? '<p style="margin-top:18px"><a href="#' + l + "/" + first.id + '"><b>' + UI[l].start + ": " + esc(first[l].title) + " →</b></a></p>" : "") + "</header>" +
      film(l) + '<div class="secgrid">' + cards + "</div>";
  }

  /* Mermaid diagrams (```mermaid blocks) are drawn as pictures; the library loads only when a note has one */
  function diagrams(b) {
    var codes = b.querySelectorAll("pre > code.language-mermaid"); if (!codes.length) return;
    codes.forEach(function (c) { var d = document.createElement("div"); d.className = "mermaid"; d.textContent = c.textContent; d.style.cssText = "margin:18px 0;overflow-x:auto;text-align:center"; c.parentNode.replaceWith(d); });
    function go() {
      var dark = (document.documentElement.getAttribute("data-theme") || "") === "dark";
      window.mermaid.initialize({ startOnLoad: false, theme: dark ? "dark" : "neutral", securityLevel: "strict", fontFamily: "inherit", flowchart: { useMaxWidth: true, htmlLabels: true } });
      window.mermaid.run({ nodes: b.querySelectorAll(".mermaid") }).catch(function () {});
    }
    if (window.mermaid) return go();
    var s = document.createElement("script"); s.src = "https://cdn.jsdelivr.net/npm/mermaid@10.9.1/dist/mermaid.min.js"; s.onload = go; document.head.appendChild(s);
  }
  function render(md, l) {
    md = md.replace(/^---\n[\s\S]*?\n---\n/, "");
    md = md.replace(/^# .*\n/m, "");
    md = md.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g, function (m, target, alias) {
      var id = idx[l][norm(target)], label = alias || target;
      return id ? "[" + label + "](#" + l + "/" + id + ")" : label;
    });
    var html = window.marked.parse(md, { gfm: true, breaks: true });
    var parts = html.split(/(?=<h2[\s>])/), out = "";
    parts.forEach(function (p, i) {
      p = p.replace(/<hr\s*\/?>\s*$/, "");
      if (!p.trim() || /^(\s*<hr\s*\/?>\s*)*$/.test(p)) return;
      if (i === 0 && !/^<h2/.test(p)) out += '<section class="card intro">' + p + "</section>";
      else out += '<section class="card c' + ((i - (/^<h2/.test(parts[0]) ? 0 : 1)) % 4) + '">' + p + "</section>";
    });
    return out;
  }

  function page(r) {
    var l = r.lang, list = order[l], k = list.findIndex(function (n) { return n.id === r.id; });
    if (k < 0) return null;
    var n = list[k], sec = n._sec, s = B.sections[sec];
    var inSec = s.notes.filter(function (x) { return x[l]; }), pos = inSec.indexOf(n) + 1;
    var prev = k ? list[k - 1] : null, next = list[k + 1] || null;
    function a(x, cls, key) { return x ? '<a class="' + cls + '" href="#' + l + "/" + x.id + '"><span class="k">' + key + '</span><span class="t">' + esc(x[l].title) + "</span></a>" : '<span class="empty"></span>'; }
    document.title = n[l].title + " · " + t(B.title, l);
    var shell = '<div class="crumbs sticky"><i class="prog" id="prog"></i><a class="libbtn up" href="#' + l + '/" title="' + esc(t(B.title, l)) + '">↑ <span>' + esc(t(B.title, l)) + '</span></a><span class="sep">/</span><span class="here">' + esc(t(s.title, l)) + " · " + pos + " " + UI[l].of + " " + inSec.length + "</span>" + '<button class="tocbtn" id="tocbtn" type="button" aria-label="' + UI[l].contents + '">☰<span class="lbl"> ' + UI[l].contents + "</span></button>" + langLink(r) + "</div>" +
      '<div class="layout"><aside class="toc" id="toc"></aside><article class="note"><div class="eyebrow">' + esc(t(B.title, l)) + " · " + esc(n.id.toUpperCase()) + " · " + esc(t(s.title, l)) + '</div><h1 class="nt">' + esc(n[l].title) + '</h1><div id="body" class="loading">' + UI[l].loading + "</div></article></div>" +
      '<nav class="pager">' + (prev ? a(prev, "", UI[l].prev) : '<a href="#' + l + '/"><span class="k">' + UI[l].prev + '</span><span class="t">' + UI[l].contents + "</span></a>") +
      '<a class="idx" href="#' + l + '/"><span class="k">' + UI[l].index + '</span><span class="t">' + UI[l].contents + "</span></a>" + a(next, "next", UI[l].next) + "</nav>";
    setTimeout(function () {
      fetch("notes/" + n[l].file, { cache: "no-cache" }).then(function (x) { return x.text(); }).then(function (md) {
        var b = el("body"); if (!b) return; b.className = ""; b.innerHTML = render(md, l); diagrams(b); buildToc(l, r); if (r.sec) goSec(r.sec);
      }).catch(function () { var b = el("body"); if (b) b.textContent = "Could not load this note."; });
    }, 0);
    return shell;
  }

  /* section links: every section heading gets an address (#lang/note/section) and a share button */
  var SHARE = { en: { label: "Share this section", copied: "Link copied" }, es: { label: "Compartir esta sección", copied: "Enlace copiado" } };
  var ICON = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>';
  function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "s"; }
  function goSec(s) {
    var t = el("sec-" + s); if (!t) return;
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 90 });
    var c = t.closest(".card"); if (c) { c.classList.add("flash"); setTimeout(function () { c.classList.remove("flash"); }, 1600); }
  }
  function toast(msg) {
    var d = document.createElement("div"); d.className = "toast"; d.textContent = msg; document.body.appendChild(d);
    setTimeout(function () { d.remove(); }, 1800);
  }
  function buildToc(l, r) {
    var toc = el("toc"), hs = document.querySelectorAll("#body h2"); if (!toc) return;
    var html = '<div class="eyebrow">' + UI[l].contents + "</div><ol>", used = {};
    var S = SHARE[l] || SHARE.en;
    hs.forEach(function (h) {
      var txt = h.textContent, id = slug(txt), k = id, j = 2;
      while (used[k]) k = id + "-" + j++;
      used[k] = 1; h.id = "sec-" + k;
      html += '<li><a href="#' + l + "/" + r.id + "/" + k + '" data-s="' + k + '">' + esc(txt) + "</a></li>";
      h.insertAdjacentHTML("beforeend", '<button class="shr" type="button" data-s="' + k + '" aria-label="' + S.label + '" title="' + S.label + '">' + ICON + "</button>");
    });
    toc.innerHTML = html + "</ol>";
    toc.onclick = function (e) { var a = e.target.closest("a"); if (!a) return; e.preventDefault(); history.replaceState(null, "", a.getAttribute("href")); goSec(a.dataset.s); toc.classList.remove("open"); };
    el("body").onclick = function (e) {
      var b = e.target.closest(".shr"); if (!b) return;
      var url = location.href.split("#")[0] + "#" + l + "/" + r.id + "/" + b.dataset.s;
      var h = el("sec-" + b.dataset.s), title = (h ? h.textContent : "") + " · " + document.title;
      history.replaceState(null, "", "#" + l + "/" + r.id + "/" + b.dataset.s);
      if (navigator.share) navigator.share({ title: title, url: url }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast(S.copied); }, function () { prompt("", url); });
      else prompt("", url);
    };
    var btn = el("tocbtn"); if (btn) btn.onclick = function () { toc.classList.toggle("open"); };
    var links = toc.querySelectorAll("a");
    function spy() {
      var cur = 0; hs.forEach(function (h, i) { if (h.getBoundingClientRect().top < 140) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
      var p = el("prog"), d = document.documentElement; if (p) p.style.width = Math.min(100, scrollY / Math.max(1, d.scrollHeight - innerHeight) * 100) + "%";
    }
    window.onscroll = spy; spy();
  }

  function show() {
    var r = route();
    if (show.cur && r.id && show.cur.lang === r.lang && show.cur.id === r.id) { show.cur = r; if (r.sec) goSec(r.sec); return; }
    show.cur = r; localStorage_set("lang", r.lang);
    document.documentElement.lang = r.lang;
    var v = el("view"), h = (r.id && page(r)) || home(r);
    var sb = document.querySelector(".skinbar"); if (sb && v.contains(sb)) document.body.appendChild(sb);
    v.innerHTML = h; addTile(); placeSkin(); if (window.__skinLab) window.__skinLab(); window.scrollTo(0, 0);
  }
  /* the theme button sits in the top bar, just before the language button */
  function placeSkin() {
    var sb = document.querySelector(".skinbar"), c = document.querySelector("#view .crumbs"); if (!sb || !c) return;
    var lg = c.querySelector(".langs"); if (lg) c.insertBefore(sb, lg); else c.appendChild(sb);
  }
  window.__placeSkin = placeSkin;

  function addReader() {
    if (document.querySelector(".fsctl")) return;
    fetch(ROOT + "reader/reader.html", { cache: "no-cache" }).then(function (x) { return x.text(); }).then(function (h) {
      var box = document.createElement("div"); box.innerHTML = h;
      Array.prototype.slice.call(box.childNodes).forEach(function (nd) {
        if (nd.tagName === "SCRIPT") { var s = document.createElement("script"); s.textContent = nd.textContent; document.body.appendChild(s); }
        else document.body.appendChild(nd);
      });
    }).catch(function () {});
  }

  fetch("book.json", { cache: "no-cache" }).then(function (x) { return x.json(); }).then(function (b) {
    B = b; LANGS = b.langs || ["en"];
    LANGS.forEach(function (l) { idx[l] = {}; order[l] = []; });
    b.sections.forEach(function (s, si) {
      s.notes.forEach(function (n) {
        n._sec = si;
        LANGS.forEach(function (l) {
          if (!n[l]) return;
          order[l].push(n);
          [n[l].title, n[l].h1, n[l].file.replace(/^.*\//, "").replace(/\.md$/, "")].concat(n[l].aka || []).forEach(function (k) { if (k) idx[l][norm(k)] = n.id; });
        });
      });
    });
    show(); addReader();
    window.addEventListener("hashchange", show);
  });
})();
