# Noemi (notes for Claude)
- This is the noemi/ folder of the public Study Library repo (laform-git.github.io), served at https://laform-git.github.io/noemi/ . It moved here from the separate laform-git/noemi repo on 2026-12-17; that repo is retired: never push there. The repo's root CLAUDE.md also applies (public repo: no private info). Noemi is a blind girl (9–10 years old) who uses her iPhone only with VoiceOver and touch, never with her eyes.
- Two parts, nothing else:
  - `index.html` (/noemi/): the cover page, in the Study Library's normal look (banner, a bold warning that there is no way back from inside, and the button «Ir a Noemi Home»). It is a Study Library page shell written by `node scripts/stubs.mjs` (its text is in ../books/noemi/book.json); do not hand-edit it.
  - `home/` (/noemi/home/): her app. Spanish (es-MX) only, dark mode only, one link out: «Atrás» on the home screen (#inicio) goes back to the /noemi/ cover (Oscar 261220); otherwise only media links that open another app. It is installable: `home/manifest.json` has start_url and scope `./`, so the home-screen app stays inside /noemi/home/.
- The old pages (iphone-y-ios/, toca-escucha-y-aprende/ with the mom notes, libreria.html, lecturas/*.html, juegos/, lib/) were deleted on 2026-12-17 with no redirects, as Oscar asked. Do not bring them back. A read-only copy is kept in ../archive/noemi-2026-12-17/ (not linked, not to be edited). The iPhone lessons for adults live in the Study Library (books/iphone/), shown as a card under the banner of the /noemi/ cover page, not inside home/.
- Test locally from the repo root: `node scripts/serve.mjs` (add `--lan` for the iPhone), then open http://127.0.0.1:8765/noemi/home/. Then test with VoiceOver on a real iPhone: the browser cannot tell you how it sounds.
- Shared editing: other AI sessions (e.g. Grok) may push to this repo. Always git pull before editing and before pushing; follow every rule in this file.

## How home/ works
- One page, `home/index.html` + `home/app.js` + `home/app.css` + `home/sonidos.js` (Web Audio reward sounds and lesson progress). Each screen is a hash address: #inicio, #toca, #nivel/1, #leccion/5/p3, #sonidos, #diploma, #libreria, #favoritos, #cat/2, #libro/2/0, #reproductor, #lectura/9/0/3, #juego/8/0.
- Home (#inicio) has «Atrás» (to the /noemi/ cover) on top, then exactly two main buttons: «Toca, escucha y aprende» (her lessons) and «Mi librería» (audio, readings, music, podcasts).
- Data, all in `home/datos/` (never hand-edit the generated ones):
  - `toca.json`, generated: `python3 noemi/_fuente/toca/build.py` from `_fuente/toca/*.py` (see `_fuente/toca/LEEME.md`).
  - `lecturas/<name>.json`, generated: `python3 noemi/_fuente/lecturas/build.py` from `_fuente/lecturas/<name>.md` (see `_fuente/lecturas/LEEME.md`).
  - `medios.json`, edited by hand: her library.
  - `que-sonido.json`: the sounds of the game «¿Qué sonido es?». Its section «Sonidos del mundo» (the game and farm-animal sounds) was removed from her library on 2026-12-18 (Oscar: too childish, she is 10 and already reading); the file and the game code stay, unlinked.
- Progress is kept on her iPhone in localStorage (toca-progreso, toca-sonidos, noemi-favs, noemi-ultimo, noemi-libro:*, noemi-pos:*, lectura:*). Keep those key names: changing them loses her stars and places.

## Her library (home/datos/medios.json)
- `{"categorias":[{"nombre":"Audio cuentos","items":[…]}]}`. An item is one of:
  - `{"titulo","autor","partes":[{"titulo","archivo"}]}` a book or album (plays in the app);
  - `{"titulo","archivo"}` one audio file;
  - `{"titulo","autor","enlaces":[{"titulo","enlace"}]}` a list of outside links (YouTube, Spotify);
  - `{"titulo","autor","enlace":"https://…"}` one outside link (opens another app);
  - `{"titulo","autor","lectura":"<name>"}` a reading from home/datos/lecturas/<name>.json;
  - `{"titulo","autor","juego":"que-sonido"}` the game.
- YouTube links (music, videos, prayers; Oscar 261218) play inside her app: enlace() turns any YouTube video or playlist link into an in-app screen (#yt/…) with «Atrás» on top and YouTube's own embedded player below (youtube-nocookie). Leaving the screen removes the player, so it stops. Other links still open another app.
- Podcasts (Oscar 261218) play inside her app, never in the Podcasts app (she could not get back from it): each item in «Podcasts» is a book with its latest 12 episodes, linked from the podcast's public feed. Refresh them with `python3 noemi/_fuente/podcasts.py`; to add one, put {"titulo": "…", "podcast": "<Apple Podcasts id>"} in that category and run it.
- Audio files: links to free content (LibriVox, archive.org) or Oscar's own recordings in home/audio/ (under 100 MB each; keep the repo under ~1 GB). Never copyrighted files (Bishop Barron / Word on Fire, Audible, purchased music): those go as links ("enlace") or in the private iCloud folder.
- Readings: categories named «Lee …». Titles in Spanish, short and clear: VoiceOver reads them as buttons.

## Standing rules for everything she uses (Oscar)
- Function over looks (Oscar 261218): her app is for finger touch and VoiceOver, not for the eyes. Easy navigation and big, predictable buttons in the same places come first; no effort on images, balance or decoration. (The Study Library pages stay visual.)
- Written for age 9–10, Spanish (Mexico). Nothing visual in the text: no «mira», «cierra los ojos», no colour as the only clue.
- Every reading is paged (one part per screen) and includes an age-appropriate meditation (sound, touch and smell imagery, never visual), and a «Para pensar en tu corazón» question per part.
- NO personal content: no family names beyond her first name, no addresses, no family voice messages, no recordings or notes from Oscar's personal files, no Mexican music section.

## VoiceOver rules for home/ (do not break these)
- One column. Every screen, top to bottom: «Atrás» (not on #inicio; always at the top, same place: in a lesson it goes to the previous screen, and on the first screen to the lesson list), ONE paragraph with all the screen's text, then full-width buttons. She drags a finger down the screen or swipes right to hear each one, and double-taps to use it.
- The screen's text is ONE `<p class="bloque">` holding plain text only (paragraphs separated by "\n\n", shown with white-space: pre-line). No <b>, <a>, <span> or other inline tags inside it: each one splits the text into separate VoiceOver stops. Do not use role="text" (non-standard; it still splits) and do not hide visible text with aria-hidden behind an invisible copy (it leaves silent areas when she explores by touch).
- After every screen change the focus goes to that paragraph (tabindex="-1", focused about 150 ms after the screen is drawn); when going back, it goes to the button she came from. «Atrás» always goes to the screen above, never to the previous page in history, and never leaves home/: there is no way back to the library from inside (on purpose; the cover page warns about it). Lesson screens (Oscar 261218): «Atrás» at the top, then the text, then «Siguiente» always shown (questions too), then «Salir a las lecciones».
- Buttons: native <button> (or <a> for outside links), one short Spanish label, plain text. No emoji or symbols (▶ ☰ ‹ ★ · / →): VoiceOver reads them aloud ("triángulo negro…"). No title attributes, no icons without text, no nested buttons, no <select>, no <details>, no sliders.
- Nothing fixed or sticky, no animations, no layout that moves while she touches it. Do not re-draw a screen while she is on it (it throws VoiceOver back to the top): change a button's text in place instead.
- Answers and outcomes: put the result in a paragraph and move focus there (it is read, then a swipe right reaches «Siguiente»). For a wrong option in «busca», stay on the same button and announce with the live region (#aviso).
- Audio: one <audio> element for the library (one <video> only for video files), never autoplay on load; play only after a double-tap. Media Session is set, so the lock screen and the two-finger double-tap (magic tap) play and pause. The reward sounds are Web Audio (sonidos.js).

## VoiceOver quirks to remember (iOS Safari)
- Inline tags split text into separate swipe stops; a single text node is one stop and is read in full.
- Moving focus right after inserting content often fails: wait ~150 ms. Focus also has to land on an element with tabindex, or VoiceOver jumps to the top.
- When a focused button's label changes, VoiceOver may or may not read it again: for toggles (favoritos, velocidad, dormir, sonidos) the app also says the new state through the live region.
- Live regions (aria-live) are read late or dropped if VoiceOver is busy; never rely on them alone for something important.
- VoiceOver talks over the audio and the audio ducks while it speaks; that is why the player does not change labels while playing and nothing plays automatically when a screen opens.
- In the installed (home-screen) app there is no browser back button and outside links open in a sheet with «Listo» at the top left to come back. In Safari, the two-finger scrub gesture goes back one screen.
- Numbers can be turned into phone links (format-detection is off for that reason). Text with «·» or «/» is read as "punto medio" / "barra".
