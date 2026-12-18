# Toca, escucha y aprende · Nivel 1 · contenido de las seis lecciones.
# Español de México. Habla con ella (tú). Sin nombres.

LECCIONES = [
# ───────────────────────── LECCIÓN 1 ─────────────────────────
dict(num=1, titulo="¿Qué es la accesibilidad?", nivel="a",
 intro="Para empezar, desliza un dedo a la derecha hasta oír «Empezar, botón». Luego toca dos veces la pantalla. Después, en cada pantalla hay dos botones: Siguiente para avanzar y Atrás para regresar.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="¡Hola! Hoy vas a aprender una palabra nueva: accesibilidad."),
   dict(t="texto", text="Quiere decir que todas las personas pueden usar las cosas, cada quien a su manera."),
   dict(t="texto", text="Tú conoces el mundo con tus oídos y con tus manos. Tu iPhone está hecho para trabajar así contigo."),
   dict(t="texto", text="Cuando tocas la pantalla, VoiceOver te dice en voz alta qué hay ahí. No necesitas verla."),
   dict(t="texto", text="Y si le hablas a Siri, te escucha. Le puedes pedir que llame a mamá o que te diga la hora."),
   dict(t="salud", titulo="Tip de salud", text="Tu cuerpo también tiene un reloj. Cada mañana, sal unos minutos al sol con mamá. La luz de la mañana le dice a tu cuerpo que ya es de día, y en la noche duermes mejor."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: ¿cierto o falso?", text="Te digo una frase sobre tu iPhone. Tú eliges: Cierto o Falso."),
   dict(t="pregunta", text="VoiceOver te dice en voz alta lo que tocas en la pantalla.", ok=True, fb="¡Cierto! Por eso puedes usar el iPhone sin verlo."),
   dict(t="pregunta", text="Para usar un iPhone necesitas ver la pantalla.", ok=False, fb="¡Bien! Es falso. Con VoiceOver y Siri lo usas con tus oídos y tus dedos."),
   dict(t="pregunta", text="Siri puede llamar a mamá si se lo pides.", ok=True, fb="¡Cierto! Solo dile: Oye Siri, llama a mamá."),
   dict(t="pregunta", text="Las herramientas de accesibilidad hay que comprarlas aparte.", ok=False, fb="¡Bien! Es falso. Ya vienen dentro de tu iPhone."),
   dict(t="pregunta", text="Puedes encontrar los botones del iPhone con los dedos.", ok=True, fb="¡Cierto! Están en los lados, y cada uno tiene su lugar."),
   dict(t="pregunta", text="La luz de la mañana te ayuda a dormir mejor en la noche.", ok=True, fb="¡Cierto! Le dice a tu cuerpo que ya empezó el día."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Toma tu iPhone. Busca con los dedos los botones de los lados. Cuéntale a mamá cuántos encontraste y para qué crees que sirve cada uno."),
  ]),
 ],
 despedida="¡Muy bien! En la próxima lección vas a usar Atrás y Siguiente otra vez.",
 ),

# ───────────────────────── LECCIÓN 2 ─────────────────────────
dict(num=2, titulo="¿Por qué iPhone?", nivel="b",
 intro="Recuerda los dos botones: Siguiente avanza y Atrás regresa. Desliza a la derecha para encontrarlos.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Hay muchos teléfonos. Los que usan Android también tienen un lector de pantalla. Se llama TalkBack."),
   dict(t="texto", text="En el iPhone, VoiceOver funciona igual en todos los modelos y en casi todas las apps. Lo que aprendas hoy te va a servir por muchos años."),
   dict(t="texto", text="VoiceOver y Siri ya vienen dentro de tu iPhone. No tienes que instalar nada."),
   dict(t="texto", text="Los gestos de VoiceOver son los mismos en todas las apps. Una app nueva solo tiene otros botones en otro lugar."),
   dict(t="texto", text="Muchas personas con discapacidad visual usan iPhone: estudiantes, maestros y hasta programadores. Si tienes una duda, hay mucha gente que te puede ayudar."),
   dict(t="salud", titulo="Tip de salud", text="Tu cuerpo necesita moverse, igual que tu cerebro necesita aprender. Brinca, baila o pon tu canción favorita. Lo mejor es moverte un rato todos los días."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: ¿cierto o falso?", text="Seis frases más. Recuerda: si quieres oír otra vez una pantalla, usa Atrás."),
   dict(t="pregunta", text="Los teléfonos Android también tienen un lector de pantalla.", ok=True, fb="¡Cierto! Se llama TalkBack."),
   dict(t="pregunta", text="Para usar VoiceOver tienes que descargar una app.", ok=False, fb="¡Bien! Es falso. VoiceOver ya viene en tu iPhone."),
   dict(t="pregunta", text="VoiceOver funciona igual en todos los iPhone.", ok=True, fb="¡Cierto! Por eso lo que aprendes te sirve siempre."),
   dict(t="pregunta", text="Cada app tiene sus propios gestos de VoiceOver.", ok=False, fb="¡Bien! Es falso. Los gestos son los mismos en todas las apps."),
   dict(t="pregunta", text="Siri y VoiceOver pueden trabajar juntos.", ok=True, fb="¡Cierto! Puedes hablarle a Siri aunque VoiceOver esté encendido."),
   dict(t="pregunta", text="Moverte un rato todos los días es bueno para tu cuerpo y para tu cerebro.", ok=True, fb="¡Cierto! Brincar, bailar y caminar cuentan."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Con mamá cerca, di: «Oye Siri, ¿qué es VoiceOver?». Escucha la respuesta. Después cuéntale a mamá una cosa nueva que aprendiste hoy."),
  ]),
 ],
 despedida="La próxima lección es para tus manos: vas a conocer cada parte de tu iPhone.",
 ),

