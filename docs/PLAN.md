# Study Library: template refactor plan

Status: **waiting for approval.** Nothing below has been built, except the move to `books/` (you asked for it on 2026-12-17; done in its own commit, see §4). Facts come from `docs/AUDIT.md`.
Branch: `template-refactor`. Small commits, one concern each. Nothing is pushed or merged without your say.

---

## Decisions I need from you

| # | Question | My recommendation |
|---|---|---|
| D1 | Framework or build step? | **Neither.** Static files + vanilla ES modules. Every module loads in the browser as written, with no bundler and no `npm install` to deploy. The only third-party code stays what it is today, pinned on jsDelivr: marked 12.0.2 and mermaid 10.9.1, plus **DOMPurify** (new, about 20 KB) for sanitising. The three Node scripts (`validate`, `check-images`, `stubs`) are authoring checks run by hand; the site never depends on their output at runtime. |
| D2 | Book stubs. GitHub Pages has no URL rewrites, so `/<book>/` must stay a real `index.html` file. | Every stub becomes the **same 12-line shell**. Only `<title>`, `<meta description>` and the `<html lang>` differ, because link previews and search engines read them without running JS. `node scripts/stubs.mjs` writes them from `sites.json`, and `validate.mjs` fails if any stub drifts. The 27 hand-maintained variants disappear; the footer moves into `book.json` (`footer` option). *Alternative:* fully identical stubs with the title set by JS (simpler, but worse link previews). |
| D3 | `claude-school/` (17 lessons × 2 languages of hand-built HTML, no Markdown source, custom components) | **Keep it standalone as a link-out card**, like elle-bakehouse. Converting means rewriting 34 pages into Markdown and losing its checklists, chips and quizzes, which is a content change. If you want it in the template later, it would need a new, documented "lesson" component set. |
| D4 | 327 wiki links resolve to nothing (today they quietly show as plain text). 52 of them would resolve to a note in **another** book. | (a) Keep plain-text rendering. (b) `validate.mjs` **fails on any new broken link**; today's 327 go into `data/validate-baseline.json` as known gaps and are listed in its report, so nothing new slips in. (c) Cross-book links stay **off** by default, with a named book.json option `wikiScope: "book" \| "library"` that you can switch per book. Say if you prefer "library" everywhere, which turns the 52 into live links. |
| D5 | The GitHub workflows `reader.yml`, `import.yml` and `sites.yml` rewrite pages on push (on any branch) and could overwrite christianity-and-islam. | **Delete all three** and the empty `sites.txt` in the first commit. Their job (inlining the reader) is replaced by the shared module. |
| D6 | The 3 note images have empty alt text. Fixing it inside the notes would be a content edit. | Add a named book.json option `alt` (map from image path to EN/ES text) that the renderer applies when the Markdown alt is empty. I write the 3 descriptions; the notes stay unchanged. |
| D7 | Private info found in the public repo (AUDIT §5: CLAUDE.md infrastructure line, Notion IDs and vault paths in 4 sugars-and-carbs notes, the-church production notes, elle-bakehouse "real case"). | I change none of these without your go-ahead. Options: (a) strip the frontmatter from the 4 notes (content change, but nothing visible changes); (b) unlist the-church `trailer` note; (c) reword CLAUDE.md. Note: git history keeps the old text either way. |
| D8 | Where does "⌂ Library" go from inside a book? | To the book's **section gallery** (e.g. `/#faith`), which is what the unused `LIBSEC` code in `book.js` was meant to do. The library top is one more tap. |
| D9 | `bikman/` (a 16 KB "moved" page) | Leave it untouched. It is already hidden (`Pulled`). |
| D10 | Missing-translation policy | As you specified: show the English note with a visible "Not yet translated" badge. No note is missing today, so nothing visible changes now. |

---

## 1. Noemi: stays where it is

