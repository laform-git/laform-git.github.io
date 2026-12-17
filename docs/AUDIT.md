# Study Library: audit before the template refactor

Date: 2026-12-17 · Branch: `template-refactor` · Base commit: `9d9a570`
Note (2026-12-17, after the audit): the 27 booklets were moved to `books/<name>/`; the old root folders are now redirects. Paths below describe the repo as audited.
Scope: read-only. No site code was changed for this audit. The only new files are this document and `docs/noemi-checksums.txt`.

How the numbers were produced: a Node script read every `book.json`, every listed note (884 files), and `sites.json`. It checked file existence and orphans, frontmatter, raw HTML, wiki links, images, emoji and syntax features. Noemi was checked against the live site and a fresh clone of `laform-git/noemi`.

---

## 1. Noemi: where it really lives (answers first)

| Question | Answer |
|---|---|
| Where are the real `/noemi/` pages served from? | **The separate public repo `laform-git/noemi`**, published as a GitHub Pages *project site* (branch `main`, root folder) at `https://laform-git.github.io/noemi/`. Confirmed with the GitHub Pages API and by fetching the live pages (HTTP 200). Commit `9d9a570` in this repo ("Toca e iPhone y iOS se mudan al repo noemi") moved them there on 2026-12-10. |
| Which root Noemi files in this repo are real content? | **None.** All 124 tracked files under `iphone-y-ios/`, `toca-escucha-y-aprende/`, `mama-aprende-iphone/` and `el-mundo-en-voz-alta/` are redirect stubs (342–603 bytes, `meta refresh` + `location.replace`). |
| Which are only redirects? | All 124. 121 point to absolute `https://laform-git.github.io/noemi/...` URLs; the 3 in `el-mundo-en-voz-alta/` point *relatively* to `../toca-escucha-y-aprende/...`, which then redirects to `/noemi/` (a two-hop chain). All 92 distinct `/noemi/` targets returned HTTP 200 on 2026-12-17. |
| Which Noemi pages use relative paths that a move would break? | In this repo, only the 3 `el-mundo-en-voz-alta/` stubs (they depend on `toca-escucha-y-aprende/` staying where it is). In `laform-git/noemi`, pages link relatively *inside* that repo only (`../`, `../libreria.html`, `../lecturas/lectura.css`). Nothing there uses root-absolute paths, links back into this repo, or depends on files here. That repo keeps its own copy of `lib/tech-theme.js` (per its CLAUDE.md). |
| Decision under rule (d) | Noemi lives in another repo, so **nothing is moved or duplicated.** The library only links to `/noemi/...` addresses. The 124 stubs here stay byte-identical. |
| Checksums | `docs/noemi-checksums.txt`. Part A covers the 124 stubs in this repo; part B covers all 180 tracked files of `laform-git/noemi` at commit `0489b63` (for reference only). Both verified OK when written. |

### Risk found: the library's service worker reaches into Noemi today
- `sw.js` sits at the site root, so its scope is `/`. Because `/noemi/` has the **same origin**, any browser that has opened the library routes Noemi page requests through this worker. The worker is network-first and **saves a copy of every same-origin response**, Noemi pages included. Offline, it serves that saved copy. For an unsaved address it can fall back to the parent folder or the **library home page** instead of Noemi.
- `lib/offline.js` ("Save library for offline") walks every `sites.json` entry that is not `Pulled`. The three Noemi entries are absolute same-origin URLs, so it downloads and caches Noemi pages and the files they reference.
- `laform-git/noemi` has no service worker of its own (`/noemi/sw.js` is 404), so there is no conflict, but Noemi pages can be served stale from the library's cache.
- Handling (see PLAN): the new worker never intercepts `/noemi/` or the four redirect-stub folders, purges any cached copies when it activates, and the offline crawler skips them.

---

## 2. Folder inventory

### Uses the shared template (`lib/book.js` + `lib/book.css` + `book.json` + `notes/en|es/*.md`): 27 books

