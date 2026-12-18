# Fuente de las lecciones

Las páginas `leccion-N.html` y `leccion-N-mama.html` y el `index.html` de esta carpeta se generan con:

    python3 toca-escucha-y-aprende/_fuente/build.py toca-escucha-y-aprende

- `contenido.py`: todo el texto del Nivel 1 (historia, juegos, retos, tips de salud, notas para mamá).
- `nivel2.py`: el Nivel 2 (lecciones 7 a 12) y la página `apps.html`, con los enlaces a las fuentes.
- `nivel3.py`: el Nivel 3 (lecciones 13 a 18). `nivel4.py`: el Nivel 4 (lecciones 19 a 22, la escuela y hacer cosas sola).
- Repasos (`repaso-N.html`): uno por nivel, armados solos con preguntas de las lecciones del nivel.
- Páginas de ella: `index.html` (sus lecciones, «Continúa», estado de cada una), `sonidos.html` (su colección) y `diploma.html`. Mamá: `para-mama.html`.
- `../toca.js`: progreso guardado en el iPhone y sonidos de premio (Web Audio, sin archivos).
- Pantallas de una lección: `texto`, `salud`, `pregunta`, `busca`, `mision` y `tesoro` (práctica del rotor: `partes` con encabezados y `tesoro` = cuál tiene el premio).
- Mensajes de voz opcionales: `voces/hola-N.m4a` y `voces/fin-N.m4a`; build.py los encuentra solo.
- `build.py`: arma las páginas. El motor de la página de ella está en `../leccion.js` y `../estilo.css`; las notas usan `../mama.js` y `../mama.css`.

Para cambiar una lección, edita `contenido.py` y vuelve a correr `build.py`. No edites los .html a mano.
