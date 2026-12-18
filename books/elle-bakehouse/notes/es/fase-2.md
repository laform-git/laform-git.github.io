# Tu sitio web

Tu sitio web, hecho por ti: un menú con fotos y precios en GitHub, enlazado a tu Instagram.

## ¿Por qué un sitio web?

<div class="vx-row"><div class="vx-box vx-blue"><h3>Hoy · Solo Instagram</h3><ul class="vx-list"><li>Las fotos se pierden entre publicaciones</li><li>Cada clienta pregunta "¿cuánto cuesta?"</li><li>Respondes lo mismo muchas veces</li></ul></div><div class="vx-arrow">→</div><div class="vx-box vx-amber"><h3>Con tu sitio</h3><ul class="vx-list"><li>Un menú con fotos y precios, siempre al día</li><li>Un enlace en la bio de tu Instagram</li><li>La clienta elige y te escribe para pedir</li><li>Gratis y sin anuncios</li></ul></div></div>

Tu sitio no cobra. Es tu carta de presentación: los pedidos y los pagos siguen por Instagram o WhatsApp, como ahora.

## Cómo funciona

<div class="vx-flow"><span class="vx-chip">Claude escribe tu página</span><span class="vx-arrow">→</span><span class="vx-chip">Tú la subes a GitHub</span><span class="vx-arrow">→</span><span class="vx-chip">GitHub la publica gratis</span></div>

¿Cómo puede quedar? Mira [una muestra del menú](menu.html): fotos, precios y un botón para pedir por Instagram.

Claude hace la parte difícil, el diseño y el código. Tú solo subes un archivo y tus fotos. Tu sitio queda en una dirección como **tu-usuario.github.io**.

## Paso a paso, con tu propia cuenta

<div class="vx-steps">
<div class="vx-step"><span class="vx-n vx-c-navy">1</span><div><b>Crea tu cuenta de GitHub</b><p>Entra a github.com y toca <b>Sign up</b>. Pon tu correo, una contraseña y un nombre de usuario. Elige bien el usuario: será tu dirección. Por ejemplo, <b>ellebakehouse</b> da <b>ellebakehouse.github.io</b>. Confirma el código que te llega al correo.</p><p>Puedes pedirle ayuda a tu hermano Roy. Él conoce GitHub y te puede ayudar a abrir tu cuenta.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">2</span><div><b>Prepara tus fotos</b><p>Elige una foto por producto. Ponle a cada una un nombre simple, sin espacios ni acentos: <b>pastel-chocolate.jpg</b>, <b>galletas-chispas.jpg</b>.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">3</span><div><b>Pídele a Claude tu página</b><p>En tu app de Claude, abre un chat nuevo, pega este mensaje y llena tus productos. Claude te entrega un archivo, <b>index.html</b>: descárgalo.</p></div></div>
</div>

```prompt
Hazme el sitio web de mi repostería, Elle Bakehouse, en un solo archivo llamado index.html, listo para subir a GitHub Pages.
- Estilo: cálido y elegante, que se vea bien en el celular.
- Arriba: el nombre, una frase corta y dos botones: "Pedir por Instagram" (https://ig.me/m/elle.bakehouse) y "Pedir por WhatsApp" (mi número: +52 ...).
- Menú por secciones, cada producto con foto, nombre, descripción corta y precio.
- Las fotos se llaman como te indico (por ejemplo pastel-chocolate.jpg) y van junto al archivo.
- Al final: cómo pedir, días de anticipación y zona de entrega.
Mis productos: (escribe aquí cada producto, su descripción, su precio y el nombre de su foto)
```

<div class="vx-steps">
<div class="vx-step"><span class="vx-n vx-c-navy">4</span><div><b>Crea tu sitio en GitHub</b><p>En GitHub toca <b>+</b> y luego <b>New repository</b>. En el nombre escribe exactamente <b>tu-usuario.github.io</b> (con tu usuario). Deja marcado <b>Public</b> y toca <b>Create repository</b>.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">5</span><div><b>Sube tu página y tus fotos</b><p>Toca <b>uploading an existing file</b> (o <b>Add file → Upload files</b>). Arrastra el archivo index.html y todas tus fotos. Abajo toca <b>Commit changes</b>.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">6</span><div><b>Revisa que esté publicado</b><p>Ve a <b>Settings → Pages</b>. En <b>Branch</b> debe decir <b>main</b> y <b>/ (root)</b>; si no, elígelo y toca <b>Save</b>. En uno o dos minutos tu sitio aparece en <b>https://tu-usuario.github.io</b>.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-navy">7</span><div><b>Ponlo en tu Instagram</b><p>En Instagram: <b>Editar perfil → Enlaces → Agregar enlace externo</b>, y pega la dirección de tu sitio.</p></div></div>
</div>

Es más cómodo hacerlo en la computadora la primera vez. Después, los cambios se pueden hacer desde el navegador del teléfono.

## Para cambiar algo después

<div class="vx-steps">
<div class="vx-step"><span class="vx-n vx-c-orange">A</span><div><b>Un precio o un texto</b><p>En el mismo chat de Claude escribe, por ejemplo:</p><div class="vx-say">Cambia el precio del pastel de chocolate a $480 y dame el index.html nuevo.</div><p>Luego en GitHub: <b>Add file → Upload files</b>, sube el index.html nuevo y toca <b>Commit changes</b>. Reemplaza al anterior.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-orange">B</span><div><b>Una foto</b><p>Sube la foto nueva con <b>el mismo nombre</b> que la anterior. Se reemplaza sola, sin tocar la página.</p></div></div>
<div class="vx-step"><span class="vx-n vx-c-orange">C</span><div><b>Un producto nuevo</b><p>Sube su foto y pídele a Claude:</p><div class="vx-say">Agrega un producto nuevo: rol de canela, $45, foto rol-canela.jpg. Dame el index.html nuevo.</div></div></div>
</div>

Los cambios se ven en uno o dos minutos. Si no, recarga la página.

## Bueno saber

- ✅ **Gratis:** GitHub Pages no cobra por un sitio así.
- ✅ **Pagos:** el sitio no cobra. Se cobra como hoy, por transferencia o en la entrega.
- ✅ **Dirección propia:** si después quieres una como ellebakehouse.com, se puede conectar; el dominio sí tiene costo.
- ✅ **Siguiente paso:** cuando quieras más páginas y que Claude haga todo, mira la [fase 2B](#es/fase-2b).
- ✅ **Orden:** no necesitas la fase 2 para la fase 3. Puedes hacerlas en cualquier orden.
- ✅ **Fotos ligeras:** sube fotos de tamaño web (unos 1500 a 2000 píxeles de ancho), no las originales del teléfono. Las originales guárdalas en tu Dropbox o tu galería. Así el sitio carga rápido en el celular.
- ✅ **Espacio:** GitHub recomienda que cada sitio pese menos de 1 GB. Un menú con fotos ligeras pesa mucho menos; tienes espacio para años.
- ✅ **Orden de carpetas:** cuando tengas muchas fotos, pídele a Claude una carpeta **fotos** con una subcarpeta por sección (pasteles, galletas, roles).
- ✅ **Nada se pierde:** GitHub guarda cada versión con su fecha. Si un cambio sale mal, Claude puede regresar a la versión anterior.

> [!REMEMBER] Para recordar
> Claude escribe tu página. Tú la subes. GitHub la publica.
