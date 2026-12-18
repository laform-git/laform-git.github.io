# Toca, escucha y aprende · Nivel 4 · lecciones 19 a 22: la escuela y hacer cosas sola.
# Español de México. Habla con ella (tú) y con mamá (tú). Sin nombres. Nada visual.

SIRI = ("Activar e invocar a Siri", "https://support.apple.com/es-lamr/guide/iphone/iph83aad8922/ios")
DICTAR = ("Dictar texto en el iPhone", "https://support.apple.com/es-lamr/guide/iphone/iph2c0651d2/ios")
MANUAL = ("Manual de uso del iPhone", "https://support.apple.com/es-lamr/guide/iphone/welcome/ios")
LUPA_PUERTAS = ("Detectar puertas, personas y muebles con Lupa", "https://support.apple.com/es-lamr/guide/iphone/iph35c335575/ios")
VO_GESTOS = ("Usar gestos de VoiceOver", "https://support.apple.com/es-lamr/guide/iphone/iph3e2e2281/ios")

LECCIONES4 = [
# ───────────────────────── LECCIÓN 19 ─────────────────────────
dict(num=19, titulo="La hora, alarmas y cuentas", nivel="c",
 apple=[SIRI, MANUAL],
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
 mama=[
  ("Su salud: una rutina de sueño", [
   "<p>Despertarse y dormirse a la misma hora, incluso en fin de semana, ayuda a que su cuerpo descanse mejor. Que ella misma ponga su alarma le da control y orgullo.</p>"]),
  ("De qué trata esta lección", [
   "<ul><li><b>La hora:</b> «Oye Siri, ¿qué hora es?». Con VoiceOver, tocar la barra de estado (la orilla de arriba de la pantalla) también la dice.</li><li><b>Alarmas y temporizadores:</b> «Pon una alarma a las siete de la mañana», «Pon un temporizador de diez minutos». Se guardan en la app Reloj.</li><li><b>Cuentas:</b> Siri contesta operaciones en voz alta. La app Calculadora funciona con VoiceOver: toca para oír cada botón y toca dos veces para presionarlo.</li></ul>"]),
  ("Cómo acompañarla", [
   "<ul><li>Pon tú la primera alarma con ella, para que conozca el sonido y sepa encontrar el botón «Detener».</li><li>Usen el temporizador para la tarea: veinte minutos de trabajo y cinco de descanso.</li><li>Para la escuela, la Calculadora sirve para comprobar, no para saltarse la cuenta. Que primero la haga de cabeza y luego la compruebe.</li></ul>"]),
  ("Palabras de esta lección", [
   "<dl><dt>Alarma</dt><dd>Suena a una hora fija.</dd><dt>Temporizador</dt><dd>Cuenta minutos hacia atrás y suena al llegar a cero.</dd><dt>Barra de estado</dt><dd>La orilla de arriba de la pantalla: hora, batería y señal.</dd></dl>"]),
 ]),

# ───────────────────────── LECCIÓN 20 ─────────────────────────
dict(num=20, titulo="Notas y recordatorios para la escuela", nivel="c",
 apple=[DICTAR, SIRI, MANUAL],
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
 mama=[
  ("Su salud: estudiar con descansos", [
   "<p>Los ratos cortos de estudio con pausas para moverse y tomar agua le ayudan a recordar mejor que una sola sesión larga.</p>"]),
  ("De qué trata esta lección", [
   "<ul><li><b>Notas:</b> «Oye Siri, crea una nota». También puede dictar dentro de la app Notas (lección 11).</li><li><b>Recordatorios:</b> «Recuérdame mañana a las siete llevar mi libro». Siri los lee con «¿Qué recordatorios tengo?».</li></ul>"]),
  ("Antes de empezar", [
   "<ul><li>Revisa que Siri esté activado y que las notificaciones de Recordatorios estén permitidas, en <span class=\"path\">Configuración → Notificaciones → Recordatorios</span>.</li><li>Si usan iCloud, sus notas se guardan solas y no se pierden si cambia de iPhone.</li></ul>"]),
  ("Cómo acompañarla", [
   "<ul><li>Hagan juntas la primera nota de tarea. Que ella elija el nombre de cada nota.</li><li>Un recordatorio fijo cada tarde, como «Revisar mi mochila», le da independencia para la escuela.</li><li>Pregúntale a su maestra si puede entregar tareas en formato digital: lo que escribe en Notas se puede compartir.</li></ul>"]),
  ("Palabras de esta lección", [
   "<dl><dt>Nota</dt><dd>Un texto guardado en la app Notas.</dd><dt>Recordatorio</dt><dd>Un aviso que suena a la hora elegida.</dd></dl>"]),
 ]),

# ───────────────────────── LECCIÓN 21 ─────────────────────────
dict(num=21, titulo="¿Dónde estoy? Caminar con tu iPhone", nivel="c",
 apple=[SIRI, LUPA_PUERTAS, MANUAL],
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
 mama=[
  ("Su salud y su seguridad", [
   "<p>Caminar juntas cada día es ejercicio y también práctica de orientación. El iPhone no sustituye al bastón (si lo usa) ni a la instrucción de orientación y movilidad: es una pista más.</p>"]),
  ("De qué trata esta lección", [
   "<ul><li><b>«Oye Siri, ¿dónde estoy?»</b> dice la dirección aproximada.</li><li><b>Mapas a pie:</b> «¿Cómo llego caminando a…?» da indicaciones habladas. Para «la casa», tu dirección debe estar en su tarjeta de contacto (app Contactos, «Mi tarjeta»).</li><li><b>Lupa:</b> la detección de puertas (lección 17) ayuda a encontrar entradas.</li></ul>"]),
  ("Reglas que deben quedar claras", [
   "<ul><li>Por ahora, siempre sale con un adulto.</li><li>Un oído libre: si usa audífonos, solo uno.</li><li>Que se aprenda su dirección y tu teléfono de memoria (lección 13).</li></ul>"]),
  ("Cómo acompañarla", [
   "<ul><li>Empiecen con una ruta que ya conoce, como de la casa a la tienda, y comparen lo que dice Mapas con lo que ella siente: las esquinas, los olores, los sonidos.</li><li>Si tiene clases de orientación y movilidad, cuéntale a su instructor que está practicando con el iPhone.</li></ul>"]),
  ("Palabras de esta lección", [
   "<dl><dt>Mapas</dt><dd>La app que da indicaciones para llegar a un lugar.</dd><dt>Orientación</dt><dd>Saber dónde estás y hacia dónde vas.</dd></dl>"]),
 ]),

# ───────────────────────── LECCIÓN 22 ─────────────────────────
dict(num=22, titulo="Tu librería: cuentos y libros", nivel="c",
 apple=[VO_GESTOS, MANUAL],
 intro="Hoy usas tu propia librería: cuentos, libros, música y lecturas, hecha para ti. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Tienes una librería en tu iPhone que se llama «Mi librería». Tiene libros de aventuras, cuentos, leyendas, música y podcasts."),
   dict(t="texto", text="Al abrirla oyes dos botones: «Audio», para escuchar, y «Texto», para que VoiceOver te lea historias escritas para ti."),
   dict(t="texto", text="En Audio eliges una categoría, como Cuentos o Libros, y luego un título. Toca dos veces y empieza a sonar."),
   dict(t="texto", text="Abajo están los botones del reproductor: Anterior, Atrás 15, Reproducir y Siguiente. «Atrás 15» regresa quince segundos, por si te perdiste algo."),
   dict(t="texto", text="Hay dos botones más. «Velocidad» cambia entre normal, lenta y rápida. «Dormir» apaga el audio solo en quince, treinta o sesenta minutos."),
   dict(t="texto", text="Tu librería recuerda dónde te quedaste. Si cierras un libro y lo abres mañana, sigue en la misma parte."),
   dict(t="texto", text="Para regresar, toca dos veces «Atrás», arriba a la izquierda. O usa el gesto de dos dedos de un lado a otro."),
   dict(t="salud", titulo="Tip de salud", text="Escuchar un cuento antes de dormir calma tu cuerpo. Usa el botón «Dormir» y deja que el cuento te arrulle."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: tu librería", text="Seis preguntas. Una es de encontrar un botón."),
   dict(t="pregunta", text="«Atrás 15» regresa quince segundos.", ok=True, fb="¡Cierto! Por si te perdiste una parte."),
   dict(t="pregunta", text="Si cierras un libro, tienes que empezarlo otra vez desde el principio.", ok=False, fb="¡Bien! Es falso. Tu librería recuerda dónde te quedaste."),
   dict(t="busca", text="Encuentra el botón que apaga el audio solo después de un rato.", opciones=["Siguiente","Velocidad","Dormir","Anterior"], correcta="Dormir"),
   dict(t="pregunta", text="En «Texto», VoiceOver te lee historias escritas para ti.", ok=True, fb="¡Cierto! Con páginas cortas y botones grandes."),
   dict(t="pregunta", text="La velocidad puede ser normal, lenta o rápida.", ok=True, fb="¡Cierto! Elige la que te guste."),
   dict(t="busca", text="Encuentra la categoría donde están las fábulas.", opciones=["Música","Cuentos","Podcasts","Ciencia"], correcta="Cuentos"),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Abre tu librería, entra a Audio y luego a Cuentos. Escucha una fábula. Cuando termine, cuéntale a mamá qué aprendió el personaje."),
  ]),
 ],
 despedida="¡Terminaste el Nivel 4! Ahora haz el repaso y gana tu diploma.",
 mama=[
  ("Su salud: un cuento para dormir", [
   "<p>Un audio tranquilo con el temporizador «Dormir» puede ser parte de su rutina de noche, en lugar de pantallas o juegos que la despiertan.</p>"]),
  ("De qué trata esta lección", [
   "<p>«Mi librería» es su biblioteca personal: audiolibros y cuentos libres (LibriVox), música, podcasts y lecturas escritas para su edad con una meditación. Está en <a href=\"../noemi/\">laform-git.github.io/noemi</a>.</p>",
   "<ul><li><b>Audio y Texto:</b> los dos botones de la primera pantalla.</li><li><b>Reproductor:</b> Anterior, Atrás 15, Reproducir o Pausa, Siguiente, Velocidad y Dormir.</li><li><b>Recuerda dónde se quedó</b> en cada libro.</li></ul>"]),
  ("Antes de empezar", [
   "<ul><li>Abre la librería en Safari en su iPhone y agrégala a la pantalla de inicio (botón Compartir → «Agregar a inicio»). Así se abre como una app más, con el nombre «Mi librería».</li></ul>"]),
  ("Cómo acompañarla", [
   "<ul><li>Elijan juntas el primer libro largo, como «La isla del tesoro», y escuchen el primer capítulo juntas.</li><li>Después platiquen del cuento: qué sonidos imaginó, qué personaje le gustó.</li></ul>"]),
 ]),
]

# Repasos: uno por nivel. build.py arma las preguntas con las de cada lección del nivel.
REPASO_INTRO = "Un repaso con preguntas de todo el nivel. Cada acierto te da una estrella. Elige una burbuja."
