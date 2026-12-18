# Toca, escucha y aprende · Nivel 2 · lecciones 7 a 12
# Español de México. Habla con ella (tú). Sin nombres.
# Gestos y nombres de ajustes revisados contra el Manual del iPhone de Apple (es-lamr), noviembre de 2026.

LECCIONES2 = [
# ───────────────────────── LECCIÓN 7 ─────────────────────────
dict(num=7, titulo="Tres gestos nuevos", nivel="c",
 intro="Bienvenida al Nivel 2. Hoy aprendes tres gestos nuevos. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Ya sabes tocar, deslizar y dar dos toques. Hoy aprendes tres gestos nuevos. Los tres usan más de un dedo."),
   dict(t="texto", text="El primero: leer todo. Desliza dos dedos hacia arriba y VoiceOver lee la pantalla completa, desde el principio. Tú solo escuchas."),
   dict(t="texto", text="Si quieres que se detenga, toca una vez con dos dedos. Ese gesto ya lo conoces."),
   dict(t="texto", text="El segundo: pasar la página. Hay pantallas largas que no caben completas. Desliza tres dedos hacia arriba para bajar una página. Tres dedos hacia abajo, y regresas."),
   dict(t="texto", text="En la pantalla de inicio, desliza tres dedos a la izquierda o a la derecha para cambiar de página de apps."),
   dict(t="texto", text="El tercero: regresar. Mueve dos dedos rápido de un lado a otro, tres veces, como si borraras con una goma. Así cierras lo que abriste o vuelves a la pantalla anterior."),
   dict(t="texto", text="Antes de probarlos en la pantalla, practica en la mesa: dos dedos juntos, luego tres dedos juntos. Suave, como cosquillas."),
   dict(t="salud", titulo="Tip de salud", text="Tus oídos trabajan mucho con el iPhone. Mantén el volumen a la mitad o menos. Si no alcanzas a oír a quien te habla a tu lado, está muy fuerte."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: ¿cierto o falso?", text="Seis preguntas. Una es de encontrar un botón, y una es de repaso del Nivel 1."),
   dict(t="pregunta", text="Deslizar dos dedos hacia arriba hace que VoiceOver lea toda la pantalla.", ok=True, fb="¡Cierto! Y un toque con dos dedos lo detiene."),
   dict(t="pregunta", text="Para pasar la página deslizas un solo dedo hacia arriba.", ok=False, fb="¡Bien! Es falso. Se pasa con tres dedos."),
   dict(t="pregunta", text="Mover dos dedos de un lado a otro, tres veces, te regresa a la pantalla anterior.", ok=True, fb="¡Cierto! Como si borraras con una goma."),
   dict(t="busca", text="Encuentra el gesto que lee toda la pantalla.", opciones=["Tres dedos hacia arriba","Dos dedos hacia arriba","Dos toques","Tres clics"], correcta="Dos dedos hacia arriba"),
   dict(t="pregunta", text="Dos toques rápidos presionan lo último que VoiceOver dijo.", ok=True, fb="¡Cierto! Eso lo aprendiste en el Nivel 1 y lo usas siempre."),
   dict(t="pregunta", text="Si el volumen está tan fuerte que no oyes a quien te habla, hay que bajarlo.", ok=True, fb="¡Cierto! Así cuidas tus oídos."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Abre Configuración desde la pantalla de inicio. Desliza dos dedos hacia arriba para que VoiceOver lea todo. Luego pasa la página con tres dedos, dos veces. Al final, regresa a la pantalla de inicio."),
  ]),
 ],
 despedida="En la próxima lección conoces el rotor: una perilla invisible.",
 ),

