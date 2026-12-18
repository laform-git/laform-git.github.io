/* Every interface string, in one place. Content strings (book titles, notes) come from the data files.
   Missing-translation policy: show the English text and, for a whole note, a visible "not yet translated" badge. */
export const LANGS = ["en", "es"];
export const LANG_NAME = { en: "English", es: "Español" };

const UI = {
  en: {
    brand: "Study Library", tagline: "Concise notes from a personal library — to read, listen to, and share.",
    library: "Library", sections: "Sections", search: "Search books and notes…", searchLabel: "Search the library",
    noResults: "Nothing found.", books: "Books", notes: "Notes", book: "book", booksN: "books", notesN: "notes",
    open: "Open", openSite: "Opens its own site", openNoemi: "Opens Noemi's site", start: "Start reading",
    contents: "Contents", prev: "Previous", next: "Next", index: "Index", section: "Part", of: "of",
    loading: "Loading…", loadError: "This page could not be loaded. Check the connection and try again.", retry: "Try again",
    notFound: "Page not found", notFoundText: "This address does not match any book or note.", backHome: "Back to the library",
    share: "Copy a link to this section", copied: "Link copied", untranslated: "Not yet translated — shown in English", untranslatedEs: "Not yet translated — shown in Spanish",
    moreResults: "{n} more: type more to narrow it down", close: "Close",
    backTo: "Back to {s}", autoscroll: "Autoscroll", autoscrollLong: "Scroll the page automatically", slower: "Slower", faster: "Faster",
    copyPrompt: "Copy", copiedPrompt: "Copied", copyPage: "Copy", copyPageLong: "Copy page contents", copiedPage: "Page copied", copyFailed: "Could not copy: select the text and copy it",
    listen: "Listen", stop: "Stop", smaller: "Smaller text", larger: "Larger text", readAloud: "Read this page aloud",
    dark: "Dark", light: "Light", theme: "Switch light or dark theme", language: "Language",
    saveOffline: "Save library for offline", updateOffline: "Update offline copy", saving: "Saving", savedOn: "Saved for offline",
    offlineHint: "Keeps every book (English and Spanish) on this device.", offlineFail: "Could not save. Check the connection and try again.",
    photo: "Photo", footer: "Study notes, published from a personal library.", skip: "Skip to content",
    shortIntro: "Short introduction", keyHint: "Tip: ← and → move between notes."
  },
  es: {
    brand: "Notas de estudio", tagline: "Apuntes breves de una biblioteca personal — para leer, escuchar y compartir.",
    library: "Biblioteca", sections: "Secciones", search: "Buscar libros y notas…", searchLabel: "Buscar en la biblioteca",
    noResults: "No se encontró nada.", books: "Libros", notes: "Notas", book: "libro", booksN: "libros", notesN: "notas",
    open: "Abrir", openSite: "Abre su propio sitio", openNoemi: "Abre el sitio de Noemi", start: "Empezar a leer",
    contents: "Contenido", prev: "Anterior", next: "Siguiente", index: "Índice", section: "Parte", of: "de",
    loading: "Cargando…", loadError: "No se pudo cargar esta página. Revisa la conexión e inténtalo de nuevo.", retry: "Reintentar",
    notFound: "Página no encontrada", notFoundText: "Esta dirección no corresponde a ningún libro ni nota.", backHome: "Volver a la biblioteca",
    share: "Copiar un enlace a esta sección", copied: "Enlace copiado", untranslated: "Aún sin traducir — se muestra en inglés", untranslatedEs: "Aún sin traducir — se muestra en español",
    moreResults: "{n} más: escribe más para acotar", close: "Cerrar",
    backTo: "Volver a {s}", autoscroll: "Auto", autoscrollLong: "Desplazar la página automáticamente", slower: "Más lento", faster: "Más rápido",
    copyPrompt: "Copiar", copiedPrompt: "Copiado", copyPage: "Copiar", copyPageLong: "Copiar el contenido de la página", copiedPage: "Página copiada", copyFailed: "No se pudo copiar: selecciona el texto y cópialo",
    listen: "Escuchar", stop: "Detener", smaller: "Texto más pequeño", larger: "Texto más grande", readAloud: "Leer esta página en voz alta",
    dark: "Oscuro", light: "Claro", theme: "Cambiar tema claro u oscuro", language: "Idioma",
    saveOffline: "Guardar la biblioteca sin conexión", updateOffline: "Actualizar copia sin conexión", saving: "Guardando", savedOn: "Guardada sin conexión",
    offlineHint: "Guarda todos los libros (inglés y español) en este dispositivo.", offlineFail: "No se pudo guardar. Revisa la conexión e inténtalo de nuevo.",
    photo: "Foto", footer: "Notas de estudio, publicadas desde una colección personal.", skip: "Ir al contenido",
    shortIntro: "Introducción breve", keyHint: "Consejo: ← y → pasan de una nota a otra."
  }
};

/* footer line under a book, by section (a book can override it with book.json "footer") */
const FOOTER = {
  en: { health: "Study notes. Not medical advice.", default: "Study notes." },
  es: { health: "Notas de estudio. No son consejo médico.", default: "Notas de estudio." }
};

let current = "en";
try { if (LANGS.includes(localStorage.getItem("lang"))) current = localStorage.getItem("lang"); } catch (e) {}

export function getLang() { return current; }
export function setLang(l) {
  if (!LANGS.includes(l)) return;
  current = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  document.documentElement.lang = l;
}
/* interface string */
export function ui(key, l = current) { return (UI[l] && UI[l][key]) || UI.en[key] || key; }
/* content field: a string, or {en, es}; falls back to English */
export function t(v, l = current) {
  if (v == null) return "";
  if (typeof v === "string") return v;
  return v[l] || v.en || "";
}
/* sites.json style fields: name / name_es */
export function tf(entry, key, l = current) { return (l === "es" && entry[key + "_es"]) || entry[key] || ""; }
export function footerFor(sectionId, book, l = current) {
  if (book && book.footer) return t(book.footer, l);
  const f = FOOTER[l] || FOOTER.en;
  return f[sectionId] || f.default;
}
