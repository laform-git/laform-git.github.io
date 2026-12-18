# Lecturas de «Mi librería» (fuente en Markdown)

Cada lectura es un archivo `.md` aquí. Para corregir, edita el `.md` y vuelve a generar:
`python3 noemi/_fuente/lecturas/build.py`  → escribe `home/datos/lecturas/<nombre>.json`.
Luego agrégala a `home/datos/medios.json`, en una categoría «Lee …»: `{"titulo": "…", "autor": "…", "lectura": "<nombre>"}`.

Formato:
- `# Título` (una vez, arriba)
- `_Texto en cursiva_` → texto normal (subtítulo)
- `## Parte` → título de cada parte (se numeran solas)
- `> Palabras dichas` → cita (voz de un personaje)
- `~ Paso` → paso de la meditación
- `? Pregunta` → «Para pensar en tu corazón»
- `**negritas**` se quitan (cada página es texto simple, para que VoiceOver la lea de un jalón)
- `FIN` → «Fin.»
- `## De dónde viene esta historia` → sección de fuentes (no se numera)
Cualquier otra línea es un párrafo normal. Español, nivel 9–10 años. Nada visual ("mira", "cierra los ojos").

## Reglas para todo lo de su librería
- Siempre para su edad (9–10 años): frases cortas, palabras sencillas, español de México.
- Cada `## Parte` es una página: una parte por pantalla, con botones grandes «Siguiente», «Anterior» e «Índice». Partes cortas (3 a 6 párrafos).
- Cada lectura lleva una **meditación** para su edad (`## Meditación: ...` con pasos `~`), con imágenes de oído, tacto y olfato, nunca de vista.
- Nada visual en el texto: ella no ve. Nada de «mira», «cierra los ojos», colores como única pista.
- Al final de cada parte, una pregunta `?` para pensar en su corazón.
