# Toca, escucha y aprende · Nivel 4 · lecciones 19 a 23: la escuela y hacer cosas sola.
# Español de México. Habla con ella (tú). Sin nombres. Nada visual.

LECCIONES4 = [
# ───────────────────────── LECCIÓN 19 ─────────────────────────
dict(num=19, titulo="La hora, alarmas y cuentas", nivel="c",
  intro="Bienvenida al Nivel 4: la escuela y hacer cosas tú sola. Hoy tu iPhone te dice la hora, te despierta y te ayuda con las cuentas. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Tu iPhone puede ser tu reloj, tu despertador y tu calculadora. Todo con tu voz o con tus dedos."),
   dict(t="texto", text="Para saber la hora, pregúntale a Siri: «¿Qué hora es?». También puedes tocar la parte de arriba de la pantalla: VoiceOver te dice la hora."),
   dict(t="texto", text="Para despertarte, dile a Siri: «Pon una alarma a las siete de la mañana». En la mañana suena tu alarma. Para apagarla, busca el botón «Detener» y toca dos veces."),
   dict(t="texto", text="Un temporizador cuenta minutos hacia atrás. Di: «Pon un temporizador de diez minutos». Sirve para estudiar un rato y luego descansar."),
   dict(t="texto", text="Para las cuentas, pregúntale a Siri: «¿Cuánto es veinticinco por cuatro?». Te contesta en voz alta."),
   dict(t="texto", text="También está la app Calculadora. Toca los números: VoiceOver dice cada uno. Toca dos veces para escribirlo. Al final toca dos veces «Igual» y escucha el resultado."),
   dict(t="salud", titulo="Tip de salud", text="Tu cuerpo ama la rutina. Si te despiertas y te duermes a la misma hora todos los días, tienes más energía para jugar y aprender."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: la hora y las cuentas", text="Seis preguntas. Una es de encontrar una app."),
   dict(t="pregunta", text="Siri te puede decir qué hora es.", ok=True, fb="¡Cierto! Solo pregunta: ¿Qué hora es?"),
   dict(t="pregunta", text="Un temporizador cuenta minutos hacia atrás.", ok=True, fb="¡Cierto! Y suena cuando llega a cero."),
   dict(t="busca", text="Encuentra la app para hacer cuentas.", opciones=["Reloj","Calculadora","Notas","Música"], correcta="Calculadora"),
   dict(t="pregunta", text="Para poner una alarma tienes que ver la pantalla.", ok=False, fb="¡Bien! Es falso. Se la pides a Siri con tu voz."),
   dict(t="pregunta", text="En la Calculadora, VoiceOver te dice cada número que tocas.", ok=True, fb="¡Cierto! Y tocas dos veces para escribirlo."),
   dict(t="pregunta", text="Dormir a la misma hora todos los días te da más energía.", ok=True, fb="¡Cierto! A tu cuerpo le gusta la rutina."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Pon tu alarma para mañana con Siri. Luego pídele a Siri un temporizador de un minuto y cuenta en voz alta hasta que suene. ¿Llegaste cerca de sesenta?"),
  ]),
 ],
 despedida="En la próxima lección tu iPhone te ayuda con la escuela: notas y recordatorios.",
 ),