- The real pages live in **`laform-git/noemi`** (a separate GitHub Pages project site at `/noemi/`). Under your rule (d): **no move, no copy.** The library only links to `https://laform-git.github.io/noemi/...`.
- The 124 redirect stubs in `iphone-y-ios/`, `toca-escucha-y-aprende/`, `mama-aprende-iphone/` and `el-mundo-en-voz-alta/` are not touched. `validate.mjs` re-checks them against `docs/noemi-checksums.txt` (part A) on every run.
- The router treats `/noemi/*` and those four folders as **external**: no click interception, no view transition, normal full navigation.
- **Service-worker fix** (the risk found in the audit): the new `sw.js` has a `BYPASS` list (`/noemi/`, the four stub folders). For those paths it never calls `respondWith`, so the browser goes straight to the network and the worker never answers for a Noemi page. On `activate` it deletes any cached entry under those paths that older versions saved, and the offline crawler skips them. The Noemi paths are listed once, in `data/sections.json` (`"frozen"`), and both `sw.js` and the router read them from there.
- The Noemi gallery card uses Noemi's colours (#e0a24a / #9a5a12) on a gradient with **no image**. Its level-2 view shows the 3 existing `sites.json` entries as plain coloured cards linking out.

## 2. Architecture

```
index.html                   library shell (small; inline styles move to lib/library.css)
books/<book>/index.html      identical shell (D2), loads /lib/app.js
books/<book>/book.json, notes/, media/, video/   moved here as-is on 2026-12-17 (git renames, content unchanged)
<book>/index.html            redirect to books/<book>/ that keeps ?query and #hash (old addresses)
lib/
  app.js         boot: read registry, start router, render first view
  router.js      parse/format routes, intercept links, history, view transitions
  i18n.js        every UI string (EN/ES), t(), language state, missing-translation policy
  registry.js    loads + caches sites.json, data/*.json, book.json files
  views/library.js   level 1 gallery + search
  views/section.js   level 2 topic grid
  views/book.js      book cover + contents (today's home())
  views/note.js      note page, pager, crumbs (today's page())
  markdown.js    frontmatter strip, first-H1 strip, wiki links, marked, DOMPurify, card split
  toc.js         contents panel, scroll-spy, section ids/slugs (same algorithm), share button
  legend.js      named legend sets (teaching / evidence)
  mermaid.js     lazy loader (unchanged behaviour)
  reader.js + reader.css   today's reader/reader.html as a module (Listen, Scroll, Voice, A−/A+, skin button, quiet-book)
  skin.js        things / thingsdark, data-theme
  offline.js     rewritten crawler driven by the registry
  sections.css   THE ONLY place section colours live (CSS variables per [data-sec])
  book.css       existing styles minus the colour tables
  library.css    gallery styles (from index.html inline blocks and library.js)
  book.js, library.js   two-line shims that load app.js, so any cached old stub still works
  tech-theme.js, icon.svg   unchanged
data/
  sections.json  order, slug, name/summary EN/ES, image key, frozen paths (no colours)
  images.json    {key, url, alt{en,es}, credit, license, sourcePage, width, height}
  legends.json   teaching + evidence sets, EN/ES wording copied from the notes
  validate-baseline.json   known, intentional gaps (D4)
scripts/
  validate.mjs   plain Node, no dependencies
  check-images.mjs
  stubs.mjs      writes the book shells (D2)
sw.js            versioned cache, BYPASS list, purge, precache list
```

**`sites.json` stays the single registry of books.** New named fields, each with a default: `kind` (`"book"` default when `path` is a folder · `"site"` for claude-school and elle-bakehouse · `"link"` for absolute URLs such as Noemi), `image` (key into `images.json`, optional), `wikiScope` lives in book.json. Every existing field is kept.

**book.json gains named options, all optional, defaults in parentheses:** `footer` (EN/ES "Study notes. Not medical advice."), `legend` (`"none"`), `wikiScope` (`"book"`), `alt` (`{}`), `film` (existing). `validate.mjs` rejects any key not on the documented list.

