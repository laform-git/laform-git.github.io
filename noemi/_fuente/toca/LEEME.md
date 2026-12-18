# Fuente de las lecciones «Toca, escucha y aprende»

Las lecciones viven en `home/datos/toca.json`, que se genera con:

    python3 noemi/_fuente/toca/build.py

- `contenido.py`: Nivel 1 (lecciones 1 a 6). `nivel2.py`: Nivel 2 (7 a 12). `nivel3.py`: Nivel 3 (13 a 18). `nivel4.py`: Nivel 4 (19 a 23) y la entrada de los repasos.
- Repasos: uno por nivel, armados solos con preguntas de las lecciones del nivel.
- Pantallas de una lección: `texto`, `salud`, `pregunta` (cierto o falso), `busca` (encontrar un botón entre varios), `mision` y `tesoro` (práctica del rotor: `partes` con encabezados y `tesoro` = cuál tiene el premio).
- Niveles de una lección: `a` = un solo botón; `b` = Siguiente y Atrás; `c` = menú de burbujas (una por sección), con Siguiente, Atrás y Menú.
- El motor está en `home/app.js` (pantallas) y `home/sonidos.js` (progreso guardado y sonidos de premio).

Para cambiar una lección, edita el `.py` y vuelve a correr `build.py`. No edites `toca.json` a mano.
Texto para ella: español de México, 9 a 10 años, frases cortas, nada visual («escucha», «toca», nunca «mira»).