# ───────────────────────── LECCIÓN 20 ─────────────────────────
dict(num=20, titulo="Notas y recordatorios para la escuela", nivel="c",
  intro="Hoy tu iPhone se vuelve tu cuaderno y tu memoria. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="En la escuela hay muchas cosas que recordar: la tarea, un libro, una fecha. Tu iPhone te ayuda a no olvidarlas."),
   dict(t="texto", text="La app Notas es como un cuaderno. Di: «Oye Siri, crea una nota». Siri te pregunta qué quieres guardar, y tú lo dices."),
   dict(t="texto", text="También puedes escribir en una nota con tu voz, como aprendiste en la lección 11: dictas y el iPhone escribe."),
   dict(t="texto", text="Un recordatorio es una nota que te avisa. Di: «Recuérdame mañana a las siete llevar mi libro». Mañana a las siete tu iPhone suena y te lo dice."),
   dict(t="texto", text="Para oír tus recordatorios, pregunta: «¿Qué recordatorios tengo?». Cuando termines uno, dile a Siri que ya lo hiciste, o márcalo en la app Recordatorios."),
   dict(t="texto", text="Un truco: guarda una nota para cada materia. «Tarea de matemáticas», «Tarea de español». Así encuentras todo rápido."),
   dict(t="salud", titulo="Tip de salud", text="Tu cerebro aprende mejor si descansa. Después de estudiar un rato, levántate, estírate y toma agua."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: tu cuaderno", text="Seis preguntas. Una es de encontrar una app."),
   dict(t="pregunta", text="Un recordatorio te avisa a la hora que tú dijiste.", ok=True, fb="¡Cierto! Suena y te dice qué tenías que hacer."),
   dict(t="pregunta", text="Para escribir una nota tienes que usar el teclado.", ok=False, fb="¡Bien! Es falso. También puedes dictar con tu voz."),
   dict(t="busca", text="Encuentra la app que es como un cuaderno.", opciones=["Calculadora","Notas","Teléfono","Reloj"], correcta="Notas"),
   dict(t="pregunta", text="Puedes preguntarle a Siri qué recordatorios tienes.", ok=True, fb="¡Cierto! Te los lee en voz alta."),
   dict(t="pregunta", text="Es buena idea tener una nota para cada materia.", ok=True, fb="¡Cierto! Así encuentras tu tarea rápido."),
   dict(t="pregunta", text="Tu cerebro aprende mejor si nunca descansa.", ok=False, fb="¡Bien! Es falso. Aprende mejor con descansos."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Crea una nota con Siri que diga tres cosas que te gustan de la escuela. Luego pon un recordatorio para mañana: «Recuérdame contarle a mamá mi nota»."),
  ]),
 ],
 despedida="En la próxima lección tu iPhone te ayuda a saber dónde estás.",
 ),

# ───────────────────────── LECCIÓN 21 ─────────────────────────
dict(num=21, titulo="¿Dónde estoy? Caminar con tu iPhone", nivel="c",
  intro="Hoy tu iPhone te ayuda a saber dónde estás y por dónde ir, siempre con un adulto. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Cuando sales a caminar, tus oídos, tus pies y tus manos te dicen muchas cosas. Tu iPhone te puede dar una pista más."),
   dict(t="texto", text="Pregúntale a Siri: «¿Dónde estoy?». Siri te dice la calle donde estás."),
   dict(t="texto", text="Para ir a un lugar, di: «¿Cómo llego caminando a la casa?». La app Mapas te dice en voz alta por dónde ir: cuándo seguir derecho y cuándo dar vuelta."),
   dict(t="texto", text="Una regla muy importante: por ahora, sales a caminar con tu iPhone siempre con mamá o con un adulto. El iPhone ayuda, pero no cuida los coches."),
   dict(t="texto", text="Otra regla: deja siempre un oído libre. Tus oídos te dicen dónde están los coches, las personas y las puertas."),
   dict(t="texto", text="Aprende tu dirección de memoria: la calle, el número y la colonia. Es como una canción que siempre llevas contigo."),
   dict(t="salud", titulo="Tip de salud", text="Caminar es de lo mejor para tu cuerpo. Una caminata con mamá cada día te pone fuerte y de buen humor."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: caminar segura", text="Seis preguntas. Una es de encontrar una app."),
   dict(t="pregunta", text="Siri te puede decir dónde estás.", ok=True, fb="¡Cierto! Pregunta: ¿Dónde estoy?"),
   dict(t="pregunta", text="Por ahora sales a caminar con tu iPhone tú sola.", ok=False, fb="¡Bien! Es falso. Siempre con mamá o con un adulto."),
   dict(t="busca", text="Encuentra la app que te dice por dónde ir.", opciones=["Música","Mapas","Notas","Fotos"], correcta="Mapas"),
   dict(t="pregunta", text="Al caminar es mejor tapar los dos oídos con audífonos.", ok=False, fb="¡Bien! Es falso. Deja siempre un oído libre para oír la calle."),
   dict(t="pregunta", text="Es bueno saber tu dirección de memoria.", ok=True, fb="¡Cierto! La calle, el número y la colonia."),
   dict(t="pregunta", text="La Lupa del iPhone puede avisarte dónde hay una puerta.", ok=True, fb="¡Cierto! Lo aprendiste en la lección 17."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Sal a caminar con mamá. Pregúntale a Siri: «¿Dónde estoy?». Luego dile a mamá tu dirección de memoria: calle, número y colonia."),
  ]),
 ],
 despedida="En la última lección del nivel usas tu propia librería de cuentos y libros.",
 ),