# ───────────────────────── LECCIÓN 8 ─────────────────────────
dict(num=8, titulo="El rotor: tu perilla invisible", nivel="c",
 intro="Hoy conoces el rotor. Ten cerca un frasco con tapa. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Toma un frasco y gira la tapa con dos dedos. El rotor de VoiceOver se usa igual: es una perilla invisible en la pantalla."),
   dict(t="texto", text="Pon dos dedos en la pantalla, un poco separados, y gíralos como si giraras la tapa. VoiceOver dice una palabra. Esa es una opción del rotor."),
   dict(t="texto", text="Sigue girando y oyes más opciones: Caracteres, Palabras, Velocidad de habla, Volumen."),
   dict(t="texto", text="Cuando oigas la que quieres, deja de girar. Ahora desliza un dedo hacia arriba o hacia abajo para usarla."),
   dict(t="texto", text="Un ejemplo. Gira hasta oír «Velocidad de habla». Desliza hacia arriba y VoiceOver habla más rápido. Hacia abajo, más lento."),
   dict(t="texto", text="Otro ejemplo. Gira hasta oír «Caracteres». Desliza hacia abajo y VoiceOver te lee letra por letra. Sirve para saber cómo se escribe una palabra."),
   dict(t="texto", text="El rotor se queda donde lo dejaste. Si VoiceOver hace algo raro cuando deslizas hacia arriba o hacia abajo, gira el rotor y escucha en qué opción está."),
   dict(t="salud", titulo="Tip de salud", text="Toma agua. Tu cuerpo y tu cerebro trabajan mejor con agua. Deja un vaso cerca cuando hagas tu lección."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: el rotor", text="Seis preguntas. Las dos últimas son de repaso de la lección 7."),
   dict(t="pregunta", text="El rotor se usa girando dos dedos en la pantalla.", ok=True, fb="¡Cierto! Como la tapa de un frasco."),
   dict(t="pregunta", text="Después de elegir una opción del rotor, deslizas un dedo hacia arriba o hacia abajo para usarla.", ok=True, fb="¡Cierto! Girar elige. Deslizar usa."),
   dict(t="pregunta", text="Con el rotor en Velocidad de habla, deslizar hacia arriba hace que VoiceOver hable más lento.", ok=False, fb="¡Bien! Es falso. Hacia arriba habla más rápido."),
   dict(t="busca", text="Encuentra la opción del rotor que lee letra por letra.", opciones=["Palabras","Volumen","Caracteres","Velocidad de habla"], correcta="Caracteres"),
   dict(t="pregunta", text="Deslizar tres dedos hacia arriba pasa la página.", ok=True, fb="¡Cierto! Lo aprendiste en la lección 7."),
   dict(t="pregunta", text="Para regresar a la pantalla anterior aprietas tres veces el botón lateral.", ok=False, fb="¡Bien! Es falso. Mueves dos dedos de un lado a otro. Los tres clics apagan VoiceOver."),
  ]),
  dict(nombre="Práctica", pantallas=[
   dict(t="texto", titulo="Práctica: el tesoro escondido", text="Ahora usas el rotor de verdad. Gira dos dedos hasta oír «Encabezados». Luego desliza un dedo hacia abajo: saltas de un encabezado al siguiente."),
   dict(t="tesoro", titulo="Busca el tesoro", text="En esta pantalla hay cinco cuartos de un castillo. El tesoro está en uno. Con el rotor en Encabezados, desliza hacia abajo y escucha cada cuarto.",
    partes=[dict(h="La cocina", text="Huele a pan caliente. Aquí no hay tesoro."),
            dict(h="La biblioteca", text="Se oyen páginas que pasan. Aquí tampoco."),
            dict(h="El jardín", text="Cantan los pájaros y sopla el viento. Sigue buscando."),
            dict(h="La torre", text="¡Aquí está! Toca dos veces el botón que sigue."),
            dict(h="El sótano", text="Hace frío y gotea el agua. Aquí no hay nada.")],
    tesoro=3, fb="¡Lo encontraste! Estaba en la torre. Usaste el rotor como una experta."),
   dict(t="busca", titulo="Letra por letra", text="Gira el rotor hasta «Caracteres». Luego toca esta palabra y desliza hacia abajo para oírla letra por letra: hormiga. ¿Con qué letra empieza?", opciones=["o","h","a","m"], correcta="h"),
   dict(t="busca", titulo="Letra por letra", text="Ahora esta: vaca. Con el rotor en Caracteres, ¿con qué letra empieza?", opciones=["b","v","f","p"], correcta="v"),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Gira el rotor hasta oír «Velocidad de habla». Sube la velocidad dos veces y bájala una. Luego gira hasta «Caracteres», toca una app en la pantalla de inicio y pídele a VoiceOver que te deletree su nombre."),
  ]),
 ],
 despedida="Ya tienes el rotor. En la próxima lección tu iPhone se vuelve tu radio.",
 ),

