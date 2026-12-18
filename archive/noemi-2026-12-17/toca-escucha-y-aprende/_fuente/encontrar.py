# «Cómo encontrar contenido para Noemi»: para MAMÁ (ella sí ve la pantalla). Una página general + una por app.
# Fuente: brief-encontrar-contenido.md. Sin datos de cuentas ni contenido personal (repo público).
def ul(*x): return '<ul>' + ''.join(f'<li>{i}</li>' for i in x) + '</ul>'
def ol(*x): return '<ol>' + ''.join(f'<li>{i}</li>' for i in x) + '</ol>'

LIB = 'https://laform-git.github.io/noemi/libreria.html'
HUB = 'https://laform-git.github.io/noemi/'

def P(t, i, siri, adulto=False):
    return (f'<a href="https://podcasts.apple.com/mx/podcast/id{i}">{t}</a>' + (' ⚠' if adulto else '') +
            f'<br><small>Siri: «Oye Siri, pon el podcast {siri}»</small>')

# (archivo, título, resumen, secciones)
PAGINAS = [
 ('encontrar.html', 'Cómo encontrar contenido para Noemi',
  'Todo lo que ella escucha vive en <b>pocos lugares</b>: Mi librería, Audible, Podcasts, Spotify y YouTube. En cada app, guárdalo <b>siempre en el mismo lugar</b>: la lista «Noemi».',
  [("Dónde vive su contenido", [
     ul(f'<b>Mi librería</b> (<a href="{LIB}">abrir</a>): audiolibros, cuentos, lecturas, música, podcasts y videos ya elegidos. Gratis.',
        '<b>Audible:</b> sus audiolibros, en la lista «Noemi».',
        '<b>Podcasts de Apple:</b> los programas que ella sigue, en la Biblioteca.',
        '<b>Spotify:</b> su lista «Noemi».',
        '<b>YouTube:</b> su lista «Noemi».')]),
   ("Regla de oro", [
     ul('Guarda las cosas <b>siempre en el mismo lugar</b> dentro de cada app. Así ella siempre sabe dónde buscar.',
        '<b>Escúchalo tú primero</b> antes de dárselo.',
        'Pocas cosas a la vez: mejor 5 que le gusten que 50 que la confundan.',
        '<b>Sin señal</b> (coche, viaje): descarga antes lo que va a escuchar. Cada página te dice cómo.')]),
   ("Con Siri", [
     ul('«<b>Oye Siri, abre Audible</b>»', '«<b>Oye Siri, pon el podcast Cráneo</b>»', '«<b>Oye Siri, abre Spotify</b>»'),
     '<p>Practíquenlo juntas: para ella, Siri es el camino más corto.</p>']),
   ("Una página por app", [
     ul('<a href="encontrar-audible.html">Audible: audiolibros</a>',
        '<a href="encontrar-podcasts.html">Podcasts de Apple</a>',
        '<a href="encontrar-spotify.html">Spotify</a>',
        '<a href="encontrar-youtube.html">YouTube</a>',
        '<a href="encontrar-gratis.html">Audiolibros gratis en Mi librería</a>')]),
  ]),

 ('encontrar-audible.html', 'Audible: audiolibros',
  'Para ella, siempre el mismo camino: <b>Audible → Librería → Listas → Noemi → toca el libro → Reproducir</b>.',
  [("El camino de Noemi, paso a paso", [
     ol('Abre <b>Audible</b>. Con Siri: «<b>Oye Siri, abre Audible</b>».',
        'Abajo hay una fila de botones. Toca <b>Librería</b>. Con VoiceOver: toca la parte de abajo de la pantalla y desliza a la derecha hasta oír «Librería», luego toca dos veces.',
        'Arriba, debajo de «Librería», hay otra fila: Todo, Podcasts, <b>Listas</b>… Toca <b>Listas</b>.',
        'Toca <b>Noemi</b>. Ahí están solo sus libros.',
        'Toca el libro que quiere. Empieza a sonar, o toca <b>Reproducir</b>.'),
     '<p>Para regresar: el botón <b>Atrás</b> arriba a la izquierda, o con VoiceOver, frota dos dedos en forma de «Z».</p>']),
   ("Mientras escucha", [
     ul('<b>Pausa y sigue:</b> toca dos veces con dos dedos en cualquier parte de la pantalla (gesto de VoiceOver).',
        '<b>Regresar 30 segundos:</b> botón a la izquierda de Reproducir.',
        '<b>Adelantar 30 segundos:</b> botón a la derecha de Reproducir.',
        'Audible <b>recuerda dónde se quedó</b>. La próxima vez sigue solo.')]),
   ("Hacer la lista «Noemi» (mamá, una sola vez)", [
     ol('Abre Audible → <b>Librería</b> → <b>Listas</b>.', 'Toca <b>Crear</b> (o «+»).', 'Escribe <b>Noemi</b> y toca <b>Guardar</b>.')]),
   ("Agregar un libro a su lista (mamá)", [
     ol('En la Librería, busca el libro.', 'Toca los <b>tres puntos «…»</b> junto al libro.', 'Toca <b>Agregar a lista</b>.', 'Elige <b>Noemi</b>.'),
     '<p>Pon pocos libros a la vez, y los nuevos arriba: así ella encuentra rápido el que está escuchando.</p>']),
   ("Para escuchar sin señal", [
     ul('Toca el libro una vez con internet para <b>descargarlo</b>. Cuando termina de bajar, se escucha sin señal (en el coche, de viaje).',
        'Si el iPhone se llena: en «…» → <b>Quitar del dispositivo</b>. El libro sigue en su lista.')]),
  ]),

 ('encontrar-podcasts.html', 'Podcasts de Apple',
  'Para ella: <b>Podcasts → Biblioteca</b>. Para buscar nuevos: <b>Buscar → «cuentos para niños»</b> → Seguir.',
  [("El camino de Noemi", [
     ol('Abre <b>Podcasts</b>.', 'Toca <b>Biblioteca</b> (abajo).', 'Ahí están los programas que sigue. Toca uno y luego un episodio.'),
     '<p><b>Con Siri:</b> «Oye Siri, pon el podcast …» y el nombre. Para seguir: «<b>Oye Siri, siguiente episodio</b>», «<b>pausa</b>», «<b>adelanta 30 segundos</b>».</p>']),
   ("Buscar podcasts nuevos (mamá)", [
     ol('Abre <b>Podcasts</b> y toca <b>Buscar</b> (la lupa, abajo a la derecha).',
        'Escribe o dicta, por ejemplo: «cuentos para niños», «ciencia para niños», «historia de México para niños».',
        'También puedes entrar a la categoría <b>Niños y familia</b>.',
        'Toca un programa y <b>escucha un episodio tú primero</b>.',
        'Si te gusta, toca <b>Seguir</b> (o el «+»). Ya aparece en la Biblioteca de ella.')]),
   ("Guardarlos en su iPhone (una sola vez)", [
     ol('Abre esta página <b>en el iPhone de Noemi</b>.', 'Toca el nombre de un podcast: se abre la app <b>Podcasts</b>.', 'Toca <b>Seguir</b> (o «+»).', 'Regresa aquí y sigue con el próximo.'),
     '<p>Después todos aparecen en <b>Podcasts → Biblioteca</b>. Debajo de cada uno va lo que ella le dice a Siri.</p>']),
   ("Fe", [
     ul(P('Niños católicos', '1541675848', 'Niños católicos'), P('El Evangelio del domingo para niños', '1593731761', 'El Evangelio del domingo para niños'))]),
   ("Ciencia", [
     ul(P('Cráneo: ciencia para niños curiosos', '1701287435', 'Cráneo'), P('Descubrimientos: ciencia de Radio Educación', '1697954589', 'Descubrimientos'), P('Astrobitácora: astronomía', '1476802627', 'Astrobitácora', True), P('Cometa Colín (nuevo)', '1484845220', 'Cometa Colín'))]),
   ("Cuentos", [
     ul(P('Cuentos de buenas noches para niñas rebeldes', '1643740029', 'Cuentos de buenas noches para niñas rebeldes'), P('Cuentos para niños y niñas', '1504016736', 'Cuentos para niños y niñas'), P('Cuentopía', '801041888', 'Cuentopía'), P('Buenas noches, Cráneo (nuevo)', '1715070171', 'Buenas noches Cráneo'), P('Cuentos Increíbles (nuevo)', '1578971025', 'Cuentos Increíbles'), P('Había una vez, de Naran Xadul (nuevo)', '1555761441', 'Había una vez'))]),
   ("Historia, leyendas y mitología", [
     ul(P('Historiografía mexicana: historia de México', '1415566127', 'Historiografía mexicana', True), P('Mitología griega y romana', '1597487657', 'Mitología griega y romana', True), P('Dioses, héroes y monstruos', '1753054511', 'Dioses, héroes y monstruos', True), P('Tres Cuentos: leyendas de Latinoamérica (nuevo)', '1352098030', 'Tres Cuentos', True))]),
   ("Ojo", [
     '<p>Los marcados con <b>⚠</b> están hechos para adultos o para todo público: <b>escuchen un episodio antes</b>. Si Siri no encuentra uno, díganle el nombre más despacio o ábranlo desde la Biblioteca.</p>']),
   ("Para escuchar sin señal", [
     ul('En Podcasts: <b>Configuración → Descargas</b>, activa <b>Descargar automáticamente</b> para los programas que sigue.',
        'Para uno solo: en el episodio, toca «…» → <b>Descargar episodio</b>.')]),
  ]),

 ('encontrar-spotify.html', 'Spotify',
  'Ruta fija para ella: <b>Spotify → Tu biblioteca → Noemi</b>.',
  [("El camino de Noemi", [
     ol('Abre <b>Spotify</b>.', 'Toca <b>Tu biblioteca</b> (abajo a la derecha).', 'Toca la lista <b>Noemi</b>.'),
     '<p>O con Siri: «<b>Oye Siri, abre Spotify</b>».</p>']),
   ("Agregar algo a su lista (mamá)", [
     ol('Toca <b>Buscar</b> y escribe, por ejemplo, «cuentos infantiles» o «podcast para niños».',
        'Escúchalo tú primero.',
        'Para un <b>podcast</b>: toca <b>Seguir</b>. Aparece en Tu biblioteca.',
        'Para una <b>canción o episodio</b>: toca «…» → <b>Agregar a lista</b> → <b>Noemi</b>.')]),
   ("Para escuchar sin señal", [
     ul('Los <b>podcasts</b> se pueden descargar con la cuenta gratis: toca la flecha <b>↓</b> del episodio.',
        'Descargar <b>música</b> y listas completas necesita <b>Spotify Premium</b>.')]),
  ]),

 ('encontrar-youtube.html', 'YouTube',
  'Los videos ya elegidos están en <b>Mi librería → Videos</b>. Para agregar más, guárdalos en su lista <b>«Noemi»</b>.',
  [("Lo más fácil para ella", [
     f'<p>Abre <a href="{LIB}">Mi librería</a> → <b>Videos</b>: ahí están por tema (el espacio, la Tierra, animales, el cuerpo humano, historia, ciencia, música y cuentos). Ella no tiene que buscar en YouTube.</p>']),
   ("Agregar videos nuevos (mamá)", [
     ol('En YouTube, busca «<i>tema</i> para niños», por ejemplo «planetas para niños».',
        '<b>Míralo tú primero</b>: que se entienda <b>solo escuchando</b>. Si todo depende de lo que se ve, no le sirve.',
        'Debajo del video toca <b>Guardar</b> y elige la lista <b>Noemi</b> (la primera vez, toca <b>Nueva lista</b> y ponle «Noemi»).'),
     '<p>Ella la encuentra en <b>Tú</b> (abajo a la derecha) → <b>Listas</b> → <b>Noemi</b>.</p>']),
   ("¿YouTube o YouTube Kids?", [
     ul('<b>YouTube Kids</b>: más seguro, sin comentarios, y puedes dejar solo los videos que tú apruebes. Pero tiene menos videos educativos en español para su edad.',
        '<b>YouTube normal</b> con la lista «Noemi»: más contenido, pero tienes que vigilar más.',
        'Decidan juntos en familia. Sea cual sea, la regla es la misma: un solo lugar para sus videos.')]),
  ]),

 ('encontrar-gratis.html', 'Audiolibros gratis en Mi librería',
  f'Todo gratis y ya listo en <a href="{LIB}">Mi librería</a>. No hay que descargar nada; se escucha con internet.',
  [("Qué hay", [
     ul('<b>Audio libros</b>, <b>Audio cuentos</b>, <b>Leyendas y mitos</b>, <b>Historia y biografías</b>, <b>Ciencia</b>, <b>Poesía</b> y <b>Oraciones</b>.',
        '<b>Lecturas</b> («Lee …») para leer con VoiceOver, una página por pantalla.',
        'Vienen de LibriVox e Internet Archive: libros libres, leídos por voluntarios.')]),
   ("Botones que le ayudan", [
     ul('<b>▶ Seguir escuchando</b>: vuelve justo donde se quedó.',
        '<b>★ Mis favoritos</b>: en un libro, toca «Guardar en favoritos» y aparece arriba, en la primera pantalla.',
        '<b>‹ Atrás</b>: sube un nivel. El gesto de VoiceOver para regresar también sirve.')]),
   ("Ponerla en la pantalla de inicio", [
     ol(f'Abre <a href="{HUB}">laform-git.github.io/noemi</a> en <b>Safari</b>.', 'Toca <b>Compartir</b> (el cuadro con flecha).', 'Toca <b>Agregar a pantalla de inicio</b> → <b>Agregar</b>.'),
     '<p>Así se abre como una app más, con su propio ícono: arriba lo de mamá, luego sus lecciones, luego su librería.</p>']),
  ]),
]