# ───────────────────────── LECCIÓN 3 ─────────────────────────
dict(num=3, titulo="Conoce tu iPhone con las manos", nivel="b",
 intro="Hoy vas a conocer tu iPhone con las manos. Tenlo cerca. Usa Atrás y Siguiente como en la lección 2.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Toma tu iPhone con las dos manos. La pantalla es la parte lisa de vidrio. Atrás, en una esquina de arriba, sientes un círculo con relieve: es la cámara."),
   dict(t="texto", text="Así sabes cuál lado es arriba: la cámara de atrás queda arriba. El agujero para el cable queda abajo."),
   dict(t="texto", text="Del lado derecho hay un solo botón largo: el botón lateral. Enciende y apaga la pantalla."),
   dict(t="texto", text="Si aprietas el botón lateral tres veces rápido, VoiceOver se enciende o se apaga. Si lo dejas apretado, contesta Siri."),
   dict(t="texto", text="Del lado izquierdo hay tres botones. Los dos de abajo son el volumen: el de arriba sube y el de abajo baja."),
   dict(t="texto", text="El botón más pequeño, arriba de los de volumen, es el botón de Acción. Mamá puede elegir qué hace, por ejemplo poner el teléfono en silencio."),
   dict(t="texto", text="Abajo, en el centro, está el agujero ovalado para cargar. A los lados hay agujeritos: son las bocinas."),
   dict(t="salud", titulo="Tip de salud", text="Después de un rato con el iPhone, ponlo en la mesa y estírate: brazos arriba, cuenta hasta diez, y gira los hombros. Tus manos y tu cuello también descansan."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: ¿cierto o falso?", text="Puedes tocar tu iPhone para comprobar cada respuesta."),
   dict(t="pregunta", text="El botón lateral está del lado derecho.", ok=True, fb="¡Cierto! Es el único botón de ese lado."),
   dict(t="pregunta", text="Para subir el volumen aprietas el botón de abajo del lado izquierdo.", ok=False, fb="¡Bien! Es falso. El de arriba sube y el de abajo baja."),
   dict(t="pregunta", text="Tres clics rápidos en el botón lateral encienden o apagan VoiceOver.", ok=True, fb="¡Cierto! Es tu salida de emergencia."),
   dict(t="pregunta", text="El cable para cargar se conecta arriba.", ok=False, fb="¡Bien! Es falso. Se conecta abajo, en el centro."),
   dict(t="pregunta", text="La cámara de atrás te ayuda a saber cuál lado es arriba.", ok=True, fb="¡Cierto! La cámara siempre queda arriba."),
   dict(t="pregunta", text="Después de usar el iPhone un rato, es bueno levantarte y estirarte.", ok=True, fb="¡Cierto! Tu cuerpo descansa y regresas con más energía."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Sin ayuda: sube el volumen dos veces, bájalo una vez y apaga la pantalla con el botón lateral. Luego conecta el cable para cargar. Mamá solo escucha."),
  ]),
 ],
 despedida="En la próxima lección conoces bien a VoiceOver, y la lección tendrá un menú.",
 ),