| Book | Section | Sections | Notes (EN = ES) | Extra assets | Stub differs from the standard? |
|---|---|---|---|---|---|
| abnormal-psychology | Health | 3 | 19 | | no |
| apologetics-qa | Faith | 13 | 163 | | footer text |
| aquinas | Faith | 1 | 8 | | no |
| architects | Mindforge | 3 | 13 | | no |
| bikman-biology | Health | 1 | 6 | | no |
| bikman-endocrinology | Health | 1 | 8 | | no |
| bikman-physiology | Health | 1 | 7 | | no |
| bikman-why-we-get-sick | Health | 1 | 6 | | no |
| christianity-and-islam | Faith | 4 | 12 | | **yes**: 16 KB, the reader tools inlined (see §4) |
| creator-evidence | Faith | 1 | 6 | | footer text |
| depression | Health | 7 | 14 | | no |
| god-bible-humanity | Faith | 1 | 7 | | footer text |
| insulin-resistance | Health | 4 | 7 | `media/` (3 PNG) | no (the reference stub) |
| jehovahs-witnesses | Faith | 3 | 18 | | no |
| jp2-jesus-christ | Faith | 1 | 1 | | no |
| mass-step-by-step | Faith | 1 | 6 | `media/` (2 MP4, 2 JPG posters), `film` | footer text |
| mere-christianity | Faith | 5 | 34 | | footer text |
| mormonism | Faith | 3 | 18 | | no |
| nutrition | Health | 1 | 8 | | no |
| on-narcissism | Mindforge | 1 | 5 | | footer text |
| perfect-sleep | Health | 7 | 23 | | no |
| pharma-industry | Health | 1 | 7 | | no |
| plan-your-life | Mindforge | 1 | 6 | | footer text |
| sins-and-virtues | Faith | 1 | 7 | | no |
| sugars-and-carbs | Health | 3 | 6 | `media/` (3 PNG, same files as insulin-resistance) | no |
| the-church | Faith | 5 | 14 | `video/` (2 MP4) | no |
| western-civilization | Mindforge | 1 | 13 | `media/` (2 MP4, 2 JPG), `film` | footer text |

Totals: 27 books, 75 sections, 442 notes, 884 Markdown files (8.8 MB).
Integrity is clean: **0 missing files, 0 orphan files, 0 duplicate ids, 0 notes missing a language** (every note has both EN and ES), 0 BOM, 0 CRLF.

The only differences between the 26 small stubs are `<title>`, `<meta description>`, and the footer text. The footer is either "Study notes. Not medical advice." (default), "Study notes." (7 books), or a custom line for apologetics-qa.

### Does not use the template

| Folder | What it is | Handling |
|---|---|---|
| `claude-school/` | 17 lessons × EN/ES of hand-built HTML (34 pages + 2 indexes), with its own `style.css`, `theme.css` and `theme.js`. It uses components the template has no equivalent for: lesson cards, checkboxes (`cb`, 144 uses), coloured chips (`ch`), quote blocks, tables, `details` quizzes and flow diagrams. There is **no Markdown source** in the repo. | **Ask first.** Converting it would change its content and look. Recommendation: keep it as a standalone **link-out card** for now (see PLAN, decision D3). |
| `claude-tips/` | 28 redirect stubs to `claude-school/` (replaced 2026-12). Not in `sites.json`. | Leave untouched; it only redirects. |
| `elle-bakehouse/` | A standalone Spanish site, a three-phase case study (7 pages). Loads `../lib/tech-theme.js`. | **Do not convert.** Link-out card. Keep `lib/tech-theme.js` at its path. |
| `bikman/` | 16 KB "moved" page (status `Pulled`): one sentence linking to the four Bikman booklets, plus an inlined copy of the reader tools. | Not notes. Leave untouched (or replace it with a plain redirect to the Health section, if you approve). Not shown in the gallery (already `Pulled`). |
| `el-mundo-en-voz-alta/` | **Noemi**: 3 redirect stubs (an old name of Toca), relative redirect to `../toca-escucha-y-aprende/`. Not in `sites.json`. | Frozen (Noemi). |
| `iphone-y-ios/`, `toca-escucha-y-aprende/`, `mama-aprende-iphone/` | **Noemi** redirect stubs (see §1). | Frozen. |
| `reader/reader.html` | The shared reading tools: Listen (text-to-speech), auto-scroll, voice picker, A−/A+ text size, the Light/Dark skin button, and the "quiet-book" style. `book.js` and `library.js` fetch it at runtime and **eval its scripts**. | Becomes a proper module (`lib/reader.js` + CSS) with the same behaviour and the same `localStorage` keys. |
| `lib/tech-theme.js` | Light/Dark toggle for light-only pages (used by `elle-bakehouse`). | Keep as is. |

`sites.json` vs folders: every `book.json` folder is listed. The listed entries without a `book.json` are `bikman/` (Pulled), `claude-school/` and `elle-bakehouse/` (link-outs), plus the 3 Noemi URLs.

---

## 3. Quirks beyond the inventory in the request, and how each will be handled