# ───────────────────────── LECCIÓN 22 ─────────────────────────
dict(num=22, titulo="Tu librería: cuentos y libros", nivel="c",
  intro="Hoy usas tu propia librería: cuentos, libros, música y lecturas, hecha para ti. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Tienes una librería en tu iPhone que se llama «Mi librería». Está en tu página de inicio, debajo de tus lecciones. Tiene libros de aventuras, cuentos, leyendas, música y podcasts."),
   dict(t="texto", text="Al abrirla oyes las categorías, una debajo de otra. Las que empiezan con «Audio» son para escuchar. Las que empiezan con «Lee» son historias escritas para ti, y VoiceOver te las lee."),
   dict(t="texto", text="Eliges una categoría, como Audio cuentos, y luego un título. Toca dos veces y se abre el reproductor, y empieza a sonar."),
   dict(t="texto", text="En el reproductor, los botones están uno debajo de otro: Pausa, Atrás 15 segundos, Siguiente y Anterior. «Atrás 15 segundos» regresa un poquito, por si te perdiste algo."),
   dict(t="texto", text="Hay dos botones más. «Velocidad» cambia entre normal, lenta y rápida. «Dormir» apaga el audio solo en quince, treinta o sesenta minutos."),
   dict(t="texto", text="Tu librería recuerda dónde te quedaste. Si cierras un libro y lo abres mañana, sigue en la misma parte."),
   dict(t="texto", text="Para regresar, toca dos veces «Atrás». Siempre es lo primero de arriba, en todas las pantallas."),
   dict(t="salud", titulo="Tip de salud", text="Escuchar un cuento antes de dormir calma tu cuerpo. Usa el botón «Dormir» y deja que el cuento te arrulle."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: tu librería", text="Seis preguntas. Una es de encontrar un botón."),
   dict(t="pregunta", text="«Atrás 15 segundos» regresa quince segundos.", ok=True, fb="¡Cierto! Por si te perdiste una parte."),
   dict(t="pregunta", text="Si cierras un libro, tienes que empezarlo otra vez desde el principio.", ok=False, fb="¡Bien! Es falso. Tu librería recuerda dónde te quedaste."),
   dict(t="busca", text="Encuentra el botón que apaga el audio solo después de un rato.", opciones=["Siguiente","Velocidad","Dormir","Anterior"], correcta="Dormir"),
   dict(t="pregunta", text="En las categorías que empiezan con «Lee», VoiceOver te lee historias escritas para ti.", ok=True, fb="¡Cierto! Con páginas cortas y botones grandes."),
   dict(t="pregunta", text="La velocidad puede ser normal, lenta o rápida.", ok=True, fb="¡Cierto! Elige la que te guste."),
   dict(t="busca", text="Encuentra la categoría donde están las fábulas.", opciones=["Música","Cuentos","Podcasts","Ciencia"], correcta="Cuentos"),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Abre tu librería y entra a Audio cuentos. Escucha una fábula. Cuando termine, cuéntale a mamá qué aprendió el personaje."),
  ]),
 ],
 despedida="En la próxima lección aprendes a usar Safari, la app para visitar páginas de internet.",
 ),

