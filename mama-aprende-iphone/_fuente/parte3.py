# Mamá aprende iPhone · Parte 3 · Domina tu iPhone (lecciones 19 a 28).
# Más a fondo: Configuración, cuenta, Centro de control, notificaciones, inicio, compras,
# contraseñas y privacidad, archivos, Tiempo en pantalla y solución de problemas.
from contenido import G, toca, pasos, lista

PARTE3 = ("Parte 3 · Domina tu iPhone", "Cuando ya te sientas cómoda: Configuración, cuentas y más, a fondo.")

LECCIONES3 = [
dict(num=19, parte=3, titulo="Configuración a fondo",
 intro="Un recorrido por las secciones principales de Configuración, para saber dónde vive cada cosa.",
 secciones=[
  ("Las secciones que más vas a usar", [lista(
    "<b>Tu nombre (hasta arriba):</b> tu Cuenta de Apple, iCloud y tus dispositivos.",
    "<b>Wi-Fi, Bluetooth y Celular:</b> internet, audífonos y tus datos.",
    "<b>General:</b> información del iPhone, actualizaciones, idioma, fecha y hora, almacenamiento.",
    "<b>Accesibilidad:</b> letra grande, zoom, VoiceOver y más, para ti y para ella.",
    "<b>Pantalla y brillo, Sonido, Notificaciones, Batería:</b> cómo se ve, cómo suena y cuánto dura.",
    "<b>Privacidad y seguridad:</b> qué apps pueden usar tu ubicación, cámara o micrófono.",
    "<b>Apps:</b> hasta abajo, el ajuste de cada app (Teléfono, Mensajes, Correo, Safari…).")]),
  ("Saber qué iPhone y qué versión tienes", [
    "<p>Ve a <span class=\"path\">Configuración → General → Información</span>. Ahí ves el modelo, la versión de iOS y el espacio. Te lo van a preguntar si pides ayuda.</p>"]),
  ("Idioma, región y hora", [
    "<p>En <span class=\"path\">General → Idioma y región</span> revisa que diga Español y México. En <span class=\"path\">General → Fecha y hora</span>, deja activado «Ajustar automáticamente».</p>"]),
  ("Accesibilidad para ti", [lista(
    "<b>Texto más grande:</b> busca «Tamaño del texto».",
    "<b>Zoom:</b> busca «Zoom» y actívalo; se usa tocando dos veces con tres dedos.",
    "<b>Leer pantalla:</b> busca «Leer pantalla»; desliza dos dedos desde arriba y el iPhone te lee lo que hay.")]),
 ],
 practica="Encuentra el modelo y la versión de iOS de tu iPhone y escríbelos en un papel. Después activa Leer pantalla y pruébalo en esta lección.",
 problemas=lista("<b>Me perdí dentro de Configuración:</b> toca «‹» arriba a la izquierda hasta volver al inicio de Configuración.",),
 hija="Las mismas secciones existen en su iPhone. Lo de ella vive casi todo en Accesibilidad → VoiceOver.",
 apple=[("Buscar configuraciones", G % "iph079e1fe9d")]),

dict(num=20, parte=3, titulo="Tu Cuenta de Apple e iCloud",
 intro="Qué es tu cuenta, qué guarda iCloud y cómo no perder nada.",
 secciones=[
  ("Tu Cuenta de Apple", [
    "<p>Toca tu nombre hasta arriba de Configuración. Ahí están tu correo, tu contraseña, tus dispositivos y tus pagos. Es la llave de todo: con ella recuperas tus fotos y contactos si cambias o pierdes el iPhone.</p>"]),
  ("Qué guarda iCloud", [lista(
    "Dentro de tu nombre, toca <b>iCloud</b>. Ves qué se guarda en la nube: Fotos, Contactos, Notas, Contraseñas y más.",
    "Lo que está activado se copia solo y aparece igual en tus otros dispositivos.",
    "Apple da 5 GB gratis. Si se llena, puedes borrar cosas o pagar más espacio (iCloud+).")]),
  ("Que nadie entre a tu cuenta", [lista(
    "Tu cuenta usa <b>autenticación de dos factores</b>: además de la contraseña, pide un código que llega a tu iPhone.",
    "Agrega un <b>contacto de recuperación</b>, alguien de confianza que te ayude a entrar si olvidas la contraseña. Busca «Recuperación de cuenta» en Configuración.",
    "Revisa la lista de dispositivos: si ves uno que no es tuyo, quítalo.")]),
 ],
 practica="Abre iCloud y revisa que Fotos, Contactos y Respaldo estén activados. Mira cuánto espacio te queda.",
 problemas=lista("<b>Dice que el almacenamiento de iCloud está lleno:</b> los respaldos y las fotos son lo más pesado. Borra videos que no quieras o compra más espacio.",),
 hija="Lo mejor es que su Cuenta de Apple sea de niña dentro de tu familia (Compartir en familia). Así tú la administras. Lo vemos en la lección 24.",
 apple=[("Iniciar sesión y administrar tu cuenta de Apple", G % "iph76e54c61e"), ("Proteger tu cuenta de Apple", G % "iph904b71f28"), ("Usar iCloud", G % "iphde0f868fd")]),

dict(num=21, parte=3, titulo="Centro de control a fondo",
 intro="Todos los botones rápidos, y cómo acomodarlos a tu gusto.",
 secciones=[
  ("Abrirlo", [
    "<p>Desliza desde la <b>esquina de arriba a la derecha</b> hacia abajo. Para cerrarlo, desliza hacia arriba o toca un espacio vacío.</p>"]),
  ("Los botones", [lista(
    "<b>Modo avión, Wi-Fi, Bluetooth y datos:</b> arriba a la izquierda.",
    "<b>Brillo y volumen:</b> las barras; deslízalas con el dedo.",
    "<b>Linterna:</b> tócala para prenderla; mantenla presionada para elegir qué tan fuerte.",
    "<b>Bloqueo de rotación:</b> el candado con flecha; evita que la pantalla gire.",
    "<b>Concentración:</b> No molestar y Dormir (lección 22).",
    "<b>Música:</b> pausar y cambiar de canción sin abrir la app.")]),
  ("Agregar o quitar botones", [pasos(
    "Abre el Centro de control.",
    "Toca el «+» de arriba a la izquierda, o deja el dedo en un espacio vacío.",
    "Toca «Agregar un control» y elige, por ejemplo, Lupa, Temporizador o Grabación de pantalla.",
    "Para quitar uno, toca el «–» de su esquina. Toca un espacio vacío para terminar.")]),
  ("Más de una página", [
    "<p>Desliza hacia arriba dentro del Centro de control para ver otras páginas, como música o conexiones.</p>"]),
 ],
 practica="Agrega el Temporizador al Centro de control, ponle 1 minuto desde ahí, y luego quítalo.",
 problemas=lista("<b>La pantalla no gira:</b> revisa el bloqueo de rotación.", "<b>No hay internet:</b> mira que el modo avión esté apagado."),
 hija=f"Ella usa el Centro de control con VoiceOver en la {toca(15,'Avisos y botones rápidos')}. Si le agregas botones, que sean pocos: menos botones son más fáciles de encontrar.",
 apple=[("Usar y personalizar el centro de control", G % "iph59095ec58")]),

dict(num=22, parte=3, titulo="Notificaciones y Concentración",
 intro="Controlar qué te avisa el iPhone y cuándo.",
 secciones=[
  ("Escoger qué apps te avisan", [pasos(
    "Abre <span class=\"path\">Configuración → Notificaciones</span>.",
    "Toca una app, por ejemplo un juego.",
    "Apaga «Permitir notificaciones», o elige cómo aparecen.")]),
  ("Resumen programado", [
    "<p>En Notificaciones, activa el <b>resumen programado</b>: los avisos que no son urgentes llegan juntos, por ejemplo a las 8 de la mañana y a las 6 de la tarde, en lugar de interrumpirte todo el día.</p>"]),
  ("Concentración: No molestar y Dormir", [lista(
    "Busca «Concentración» en Configuración. Ahí están <b>No molestar</b> y <b>Dormir</b>.",
    "Puedes ponerles horario, por ejemplo Dormir de 10 de la noche a 6 de la mañana.",
    "Elige a quién sí dejas pasar: por ejemplo, las llamadas de tus favoritos o de tu hija.")]),
 ],
 practica="Programa Dormir con tu horario y deja que te puedan llamar tus favoritos. Apaga los avisos de una app que no necesites.",
 problemas=lista("<b>No me llegan mensajes ni llamadas:</b> revisa si está activada una Concentración (aparece una luna o una cama arriba).",),
 hija="En su iPhone, deja pocos avisos y una Concentración Dormir por la noche, permitiendo siempre tus llamadas.",
 apple=[("Cambiar la configuración de las notificaciones", G % "iph7c3d96bab"), ("Obtener un resumen de las notificaciones", G % "iph1fbe7d2b9"), ("Configurar un enfoque", G % "iphd6288a67f")]),

dict(num=23, parte=3, titulo="Tu pantalla de inicio",
 intro="Acomodar apps, hacer carpetas, usar widgets y encontrar cualquier app.",
 secciones=[
  ("Mover apps", [pasos(
    "Deja el dedo sobre una app hasta que salga un menú y toca «Editar pantalla de inicio». Las apps tiemblan.",
    "Arrastra la app a otro lugar o a otra página.",
    "Toca «OK» o «Listo» arriba a la derecha.")]),
  ("Carpetas", [
    "<p>Mientras tiemblan, arrastra una app encima de otra: se hace una carpeta. Tócala para ponerle nombre.</p>"]),
  ("Quitar o borrar", [lista(
    "<b>Quitar de la pantalla de inicio:</b> la app sigue en el iPhone, en la Biblioteca de apps.",
    "<b>Eliminar app:</b> la borra. La puedes bajar otra vez del App Store.")]),
  ("Biblioteca de apps y búsqueda", [lista(
    "<b>Biblioteca de apps:</b> desliza a la izquierda hasta pasar la última página. Ahí están todas tus apps ordenadas.",
    "<b>Buscar:</b> desliza un dedo hacia abajo en medio de la pantalla de inicio y escribe el nombre de una app, un contacto o un ajuste.")]),
  ("Widgets", [
    "<p>Son cuadritos con información, como el clima o el calendario. Deja el dedo en un espacio vacío, toca «Editar», luego «Agregar widget».</p>"]),
 ],
 practica="Haz una carpeta con tus apps de fotos y cámara. Agrega el widget del clima. Encuentra la app Calculadora usando la búsqueda.",
 problemas=lista("<b>Desapareció una app:</b> búscala con la búsqueda o en la Biblioteca de apps.",),
 hija="En su iPhone, deja en la primera pantalla solo las apps que usa. VoiceOver las lee en orden, y menos apps son más fáciles de encontrar.",
 apple=[("Personalizar apps y widgets en la pantalla de inicio", G % "iph385473442"), ("Encontrar y usar apps en la biblioteca de apps", G % "iph87abad19a"), ("Buscar en el iPhone", G % "iph3c511548")]),

dict(num=24, parte=3, titulo="App Store, compras y familia",
 intro="Bajar apps con seguridad, controlar lo que se paga y unir a tu familia.",
 secciones=[
  ("Bajar una app", [pasos(
    "Abre App Store y toca Buscar.",
    "Escribe el nombre y elige la app correcta (revisa quién la hace y sus reseñas).",
    "Toca «Obtener» o el precio, y confirma con Face ID.")]),
  ("Suscripciones", [
    "<p>Algunas apps cobran cada mes. Para verlas o cancelarlas: toca tu nombre en Configuración y luego <b>Suscripciones</b>.</p>"]),
  ("Compartir en familia", [lista(
    "Busca «Familia» en Configuración. Puedes invitar a tu hija o crearle una cuenta de niña.",
    "Comparten compras, iCloud+ y la ubicación.",
    "Con <b>Pedir compra</b>, cuando ella quiera bajar algo, te llega una solicitud y tú decides.")]),
 ],
 practica="Revisa tus suscripciones. Si tu hija ya está en tu familia, activa Pedir compra para ella.",
 problemas=lista("<b>Me cobraron algo que no reconozco:</b> revisa tus compras en tu nombre → Compras, y Suscripciones.",),
 hija=f"Las apps que ella va a necesitar están en la página de apps de «Toca, escucha y aprende» y en la {toca(12,'Apps que te ayudan')}.",
 apple=[("Obtener apps", G % "iphc90580097"), ("Ver las compras y las suscripciones", G % "iph4e3e7324f"), ("Configurar Compartir en familia", G % "iph223f61318")]),

dict(num=25, parte=3, titulo="Contraseñas y privacidad",
 intro="La app Contraseñas, y qué pueden ver tus apps.",
 secciones=[
  ("La app Contraseñas", [lista(
    "Es la app con una llave. Guarda las contraseñas de tus páginas y apps, y las claves de Wi-Fi.",
    "Se abre con Face ID.",
    "Cuando entras a una página, el iPhone te ofrece llenar la contraseña solo.",
    "También guarda los códigos de verificación de algunas cuentas.")]),
  ("Qué pueden usar tus apps", [pasos(
    "Abre <span class=\"path\">Configuración → Privacidad y seguridad</span>.",
    "Toca Localización, Cámara o Micrófono.",
    "Revisa qué apps tienen permiso y quítaselo a las que no lo necesitan.")]),
  ("Verificación de seguridad", [
    "<p>En Privacidad y seguridad está <b>Verificación de seguridad</b>. Te ayuda a revisar con quién compartes tu ubicación y tus datos, y a cortarlo rápido si lo necesitas.</p>"]),
 ],
 practica="Abre Contraseñas y busca la clave de tu Wi-Fi. Luego revisa qué apps pueden usar tu ubicación.",
 problemas=lista("<b>Olvidé una contraseña:</b> búscala en la app Contraseñas antes de cambiarla.",),
 hija="En su iPhone, la ubicación debe estar permitida para Encontrar y para el clima. Revísenlo juntas.",
 apple=[("Usar contraseñas", G % "iphd18e98624"), ("Controlar los permisos de rastreo de las apps", G % "iph4f4cbd242")]),

dict(num=26, parte=3, titulo="Archivos, Safari y documentos",
 intro="Guardar páginas y documentos para leerlos sin internet.",
 secciones=[
  ("Safari", [lista(
    "<b>Pestañas:</b> el botón de los cuadritos muestra tus páginas abiertas.",
    "<b>Favoritos:</b> en una página, toca compartir y «Agregar a favoritos».",
    "<b>Lista de lectura:</b> toca compartir y «Agregar a la lista de lecturas». Se puede leer después sin internet.")]),
  ("La app Archivos", [lista(
    "Aquí quedan los PDF y documentos que descargas.",
    "<b>En mi iPhone:</b> guardado en el teléfono. <b>iCloud Drive:</b> guardado en la nube.",
    "Toca un PDF para abrirlo; con compartir lo mandas por Mensajes o Correo.")]),
  ("Escanear un documento", [pasos(
    "Abre la app Notas y crea una nota.",
    "Toca el clip o el botón de la cámara y elige «Escanear documentos».",
    "Apunta a la hoja; el iPhone la toma solo. Toca «Guardar».")]),
 ],
 practica="Descarga el PDF de esta lección (arriba de la página) y ábrelo desde la app Archivos. Después escanea una receta o un recibo con Notas.",
 problemas=lista("<b>No encuentro lo que descargué:</b> abre Archivos y busca la carpeta Descargas.",),
 hija="La Lupa de su iPhone también lee documentos impresos en voz alta. Lo aprende en la lección 17 de su serie.",
 apple=[("Introducción a la app Archivos", G % "iphe9d46e90f"), ("Guardar páginas en la lista de lecturas", G % "iph1a4721132"), ("Escanear texto y documentos", G % "iph653f28965")]),

dict(num=27, parte=3, titulo="Tiempo en pantalla para ella",
 intro="Poner horarios y límites en el iPhone de tu hija, sin quitarle lo que necesita.",
 secciones=[
  ("Dónde está", [
    "<p>Si ella está en tu familia, ve a <span class=\"path\">Configuración → Familia</span>, tócala y elige <b>Tiempo en pantalla</b>. También se configura desde su propio iPhone.</p>"]),
  ("Lo principal", [lista(
    "<b>Tiempo de inactividad:</b> horas en que el iPhone solo permite lo esencial, por ejemplo en la noche.",
    "<b>Límites de apps:</b> cuánto tiempo al día para juegos u otras apps.",
    "<b>Siempre permitido:</b> apps que funcionan aunque haya límites.",
    "<b>Contenido y privacidad:</b> qué puede bajar y ver.")]),
  ("Muy importante para ella", [lista(
    "Pon en <b>Siempre permitido</b> el Teléfono, Mensajes, Encontrar y la Lupa.",
    "Los límites no afectan a VoiceOver ni a la llamada de emergencia.",
    "Usa límites para juegos, no para las apps que le dan independencia.")]),
 ],
 practica="Configura un Tiempo de inactividad en la noche en su iPhone, con Teléfono y Mensajes siempre permitidos. Pruébenlo juntas.",
 problemas=lista("<b>Ella no puede abrir una app que necesita:</b> agrégala a Siempre permitido.",),
 hija="Explícale los horarios antes de activarlos, para que no piense que su iPhone falla.",
 apple=[("Configurar horarios y límites de tiempo", G % "iphb0c7313c9")]),

dict(num=28, parte=3, titulo="Cuando algo falla",
 intro="Actualizar, reiniciar y resolver los problemas más comunes tú misma.",
 secciones=[
  ("Actualizar", [
    "<p>Ve a <span class=\"path\">Configuración → General → Actualización de software</span>. Instala con Wi-Fi y con el iPhone cargando.</p>"]),
  ("Reiniciar", [lista(
    "<b>Normal:</b> apágalo (botón lateral + un botón de volumen, desliza «apagar») y vuelve a prenderlo con el botón lateral.",
    "<b>Si no responde (forzar reinicio):</b> aprieta y suelta subir volumen, aprieta y suelta bajar volumen, y deja apretado el botón lateral hasta que salga la manzana.")]),
  ("Problemas comunes", [lista(
    "<b>Una app se traba:</b> ciérrala (desliza desde abajo y deja el dedo, luego desliza la app hacia arriba) y ábrela otra vez.",
    "<b>Sin espacio:</b> busca «Almacenamiento» en Configuración.",
    "<b>La batería dura poco:</b> busca «Estado de la batería» en Configuración.",
    "<b>Sin internet:</b> modo avión, Wi-Fi, datos, y luego reiniciar.")]),
  ("iPhone nuevo", [
    "<p>Si un día cambias de iPhone, pon los dos juntos: con <b>Inicio rápido</b> el nuevo copia todo del viejo.</p>"]),
 ],
 practica="Revisa si tienes una actualización pendiente. Practica el forzar reinicio una vez, con calma, para saber hacerlo cuando haga falta.",
 problemas=lista("<b>Nada funcionó:</b> pide ayuda a Apple (lección 17) con el modelo y la versión de iOS a la mano (lección 19).",),
 hija=f"Si su iPhone se traba con VoiceOver, primero tres clics al botón lateral; si no responde, forzar reinicio. Ten a la mano <a href=\"../toca-escucha-y-aprende/voiceover.html\">Encender y apagar VoiceOver</a>.",
 apple=[("Actualizar iOS", G % "iph3e504502"), ("Forzar el reinicio del iPhone", G % "iph8903c3ee6"), ("Encender o apagar el iPhone", G % "iph841379c3d")]),
]