### 3.1 book.json and the note schema

| Key | Where | Count | Handling |
|---|---|---|---|
| `langs`, `title`, `titleHtml`, `eyebrow`, `lede`, `sections` | every book | 27 | Supported as today. `titleHtml` is trusted HTML (only `<span>` is used); the validator restricts it to `<span>`. |
| `film.{en,es}.{src,poster,label}` | mass-step-by-step, western-civilization | 2 | Supported as today. `title` is not used anywhere, even though the old comment mentions it. `src` and `poster` include cache-busting `?v=N`. |
| `sections[].title`, `sections[].notes` | all | 75 | Supported as today. |
| `notes[].id`, `.en`, `.es` | all | 442 | Supported as today. |
| `notes[].<lang>.title`, `.file` | all | 884 | Supported as today. |
| **`notes[].<lang>.h1`** | 848 of 884 | | **Not in the request's list.** It holds the original vault heading and is used only as a wiki-link alias. Keep it and document it. |
| **`notes[].<lang>.aka`** | all 884 | | **Not in the list.** Extra wiki-link aliases (array). Keep it and document it. |
| footer text | inside the stub HTML, 3 variants | 27 | **New named option** `footer` in book.json (default: "Study notes. Not medical advice." in EN/ES). Moving it out of the stub is what lets the stubs become identical. |

### 3.2 Note bodies

| Quirk | Count | Handling |
|---|---|---|
| Wiki links `[[target]]` | 1,626 | Supported. Resolved by title, `h1`, file name or `aka`, after normalising (lower case, letters and digits only, Spanish accents kept). |
| `[[target\|alias]]` | 168 | Supported. |
| `[[target#heading]]` | **0 found** | Still supported; it will link to the matching section address. |
| **Wiki links that resolve to nothing** | **327** in 11 books (216 distinct targets) | Today they silently render as plain text. These are Obsidian-vault references to notes that were never published (e.g. "Trinity", "Apologetics", "PERFECT SLEEP — 01 Sleep Architecture" from inside depression). **52 of them would resolve to a note in a *different* book** (e.g. depression → perfect-sleep). Handling: keep plain-text rendering. The validator reports them. Whether they fail the build, and whether to enable cross-book links, is decision D4 in PLAN. |
| Tables | 172 notes | Supported (GFM). |
| Mermaid code blocks | 8 notes (creator-evidence s1–s4, EN/ES) | Supported. Mermaid is lazy-loaded only on those pages, pinned at 10.9.1 with `securityLevel: strict`, as today. |
| Raw HTML | **11 notes**, 3 tags only: `<span style="color:#c0392b"><b>Posture: …</b></span>` (mass-step-by-step m1–m4, EN/ES) and `<video … src="video/…mp4" style="…">` (the-church c00 EN/ES, `es/trailer.md`) | Today **nothing is sanitised**. The new renderer runs a sanitiser with a documented allowlist: those tags, `style` limited to a short list of properties, `src` limited to same-folder or https. `div`, `details`, `img` and `iframe` from the request's list do not appear in any note today, but the allowlist covers `details`/`summary`/`img`/`div`. |
| Frontmatter | 4 notes (sugars-and-carbs `gi.md`, `too-much-sugar.md`, EN/ES). Keys: `notion_id`, `topic`, `date`, `source`, `destination`, `reviewed`, `tags`, `aliases`, plus a non-key line `Open in Notion: https://…` | Parsed and **never rendered** (as today). `aliases` will also count as wiki-link aliases. See §5: these contain private workspace data. |
| Leading `# Title` line | 788 notes have one, 94 have none, **2 have two** (christianity-and-islam `aquinas.md` EN/ES repeat the title on line 3) | Kept as today: the first `# ` line is removed because the page shows the title from book.json. The duplicate in `aquinas.md` still shows inside the page today; fixing it means editing content, so it is reported, not changed. |
| Line breaks | marked runs with `breaks: true` | Kept, because turning it off would reflow hundreds of notes. |
| Cards | the body is split into a card at each `<h2>`, with colours cycling `c0..c3`; a leading intro card; trailing `<hr>` removed | Kept exactly. |
| Section addresses | every `<h2>` gets `id="sec-<slug>"`. The slug: lower case, accents stripped, non-alphanumerics → `-`, max 60 chars, duplicates `-2`, `-3`… | **Must stay byte-for-byte identical**, or shared `#lang/note/section` links break. The pilot will snapshot every slug in all 884 notes before and after. |
| Hash forms | `#es/note/section`, `#es/note`, `#es/`, and the **legacy `#note`** (no language: opens in the first language) | All kept. |
| Code blocks without a language | 2 (one EN, one ES) | Supported; nothing special. |
| Hashtag lines `Tags: #Apologetics …` | 28 notes (the-church) | Rendered as plain text, as today. Documented. |
| Images | 14 references to 3 local PNGs (insulin-resistance, sugars-and-carbs). **All have empty alt text.** None missing. | Accessibility gap. Proposed fix without editing notes: a new named book.json option `alt` (map from media path to EN/ES text). Your call (decision D6). |
| Video | 3 inline `<video>` tags (the-church) + 2 `film` covers | Kept. |
| Hand-made links to `#…` or relative `.md` files | 0 | Nothing to handle. |
| Footnotes, callouts `> [!NOTE]`, math, task lists, `==highlight==`, `![[embeds]]`, `%%comments%%` | 0 each | Not supported, and the validator flags them if they appear. |