# ───────────────────────── LECCIÓN 4 ─────────────────────────
dict(num=4, titulo="Conoce a VoiceOver", nivel="c",
 intro="Desde hoy hay un menú. Elige una burbuja. El botón Menú siempre te regresa aquí.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="VoiceOver es la voz de tu iPhone. Lee en voz alta lo que tocas."),
   dict(t="texto", text="Toca la pantalla con un dedo y VoiceOver te dice qué hay ahí. Puedes arrastrar el dedo para explorar sin abrir nada."),
   dict(t="texto", text="Desliza un dedo a la derecha para ir a lo siguiente. A la izquierda, para regresar. Así recorres todo en orden."),
   dict(t="texto", text="Toca dos veces rápido en cualquier parte de la pantalla para presionar lo último que VoiceOver dijo."),
   dict(t="texto", text="Toca una vez con dos dedos para que VoiceOver se calle. Otra vez con dos dedos, y sigue hablando."),
   dict(t="texto", text="Para ir a la pantalla de inicio, pon un dedo en el borde de abajo y deslízalo hacia arriba hasta sentir una vibración. Luego suelta."),
   dict(t="texto", text="Para prestarle el teléfono a mamá, aprieta tres veces el botón lateral: VoiceOver se apaga. Cuando te lo regrese, otra vez tres veces."),
   dict(t="salud", titulo="Tip de salud", text="Dormir bien te ayuda a aprender. A tu edad necesitas entre 9 y 12 horas de sueño. Una hora antes de dormir, deja el iPhone cargando lejos de tu cama."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: encuentra el botón", text="Hay varios botones en la pantalla. Desliza a la derecha para escucharlos y toca dos veces el que te pido."),
   dict(t="busca", text="Encuentra el botón Estrella.", opciones=["Luna","Sol","Estrella","Nube"], correcta="Estrella"),
   dict(t="busca", text="Encuentra el botón Perro.", opciones=["Gato","Pez","Pájaro","Perro","Conejo","Tortuga"], correcta="Perro"),
   dict(t="busca", text="Encuentra el botón Pastel.", opciones=["Pan","Galleta","Helado","Fruta","Dulce","Pastel"], correcta="Pastel"),
   dict(t="busca", text="Encuentra el botón Guitarra.", opciones=["Piano","Tambor","Guitarra","Flauta","Violín","Trompeta"], correcta="Guitarra"),
   dict(t="busca", text="Ahora arrastra un dedo por la pantalla hasta oír Mariposa. Luego toca dos veces.", opciones=["Abeja","Hormiga","Grillo","Mariposa"], correcta="Mariposa"),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Ve a la pantalla de inicio deslizando desde abajo. Busca la app Reloj, ábrela con dos toques y escucha qué hay. Después regresa a la pantalla de inicio. ¡Sin ayuda!"),
  ]),
 ],
 despedida="Ya sabes los gestos más importantes de VoiceOver. En la próxima lección conoces a Siri.",
 ),