# ───────────────────────── LECCIÓN 9 ─────────────────────────
dict(num=9, titulo="Tu música", nivel="c",
 intro="Hoy tu iPhone se vuelve tu radio. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Puedes pedir música con tu voz. Di: «Oye Siri, pon música para bailar». O di el nombre de una canción, o de quien la canta."),
   dict(t="texto", text="Para detener la música hay un gesto especial: toca dos veces con dos dedos, en cualquier parte de la pantalla. Otra vez, y la música sigue."),
   dict(t="texto", text="Ese mismo gesto contesta una llamada. Y también la cuelga."),
   dict(t="texto", text="También lo puedes pedir con la voz. «Siri, pausa». «Oye Siri, sáltate esta canción». «Oye Siri, sube el volumen»."),
   dict(t="texto", text="Si oyes una canción que te gusta y no sabes cuál es, pregunta: «Oye Siri, ¿cómo se llama esta canción?»."),
   dict(t="texto", text="En la app Música hay botones como los que ya conoces. Desliza a la derecha para encontrarlos: Anterior, Pausa, Siguiente. Dos toques para presionar."),
   dict(t="salud", titulo="Tip de salud", text="Cantar y bailar mueven todo tu cuerpo y te ponen de buen humor. Pon una canción y baila con alguien de tu familia."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: música", text="Seis preguntas. Una es de repaso del rotor."),
   dict(t="pregunta", text="Tocar dos veces con dos dedos detiene la música.", ok=True, fb="¡Cierto! Y otra vez, para que siga."),
   dict(t="pregunta", text="Para pedir una canción tienes que escribir su nombre.", ok=False, fb="¡Bien! Es falso. Se la pides a Siri con tu voz."),
   dict(t="pregunta", text="Siri puede decirte cómo se llama la canción que está sonando.", ok=True, fb="¡Cierto! Pregunta: ¿cómo se llama esta canción?"),
   dict(t="busca", text="Encuentra el botón que detiene la música.", opciones=["Siguiente","Anterior","Pausa","Volumen"], correcta="Pausa"),
   dict(t="pregunta", text="El rotor se usa girando dos dedos en la pantalla.", ok=True, fb="¡Cierto! Lo aprendiste en la lección 8."),
   dict(t="pregunta", text="Escuchar música muy fuerte por mucho tiempo puede lastimar tus oídos.", ok=True, fb="¡Cierto! Por eso el volumen va a la mitad o menos."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Pídele a Siri una canción que te guste. Detenla con dos toques de dos dedos. Hazla seguir. Luego pídele a Siri que suba el volumen, y después que lo baje."),
  ]),
 ],
 despedida="En la próxima lección escuchas cuentos y podcasts.",
 ),