### 3.3 Emoji markers: two different legends, not one
The markers mean **different things in different books**:
- **Teaching labels** (Faith): `✅ Dogma · 🟢 Common doctrine · 🟡 Theological opinion · 🔴 Devotional` (spelled out in the-church `c00`, jehovahs-witnesses `n00`, mormonism `n00`).
- **Evidence labels** (Health): `🟢 Strong · 🟡 Moderate · 🟠 Preliminary …` (spelled out in depression `01`). Several Health books also use `✅` and `🔴`.
- `🕯 Reflect` is a prayer/reflection marker in 7 Faith books. `⚠` (warning) appears in 4 books, `❌` in 2. `®` (326 uses) belongs to the "Appologetics® Q&A" name.

Counts across all notes: ✅ 4,656 · 🟢 2,811 · 🟡 2,599 · 🔴 1,196 · 🕯 248 · 🟠 38 · ⚠ 34 · ❌ 30.

Handling: a single legend component, but with **named legend sets** defined once (`data/legends.json`). Each book opts in with `legend: "teaching" | "evidence" | "none"` (default `"none"`, so nothing changes until a book opts in). The wording is copied from the notes that already define it. One global legend would mislabel half the library.

### 3.4 Theme, colours and skins

Section colours are defined in **four** places today, not two:

| Where | Faith | Health | Mindforge | Mirabilia | Tech | Noemi |
|---|---|---|---|---|---|---|
| `TILE` in `lib/book.js` **and** `lib/library.js` (tile gradient a/b) | #a52a2a / #5e0f0f | #4fb393 / #1f6b55 | #a873cc / #62307f | #d77aa3 / #8f3561 | #6a95d4 / #28508a | #e0a24a / #9a5a12 |
| `COL` in `lib/library.js` (section banner and chip) | #8b1a1a | #2f8f74 | #8a4fb0 | #b8487a | #3b6fb6 | #b8741a |
| `lib/book.css` `[data-sec]` light palette: accent | #8b1a1a | #2f7a5c | #6a3fa0 | #a63d6e | #2b5a9c | none |
| `lib/book.css` `[data-sec]` bg / surface / ink / muted / rule / accent-soft | #fbf5f4 #fffcfb #24130f #7a5f5a #efdcd8 #f3dcda | #f3f6f2 #fcfdfb #18211b #647068 #dde6dd #e2f0e8 | #f7f4fb #fefdff #1f1a2b #6c6680 #e7e1f0 #efe7f9 | #fbf4f7 #fffdfe #2a1820 #7a6470 #efdfe6 #f8e6ee | #f2f6f9 #ffffff #13222b #5f7480 #dbe5ea #e3edf9 | none |
| `lib/book.css` card frames c0 / c1 / c2 / c3 | #8b1a1a #2f7a6b #b4532a #6f4a8e | #2f7a5c #2f7286 #b07a2a #7a5a9e | #6a3fa0 #2f7286 #b0602a #3d6b4f | #a63d6e #2f7286 #b07a2a #6f4a8e | #2b5a9c #2c8a6a #c27c2c #6b55a8 | none |

Plus the default frames (no section): #2f8f74 #3b6fb6 #b7791f #8a4fb0. The dark skin (`thingsdark`) has **no per-section palette**. **Mirabilia has no books**, so it is hidden in the gallery but its colours are kept.
Handling: one file, `lib/sections.css`, holds every value above as CSS variables per `[data-sec]`. JavaScript stops carrying colour tables and sets `data-sec` instead. The PLAN lists the hex values to compare after the change.

