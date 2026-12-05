/* Toca, escucha y aprende: motor de las lecciones de ella.
   Cada lección define window.LECCION (ver leccion-N.html). Se muestra una pantalla a la vez;
   al cambiar de pantalla el foco va a un solo bloque (título y texto juntos), para que VoiceOver lo lea completo de una vez.
   Nivel a: un botón gigante. Nivel b: Atrás y Siguiente. Nivel c: menú de burbujas, Atrás, Siguiente y Menú.
   El progreso (dónde se quedó, estrellas, terminada) se guarda en el iPhone con toca.js, y cada acierto suena. */
(function(){
  var L=window.LECCION, app=document.getElementById('app'), T=window.TOCA||{get:function(){return{}},set:function(){},play:function(){},playCol:function(){},colName:function(){return''}};
  document.body.classList.add('nivel-'+L.nivel);
  var C=L.nivel==='c', KEY=L.clave||String(L.num), ROT=L.rotulo||('Lección '+L.num);

  // Aviso hablado sin mover el foco (VoiceOver lo lee y ella se queda donde estaba)
  var live=document.createElement('p'); live.className='sr'; live.setAttribute('aria-live','assertive'); document.body.appendChild(live);
  function say(t){ live.textContent=''; setTimeout(function(){ live.textContent=t; },80); }

  // Lista plana de pantallas. Cada una sabe a qué sección pertenece.
  var list=[];
  list.push({t:'inicio',text:L.intro});
  L.secciones.forEach(function(s,si){
    var qn=0, total=s.pantallas.filter(function(p){return p.t==='pregunta'||p.t==='busca'}).length;
    s.pantallas.forEach(function(p,k){
      var o=Object.assign({},p); o.sec=si; o.k=k+1; o.n=s.pantallas.length; o.secName=s.nombre;
      if(p.t==='pregunta'||p.t==='busca'){ qn++; o.qn=qn; o.qt=total; }
      list.push(o);
    });
  });
  list.push({t:'fin'});
  var FIN=list.length-1, MAXST=list.filter(function(p){return p.t==='pregunta'||p.t==='busca'||p.t==='tesoro'}).length;

  // Progreso guardado. Si ya la había terminado, empieza de nuevo (las mejores estrellas se quedan).
  var saved=T.get(KEY), done={}, stars=0, resumed=false;
  if(!saved.fin && saved.d){ saved.d.forEach(function(k){ done[k]=true; }); stars=saved.s||0; }
  function save(route,extra){ var o=T.get(KEY); o.r=route; o.d=Object.keys(done).map(Number); o.s=stars; o.max=MAXST; o.t=L.titulo; if(extra) for(var k in extra) o[k]=extra[k]; T.set(KEY,o); }

  function el(tag,attrs,text){ var e=document.createElement(tag); for(var a in attrs){ if(a==='class') e.className=attrs[a]; else e.setAttribute(a,attrs[a]); } if(text!=null) e.textContent=text; return e; }
  function btn(label,cls,fn){ var b=el('button',{type:'button','class':cls||''},label); b.addEventListener('click',fn); return b; }
  function link(label,href,cls){ return el('a',{href:href,'class':cls||''},label); }
  function first(si){ for(var i=0;i<list.length;i++) if(list[i].sec===si) return i; return 1; }
  function lastOf(si){ var r=-1; for(var i=0;i<list.length;i++) if(list[i].sec===si) r=i; return r; }
  // Un bloque para VoiceOver: título y texto juntos, se leen completos de una vez (role="text" une los párrafos).
  function bloque(parent){ var b=el('div',{'class':'bloque',role:'text',tabindex:'-1'}); parent.appendChild(b); return b; }
  function voz(src,label){ var a=null; return btn(label,'extra',function(){ if(!a) a=new Audio(src); if(a.paused){ a.currentTime=0; a.play().catch(function(){}); } else a.pause(); }); }

  function go(route){ var h='#'+route; if(location.hash===h) render(route); else location.hash=route; }
  window.addEventListener('hashchange',function(){ render(location.hash.slice(1)); });

  function render(route){
    app.innerHTML='';
    var screen=el('section',{'class':'screen'}), top=el('p',{'class':'top'}), body=el('div',{'class':'body'}), bar=el('div',{'class':'bar'});
    var nav=el('nav',{'class':'topnav','aria-label':'Navegación'});
    screen.appendChild(nav); screen.appendChild(top); screen.appendChild(body); screen.appendChild(bar); app.appendChild(screen);
    var navBack=el('span',{'class':'tn-sp'}); nav.appendChild(navBack); nav.appendChild(link('Lecciones ☰','./','tn'));
    var focusEl=null;

    // Menú de burbujas (solo nivel c)
    if(C && (route==='menu' || route==='')){
      var h=bloque(body); h.appendChild(el('h1',{},ROT+': '+L.titulo));
      h.appendChild(el('p',{'class':'txt',style:'font-size:clamp(20px,5vw,24px);color:var(--muted);margin-bottom:8px'},L.intro));
      if(L.voz && L.voz.hola) body.appendChild(voz(L.voz.hola,'▶ Un mensaje para ti'));
      var bub=el('div',{'class':'bubbles'});
      L.secciones.forEach(function(s,si){
        var b=btn('', 'bubble', function(){ go('p'+first(si)); });
        b.appendChild(el('span',{'class':'n','aria-hidden':'true'},String(si+1))); b.appendChild(document.createTextNode(s.nombre));
        bub.appendChild(b);
      });
      body.appendChild(bub);
      bar.appendChild(link('Todas las lecciones','./','home'));
      save('menu');
      return focus(h);
    }

    var i=parseInt((/^p(\d+)$/.exec(route)||[])[1],10);
    if(isNaN(i)||i<0||i>=list.length) i=0;
    if(C && i===0 && route!=='p0'){ return render('menu'); }
    var p=list[i];
    if(i>0){ var tb=btn('‹ Atrás','tn',function(){ go(C&&i===first(p.sec)?'menu':(p.t==='fin'&&C?'menu':'p'+(i-1))); }); nav.replaceChild(tb,navBack); }

    // Texto de arriba: dónde va
    if(p.t==='pregunta'||p.t==='busca') top.textContent='Pregunta '+p.qn+' de '+p.qt;
    else if(p.t==='mision') top.textContent='Misión '+p.k+' de '+p.n;
    else if(p.t==='tesoro') top.textContent='Práctica';
    else if(p.sec!=null) top.textContent=p.secName+(p.n>1?' · '+p.k+' de '+p.n:'');
    else top.textContent=ROT;

    if(p.t==='inicio'){
      var h1=bloque(body); h1.appendChild(el('h1',{},ROT+': '+L.titulo));
      h1.appendChild(el('p',{'class':'txt'},p.text));
      if(L.voz && L.voz.hola) body.appendChild(voz(L.voz.hola,'▶ Un mensaje para ti'));
      focusEl=h1;
    } else if(p.t==='fin'){
      var prev=T.get(KEY), nuevo=!prev.fin && L.num && !L.clave;
      var best=Math.max(prev.est||0,stars);
      save('p'+FIN,{fin:1,est:best});
      var bf=bloque(body); bf.appendChild(el('h2',{},'¡Terminaste!'));
      var msg='Terminaste '+(L.clave?'el ':'la ')+ROT.toLowerCase()+'. '+(stars?'Ganaste '+stars+(stars===1?' estrella':' estrellas')+' de '+MAXST+'. ':'');
      if(nuevo) msg+='¡Y ganaste un sonido nuevo para tu colección: '+T.colName(L.num)+'! ';
      msg+=(L.despedida||'');
      bf.appendChild(el('p',{'class':'txt'},msg)); focusEl=bf;
      if(L.num && !L.clave) body.appendChild(btn('Escuchar mi sonido: '+T.colName(L.num),'extra',function(){ T.playCol(L.num); }));
      if(L.voz && L.voz.fin) body.appendChild(voz(L.voz.fin,'▶ Un mensaje para ti'));
      T.play('fin');
      if(nuevo) setTimeout(function(){ T.playCol(L.num); },1500);
    } else {
      var bt=bloque(body);
      if(p.k===1 || p.t!=='texto') bt.appendChild(el('h2',p.t==='salud'?{'class':'salud'}:{},p.titulo||p.secName));
      bt.appendChild(el('p',{'class':'txt'},p.text)); focusEl=bt;
    }

    // Preguntas y juegos
    var fb=el('p',{'class':'fb',tabindex:'-1'}), st=el('p',{'class':'stars','aria-hidden':'true'});
    var answered=!!done[i];
    if(p.t==='pregunta'){
      var ch=el('div',{'class':'choices'});
      var ans=function(v){ if(done[i]) return; done[i]=true; var right=(v===p.ok); if(right) stars++;
        T.play(right?'ok':'no');
        fb.className='fb '+(right?'good':'bad');
        fb.textContent=right?p.fb:'Casi. Es '+(p.ok?'cierto':'falso')+'. '+p.fb.replace(/^¡[^!]*!\s*/,'');
        ch.remove(); next.hidden=false; showStars(); save('p'+i); focus(fb); };
      ch.appendChild(btn('Cierto','yes',function(){ans(true)})); ch.appendChild(btn('Falso','nope',function(){ans(false)}));
      if(!answered) body.appendChild(ch); else { fb.textContent='Ya contestaste esta pregunta.'; }
    }
    if(p.t==='busca'){
      var grid=el('div',{'class':'choices'+(p.opciones.length>4?' many':'')}), missed=false;
      p.opciones.forEach(function(o){
        grid.appendChild(btn(o,'pick',function(){
          if(o===p.correcta){
            if(!done[i]){ done[i]=true; if(!missed) stars++; }
            T.play('ok'); this.classList.add('found'); fb.className='fb good'; fb.textContent='¡Lo encontraste! Ese es '+o+'.'+(missed?'':' Ganaste una estrella.');
            next.hidden=false; showStars(); save('p'+i); focus(fb);
          } else {
            // Se queda en el mismo botón: así sigue buscando sin perder su lugar.
            missed=true; T.play('no'); fb.className='fb bad'; fb.textContent='Ese es '+o+'. Sigue buscando.'; say('Ese es '+o+'. Sigue buscando.');
          }
        }));
      });
      body.appendChild(grid);
      if(answered){ fb.textContent='Ya lo encontraste.'; }
    }
    if(p.t==='tesoro'){
      // Práctica con el rotor: varios encabezados; el tesoro está escondido debajo de uno.
      var box=el('div',{'class':'tesoro'});
      p.partes.forEach(function(pt,k){
        box.appendChild(el('h3',{},pt.h));
        box.appendChild(el('p',{},pt.text));
        if(k===p.tesoro){
          box.appendChild(btn('¡Encontré el tesoro!','pick found-btn',function(){
            if(!done[i]){ done[i]=true; stars++; }
            T.play('ok'); fb.className='fb good'; fb.textContent=p.fb||'¡Lo encontraste! Usaste el rotor como una experta.';
            next.hidden=false; showStars(); save('p'+i); focus(fb);
          }));
        }
      });
      body.appendChild(box);
      if(answered){ fb.textContent='Ya encontraste este tesoro.'; }
    }
    body.appendChild(fb); body.appendChild(st);
    function showStars(){ st.textContent=stars?'⭐'.repeat(stars):''; }
    showStars();

    // Barra de abajo
    var backTo=null, nextTo=null, nextLabel='Siguiente';
    if(C){
      if(p.t==='fin'){ backTo='menu'; }
      else { backTo= i===first(p.sec) ? 'menu' : 'p'+(i-1); }
      if(p.t!=='fin'){
        if(i===lastOf(p.sec)){ if(p.sec===L.secciones.length-1){ nextTo='p'+FIN; } else { nextTo='menu'; nextLabel='Terminar'; } }
        else nextTo='p'+(i+1);
      }
    } else {
      if(i>0 && L.nivel==='b') backTo='p'+(i-1);
      if(p.t!=='fin') nextTo='p'+(i+1);
    }
    if(p.t==='inicio') nextLabel='Empezar';
    if(p.t==='mision') nextLabel='¡Lo logré!';

    var hasBack=!!backTo && p.t!=='inicio';
    if(hasBack){ bar.classList.add('two'); bar.appendChild(btn(backTo==='menu'&&C?'Menú':'Atrás','',function(){ go(backTo); })); }
    var next;
    if(p.t==='fin'){
      next=link(L.siguiente?L.siguiente.texto:'Todas las lecciones', L.siguiente?L.siguiente.href:'./','go');
      if(!hasBack) next.style.gridColumn='1/-1';
    } else {
      next=btn(nextLabel,'go',function(){ go(nextTo); });
      if((p.t==='pregunta'||p.t==='busca'||p.t==='tesoro') && !done[i]) next.hidden=true;
    }
    bar.appendChild(next);
    if(C && p.t!=='fin' && route!=='menu') bar.appendChild(btn('Menú','home',function(){ go('menu'); }));
    if(C && hasBack && backTo==='menu'){ var hb=bar.querySelector('.home'); if(hb) hb.remove(); } // Atrás ya lleva al menú
    if(!C && p.t==='fin' && !hasBack) bar.classList.remove('two');
    if(p.t!=='fin') save('p'+i);
    focus(focusEl);
    if(resumed){ resumed=false; say('Seguimos donde te quedaste.'); }
  }
  function focus(e){ if(e) setTimeout(function(){ e.focus(); },60); }

  // Al abrir: si se quedó a la mitad, sigue ahí.
  var start=location.hash.slice(1);
  if(!start && saved.r && !saved.fin && saved.r!=='p0' && saved.r!=='menu'){ start=saved.r; resumed=true; try{ history.replaceState(null,'','#'+start); }catch(e){} }
  render(start || (C?'menu':'p0'));
})();
