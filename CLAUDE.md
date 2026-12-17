# Study Library (notes for Claude)
- What this repo is: Oscar's public Study Library website (GitHub Pages: https://laform-git.github.io/). Study booklets (book.json + notes/) live in books/<name>/ (e.g. books/aquinas/, books/bikman-biology/); the home page index.html lists them from sites.json.
- Old root folders of moved booklets (e.g. aquinas/) hold only a redirect index.html to books/<name>/ that keeps the #lang/note/section hash; never put content there.
- Standalone sites (claude-school/, elle-bakehouse/) and redirect folders (claude-tips/, bikman/) stay at the root.
- Noemi lives in the separate repo laform-git/noemi (served at /noemi/). Its root redirect folders here (iphone-y-ios/, toca-escucha-y-aprende/, mama-aprende-iphone/, el-mundo-en-voz-alta/) are frozen: never edit or move them (checksums in docs/noemi-checksums.txt).
- To add a booklet: put it in books/<name>/, add an entry to sites.json (name, section, path "books/<name>/", blurb, langs, status), then check that it loads on the live site.
- Related work: LAFORM's FileMaker code lives in the private repo laform-git/laform-estimate (FileMaker Server runs on the office Mac mini). Notes and logs live in Oscar's Dropbox, not in this repo.
- Habit: pull = OPEN (start of a session), push = CLOSE (end of a session). GitHub holds the code; Dropbox holds outputs and notes only.
- This repo is PUBLIC: never put passwords, server addresses, client names or private notes here.
