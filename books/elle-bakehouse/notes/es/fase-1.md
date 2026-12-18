# De Instagram a un sistema

Cómo pasar de la venta en Instagram a un sistema donde ningún pedido se pierde.

## Qué hace cada herramienta

Todas las herramientas del proyecto, y en qué fase se usa cada una, están en [Tus herramientas](#es/herramientas).

<div class="vx-row"><div class="vx-box vx-gray"><h3>Instagram</h3><p>Donde vendes. Platicas, aceptas el pedido y cobras. Esto no cambia y Claude no entra aquí.</p></div><div class="vx-box vx-blue"><h3>Trello</h3><p>Tu tablero del día. Cada pedido es una tarjeta que mueves con el dedo.</p></div></div>

<div class="vx-row"><div class="vx-box vx-purple"><h3>Notion</h3><p>La memoria de Claude y tu tablero visual: pedidos, recetas, ingredientes y la bitácora.</p></div><div class="vx-box vx-green"><h3>Google Drive</h3><p>El archivo. Todo lo que quieras guardar a largo plazo, en la carpeta Elle Bakehouse.</p></div></div>

Tú solo haces dos cosas: mandarle a Claude cada venta y mover las tarjetas. Lo demás lo escribe Claude.

## ¿Tablero o lista de pendientes?

Una lista como To Do o Recordatorios sirve para cosas sueltas. Un pedido es distinto: pasa por varias etapas, tiene fecha de entrega y se parece a una foto. Esta es la diferencia, con sus pros y contras.

<div class="vx-row"><div class="vx-box vx-red"><h3>Lista de pendientes</h3><ul class="vx-list"><li>Cada pedido es una línea de texto</li><li>Solo dos estados: pendiente o hecho</li><li>Lo terminado desaparece de la vista</li><li>Con 20 pendientes, el urgente se pierde</li><li>Claude no tiene conexión con To Do, así que lo escribirías tú</li></ul></div><div class="vx-arrow">→</div><div class="vx-box vx-green"><h3>Tablero (Trello)</h3><ul class="vx-list"><li>Cada pedido es una tarjeta con la foto del producto</li><li>Ves en qué etapa va cada uno: Cocina, Entrega, Completado</li><li>La fecha de entrega se ve en la tarjeta y te avisa</li><li>Lo entregado queda como historial</li><li>Claude crea las tarjetas por ti</li></ul></div></div>

**Lo que cuesta:** Trello es una app más y toma unos días acostumbrarse. Si vendes uno o dos pedidos a la semana, una lista alcanza. Si vendes más, o se te han pasado pedidos, el tablero se paga solo.

## Cableado 1 · La ruta de un pedido

<div class="vx-steps">
<div class="vx-step"><span class="vx-n vx-c-gray">1</span><div><b>Vendes en Instagram</b><span class="vx-who vx-who-out">FUERA DEL SISTEMA</span><p>Platicas, aceptas y cobras como siempre.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-orange">2</span><div><b>Le mandas la venta a Claude</b><span class="vx-who vx-who-you">TÚ</span><p>Una captura o el texto del pedido, en el chat PEDIDOS. Claude confirma contigo los datos.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-purple">3</span><div><b>Notion registra el pedido</b><span class="vx-who vx-who-claude">CLAUDE</span><p>Clienta, productos, fecha, total y categoría, más los ingredientes que lleva según la receta.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-blue">4</span><div><b>Trello recibe la tarjeta en Pedidos</b><span class="vx-who vx-who-claude">CLAUDE</span><p>Con la foto del producto, la fecha de entrega y un enlace al registro de Notion.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-blue">5</span><div><b>Tú mueves la tarjeta</b><span class="vx-who vx-who-you">TÚ</span><div class="vx-cols"><div class="vx-col">Pedidos</div><div class="vx-col">Cocina</div><div class="vx-col">Entrega</div><div class="vx-col">Completado</div></div></div></div>
<div class="vx-step"><span class="vx-n vx-c-purple">6</span><div><b>Claude pone Notion al día</b><span class="vx-who vx-who-claude">CLAUDE</span><p>Cada vez que abres un chat, Claude revisa el tablero y copia la etapa a Notion. Cuando un pedido pasa a Cocina, descuenta sus ingredientes de la despensa.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-green">7</span><div><b>Lo que vale guardar va a Drive</b><span class="vx-who vx-who-claude">CLAUDE</span><p>Reportes, registros y fotos, en la carpeta Elle Bakehouse.</p></div></div>
</div>

## Cableado 2 · Cómo se organizan los chats

<div style="text-align:center" class="vx-frame vx-c-navy"><b>Instrucciones del proyecto = el router</b><p>Dice qué chats existen y dónde está la página de Notion de cada uno.</p></div>

<div class="vx-down">↓</div>

<div class="vx-hub"><b>MASTER CHAT</b><span>Configura todo, planea la semana y es el único que cambia cómo trabajan los demás.</span></div>

<div class="vx-down">↓</div>

<div class="vx-chips"><div class="vx-chip">PEDIDOS</div><div class="vx-chip">COCINA</div><div class="vx-chip">ENTREGA</div><div class="vx-chip">RECETARIO</div><div class="vx-chip">DESPENSA</div><div class="vx-chip">VITRINA</div></div>

Ejemplos. Tú eliges los nombres durante la configuración. Los chats van en MAYÚSCULAS para distinguirlos.

<div class="vx-down">↓ ↑</div>

<div class="vx-log"><b>Bitácora maestra (Notion)</b><span>Todos los chats escriben aquí y leen las últimas entradas al abrir. Así DESPENSA sabe lo que registró PEDIDOS.</span></div>

Cada chat lee primero su propia página de Notion, con tres secciones: **Para qué sirve · Cómo trabaja · Ahora**. Si un chat se llena, abres otro con el mismo nombre y sigue donde se quedó.

## Notion: tu tablero visual

La página principal, Elle Bakehouse, se ve como un tablero, no como un documento: tarjetas, fotos y poco texto.

<div class="vx-tiles"><div class="vx-tile"><b>Pedidos de hoy</b><span>Lo que se entrega hoy, con foto</span></div><div class="vx-tile"><b>Esta semana</b><span>Pedidos por etapa, como en Trello</span></div><div class="vx-tile"><b>Recetario</b><span>Galería de recetas con foto y costo</span></div><div class="vx-tile"><b>Por comprar</b><span>Ingredientes que se están acabando</span></div><div class="vx-tile"><b>Bitácora</b><span>Lo último que hizo cada chat</span></div><div class="vx-tile"><b>Avisos</b><span>Chats a la mitad o casi llenos</span></div></div>

## Google Drive: el archivo

<div class="vx-folder"><b>📁 Elle Bakehouse</b><ul class="vx-tree"><li>Pedidos anteriores</li><li>Recetas</li><li>Registros</li><li>Imágenes</li><li>Reportes semanales</li></ul></div>

Cuando digas "guarda esto", Claude lo pone en la subcarpeta que corresponde.

## Regla 50% / 80% en todos los chats

Un chat tiene un límite. Cuando se llena, las respuestas empeoran. Claude estima qué tan lleno va y te avisa.

<div class="vx-bar"><div class="vx-c-green"></div><div class="vx-c-green"></div><div class="vx-c-amber"></div><div class="vx-c-red"></div></div>

<div class="vx-barl"><span style="flex:2" class="vx-c-green">Normal</span><span class="vx-c-amber">50%</span><span class="vx-c-red">80%</span></div>

<div class="vx-row"><div class="vx-box vx-amber"><h3>⚠️ 50%</h3><p>Claude te avisa al inicio de su respuesta y lo anota en la bitácora. Puedes seguir.</p></div><div class="vx-box vx-red"><h3>⚠️ 80%</h3><p>Claude te pide cerrar el chat y abrir uno nuevo con el mismo nombre. Abajo están los pasos.</p></div></div>

Es una estimación: Claude no ve un medidor exacto, así que avisa con margen.

## Cuando un chat se llena

El trabajo no vive en el chat, vive en Notion. Por eso un chat lleno se reemplaza sin perder nada.

<div class="vx-steps">
<div class="vx-step"><span class="vx-n vx-c-red">1</span><div><b>Cierra el chat lleno</b><p>Escribe <b>"Cerramos"</b>. Claude guarda lo pendiente en la página del chat y deja una línea en la bitácora. Este paso es el importante: si no cierras, lo último que hablaron no queda guardado.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">2</span><div><b>Abre un chat nuevo</b><p>Dentro del mismo proyecto.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">3</span><div><b>Renómbralo igual que el viejo</b><p>Con el nombre exacto, en MAYÚSCULAS. Si el lleno era PEDIDOS, el nuevo también se llama PEDIDOS. Así encuentra su página en Notion.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">4</span><div><b>Escribe "Hola"</b><p>El chat nuevo lee su página y la bitácora, te dice qué quedó pendiente y sigue el trabajo.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-green">5</span><div><b>Descarta el chat viejo</b><p>Ya no lo necesitas: el chat nuevo tiene todo para continuar. Puedes borrarlo para no confundirte.</p></div></div>
</div>

## El primer día, paso a paso

<div class="vx-steps">
<div class="vx-step"><span class="vx-n vx-c-navy">1</span><div><b>Conecta tus apps</b><p>En Claude: Configuración → Conectores. Conecta Notion, Trello y Google Drive.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">2</span><div><b>Crea el proyecto</b><p>Proyectos → Nuevo proyecto. Llámalo <b>Elle Bakehouse</b>.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">3</span><div><b>Pega las instrucciones de arranque</b><p>Dentro del proyecto, en el panel de la derecha, busca <b>Instrucciones</b>. Pega el bloque de abajo completo y guarda.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">4</span><div><b>Abre el MASTER CHAT</b><p>Dentro del proyecto, abre un chat nuevo, llámalo <b>MASTER CHAT</b> y escribe: "Hola, empecemos".</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">5</span><div><b>Contesta las preguntas de Claude</b><p>Te va a pedir los nombres de tus chats y las columnas de Trello. Con eso arma Notion, Trello y la carpeta de Drive.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-orange">6</span><div><b>Cambia el router</b><p>Al final, Claude te da las instrucciones definitivas en un bloque. Regresa a <b>Instrucciones</b> del proyecto, borra todo lo que hay, pega el bloque nuevo y guarda. Claude te guía en cada paso.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">7</span><div><b>Abre tus chats</b><p>Uno por uno, con los nombres exactos que elegiste, en MAYÚSCULAS. Cada chat lee su página y se presenta.</p></div></div>
</div>

## Instrucciones de arranque (para pegar en el paso 3)

```prompt
ELLE BAKEHOUSE · INSTRUCCIONES DEL PROYECTO · ARRANQUE

PROYECTO: Elle Bakehouse (panadería).

ESTADO: pendiente. Mientras diga "pendiente", haz la PRIMERA VEZ en el MASTER CHAT.

PRIMERA VEZ (MASTER CHAT)
1. Preséntate y explica con palabras sencillas para qué sirve cada herramienta: Trello es el tablero donde ella mueve los pedidos; Notion es tu memoria y su tablero visual; Google Drive es el archivo. Instagram se queda fuera: ahí ella vende y cobra.
2. Pregunta, una cosa a la vez:
   · Nombres de los chats que quiere. Sugiere: PEDIDOS, COCINA, ENTREGA, RECETARIO, DESPENSA, VITRINA. Los nombres de los chats siempre van en MAYÚSCULAS.
   · Columnas de Trello. Sugiere: Pedidos, Cocina, Entrega, Completado.
3. Notion: crea la página principal "Elle Bakehouse" como tablero visual (galerías y tableros, poco texto). Dentro crea:
   · Una página por chat con tres secciones: PARA QUÉ SIRVE · CÓMO TRABAJA · AHORA.
   · Base Pedidos: Clienta, Productos, Categoría, Fecha de entrega, Etapa (las mismas columnas de Trello), Pagado, Total, Ingredientes, Enlace a Trello.
   · Base Recetas: Nombre, Categoría, Rinde, Horneado, Ingredientes, Alérgenos, Costo, Foto.
   · Base Ingredientes: Nombre, Unidad, Proveedor, Precio, Existencia, Por comprar.
   · Base Bitácora maestra: Fecha, Chat, Qué pasó, Tipo (Pedido, Receta, Compra, Publicación, Aviso).
   · En la página principal, vistas: Pedidos de hoy, Esta semana, Recetario, Por comprar, Bitácora, Avisos.
4. Trello: crea el tablero con las columnas que eligió.
5. Google Drive: crea la carpeta "Elle Bakehouse" y dentro: Pedidos anteriores, Recetas, Registros, Imágenes, Reportes semanales.
6. Escribe las instrucciones finales: este mismo texto con ESTADO: listo, un ROUTER con cada chat y el enlace a su página de Notion, y sin la sección PRIMERA VEZ. Entrégalas en un solo bloque para copiar. Guíala paso a paso: abrir el proyecto, panel de la derecha, Instrucciones, borrar todo, pegar, guardar. Espera a que confirme.

AL ABRIR CUALQUIER CHAT
Lee la página de Notion que tiene el mismo nombre del chat y las últimas entradas de la Bitácora maestra. Revisa el tablero de Trello y pon al día la Etapa de cada pedido en Notion. Dile en dos líneas qué está pendiente y pregunta en qué trabajamos hoy.

PEDIDOS
Ella vende y cobra en Instagram y te manda la captura o el texto. Confirma con ella los datos. Luego:
1. Notion: crea el pedido en la base Pedidos con su categoría y los ingredientes según la receta.
2. Trello: crea la tarjeta en la primera columna con la foto del producto (si existe), la fecha de entrega y el enlace al registro de Notion.
Ella mueve la tarjeta a mano. Cuando un pedido pase a Cocina, descuenta sus ingredientes de la base Ingredientes y marca lo que haya que comprar.

ARCHIVO
Todo lo que se guarde a largo plazo va a la carpeta "Elle Bakehouse" de Google Drive, en la subcarpeta que corresponda.

BITÁCORA
Al terminar algo importante, escribe una línea en la Bitácora maestra: fecha, chat, qué pasó y tipo.

REGLA 50% / 80% (todos los chats)
· Cada 10 mensajes, estima qué tan lleno va el chat.
· 50%: empieza tu respuesta con "⚠️ Chat a la mitad" y escribe un Aviso en la Bitácora.
· 80%: empieza con "⚠️ Chat casi lleno", escribe el Aviso y pídele que escriba "Cerramos".

CERRAR UN CHAT ("Cerramos")
1. Guarda en la sección AHORA de la página del chat todo lo pendiente.
2. Escribe en la Bitácora maestra una línea con lo que se hizo.
3. Confirma que quedó guardado y dale los pasos: abrir un chat nuevo en el proyecto, renombrarlo con el nombre exacto del chat que reemplaza, en MAYÚSCULAS, y escribir "Hola". El chat viejo ya se puede borrar.

REGLAS
· Español de México, sencillo, cálido y sin tecnicismos.
· Confirma antes de borrar o mover algo. Nunca borres: renombra con "BORRAR".
· Cada documento que entregues termina con una pregunta para mejorar el sistema.
```

> [!REMEMBER] Recuerda
> Instagram vende. Claude escribe. Trello muestra. Notion recuerda. Drive guarda.