Other theme state: `data-skin` = `things` | `thingsdark` (key `skin`), `data-theme` = light | dark, `data-sec` (cached per page in `sec:<pathname>`), and the "quiet-book" style overrides (Literata serif, flat cards), which apply to **every** book because they ship inside `reader/reader.html`. The home page has a separate "Claude skin" (warm paper, clay accent #c96442 / #d77757) injected by `library.js`.

### 3.5 localStorage keys in use (they must keep working)
`lang`, `skin`, `fs` (text size), `voice`, `sec:<pathname>`, `offlineSaved`, `ct-theme` (tech-theme / claude-school).

### 3.6 Front page today
`index.html` (75 KB: 8 inline `<style>` blocks, inline reader tools, two base64 PNGs) + `lib/library.js` (26 KB). It lists **books** (not notes) as tiles grouped by section, with a search box that filters books by name, blurb and label only, section chips, `#faith`-style section links, an EN/ES switch, and a Save-for-offline bar. **Notes cannot be searched today.**

### 3.7 GitHub workflows (these act as a build step today)
- `reader.yml`: on any push that touches `reader/reader.html` (**on any branch**), it rewrites `index.html`, `bikman/index.html` and `christianity-and-islam/index.html` with the reader inlined, then commits. That is why christianity-and-islam's stub is different. **It would fire on this branch as soon as reader.html changes.**
- `import.yml`: manual. Overwrites `bikman/index.html` and `christianity-and-islam/index.html` with copies from two Netlify sites. Running it now would **destroy** the christianity-and-islam booklet stub.
- `sites.yml`: copies the sites listed in `sites.txt`, which is empty. Unused.
Handling: retire all three in the first commit (decision D5).

### 3.8 Accessibility today
- No `prefers-reduced-motion` handling anywhere (smooth scrolling and transitions always run).
- Several controls set `outline:none` on `:focus-visible` with only a background change, which gives weak visible focus.
- The 3 note images have empty alt text (see §3.2).
- Good already: 44 px touch targets on most buttons, `aria-label`s on icon buttons, `aria-live` on the offline status.

### 3.9 Other
- `sites.json` field `langs` is a display string ("English · Español"), not a list. It is kept as a display field; book languages come from `book.json`.
- `README.md` is out of date ("Bikman Study Hub, Christianity and Islam").
- `.DS_Store` files are untracked but not ignored (there is no `.gitignore`).
- `book.js` computes the section anchor for the Library button (`LIBSEC`) but never uses it: the button always goes to the library top.
- The media in `insulin-resistance/media` and `sugars-and-carbs/media` are the same three PNGs (duplicated, 480 KB). Not changed (the request says not to move media).
- Large tracked media: western-civilization 68 MB, the-church 34 MB, mass-step-by-step 6.5 MB. Not touched.

---

## 4. The "odd folders" from the request, resolved

| Folder | Verdict |
|---|---|
| `bikman/` | Not notes: a "moved" notice (status `Pulled`). Not converted. |
| `claude-school/` | Lesson pages in HTML with no Markdown source. Converting changes content → **ask** (D3). Recommended: link-out card. |
| `el-mundo-en-voz-alta/` | Noemi redirect stubs. Frozen. |
| `claude-tips/` | Redirect stubs to claude-school. Untouched. |
| `christianity-and-islam/` | **Really a normal book.** Its stub differs only because `reader.yml` inlined the reader tools. It folds into the template with no content change. |
| `elle-bakehouse/` | Standalone site. Link-out card, not converted. |

---

## 5. Possible private information in this public repo (flagged, not changed)
1. **`CLAUDE.md`** names the private repo `laform-git/laform-estimate` and says FileMaker Server runs on the office Mac mini. That is not an address or a password, but it describes internal infrastructure in a public file.
2. **sugars-and-carbs `gi.md` and `too-much-sugar.md` (EN and ES)**: the frontmatter holds Notion page IDs, "Open in Notion" links (`app.notion.com/p/…`) and a personal vault folder path (`destination: 04-HEALTH/NUTRITION/02 SUGARS & CARBS`). It is not rendered on the page but is public in the repo and its history.
3. **the-church `en/trailer.md`** is production notes: vault folder paths, narrator-voice details and render dates. It is a listed, rendered note.
4. **`elle-bakehouse/`** calls itself "un caso real" for a named bakery business. If that is a LAFORM client or a private person's business, it conflicts with the "no client names" rule. Please confirm.
No emails, IP addresses, server addresses, passwords or API keys were found (searched all tracked text files).