# ───────────────────────── LECCIÓN 23 ─────────────────────────
dict(num=23, titulo="Safari: visita páginas de internet", nivel="c",
  intro="Hoy aprendes Safari, tu navegador: la app para visitar páginas de internet. Muchas cosas de la escuela y muchos juegos están ahí. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Internet es como una biblioteca gigante con millones de páginas. Safari es un navegador: tu guía para recorrer internet. En inglés a un navegador le dicen «browser». Safari ya viene en tu iPhone y funciona muy bien con VoiceOver. Tu librería y tus lecciones también viven en una página de internet."),
   dict(t="texto", text="Para abrir Safari, dile a Siri: «Abre Safari». O búscalo en tu pantalla de inicio: VoiceOver dice «Safari» y tocas dos veces."),
   dict(t="texto", text="Para ir a una página, busca la barra de dirección. Toca dos veces y escribe o dicta lo que buscas, como «cuentos para niños». Luego busca el botón «Ir» y toca dos veces."),
   dict(t="texto", text="Una página tiene títulos, textos y enlaces. Un enlace te lleva a otra página. VoiceOver te avisa: «enlace». Tocas dos veces para abrirlo."),
   dict(t="texto", text="Para regresar a la página de antes, Safari tiene un botón «Atrás» en la parte de abajo de la pantalla. Desliza un dedo hasta oír «Atrás, botón» y toca dos veces. A veces también está «Adelante», que te lleva otra vez hacia la página de donde regresaste."),
   dict(t="texto", text="Hay un gesto mágico para regresar: pon dos dedos en la pantalla y muévelos rápido de un lado a otro, como si dibujaras una «Z». Así regresas en Safari y en casi todas las apps."),
   dict(t="texto", text="El rotor te ayuda a recorrer una página rápido. Gíralo hasta «Encabezados» para brincar de título en título, o hasta «Enlaces» para escuchar solo los enlaces."),
   dict(t="salud", titulo="Tip de salud", text="En internet no todo es verdad ni todo es para niñas. Si algo te da miedo o no entiendes, deja el teléfono y díselo a mamá. Nunca digas tu nombre completo ni dónde vives en una página."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: Safari", text="Seis preguntas. Dos son de encontrar un botón."),
   dict(t="pregunta", text="Safari es un navegador: la app para visitar páginas de internet.", ok=True, fb="¡Cierto! Un navegador es tu guía por internet."),
   dict(t="busca", text="Encuentra el botón que te regresa a la página de antes.", opciones=["Compartir","Atrás","Pestañas","Ir"], correcta="Atrás"),
   dict(t="pregunta", text="Un enlace te lleva a otra página.", ok=True, fb="¡Cierto! VoiceOver te avisa cuando algo es un enlace."),
   dict(t="pregunta", text="Para regresar en Safari tienes que cerrar la app.", ok=False, fb="¡Bien! Es falso. Usas el botón Atrás o el gesto de la Z con dos dedos."),
   dict(t="busca", text="Encuentra el botón que abre la página que escribiste.", opciones=["Atrás","Ir","Adelante","Cancelar"], correcta="Ir"),
   dict(t="pregunta", text="Está bien decir dónde vives en cualquier página de internet.", ok=False, fb="¡Bien! Es falso. Tu nombre completo y tu casa son secretos de familia."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Con mamá: abre Safari y busca «cuentos para niños». Abre un enlace con dos toques. Luego regresa con el botón Atrás. Ábrelo otra vez y ahora regresa con el gesto de la Z. ¿Cuál te gustó más?"),
  ]),
 ],
 despedida="¡Terminaste el Nivel 4! Ahora haz el repaso y gana tu diploma.",
 ),
]

# Repasos: uno por nivel. build.py arma las preguntas con las de cada lección del nivel.
REPASO_INTRO = "Un repaso con preguntas de todo el nivel. Cada acierto te da una estrella. Elige una burbuja."
