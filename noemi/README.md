# Noemi

https://laform-git.github.io/noemi/ : una página corta que explica qué es esto, y **Noemi Home** (`home/`), la app de Noemi para iPhone con VoiceOver: sus lecciones «Toca, escucha y aprende» y «Mi librería».

**Agregar algo a su librería:** una línea en `home/datos/medios.json`, en la categoría que corresponda:

```json
{ "titulo": "El león y el ratón", "archivo": "audio/el-leon-y-el-raton.mp3" }
{ "titulo": "Video de la misa", "enlace": "https://www.youtube.com/watch?v=..." }
```

Vive en la carpeta `noemi/` del repo laform-git.github.io. Lecciones: `python3 noemi/_fuente/toca/build.py`. Lecturas: `python3 noemi/_fuente/lecturas/build.py`. Reglas completas en `CLAUDE.md`.

Solo grabaciones propias o contenido libre: el sitio es público.