# ───────────────────────── LECCIÓN 5 ─────────────────────────
dict(num=5, titulo="Conoce a Siri", nivel="c",
 intro="Hoy conoces a Siri, la asistente que te escucha. Elige una burbuja.",
 secciones=[
  dict(nombre="Historia", pantallas=[
   dict(t="texto", text="Siri es la asistente de tu iPhone. Le hablas y hace cosas por ti."),
   dict(t="texto", text="Para llamarla, di «Oye Siri» y luego lo que quieres. También puedes dejar apretado el botón lateral y hablar."),
   dict(t="texto", text="Habla claro y normal, como con una persona. No tienes que gritar ni hablar despacio."),
   dict(t="texto", text="Siri te dice la hora, el clima o cuánta batería tienes. También pone alarmas, llama y manda mensajes."),
   dict(t="texto", text="Siri también ayuda con VoiceOver. Di «Oye Siri, desactiva VoiceOver» o «activa VoiceOver»."),
   dict(t="texto", text="Si Siri no te entiende, no pasa nada. Dilo otra vez con otras palabras."),
   dict(t="salud", titulo="Tip de salud", text="Siri te ayuda a cuidarte. Pregúntale «¿A qué hora sale el sol?» y pon una alarma para despertarte a la misma hora todos los días. Tu cuerpo lo agradece."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: ¿cierto o falso?", text="Siete frases sobre Siri y sobre cuidarte."),
   dict(t="pregunta", text="Para hablar con Siri puedes decir «Oye Siri».", ok=True, fb="¡Cierto! Y luego dices lo que quieres."),
   dict(t="pregunta", text="Tienes que gritar para que Siri te escuche.", ok=False, fb="¡Bien! Es falso. Habla normal."),
   dict(t="pregunta", text="Siri puede decirte cuánta batería tiene tu iPhone.", ok=True, fb="¡Cierto! Pregunta: ¿cuánta batería tengo?"),
   dict(t="pregunta", text="Siri puede apagar VoiceOver.", ok=True, fb="¡Cierto! Di: Oye Siri, desactiva VoiceOver."),
   dict(t="pregunta", text="Si Siri no te entiende, el iPhone se descompone.", ok=False, fb="¡Bien! Es falso. Solo dilo otra vez con otras palabras."),
   dict(t="pregunta", text="Puedes poner una alarma solo con la voz.", ok=True, fb="¡Cierto! Di: Oye Siri, pon una alarma a las siete."),
   dict(t="pregunta", text="Los niños de tu edad necesitan dormir entre 9 y 12 horas.", ok=True, fb="¡Cierto! Dormir bien te ayuda a aprender y a crecer."),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Tu reto de hoy", text="Tres cosas con Siri: pregúntale la hora, pregúntale qué tiempo hace hoy y pon una alarma en cinco minutos. Cuando suene, apágala tú."),
  ]),
 ],
 despedida="En la última lección del nivel usas todo lo que aprendiste, con misiones.",
 ),

# ───────────────────────── LECCIÓN 6 ─────────────────────────
dict(num=6, titulo="Practicamos juntas", nivel="c",
 intro="Hoy no hay nada nuevo: vas a usar todo lo que aprendiste. Elige una burbuja.",
 secciones=[
  dict(nombre="Misiones", pantallas=[
   dict(t="mision", text="Encuentra los cuatro botones de tu iPhone y di el nombre de cada uno en voz alta."),
   dict(t="mision", text="Sube el volumen hasta que la voz de VoiceOver se oiga cómoda."),
   dict(t="mision", text="Di «Oye Siri, pon un temporizador de diez minutos» y baila o brinca hasta que suene."),
   dict(t="mision", text="Ve a la pantalla de inicio deslizando un dedo desde abajo hasta sentir la vibración."),
   dict(t="mision", text="Di «Oye Siri, ¿cuánta batería tengo?» y cuéntale a mamá la respuesta."),
   dict(t="mision", text="Mañana temprano: pregúntale a Siri qué tiempo hace, y sal un rato a la luz de la mañana con mamá."),
   dict(t="mision", text="Di «Oye Siri, mándale un mensaje a mamá». Cuando Siri pregunte qué dice, contesta: «Ya terminé mi misión»."),
   dict(t="mision", text="Apaga VoiceOver con tres clics, préstale el teléfono a mamá, y cuando te lo regrese, enciéndelo otra vez."),
  ]),
  dict(nombre="Juego", pantallas=[
   dict(t="texto", titulo="Juego: repaso", text="Preguntas de todo el nivel. Unas son de cierto o falso y otras de encontrar un botón."),
   dict(t="pregunta", text="Deslizar un dedo a la derecha te lleva a lo siguiente.", ok=True, fb="¡Cierto! Y a la izquierda regresas."),
   dict(t="busca", text="Encuentra el botón Volumen.", opciones=["Cámara","Pantalla","Volumen","Bocina","Cable","Siri"], correcta="Volumen"),
   dict(t="pregunta", text="Para presionar un botón con VoiceOver lo tocas una sola vez.", ok=False, fb="¡Bien! Es falso. Lo tocas dos veces."),
   dict(t="pregunta", text="Un toque con dos dedos hace que VoiceOver se calle.", ok=True, fb="¡Cierto! Otro toque con dos dedos, y sigue."),
   dict(t="pregunta", text="Es buena idea dormir con el iPhone debajo de la almohada.", ok=False, fb="¡Bien! Es falso. Déjalo cargando lejos de tu cama."),
   dict(t="busca", text="Encuentra el botón Botón lateral.", opciones=["Botón de Acción","Subir volumen","Bajar volumen","Botón lateral"], correcta="Botón lateral"),
  ]),
  dict(nombre="Reto", pantallas=[
   dict(t="texto", titulo="Reto final", text="Enséñale a mamá un gesto de VoiceOver que ella no sepa. Explícale cómo se hace, sin tocar su mano."),
  ]),
 ],
 despedida="¡Terminaste el Nivel 1! Ya sabes moverte con VoiceOver y hablar con Siri. Sigue el Nivel 2.",
 ),
]