## 3. Routes

| Route | URL | Notes |
|---|---|---|
| library | `/` | language from `localStorage.lang` (as today) |
| library + language | `/#es`, `/#en` | new; sets and stores the language |
| section | `/#faith`, `/#es/faith` | `#faith` = today's shared section links, unchanged |
| book | `/books/<book>/`, `/books/<book>/#es/`, `/books/<book>/#en/` | as today |
| note | `/books/<book>/#es/<note>` | as today |
| note + section | `/books/<book>/#es/<note>/<section>` | as today; slugs computed exactly as today |
| legacy note | `/books/<book>/#<note>` | as today: opens in the book's first language |
| old book address | `/<book>/…` (any hash) | redirect stub → `/books/<book>/…`, hash kept; the router also rewrites such links in place so a click never takes the extra hop |
| link-out | `/claude-school/…`, `/elle-bakehouse/…`, `/claude-tips/…`, `/bikman/` | full navigation, never intercepted |
| Noemi | `/noemi/…` and the 4 stub folders | full navigation, never intercepted, never cached |

**How it feels like a single-page app:** a click on a link to `/`, `/#section` or `/books/<book>/…` (only `kind: "book"` folders) is intercepted. The router changes the URL with `history.pushState` (path changes) or the hash (in-book), then swaps `#view` inside `document.startViewTransition()` with a 250 ms cross-fade. Back/forward use `popstate`. A reload or a shared deep link loads the shell at that URL, and the same router renders it. Because the document URL really becomes `/books/<book>/`, relative paths in notes (`media/x.png`, `video/x.mp4`) keep resolving with no rewriting.
- No View Transitions support: the swap happens instantly; everything still works.
- `prefers-reduced-motion: reduce`: the router skips `startViewTransition`, and CSS disables all transition animations and smooth scrolling.
- Cross-document navigations (e.g. into claude-school) get `@view-transition { navigation: auto; }` from the library CSS. Noemi pages never opt in, so they are unaffected.
- Focus: after each swap, focus moves to the new `<h1>` (`tabindex="-1"`) and the title is updated, so screen-reader users hear the new page.

## 4. Old URLs keep working

The 27 booklets now live in `books/<book>/` (moved on your request, 2026-12-17). Each old root folder keeps only an `index.html` redirect that carries `?query` and `#lang/note/section` to the new address, so every shared link still works. Not redirected: direct links to raw files at the old address (e.g. `/<book>/media/x.png`, `/<book>/notes/…md`), which now 404. Nothing in the repo used them. `notes/`, `media/` and `video/` moved together with their book, so relative paths inside notes are unchanged. All hash forms are parsed as today (above). `claude-tips/*`, `bikman/`, and the Noemi stubs are not touched. The section slug function is copied verbatim, and a snapshot test compares all section ids in all 884 notes before and after (see §6). Old `lib/book.js` and `lib/library.js` stay as shims, so pages already cached by the old service worker still boot.

## 5. Front page

- **Level 1:** one large card per section in `data/sections.json` order (Faith, Health, Mindforge, Tech, Noemi; Mirabilia only once it has a live book). Each card shows one master image (Noemi: gradient), the section name, and a short summary over a dark scrim (contrast ≥ 4.5:1). Hover or focus reveals the summary and the section-colour accent. On touch devices the whole card is a link; nothing depends on hover.
- **Level 2** (`/#faith`): a grid of the section's books, one image each, title + one-line blurb over the image, in the section's palette. Link-outs (claude-school, elle-bakehouse) appear in their section with a small "opens site" marker.
- **Search** stays at the top. It matches books (as today) **and note titles**. The note index loads lazily on first focus by fetching the 27 `book.json` files (284 KB in total, cached offline). Results link straight to `/books/<book>/#lang/<note>`.
- Language toggle, skin button, reader tools and the Save-for-offline bar stay.
- Images: hotlinked only, recorded in `data/images.json`, rendered with `loading="lazy"`, explicit `width`/`height`, and an `onerror` fallback to the section gradient. 4 section images (Faith, Health, Mindforge, Tech; Mirabilia gets one when it has a book) + 29 book images (27 books + the 2 link-outs; none for Noemi). Sources: Wikimedia Commons and Unsplash. For religious and mental-health topics: architecture, art or nature only, with no identifiable people or branded imagery. `scripts/check-images.mjs` requires HTTP 200 and `content-type: image/*`. This machine has network access, so they will be verified, not marked UNVERIFIED.