# ───────────────────────── LECCIÓN 10 ─────────────────────────
dict(num=10, titulo="Cuentos y podcasts", nivel="c",
 intro="Hoy vas a escuchar cuentos y programas. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Un podcast es un programa para escuchar. Hay de cuentos, de ciencia y de música. Escucharlos es gratis."),
   dict(t="texto", text="Cada podcast tiene muchos capítulos. Se llaman episodios."),
   dict(t="texto", text="Para oír uno, di «Oye Siri, pon el podcast» y luego su nombre. Por ejemplo: «Oye Siri, pon el podcast Cuentos Increíbles»."),
   dict(t="texto", text="Se detiene igual que la música: dos toques con dos dedos. Otra vez, y sigue."),
   dict(t="texto", text="En la app Podcasts, cada episodio es un botón. Desliza a la derecha para oír los nombres y da dos toques en el que quieras."),
   dict(t="texto", text="Hay listas largas con muchos episodios. Ya sabes qué hacer: tres dedos hacia arriba para pasar la página."),
   dict(t="texto", text="Si un podcast te gusta, lo puedes seguir. Así los episodios nuevos te llegan solos. Pídele a mamá que te ayude la primera vez."),
   dict(t="salud", titulo="Tip de salud", text="Escuchar un cuento es un buen descanso. Acuéstate en un sillón o en el piso y solo escucha. Y recuerda: una hora antes de dormir, el iPhone se queda cargando lejos de tu cama."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: podcasts", text="Seis preguntas. Una es de repaso de la lección 7."),
   dict(t="pregunta", text="Un podcast es un programa para escuchar.", ok=True, fb="¡Cierto! Hay de cuentos, de ciencia y de música."),
   dict(t="pregunta", text="Los capítulos de un podcast se llaman episodios.", ok=True, fb="¡Cierto! Cada episodio es una historia o un tema."),
   dict(t="pregunta", text="Para detener un podcast hay que apagar el iPhone.", ok=False, fb="¡Bien! Es falso. Dos toques con dos dedos, igual que la música."),
   dict(t="busca", text="Encuentra el podcast de cuentos.", opciones=["Reloj","Mensajes","Cuentos Increíbles","Configuración"], correcta="Cuentos Increíbles"),
   dict(t="pregunta", text="Siri puede poner un podcast si le dices su nombre.", ok=True, fb="¡Cierto! Di: Oye Siri, pon el podcast, y su nombre."),
   dict(t="pregunta", text="Para pasar la página de una lista larga deslizas tres dedos hacia arriba.", ok=True, fb="¡Cierto! Lo aprendiste en la lección 7."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Con mamá, elige un podcast. Pídeselo a Siri. Escucha un episodio completo y después cuéntale a alguien de tu familia de qué trató."),
  ]),
 ],
 despedida="En la próxima lección escribes mensajes, con tu voz y con tus dedos.",
 ),

# ───────────────────────── LECCIÓN 11 ─────────────────────────
dict(num=11, titulo="Escribe con tu voz y con tus dedos", nivel="c",
 intro="Hoy aprendes a escribir en tu iPhone. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Hay dos maneras de escribir en tu iPhone: con tu voz y con tus dedos."),
   dict(t="texto", text="Con tu voz se llama dictado. Cuando aparezca el teclado, toca dos veces con dos dedos sobre él. Oyes un sonido: habla. Otra vez dos toques con dos dedos, y el iPhone escribe lo que dijiste."),
   dict(t="texto", text="Con tus dedos: el teclado está en la parte de abajo de la pantalla. Pon un dedo y arrástralo. VoiceOver te dice cada letra."),
   dict(t="texto", text="Cuando oigas la letra que quieres, levanta el dedo. La letra se escribe. Si no es la que quieres, sigue arrastrando sin levantar."),
   dict(t="texto", text="Las letras están siempre en el mismo lugar. La Q está arriba a la izquierda. La P, arriba a la derecha. El espacio, abajo en medio."),
   dict(t="texto", text="Si te equivocas, busca la tecla que borra. Está del lado derecho, arriba de la última fila. VoiceOver dice «Suprimir»."),
   dict(t="texto", text="En la app Mensajes, escribe tu mensaje y busca el botón Enviar. Dos toques, y se va."),
   dict(t="salud", titulo="Tip de salud", text="Escribir cansa los dedos y los hombros. Sacude las manos como si tuvieran agua, y abre y cierra los dedos cinco veces."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: escribir", text="Seis preguntas. La última es de repaso de la música."),
   dict(t="pregunta", text="Dictar es escribir con tu voz.", ok=True, fb="¡Cierto! Tú hablas y el iPhone escribe."),
   dict(t="pregunta", text="Para empezar a dictar tocas dos veces con dos dedos sobre el teclado.", ok=True, fb="¡Cierto! Y otra vez para terminar."),
   dict(t="pregunta", text="Cuando escribes con un dedo, la letra se escribe al levantar el dedo.", ok=True, fb="¡Cierto! Por eso puedes buscar con calma antes de soltar."),
   dict(t="pregunta", text="Las letras del teclado cambian de lugar todos los días.", ok=False, fb="¡Bien! Es falso. Siempre están en el mismo lugar."),
   dict(t="busca", text="Encuentra la tecla que borra.", opciones=["Espacio","Intro","Suprimir","Mayúsculas"], correcta="Suprimir"),
   dict(t="pregunta", text="Dos toques con dos dedos también detienen la música.", ok=True, fb="¡Cierto! Es el mismo gesto, y hace lo que toca en cada momento."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Abre Mensajes y escríbele a mamá. Primero dicta: «Hola, mamá». Después escribe con tus dedos una sola palabra: tu comida favorita. Envía el mensaje."),
  ]),
 ],
 despedida="En la última lección del nivel conoces apps que te ayudan, y haces misiones.",
 ),

