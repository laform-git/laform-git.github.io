/* Noemi Home: la app de Noemi. Solo español, solo modo oscuro, hecha para VoiceOver (reglas en CLAUDE.md).
   Una sola página: cada pantalla es una dirección (#toca, #libro/3/0 …) y se dibuja aquí.
   Cada pantalla tiene, de arriba abajo: «Atrás» (menos el inicio), UN párrafo con todo su texto y botones a lo ancho.
   Al cambiar de pantalla el foco va a ese párrafo (o, al regresar, al botón de donde venía).
   «Atrás» siempre lleva a la pantalla de arriba de esta, nunca afuera de la app. */
(function(){
'use strict';
var T = window.TOCA;
var app = document.getElementById('app'), aviso = document.getElementById('aviso');
var aud = document.getElementById('aud'), vid = document.getElementById('vid');

// ── utilidades ──
function store(k, v){ try{ if(v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }catch(e){ return null; } }
function J(k, d){ try{ return JSON.parse(store(k)) || d; }catch(e){ return d; } }
var cache = {};
function load(path){
  if(!cache[path]) cache[path] = fetch(path, {cache:'no-cache'}).then(function(r){ if(!r.ok) throw new Error(r.status); return r.json(); })
    .catch(function(e){ delete cache[path]; throw e; });
  return cache[path];
}
function say(t){ aviso.textContent = ''; setTimeout(function(){ aviso.textContent = t; }, 150); }
function plural(n, uno, varios){ return n + ' ' + (n === 1 ? uno : varios); }
function punto(t){ t = String(t).trim(); return /[.!?:;»…)]$/.test(t) ? t : t + '.'; }

// ── piezas de una pantalla ──
function add(el){ app.appendChild(el); return el; }
function bloque(texto){ var p = document.createElement('p'); p.className = 'bloque'; p.tabIndex = -1; p.textContent = texto; return add(p); }
function boton(texto, fn, cls){
  var b = document.createElement('button'); b.type = 'button'; b.textContent = texto;
  if(cls) b.className = cls; b.addEventListener('click', fn); return add(b);
}
function ir(texto, ruta, cls){ var b = boton(texto, function(){ go(ruta); }, cls); b.dataset.go = ruta; return b; }
// Si entró desde la portada de Noemi en la biblioteca, Atrás desde sus dos secciones regresa a esa portada (Oscar 261218).
// En la app instalada no hay portada: ahí Atrás nunca sale de home/.
var PORTADA = '../../books/noemi/#es/';
try{ if(/\/books\/noemi\//.test(document.referrer)) sessionStorage.setItem('noemi-portada', '1'); }catch(e){}
function dePortada(){ try{ return sessionStorage.getItem('noemi-portada') === '1'; }catch(e){ return false; } }
function atras(ruta, texto){ return boton(texto || 'Atrás', function(){ if(ruta === 'inicio' && dePortada()){ location.href = PORTADA; return; } up(ruta); }, 'atras'); }
// YouTube suena dentro de su app, con el reproductor de YouTube (Oscar 261218): así nunca se queda atorada en otra app.
function E2(s){ return encodeURIComponent(encodeURIComponent(s)); } // la dirección se decodifica una vez al leerla
function D2(s){ s = s || ''; try{ for(var k = 0; k < 3 && /%[0-9A-Fa-f]{2}/.test(s); k++) s = decodeURIComponent(s); }catch(e){} return s; }
function ytEmbed(h){
  var m = /[?&]list=([\w-]+)/.exec(h); if(m) return 'https://www.youtube-nocookie.com/embed/videoseries?list=' + m[1] + '&playsinline=1&rel=0';
  m = /(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/.exec(h); return m ? 'https://www.youtube-nocookie.com/embed/' + m[1] + '?playsinline=1&rel=0' : null;
}
function enlace(texto, href){
  if(ytEmbed(href)){
    var desde = cur, tit = texto.split('\n')[0];
    var b = boton(texto.replace('\nSe abre en otra app.', '\nSuena aquí.'), function(){ go('yt/' + E2(href) + '/' + E2(desde) + '/' + E2(tit)); });
    return b;
  }
  var a = document.createElement('a'); a.className = 'btn'; a.href = href; a.target = '_blank'; a.rel = 'noopener';
  a.textContent = texto; return add(a);
}
function fbEl(){ var p = document.createElement('p'); p.className = 'fb'; p.tabIndex = -1; p.hidden = true; return p; }
function enfoca(el){ if(el) setTimeout(function(){ try{ el.focus({preventScroll:true}); }catch(e){ el.focus(); } }, 150); }

// ── direcciones ──
// go(): pantalla nueva (Atrás del navegador regresa). go(r, true): cambia sin dejar rastro (pasos de una lección, páginas).
var cur = null, desde = null, turno = 0;
function go(ruta, reemplazar){
  if(reemplazar){ history.replaceState({r:ruta, prev:(history.state || {}).prev || null}, '', '#' + ruta); show(ruta); }
  else { history.pushState({r:ruta, prev:cur}, '', '#' + ruta); show(ruta); }
}
function up(ruta){
  var st = history.state || {};
  if(st.prev === ruta){ desde = cur; history.back(); return; }
  var de = cur; history.replaceState({r:ruta, prev:null}, '', '#' + ruta); show(ruta, de);
}
window.addEventListener('popstate', function(){ var de = desde || cur; desde = null; show(ahora(), de); });
function ahora(){ return decodeURIComponent(location.hash.slice(1)) || 'inicio'; }

function show(ruta, de){
  cur = ruta; var t = ++turno, a = ruta.split('/'), f = PANTALLAS[a[0]] || PANTALLAS.inicio;
  sfx.pause();
  // Al salir del reproductor, el audio o video se detiene (Oscar 261218); queda guardado dónde iba.
  if(a[0] !== 'reproductor'){ aud.pause(); vid.pause(); }
  vid.hidden = true;
  Promise.resolve().then(function(){ return f.apply(null, a.slice(1)); }).then(function(titulo){
    if(t !== turno) return;
    document.title = titulo ? titulo + ', Noemi' : 'Noemi';
    window.scrollTo(0, 0);
    var foco = null;
    if(de) [].forEach.call(app.querySelectorAll('[data-go]'), function(b){ var g = b.dataset.go; if(!foco && (de === g || de.indexOf(g + '/') === 0)) foco = b; });
    enfoca(foco || app.querySelector('.bloque'));
  }).catch(function(){
    if(t !== turno) return;
    app.innerHTML = '';
    atras('inicio', 'Atrás, al inicio');
    bloque('No se pudo abrir.\n\nRevisa el internet y vuelve a intentar.');
    boton('Intentar otra vez', function(){ show(ruta); }, 'go');
    enfoca(app.querySelector('.bloque'));
  });
}
function limpia(){ app.innerHTML = ''; app.className = ''; }

// ════════════════════ INICIO ════════════════════
var PANTALLAS = {};
PANTALLAS.inicio = function(){
  limpia(); app.className = 'casa'; // los dos botones llenan la pantalla: arriba lecciones, abajo librería
  // Si entró desde la portada de la biblioteca, Atrás regresa a esa portada (Oscar 261218). En la app instalada no aparece.
  if(dePortada()) boton('Atrás', function(){ location.href = PORTADA; }, 'atras');
  bloque('Hola, Noemi.\n\nEsta es tu casa. Aquí están tus lecciones de iPhone y tu librería.');
  ir('Toca, escucha y aprende', 'toca', 'go');
  ir('Mi librería', 'libreria', 'go');
  return '';
};

// ════════════════════ TOCA, ESCUCHA Y APRENDE ════════════════════
function toca(){ return load('datos/toca.json'); }
function orden(D){
  var o = [];
  D.niveles.forEach(function(n){
    n.lecciones.forEach(function(L){ o.push({k:String(L.num), ruta:'leccion/' + L.num, rot:'Lección ' + L.num, t:L.titulo, nivel:n.n}); });
    o.push({k:'r' + n.n, ruta:'leccion/r' + n.n, rot:'Repaso del Nivel ' + n.n, t:n.nombre, nivel:n.n});
  });
  return o;
}
function estado(p){
  if(p.fin) return 'Terminada' + (p.est ? ', ' + plural(p.est, 'estrella', 'estrellas') : '') + '.';
  if(p.r && p.r !== 'p0' && p.r !== 'menu') return 'A la mitad.';
  return '';
}

PANTALLAS.toca = function(){
  return toca().then(function(D){
    var O = orden(D), P = T.all(), fin = O.filter(function(o){ return (P[o.k] || {}).fin; }).length, c = null;
    O.forEach(function(o){ var p = P[o.k] || {}; if(!c && !p.fin && p.r && p.r !== 'p0' && p.r !== 'menu') c = o; });
    if(!c) O.forEach(function(o){ if(!c && !(P[o.k] || {}).fin) c = o; });
    limpia();
    atras('inicio');
    bloque(D.serie + '\n\nAprende a usar tu iPhone con tus oídos y tus manos. ' +
      (fin ? 'Llevas ' + fin + ' de ' + O.length + ' terminadas.' : 'Son cuatro niveles. Empieza por la lección 1.'));
    if(c) ir((fin ? 'Continúa: ' : 'Empieza: ') + c.rot + '.\n' + punto(c.t), c.ruta, 'go');
    else ir('¡Terminaste todo!\nAbre tu diploma.', 'diploma', 'go');
    D.niveles.forEach(function(n){
      var mios = O.filter(function(o){ return o.nivel === n.n; }), hechas = mios.filter(function(o){ return (P[o.k] || {}).fin; }).length;
      var b = ir('Nivel ' + n.n + ': ' + n.nombre + '.\n' + hechas + ' de ' + mios.length + ' terminadas.', 'nivel/' + n.n);
      if(hechas === mios.length) b.classList.add('hecho');
    });
    ir('Mis sonidos', 'sonidos');
    ir('Mi diploma', 'diploma');
    return D.serie;
  });
};

PANTALLAS.nivel = function(k){
  return toca().then(function(D){
    var n = D.niveles[+k - 1]; if(!n) throw 0;
    var P = T.all();
    limpia();
    atras('toca');
    bloque('Nivel ' + n.n + ': ' + n.nombre + '\n\n' + plural(n.lecciones.length, 'lección', 'lecciones') + ' y un repaso.');
    n.lecciones.forEach(function(L){
      var p = P[String(L.num)] || {}, e = estado(p);
      var b = ir('Lección ' + L.num + ': ' + punto(L.titulo) + (e ? '\n' + e : ''), 'leccion/' + L.num);
      if(p.fin) b.classList.add('hecho');
    });
    var pr = P['r' + n.n] || {}, er = estado(pr);
    var br = ir('Repaso del Nivel ' + n.n + '.' + (er ? '\n' + er : ''), 'leccion/r' + n.n);
    if(pr.fin) br.classList.add('hecho');
    return 'Nivel ' + n.n;
  });
};

// ── una lección ──
var LS = null; // la lección abierta: pantallas, respuestas y estrellas
function abreLeccion(D, key){
  if(LS && LS.KEY === key) return LS;
  var L = null, nivel = 0;
  D.niveles.forEach(function(n){
    if(key === 'r' + n.n){ L = n.repaso; nivel = n.n; }
    n.lecciones.forEach(function(x){ if(String(x.num) === key){ L = x; nivel = n.n; } });
  });
  if(!L) return null;
  var list = [{t:'inicio', text:L.intro}];
  L.secciones.forEach(function(s, si){
    var qn = 0, total = s.pantallas.filter(function(p){ return p.t === 'pregunta' || p.t === 'busca'; }).length;
    s.pantallas.forEach(function(p, k){
      var o = Object.assign({}, p); o.sec = si; o.k = k + 1; o.n = s.pantallas.length; o.secName = s.nombre;
      if(p.t === 'pregunta' || p.t === 'busca'){ qn++; o.qn = qn; o.qt = total; }
      list.push(o);
    });
  });
  list.push({t:'fin'});
  var saved = T.get(key), done = {}, stars = 0;
  if(!saved.fin && saved.d){ saved.d.forEach(function(i){ done[i] = true; }); stars = saved.s || 0; }
  var O = orden(D), idx = O.findIndex(function(o){ return o.k === key; });
  LS = {KEY:key, L:L, nivel:nivel, list:list, FIN:list.length - 1, done:done, stars:stars, C:L.nivel === 'c',
        ROT:L.rotulo || ('Lección ' + L.num), sig:O[idx + 1] || null,
        MAX:list.filter(function(p){ return p.t === 'pregunta' || p.t === 'busca' || p.t === 'tesoro'; }).length};
  return LS;
}
function guarda(S, ruta, extra){
  var o = T.get(S.KEY); o.r = ruta; o.d = Object.keys(S.done).map(Number); o.s = S.stars; o.max = S.MAX; o.t = S.L.titulo;
  if(extra) for(var k in extra) o[k] = extra[k];
  T.set(S.KEY, o);
}
function primera(S, si){ for(var i = 0; i < S.list.length; i++) if(S.list[i].sec === si) return i; return 1; }
function ultima(S, si){ var r = -1; for(var i = 0; i < S.list.length; i++) if(S.list[i].sec === si) r = i; return r; }

PANTALLAS.leccion = function(key, paso){
  return toca().then(function(D){
    var S = abreLeccion(D, key); if(!S) throw 0;
    var base = 'leccion/' + key;
    if(!paso){
      // Al abrir: si se quedó a la mitad, sigue ahí.
      var sv = T.get(key), r = (!sv.fin && sv.r && sv.r !== 'p0' && sv.r !== 'menu') ? sv.r : (S.C ? 'menu' : 'p0');
      S.seguimos = r !== 'p0' && r !== 'menu';
      history.replaceState({r:base + '/' + r, prev:(history.state || {}).prev || null}, '', '#' + base + '/' + r);
      cur = base + '/' + r; paso = r;
    }
    return pantallaLeccion(S, paso, base);
  });
};

function pantallaLeccion(S, paso, base){
  var L = S.L, C = S.C, seguimos = S.seguimos; S.seguimos = false;
  limpia();
  // Atrás siempre arriba, en el mismo lugar (Oscar 261218): pantalla anterior; en la primera, a la lista de lecciones.
  var topTo = null;
  boton('Atrás', function(){ if(topTo) a(topTo); else up('nivel/' + S.nivel); }, 'atras');
  function a(r){ go(base + '/' + r, true); }

  // Menú de burbujas (nivel c)
  if(paso === 'menu' && C){
    bloque(S.ROT + ': ' + punto(L.titulo) + '\n\n' + L.intro);
    L.secciones.forEach(function(s, si){ boton(s.nombre, function(){ a('p' + primera(S, si)); }, 'go'); });
    guarda(S, 'menu');
    return S.ROT;
  }
  var i = parseInt((/^p(\d+)$/.exec(paso) || [])[1], 10);
  if(isNaN(i) || i < 0 || i >= S.list.length) i = 0;
  if(C && i === 0){ return pantallaLeccion(S, 'menu', base); }
  var p = S.list[i], texto, fb = fbEl(), next = null, terminar = false;

  // El texto: dónde va, el título y el texto, todo en un solo párrafo.
  if(p.t === 'inicio') texto = S.ROT + ': ' + punto(L.titulo) + '\n\n' + p.text;
  else if(p.t === 'fin'){
    var prev = T.get(S.KEY), nuevo = !prev.fin && !L.clave, best = Math.max(prev.est || 0, S.stars);
    texto = '¡Terminaste!\n\nTerminaste ' + (L.clave ? 'el ' : 'la ') + S.ROT.toLowerCase() + '. ' +
      (S.stars ? 'Ganaste ' + plural(S.stars, 'estrella', 'estrellas') + ' de ' + S.MAX + '. ' : '') +
      (nuevo ? 'Y ganaste un sonido nuevo para tu colección: ' + T.colName(L.num) + '. ' : '') + (L.despedida || '');
    guarda(S, 'p' + S.FIN, {fin:1, est:best});
    T.play('fin');
    if(nuevo) setTimeout(function(){ T.playCol(L.num); }, 1500);
  } else {
    var arriba = p.t === 'pregunta' || p.t === 'busca' ? 'Pregunta ' + p.qn + ' de ' + p.qt
      : p.t === 'mision' ? 'Misión ' + p.k + ' de ' + p.n
      : p.t === 'tesoro' ? 'Práctica'
      : p.secName + (p.n > 1 ? ', ' + p.k + ' de ' + p.n : '');
    var tit = (p.k === 1 || p.t !== 'texto') ? (p.titulo || '') : '';
    texto = punto(arriba) + (tit && tit !== p.secName ? '\n' + punto(tit) : '') + '\n\n' + p.text;
  }
  if(seguimos) texto = 'Seguimos donde te quedaste.\n\n' + texto;
  bloque(texto);

  function acierto(msg){ T.play('ok'); fb.className = 'fb bien'; fb.textContent = msg; fb.hidden = false; if(next) next.hidden = false; guarda(S, 'p' + i); enfoca(fb); }
  var hecho = !!S.done[i];
  if(p.t === 'pregunta'){
    if(hecho){ fb.textContent = 'Ya contestaste esta pregunta.'; fb.hidden = false; }
    else {
      var opc = [];
      var resp = function(v){
        if(S.done[i]) return; S.done[i] = true; var bien = v === p.ok; if(bien) S.stars++;
        opc.forEach(function(b){ b.remove(); });
        if(bien) acierto(p.fb);
        else { T.play('no'); fb.className = 'fb'; fb.textContent = 'Casi. Es ' + (p.ok ? 'cierto' : 'falso') + '. ' + p.fb.replace(/^¡[^!]*!\s*/, ''); fb.hidden = false; next.hidden = false; guarda(S, 'p' + i); enfoca(fb); }
      };
      opc.push(boton('Cierto', function(){ resp(true); }, 'go'));
      opc.push(boton('Falso', function(){ resp(false); }, 'go'));
    }
  }
  if(p.t === 'busca'){
    var fallo = false;
    p.opciones.forEach(function(o){
      boton(o, function(){
        if(o === p.correcta){
          if(!S.done[i]){ S.done[i] = true; if(!fallo) S.stars++; }
          acierto('¡Lo encontraste! Ese es ' + o + '.' + (fallo ? '' : ' Ganaste una estrella.'));
        } else {
          // Se queda en el mismo botón: así sigue buscando sin perder su lugar.
          fallo = true; T.play('no'); say('Ese es ' + o + '. Sigue buscando.');
        }
      });
    });
    if(hecho){ fb.textContent = 'Ya lo encontraste.'; fb.hidden = false; }
  }
  if(p.t === 'tesoro'){
    // Práctica con el rotor: varios encabezados; el tesoro está escondido debajo de uno.
    var box = add(document.createElement('div')); box.className = 'tesoro';
    p.partes.forEach(function(pt, k){
      var h = document.createElement('h3'); h.textContent = pt.h; box.appendChild(h);
      var tx = document.createElement('p'); tx.textContent = pt.text; box.appendChild(tx);
      if(k === p.tesoro){
        var b = document.createElement('button'); b.type = 'button'; b.className = 'go'; b.textContent = '¡Encontré el tesoro!';
        b.addEventListener('click', function(){ if(!S.done[i]){ S.done[i] = true; S.stars++; } acierto(p.fb || '¡Lo encontraste!'); });
        box.appendChild(b);
      }
    });
    if(hecho){ fb.textContent = 'Ya encontraste este tesoro.'; fb.hidden = false; }
  }
  add(fb);

  // Botones de abajo: primero el de seguir, luego Atrás, luego Menú.
  var backTo = null, nextTo = null, label = 'Siguiente';
  if(C){
    if(p.t === 'fin') backTo = 'menu';
    else backTo = i === primera(S, p.sec) ? 'menu' : 'p' + (i - 1);
    if(p.t !== 'fin'){
      if(i === ultima(S, p.sec)){ if(p.sec === L.secciones.length - 1) nextTo = 'p' + S.FIN; else { nextTo = 'menu'; label = 'Terminar esta parte'; } }
      else nextTo = 'p' + (i + 1);
    }
  } else {
    if(i > 0) backTo = 'p' + (i - 1); // Atrás en todas las pantallas (Oscar 261218)
    if(p.t !== 'fin') nextTo = 'p' + (i + 1);
  }
  if(p.t === 'inicio') label = 'Empezar';
  if(p.t === 'mision') label = '¡Lo logré!';

  if(p.t === 'fin'){
    if(!L.clave) boton('Escuchar mi sonido: ' + T.colName(L.num), function(){ T.playCol(L.num); });
    if(S.sig) ir('Sigue: ' + S.sig.rot + '.\n' + punto(S.sig.t), S.sig.ruta, 'go');
    else ir('Abre tu diploma', 'diploma', 'go');
  } else {
    next = boton(label, function(){ a(nextTo); }, 'go');
    // Siguiente siempre visible, también en preguntas sin contestar (Oscar 261218)
    guarda(S, 'p' + i);
  }
  topTo = p.t === 'inicio' && !C ? null : backTo;
  if(C && p.t !== 'fin' && backTo !== 'menu') boton('Menú', function(){ a('menu'); });
  boton('Salir a las lecciones', function(){ up('nivel/' + S.nivel); });
  if(p.t === 'fin') LS = null; // la próxima vez empieza de nuevo (las mejores estrellas se quedan)
  return S.ROT;
}

PANTALLAS.sonidos = function(){
  limpia();
  atras('toca');
  var P = T.all(), n = 0;
  for(var i = 1; i <= T.total; i++) if((P[String(i)] || {}).fin) n++;
  bloque('Mis sonidos\n\nTienes ' + n + ' de ' + T.total + '. Cada lección que terminas te da un sonido nuevo. Toca dos veces un sonido para escucharlo.');
  var tg = boton('', function(){ T.setSounds(!T.soundsOn()); lbl(); say(T.soundsOn() ? 'Encendidos' : 'Apagados'); if(T.soundsOn()) T.play('ok'); });
  function lbl(){ tg.textContent = 'Sonidos de premio en las lecciones: ' + (T.soundsOn() ? 'encendidos' : 'apagados'); }
  lbl();
  for(var k = 1; k <= T.total; k++) (function(k){
    var got = (P[String(k)] || {}).fin;
    var b = boton(got ? T.colName(k) + '.\nDe la lección ' + k + '.' : 'Sorpresa.\nTermina la lección ' + k + ' para ganarlo.', function(){
      if(got) T.playCol(k); else say('Todavía no. Termina la lección ' + k + ' para ganar este sonido.');
    });
    if(got) b.classList.add('hecho');
  })(k);
  return 'Mis sonidos';
};

PANTALLAS.diploma = function(){
  return toca().then(function(D){
    var O = orden(D), P = T.all(), falta = O.filter(function(o){ return !(P[o.k] || {}).fin; });
    limpia();
    atras('toca');
    if(!falta.length){
      var est = 0; O.forEach(function(o){ est += (P[o.k] || {}).est || 0; });
      bloque('Diploma\n\nEste diploma es para ti. Terminaste las ' + D.niveles.reduce(function(s, n){ return s + n.lecciones.length; }, 0) +
        ' lecciones y los ' + D.niveles.length + ' repasos de ' + D.serie + '. Ganaste ' + est + ' estrellas y ' + T.total +
        ' sonidos. Ya sabes usar tu iPhone con tus oídos y tus manos. ¡Felicidades!');
      boton('Escuchar la fanfarria', function(){ T.play('fin'); setTimeout(function(){ T.playCol(21); }, 900); }, 'go');
    } else {
      bloque('Tu diploma\n\nTe ' + (falta.length === 1 ? 'falta 1 actividad' : 'faltan ' + falta.length + ' actividades') + ' para ganarlo. Aquí están:');
      falta.forEach(function(o){ ir(o.rot + ': ' + punto(o.t), o.ruta); });
    }
    return 'Mi diploma';
  });
};

// ════════════════════ MI LIBRERÍA ════════════════════
function medios(){ return load('datos/medios.json'); }
function cats(D){ return D.categorias; }
function favs(){ return J('noemi-favs', []); }
function esFav(cn, t){ return favs().some(function(f){ return f.c === cn && f.t === t; }); }
function buscar(D, cn, t){
  var ci = cats(D).findIndex(function(c){ return c.nombre === cn; }); if(ci < 0) return null;
  var j = cats(D)[ci].items.findIndex(function(x){ return x.titulo === t; }); if(j < 0) return null;
  return {ci:ci, j:j};
}
function rutaItem(ci, j, x){
  if(x.partes || x.enlaces) return 'libro/' + ci + '/' + j;
  if(x.lectura) return 'lectura/' + ci + '/' + j;
  if(x.juego) return 'juego/' + ci + '/' + j;
  return null;
}

PANTALLAS.libreria = function(){
  return medios().then(function(D){
    limpia();
    atras('inicio');
    bloque('Mi librería\n\nCuentos, libros, música y lecturas. Elige una categoría.');
    if(M.x) ir('Reproductor: ' + punto(M.x.titulo) + '\n' + (playing() ? 'Sonando ahora.' : 'En pausa.'), 'reproductor', 'go');
    else {
      var u = J('noemi-ultimo', null), w = u && buscar(D, u.c, u.t);
      if(w) boton('Seguir escuchando: ' + punto(u.t) + (u.p ? '\n' + punto(u.p) : ''), function(){ toca2(D, w.ci, w.j, u.i || 0); }, 'go');
    }
    var f = favs();
    if(f.length) ir('Mis favoritos.\n' + plural(f.length, 'guardado', 'guardados') + '.', 'favoritos');
    cats(D).forEach(function(c, ci){ ir(c.nombre, 'cat/' + ci); });
    return 'Mi librería';
  });
};

PANTALLAS.favoritos = function(){
  return medios().then(function(D){
    limpia();
    atras('libreria');
    var f = favs();
    bloque('Mis favoritos\n\n' + (f.length ? plural(f.length, 'guardado', 'guardados') + '.' : 'Todavía no tienes favoritos. Para guardar uno, abre un libro y toca dos veces «Guardar en favoritos».'));
    f.forEach(function(x){ var w = buscar(D, x.c, x.t); if(w) ir(punto(x.t) + '\n' + punto(x.c), 'libro/' + w.ci + '/' + w.j); });
    return 'Mis favoritos';
  });
};

PANTALLAS.cat = function(ci){
  return medios().then(function(D){
    var c = cats(D)[+ci]; if(!c) throw 0;
    limpia();
    atras('libreria');
    bloque(c.nombre + '\n\n' + (c.items.length ? plural(c.items.length, 'título', 'títulos') + '.' : 'Todavía no hay nada aquí.'));
    c.items.forEach(function(x, j){
      var sub = x.autor ? punto(x.autor) : '';
      if(x.partes) sub += (sub ? ' ' : '') + plural(x.partes.length, 'parte', 'partes') + '.';
      if(x.enlaces) sub += (sub ? ' ' : '') + plural(x.enlaces.length, 'lista', 'listas') + '.';
      var r = rutaItem(ci, j, x), t = punto(x.titulo) + (sub ? '\n' + sub : '');
      if(r) ir(t, r);
      else if(x.archivo) boton(t, function(){ toca2(D, +ci, -1, j); });
      else if(x.enlace) enlace(t + '\nSe abre en otra app.', x.enlace);
    });
    return c.nombre;
  });
};

PANTALLAS.libro = function(ci, j){
  return medios().then(function(D){
    var c = cats(D)[+ci], x = c && c.items[+j]; if(!x) throw 0;
    limpia();
    atras('cat/' + ci);
    var lista = x.partes || x.enlaces || [], k = +store('noemi-libro:' + x.titulo) || 0;
    bloque(x.titulo + (x.autor ? '\n' + punto(x.autor) : '') + '\n\n' +
      (x.partes ? plural(lista.length, 'parte', 'partes') + '.' + (k ? ' Te quedaste en la parte ' + (k + 1) + '.' : '')
                : plural(lista.length, 'lista', 'listas') + '. Cada una suena aquí.'));
    var fb = boton('', function(){
      var f = favs();
      if(esFav(c.nombre, x.titulo)) f = f.filter(function(y){ return !(y.c === c.nombre && y.t === x.titulo); });
      else f.unshift({c:c.nombre, t:x.titulo});
      store('noemi-favs', JSON.stringify(f)); lbl(); say(esFav(c.nombre, x.titulo) ? 'Guardado en favoritos' : 'Quitado de favoritos');
    });
    function lbl(){ fb.textContent = esFav(c.nombre, x.titulo) ? 'En tus favoritos. Toca dos veces para quitarlo.' : 'Guardar en favoritos'; }
    lbl();
    if(x.partes){
      var aqui = M.x && M.libro === x;
      if(aqui) ir('Reproductor: parte ' + (M.i + 1) + '.\n' + (playing() ? 'Sonando ahora.' : 'En pausa.'), 'reproductor', 'go').removeAttribute('data-go');
      else if(k > 0 && k < lista.length) boton('Seguir en la parte ' + (k + 1) + ':\n' + punto(lista[k].titulo), function(){ toca2(D, +ci, +j, k); }, 'go');
      lista.forEach(function(pt, i){
        var b = boton(punto(pt.titulo), function(){ toca2(D, +ci, +j, i); });
        // Al regresar del reproductor, el foco cae en la parte que suena.
        if(aqui && M.i === i){ b.classList.add('hecho'); b.dataset.go = 'reproductor'; }
      });
    } else lista.forEach(function(e){ enlace(punto(e.titulo) + '\nSe abre en otra app.', e.enlace); });
    return x.titulo;
  });
};

// ── YouTube dentro de su app: Atrás arriba, el texto, y el reproductor de YouTube abajo. Al salir, se quita y deja de sonar. ──
PANTALLAS.yt = function(h, desde, tit){
  h = D2(h); desde = D2(desde) || 'libreria'; tit = D2(tit);
  var src = ytEmbed(h); if(!src) throw 0;
  limpia();
  atras(desde);
  bloque(tit + '\n\nAbajo está el reproductor. Desliza un dedo a la derecha hasta oír «Reproducir» y toca dos veces. Para regresar, usa Atrás, arriba.');
  var f = document.createElement('iframe');
  f.className = 'yt'; f.src = src; f.title = 'Reproductor de YouTube';
  f.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen');
  f.setAttribute('allowfullscreen', ''); f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
  add(f);
  return tit || 'YouTube';
};

// ── el reproductor: un solo <audio> para todo (y <video> si el archivo es video) ──
var M = {x:null, ci:-1, j:-1, i:-1, lista:null, libro:null, cat:null};
var rate = 1, sleepT = null, sleepMin = 0;
function esVideo(x){ return x && /\.(mp4|mov|m4v)$/i.test(x.archivo || ''); }
function media(){ return esVideo(M.x) ? vid : aud; }
function playing(){ var m = media(); return !!M.x && !m.paused && !m.ended; }
// Abre la parte i (j = -1: archivo suelto de la categoría) y va al reproductor.
function toca2(D, ci, j, i){
  var c = cats(D)[ci], libro = j >= 0 ? c.items[j] : null;
  var lista = libro ? libro.partes : c.items.filter(function(x){ return x.archivo; });
  if(!libro){ var x0 = c.items[i]; i = lista.indexOf(x0); }
  M.cat = c; M.libro = libro; M.lista = lista; M.ci = ci; M.j = j;
  abrir(i, true);
  if(cur === 'reproductor') show('reproductor'); else go('reproductor');
}
function abrir(i, play){
  if(!M.lista || i < 0 || i >= M.lista.length) return false;
  aud.pause(); vid.pause(); guardaPos();
  M.i = i; M.x = M.lista[i];
  var m = media();
  m.src = M.x.archivo; m.playbackRate = rate;
  if(M.libro){ store('noemi-libro:' + M.libro.titulo, i); store('noemi-ultimo', JSON.stringify({c:M.cat.nombre, t:M.libro.titulo, i:i, p:M.x.titulo})); }
  var pos = +store('noemi-pos:' + M.x.archivo) || 0;
  m.onloadedmetadata = function(){ if(pos > 5 && pos < m.duration - 5) m.currentTime = pos; };
  if('mediaSession' in navigator && window.MediaMetadata)
    navigator.mediaSession.metadata = new MediaMetadata({title:M.x.titulo, artist:M.libro ? (M.libro.autor || '') : '', album:M.libro ? M.libro.titulo : M.cat.nombre});
  if(play) m.play().catch(function(){});
  ponTexto();
  return true;
}
function guardaPos(){ if(M.x && M.x.archivo) store('noemi-pos:' + M.x.archivo, media().currentTime || 0); }
function tog(){ var m = media(); if(!M.x) return; if(m.paused) m.play().catch(function(){}); else m.pause(); }
function quePasa(){
  if(!M.x) return 'Reproductor\n\nNo hay nada sonando. Elige algo en tu librería.';
  return (M.libro ? M.libro.titulo + '\nParte ' + (M.i + 1) + ' de ' + M.lista.length + ': ' + punto(M.x.titulo) : punto(M.x.titulo) + '\n' + punto(M.cat.nombre));
}
var R = {}; // botones del reproductor en pantalla
function ponTexto(){ if(cur === 'reproductor' && R.blk){ R.blk.textContent = quePasa(); } }
function ponPlay(){ if(cur === 'reproductor' && R.play) R.play.textContent = playing() ? 'Pausa' : 'Reproducir'; }
[aud, vid].forEach(function(m){
  m.addEventListener('play', ponPlay);
  m.addEventListener('pause', function(){ ponPlay(); guardaPos(); });
  m.addEventListener('ended', function(){ if(M.x) store('noemi-pos:' + M.x.archivo, 0); if(!abrir(M.i + 1, true)) ponPlay(); });
  m.addEventListener('timeupdate', function(){ if(Math.floor(m.currentTime) % 5 === 0) guardaPos(); });
  m.addEventListener('error', function(){ if(m.getAttribute('src')) say('No se pudo reproducir. Revisa el internet.'); });
});
var RATES = [[1, 'normal'], [0.8, 'lenta'], [1.25, 'rápida']], SL = [0, 15, 30, 60];

PANTALLAS.reproductor = function(){
  limpia();
  atras(M.x ? (M.j >= 0 ? 'libro/' + M.ci + '/' + M.j : 'cat/' + M.ci) : 'libreria');
  R = {};
  R.blk = bloque(quePasa());
  if(!M.x){ ir('Ir a Mi librería', 'libreria', 'go'); return 'Reproductor'; }
  R.play = boton(playing() ? 'Pausa' : 'Reproducir', tog, 'go');
  boton('Atrás 15 segundos', function(){ var m = media(); m.currentTime = Math.max(0, m.currentTime - 15); });
  boton('Siguiente', function(){ if(!abrir(M.i + 1, true)) say('Es la última parte.'); });
  boton('Anterior', function(){ var m = media(); if(m.currentTime > 5) m.currentTime = 0; else abrir(Math.max(0, M.i - 1), true); });
  var sp = boton('', function(){ var k = (RATES.findIndex(function(r){ return r[0] === rate; }) + 1) % RATES.length; rate = RATES[k][0]; aud.playbackRate = vid.playbackRate = rate; spl(); say(sp.textContent); });
  function spl(){ sp.textContent = 'Velocidad ' + RATES.find(function(r){ return r[0] === rate; })[1]; }
  spl();
  var dm = boton('', function(){
    sleepMin = SL[(SL.indexOf(sleepMin) + 1) % SL.length]; clearTimeout(sleepT);
    if(sleepMin) sleepT = setTimeout(function(){ aud.pause(); vid.pause(); sleepMin = 0; dml(); }, sleepMin * 60000);
    dml(); say(sleepMin ? 'Se apaga en ' + sleepMin + ' minutos' : 'Temporizador apagado');
  });
  function dml(){ dm.textContent = sleepMin ? 'Dormir: se apaga en ' + sleepMin + ' minutos' : 'Dormir: apagado'; }
  dml();
  if(esVideo(M.x)) vid.hidden = false;
  return 'Reproductor';
};
if('mediaSession' in navigator){
  var ms = navigator.mediaSession, h = function(a, f){ try{ ms.setActionHandler(a, f); }catch(e){} };
  h('play', function(){ media().play().catch(function(){}); });
  h('pause', function(){ media().pause(); });
  h('nexttrack', function(){ abrir(M.i + 1, true); });
  h('previoustrack', function(){ abrir(Math.max(0, M.i - 1), true); });
  h('seekbackward', function(){ var m = media(); m.currentTime = Math.max(0, m.currentTime - 15); });
  h('seekforward', function(){ var m = media(); m.currentTime = m.currentTime + 15; });
}

// ── lecturas: una página por pantalla, todo su texto en un solo párrafo ──
PANTALLAS.lectura = function(ci, j, pag){
  return medios().then(function(D){
    var c = cats(D)[+ci], x = c && c.items[+j]; if(!x || !x.lectura) throw 0;
    return load('datos/lecturas/' + x.lectura + '.json').then(function(L){
      var base = 'lectura/' + ci + '/' + j, key = 'lectura:' + x.lectura, N = L.paginas.length;
      if(pag === undefined){
        var s = parseInt(store(key), 10); pag = String(isNaN(s) || s >= N ? 0 : s);
        history.replaceState({r:base + '/' + pag, prev:(history.state || {}).prev || null}, '', '#' + base + '/' + pag); cur = base + '/' + pag;
      }
      limpia();
      if(pag === 'indice'){
        var vuelve = base + '/' + (parseInt(store(key), 10) || 0);
        boton('Atrás', function(){ go(vuelve, true); }, 'atras');
        bloque('Índice\n\n' + L.titulo + '. Toca dos veces la parte que quieras leer.');
        L.paginas.forEach(function(p, i){ if(i) boton(punto(p.t), function(){ go(base + '/' + i, true); }); });
        return L.titulo;
      }
      var i = Math.min(Math.max(parseInt(pag, 10) || 0, 0), N - 1), p = L.paginas[i];
      store(key, i);
      atras('cat/' + ci);
      bloque(i === 0 ? L.titulo + '\n\n' + p.texto : 'Página ' + i + ' de ' + (N - 1) + '. ' + punto(p.t) + '\n\n' + p.texto);
      if(i < N - 1) boton(i === 0 ? 'Empezar' : 'Siguiente', function(){ go(base + '/' + (i + 1), true); }, 'go');
      else boton('Terminar', function(){ store(key, 0); up('cat/' + ci); }, 'go');
      if(i > 0) boton('Anterior', function(){ go(base + '/' + (i - 1), true); });
      boton('Índice', function(){ go(base + '/indice', true); });
      return L.titulo;
    });
  });
};

// ── juego: ¿Qué sonido es? ──
var sfx = new Audio(); sfx.preload = 'auto';
var G = null;
function mezcla(a){ a = a.slice(); for(var i = a.length - 1; i > 0; i--){ var k = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[k]; a[k] = t; } return a; }
PANTALLAS.juego = function(ci, j){
  return load('datos/que-sonido.json').then(function(SND){
    var RONDAS = 10, base = 'cat/' + ci;
    function oir(){ aud.pause(); vid.pause(); sfx.pause(); sfx.src = G.cur.url; sfx.currentTime = 0; sfx.play().catch(function(){}); }
    function inicio(){
      limpia(); atras(base);
      bloque('¿Qué sonido es?\n\nEscucha un sonido y adivina qué es. Son ' + RONDAS + ' sonidos. Cada uno tiene tres respuestas.');
      boton('Empezar', function(){ G = {orden:mezcla(SND), ronda:0, pts:0}; ronda(); }, 'go');
    }
    function ronda(){
      if(G.ronda >= RONDAS) return fin();
      G.cur = G.orden[G.ronda]; G.ronda++;
      var ops = mezcla([G.cur].concat(mezcla(SND.filter(function(s){ return s.t !== G.cur.t; })).slice(0, 2)));
      limpia(); atras(base);
      var oye = boton('Escuchar el sonido ' + G.ronda + ' de ' + RONDAS, oir, 'go');
      var fb = fbEl(), sig, bs = [];
      ops.forEach(function(o){
        bs.push(boton(o.t, function(){
          if(G.listo) return; G.listo = true; sfx.pause();
          var ok = o.t === G.cur.t; if(ok) G.pts++;
          T.play(ok ? 'ok' : 'no');
          bs.forEach(function(b){ b.disabled = true; });
          fb.className = 'fb' + (ok ? ' bien' : '');
          fb.textContent = (ok ? '¡Correcto! ' : 'Casi. ') + 'Era: ' + G.cur.t.charAt(0).toLowerCase() + G.cur.t.slice(1) + '. Llevas ' + plural(G.pts, 'punto', 'puntos') + '.';
          fb.hidden = false; sig.hidden = false; enfoca(fb);
        }));
      });
      add(fb);
      sig = boton(G.ronda >= RONDAS ? 'Ver mi resultado' : 'Siguiente sonido', ronda, 'go'); sig.hidden = true;
      G.listo = false;
      enfoca(oye);
    }
    function fin(){
      limpia(); atras(base);
      var msg = G.pts >= 8 ? '¡Excelente oído!' : G.pts >= 5 ? '¡Muy bien!' : '¡Buen trabajo! Con práctica tu oído se hace más fuerte.';
      var blk = bloque('Terminaste\n\nAdivinaste ' + G.pts + ' de ' + RONDAS + '. ' + msg);
      boton('Jugar otra vez', function(){ G = {orden:mezcla(SND), ronda:0, pts:0}; ronda(); }, 'go');
      T.play('fin'); enfoca(blk);
    }
    inicio();
    return '¿Qué sonido es?';
  });
};

// ── arranque ──
history.replaceState({r:ahora(), prev:null}, '', location.hash || '#inicio');
show(ahora());
})();