## 6. How I'll prove nothing broke

1. **Render parity:** a scratch harness renders all 884 notes with the old `render()` and the new `markdown.js` (same marked version) and diffs the HTML. The expected diff is empty, except where the sanitiser acts, and each of those is listed.
2. **Slug snapshot:** every `sec-*` id in every note, old vs new, must be identical.
3. **Browser checks** on a local static server (site at `/`, as on GitHub Pages) with headless Chrome (installed here). Covers: deep links, back/forward, language switch, TOC, share, Mermaid, film, video, offline reload, reduced motion, and keyboard-only paths. Lighthouse runs for CLS on the gallery.
4. `validate.mjs`, `check-images.mjs`, the Noemi checksums (part A), and `git diff --stat main -- <noemi paths>` (must be empty).

## 7. Migration order (each step = one or more small commits)

1. Docs (this audit + plan + checksums). ← *this commit*
2. Retire `reader.yml`, `import.yml`, `sites.yml`, `sites.txt` (D5). Add `.gitignore` for `.DS_Store`.
3. **Service worker Noemi bypass + purge**, version bump. A safety fix that can ship on its own.
4. `lib/sections.css` + `data/sections.json`. The old JS reads colours from them; no visual change. Compare hex values.
5. `scripts/validate.mjs` + baseline + the render-parity and slug harness.
6. New modules (`markdown`, `i18n`, `router`, `views`, `toc`, `reader`, `skin`, `legend`). Not wired yet.
7. **Pilot: `insulin-resistance`** switches to the new shell. Full check list: TOC, wiki links, EN/ES, transitions, offline, the 3 images (with `alt`, D6). I report back before continuing.
8. The other 26 books: stubs regenerated with `stubs.mjs` after parity passes (christianity-and-islam last). Old per-book stubs are replaced only after the new one is verified on that book.
9. Offline crawler rewrite + precache list + version bump.
10. Front page gallery, `data/images.json`, `check-images.mjs`.
11. Remove dead code (both `TILE` tables, `COL`, the inline styles in `index.html`, `reader/reader.html` once nothing loads it). Keep the shims.
12. `docs/TEMPLATE.md`; update `README.md`.
13. Acceptance run and report.

## 8. Risks

| Risk | Mitigation |
|---|---|
| Shared `#lang/note/section` links break if the slug code changes | Copied verbatim + snapshot test over all 884 notes |
| The sanitiser strips something notes rely on (`span` colour, `video`) | Allowlist taken from the audit; parity diff lists every change |
| Visual drift ("keep the current look") | `book.css` kept; colours only *moved*; screenshot comparison of 3 books × 2 skins, before and after |
| Users still running the old service worker | New version, `skipWaiting` + `clients.claim` (as today), shims for old stubs |
| Hotlinked images disappear later | Gradient fallback; `check-images.mjs` can be re-run any time |
| The GitHub Pages user site and the `/noemi/` project site share a path space | Never create a `noemi/` folder in this repo; `validate.mjs` fails if one appears |
| Search fetches 27 JSON files | Only on first focus of the search box; cached; 284 KB in total |
| View Transitions are not supported everywhere | Pure progressive enhancement; the plain swap is the baseline |
| Workflows rewrite files on branch pushes | Removed in step 2, before anything touches `reader/` |