# ───────────────────────── LECCIÓN 12 ─────────────────────────
dict(num=12, titulo="Apps que te ayudan", nivel="c",
 intro="Última lección del Nivel 2. Hoy conoces apps que te ayudan, y haces misiones. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Tu iPhone tiene una cámara. Con ayuda de una app, la cámara te puede decir qué hay enfrente."),
   dict(t="texto", text="Seeing AI es una app gratis. Le apuntas a una hoja y te lee el texto en voz alta. También describe fotos y te dice de qué color es algo."),
   dict(t="texto", text="Para que la cámara vea bien, pon el iPhone sobre lo que quieres leer y levántalo despacio, como un elevador. Mantenlo derechito."),
   dict(t="texto", text="Be My Eyes te conecta con una persona voluntaria. Ella ve por tu cámara y te dice lo que hay. Es una app para personas adultas, así que se usa con mamá, desde su cuenta."),
   dict(t="texto", text="Lazarillo es como un guía en la calle. Cuando caminas con tu familia, te dice en voz alta por dónde vas y qué lugares hay cerca."),
   dict(t="texto", text="Las apps ayudan mucho, pero a veces se equivocan. Si algo es importante, como una medicina, pregúntale siempre a una persona adulta."),
   dict(t="texto", text="Antes de bajar una app nueva, pregúntale a mamá. Ella revisa que funcione bien con VoiceOver."),
   dict(t="salud", titulo="Tip de salud", text="Lo más divertido no está en el teléfono. Hoy, después de tu lección, sal a jugar: toca un árbol, escucha a los pájaros, corre con alguien de la mano."),
  ]),
  dict(nombre="Misiones", pantallas=[
   dict(t="mision", text="Abre Configuración y haz que VoiceOver lea toda la pantalla, con dos dedos hacia arriba."),
   dict(t="mision", text="Gira el rotor hasta «Velocidad de habla» y deja la voz a la velocidad que más te guste."),
   dict(t="mision", text="Pídele a Siri tu canción favorita. Detenla con dos toques de dos dedos."),
   dict(t="mision", text="Pon un episodio de tu podcast favorito y escúchalo acostada, con los ojos cerrados."),
   dict(t="mision", text="Mándale a mamá un mensaje dictado que diga: «Ya terminé el Nivel 2»."),
   dict(t="mision", text="Con mamá, abre Seeing AI y pídele que lea la portada de un libro o una caja de la cocina."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: repaso", text="Seis preguntas de todo el Nivel 2."),
   dict(t="pregunta", text="Seeing AI puede leer en voz alta el texto de una hoja.", ok=True, fb="¡Cierto! Solo le apuntas con la cámara."),
   dict(t="pregunta", text="Be My Eyes se usa con mamá, desde su cuenta.", ok=True, fb="¡Cierto! Es una app para personas adultas."),
   dict(t="pregunta", text="Las apps que describen cosas nunca se equivocan.", ok=False, fb="¡Bien! Es falso. Si algo es importante, pregúntale a una persona adulta."),
   dict(t="busca", text="Encuentra la app que te guía en la calle.", opciones=["Seeing AI","Lazarillo","Podcasts","Música"], correcta="Lazarillo"),
   dict(t="pregunta", text="Para dictar tocas dos veces con dos dedos sobre el teclado.", ok=True, fb="¡Cierto! Lo aprendiste en la lección 11."),
   dict(t="pregunta", text="El rotor se gira con un solo dedo.", ok=False, fb="¡Bien! Es falso. Se gira con dos dedos."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Reto final", text="Enséñale a alguien de tu familia tu gesto favorito del Nivel 2. Explícale cómo se hace y para qué sirve."),
  ]),
 ],
 despedida="¡Terminaste el Nivel 2! Ya escuchas música y cuentos, escribes mensajes y conoces apps que te ayudan. En el Nivel 3 aprendes a pedir ayuda, a contestar llamadas y a escribir en braille.",
 ),
]

# ───────────────────────── PÁGINA DE APPS ─────────────────────────
