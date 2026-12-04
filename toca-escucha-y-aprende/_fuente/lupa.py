# Página «Cómo usar la Lupa» (lupa.html): para mamá y para ella. iPhone 15 Pro (tiene LiDAR).
G = "https://support.apple.com/es-lamr/guide/iphone/%s/ios"
def ul(*x): return '<ul>' + ''.join(f'<li>{i}</li>' for i in x) + '</ul>'
def ol(*x): return '<ol>' + ''.join(f'<li>{i}</li>' for i in x) + '</ol>'

LUPA_SUM = ('<b>Mantén presionado el botón de acción</b> → se abre la Lupa → toca <b>«Modo de detección»</b> → apunta con la cámara de atrás. '
            '<b>Para que se calle:</b> dos toques con dos dedos.')

LUPA_SECS = [
 ("Qué hace la Lupa", [
  "<p>La Lupa es una app de Apple que ya viene en el iPhone (está en la carpeta <b>Utilidades</b>). Para quien no ve, lo importante es el <b>Modo de detección</b>: la cámara de atrás mira y el iPhone dice lo que encuentra.</p>",
  ul("<b>Texto:</b> lee en voz alta letras impresas: etiquetas, latas, letreros, cuadernos.",
     "<b>Apuntar y leer:</b> lee solo lo que ella señala con el dedo, como los botones del microondas.",
     "<b>Puertas:</b> encuentra puertas y dice a qué distancia están.",
     "<b>Personas:</b> avisa si hay alguien cerca y a qué distancia.",
     "<b>Muebles:</b> encuentra sillas y sillones, y si están ocupados."),
  "<p>Su <b>iPhone 15 Pro</b> tiene el sensor de distancia (LiDAR), así que todas estas funciones sirven en su teléfono.</p>",
  "<p><b>Importante:</b> Apple pide no confiar en la Lupa en situaciones de peligro, para cruzar calles ni para orientarse en la calle. Su bastón y mamá siguen primero.</p>"]),

 ("Paso 1 · Abrirla con un botón (mamá, una sola vez)", [
  ol("Abre <span class=\"path\">Configuración → Botón de acción</span>.",
     "Desliza de lado hasta <b>Accesibilidad</b>.",
     "Toca la opción de abajo y elige <b>Lupa</b>."),
  "<p><b>Desde entonces:</b> ella <b>mantiene presionado el botón de acción</b> (el botón pequeño del lado izquierdo, arriba de los de volumen) y se abre la Lupa. Hay que dejarlo apretado un momento, así casi nunca se abre por accidente.</p>",
  ul("El botón de acción ya no pone el modo silencio. Si algún día lo necesita, está en el Centro de control. Para bajar el sonido, que use los botones de volumen.",
     "Los <b>tres clics al botón lateral</b> se quedan solo para encender y apagar VoiceOver. Así no se confunden.",
     "Plan B: «<b>Oye Siri, abre Lupa</b>».",
     "<b>Toque posterior</b> (tocar la espalda del iPhone) puede abrir la Lupa también, pero se activa solo en la bolsa o al dejar el teléfono. Déjenlo apagado por ahora.")]),

 ("Paso 2 · Dejarla sencilla (mamá, una sola vez)", [
  ol("Abre la Lupa y toca <b>Configuración</b> (el engrane).",
     "En los controles, deja <b>Modo de detección</b> a la vista y quita lo que ella no usa (zoom, filtros, linterna, congelar imagen). Menos botones = más fácil de encontrar con VoiceOver.",
     "Entra a <b>Detectar</b>. Deja <b>Detectar idiomas</b> apagado, para que siempre lea en español.",
     "En <b>Texto</b>, deja encendida la <b>Linterna automática</b>: prende la luz sola si está muy oscuro para leer.",
     "Toca <b>Atrás</b>, <b>Atrás</b> y <b>Listo</b>.")]),

 ("Paso 3 · Que no hable de más", [
  "<p>Si todo está encendido, la Lupa describe la puerta, la manija, los letreros, las personas y los muebles al mismo tiempo, y no para. Esto lo arregla:</p>",
  ul("<b>Un detector a la vez.</b> Mantén presionado el botón <b>Modo de detección</b> y elige solo uno: Texto, Puertas, Personas o Muebles. En la lista de detectores de Configuración → Detectar, deja marcados solo los que usa.",
     "<b>Quita los detalles de las puertas.</b> Configuración → Detectar → <b>Puertas</b>: apaga <b>Atributos de puerta</b> (tamaño, cómo se abre, si está abierta) y <b>Decoraciones en puertas</b> (letreros). Así solo dice «puerta» y la distancia.",
     "<b>Personas y muebles, igual.</b> En <b>Personas</b>, apaga <b>Acciones de detección de personas</b>. En <b>Muebles</b>, apaga <b>Indicar número de asientos ocupados</b>.",
     "<b>Sonidos en vez de palabras.</b> En cada detector, en <b>Retroalimentación</b>: deja <b>Sonidos</b> y <b>Vibraciones</b>. Si solo quiere pitidos que se aceleran al acercarse, apaga <b>Voz</b> y <b>Leer</b>. <b>Etiquetas</b> es texto en la pantalla; ella no lo necesita.",
     "<b>Callarla al momento:</b> <b>dos toques con dos dedos</b> en la pantalla la pausa. Otros dos toques con dos dedos, sigue.",
     "<b>Apagar la detección:</b> toca otra vez el botón <b>Modo de detección</b>."),
  "<p>En <b>Unidades</b> elige <b>metros</b>.</p>"]),

 ("Leer texto", [
  ol("Abre la Lupa (mantén presionado el botón de acción).",
     "Toca <b>Modo de detección</b>. Si no está en Texto, mantenlo presionado y elige <b>Texto</b>.",
     "Pon el papel o la lata sobre la mesa. Sostén el iPhone plano, con la cámara de atrás hacia abajo, a la altura de una mano abierta (unos 20 a 30 cm).",
     "Muévelo <b>despacio</b>, como una nube que pasa. El iPhone lee lo que encuentra.",
     "Para que se calle: dos toques con dos dedos."),
  ul("<b>Buena luz</b> ayuda mucho: de día o con la luz prendida.",
     "En las latas, la letra grande está casi siempre al frente: gira la lata despacio.",
     "Si lee pedazos sueltos, aleja un poco el iPhone para que la cámara vea todo el texto.")]),

 ("Apuntar y leer: botones con el dedo", [
  ol("En la Lupa, mantén presionado <b>Modo de detección</b> y elige <b>Apuntar y leer</b>.",
     "Sostén el iPhone para que la cámara de atrás vea el aparato (microondas, elevador, control remoto).",
     "Con la otra mano, pon el dedo <b>justo debajo</b> del botón o la palabra. El iPhone lee lo que está arriba del dedo."),
  "<p>En Configuración → Detectar → <b>Apuntar y leer</b>, la opción <b>Ubicación</b> decide si lee arriba o abajo del dedo. Ahí también se pueden encender sonidos y vibraciones.</p>",
  "<p>🟡 Apple dice que esta función no está en todos los idiomas. Pruébenla en español antes de enseñársela.</p>"]),

 ("Puertas, personas y muebles", [
  ol("En la Lupa, mantén presionado <b>Modo de detección</b> y elige <b>Puertas</b> (o Personas, o Muebles).",
     "Sostén el iPhone a la altura del pecho, con la cámara de atrás hacia el frente.",
     "Gira despacio. Los sonidos se hacen <b>más rápidos</b> mientras más cerca está, y la voz dice la distancia en metros.",
     "Al terminar, toca <b>Modo de detección</b> para apagarlo."),
  "<p>En cada detector, <b>Distancia del tono del sonido</b> decide desde qué distancia el tono se hace más agudo. Para la casa, una distancia corta (1 a 2 metros) es suficiente.</p>"]),

 ("Preguntarle a la Lupa (nuevo)", [
  "<p>Con <b>Apple Intelligence</b> encendido, la Lupa tiene un botón <b>Preguntar</b>: ella apunta la cámara y pregunta, por ejemplo, «¿De qué color es esta blusa?» o «¿Qué dice este papel?».</p>",
  "<p>🟡 Su iPhone 15 Pro es compatible, pero Apple Intelligence depende del idioma y de la región. Revisen en <span class=\"path\">Configuración → Apple Intelligence y Siri</span> si está disponible en español en México antes de contar con esto.</p>"]),

 ("Si no habla", [
  ul("Revisa que el <b>modo silencio</b> esté apagado (en el Centro de control).",
     "Sube el volumen con los botones de volumen.",
     "Revisa que el detector correcto esté elegido (mantén presionado Modo de detección).",
     "Si está pausada, dos toques con dos dedos.",
     "Más luz, y aleja un poco el iPhone.")]),

 ("Cómo enseñarle (mamá)", [
  ul("<b>Un detector por día.</b> Primero Texto, que es el más útil y el más tranquilo.",
     "<b>Practiquen con cosas que ella ya conoce:</b> una lata de la cocina, la puerta de su cuarto, su silla. Así nota cuando la Lupa se equivoca.",
     "<b>Ella aprieta el botón, ella apunta.</b> Tú solo acomodas la luz y la distancia la primera vez.",
     "<b>Celebren lo que descubre:</b> «¡Te leyó la etiqueta tú sola!»",
     "La Lupa ayuda a saber qué hay; para caminar, su bastón y tu mano siguen primero.")]),
]

LUPA_APPLE = [
 ("Lupa en el iPhone", G % "iphe867dc99c"),
 ("Detectar puertas, personas y muebles", G % "iph35c335575"),
 ("Detectar texto y escucharlo en voz alta", G % "iph29dbe3fb6"),
 ("Funciones rápidas para el reconocimiento en tiempo real", G % "ipheea9e5190"),
]
