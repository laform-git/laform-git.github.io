/* Noemi Home · sonidos y progreso de «Toca, escucha y aprende» (lo usa app.js).
   - Progreso guardado en este iPhone (localStorage «toca-progreso»): dónde se quedó, estrellas, lecciones terminadas.
   - Sonidos hechos con Web Audio (sin archivos): premio al acertar, aviso suave al fallar, fanfarria al terminar,
     y un sonido de colección por cada lección terminada. */
(function(){
  var KEY='toca-progreso', SKEY='toca-sonidos';
  function all(){ try{ return JSON.parse(localStorage.getItem(KEY)||'{}')||{}; }catch(e){ return {}; } }
  function get(k){ return all()[k]||{}; }
  function set(k,o){ try{ var a=all(); a[k]=o; localStorage.setItem(KEY,JSON.stringify(a)); }catch(e){} }
  function soundsOn(){ try{ return localStorage.getItem(SKEY)!=='no'; }catch(e){ return true; } }
  function setSounds(on){ try{ localStorage.setItem(SKEY,on?'si':'no'); }catch(e){} }

  // ── Audio ──
  var ctx=null, master=null;
  function ac(){
    if(!ctx){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return null; ctx=new C(); master=ctx.createGain(); master.gain.value=0.6; master.connect(ctx.destination); }
    if(ctx.state==='suspended') ctx.resume();
    return ctx;
  }
  function tone(f,t,d,o){ o=o||{}; var c=ctx, os=c.createOscillator(), g=c.createGain(); os.type=o.type||'sine'; os.frequency.setValueAtTime(f,t);
    if(o.to) os.frequency.exponentialRampToValueAtTime(o.to,t+(o.glide||d));
    var v=o.v==null?0.3:o.v, a=o.a||0.008; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+a); g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    if(o.vib){ var l=c.createOscillator(), lg=c.createGain(); l.frequency.value=o.vib; lg.gain.value=o.vibDepth||f*0.03; l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t+d); }
    if(o.am){ var m=c.createOscillator(), mg=c.createGain(), amp=c.createGain(); m.frequency.value=o.am; mg.gain.value=0.5; amp.gain.value=0.5; m.connect(mg); mg.connect(amp.gain); os.connect(amp); amp.connect(g); m.start(t); m.stop(t+d); }
    else os.connect(g);
    g.connect(master); os.start(t); os.stop(t+d+0.05); }
  var nbuf=null;
  function noise(t,d,o){ o=o||{}; var c=ctx; if(!nbuf){ nbuf=c.createBuffer(1,c.sampleRate*2,c.sampleRate); var ch=nbuf.getChannelData(0); for(var i=0;i<ch.length;i++) ch[i]=Math.random()*2-1; }
    var s=c.createBufferSource(); s.buffer=nbuf; s.loop=true; var f=c.createBiquadFilter(); f.type=o.filter||'lowpass'; f.frequency.setValueAtTime(o.f||1000,t); if(o.fTo) f.frequency.exponentialRampToValueAtTime(o.fTo,t+d); f.Q.value=o.q||1;
    var g=c.createGain(), v=o.v==null?0.3:o.v; g.gain.setValueAtTime(0.0001,t); g.gain.exponentialRampToValueAtTime(v,t+(o.a||0.01)); g.gain.exponentialRampToValueAtTime(0.0001,t+d);
    if(o.lfo){ var l=c.createOscillator(), lg=c.createGain(); l.frequency.value=o.lfo; lg.gain.value=v*0.8; l.connect(lg); lg.connect(g.gain); l.start(t); l.stop(t+d); }
    s.connect(f); f.connect(g); g.connect(master); s.start(t,Math.random()); s.stop(t+d+0.05); }
  function notes(list,t,o){ list.forEach(function(n){ tone(n[0],t+n[1],n[2]||0.4,o); }); }
  var DO=523.25,RE=587.33,MI=659.25,FA=698.46,SOL=783.99,LA=880,SI=987.77,DO2=1046.5;

  // Sonidos de aviso
  var AVISOS={
    ok:function(t){ notes([[MI,0,0.18],[DO2,0.1,0.35]],t,{type:'triangle',v:0.35}); },
    no:function(t){ tone(330,t,0.28,{type:'sine',v:0.22,to:250}); },
    fin:function(t){ notes([[DO,0,0.2],[MI,0.12,0.2],[SOL,0.24,0.2],[DO2,0.36,0.7]],t,{type:'triangle',v:0.3}); notes([[DO*0.5,0.36,0.8]],t,{type:'sine',v:0.25}); }
  };

  // Colección: un sonido por lección terminada
  var COLECCION=[
    ['Campana',function(t){ [1,2.76,5.4].forEach(function(m,i){ tone(440*m,t,2.2-i*0.5,{v:0.25/(i+1)}); }); }],
    ['Gota de agua',function(t){ tone(900,t,0.18,{to:2200,glide:0.08,v:0.4}); tone(700,t+0.5,0.15,{to:1800,glide:0.07,v:0.25}); }],
    ['Pájaro',function(t){ for(var i=0;i<4;i++) tone(2800,t+i*0.16,0.12,{to:4200,glide:0.06,v:0.18}); tone(3600,t+0.8,0.35,{to:2400,v:0.18,vib:30,vibDepth:200}); }],
    ['Tambor',function(t){ [0,0.25,0.5,0.62,0.75].forEach(function(d){ tone(160,t+d,0.25,{to:60,v:0.6}); noise(t+d,0.08,{f:3000,v:0.15}); }); }],
    ['Burbujas',function(t){ for(var i=0;i<8;i++) tone(300+Math.random()*500,t+i*0.11+Math.random()*0.05,0.09,{to:1200+Math.random()*800,v:0.2}); }],
    ['Caja de música',function(t){ notes([[MI*2,0],[SOL*2,0.25],[DO2*2,0.5],[SI*2,0.75],[SOL*2,1],[MI*2,1.25]],t,{v:0.15}); }],
    ['Lluvia',function(t){ noise(t,2.8,{f:2500,filter:'bandpass',q:0.6,v:0.3,a:0.5}); for(var i=0;i<14;i++) tone(1200+Math.random()*1500,t+Math.random()*2.5,0.04,{v:0.06}); }],
    ['Grillo',function(t){ for(var k=0;k<3;k++) tone(4400,t+k*0.55,0.35,{v:0.12,am:30}); }],
    ['Marimba',function(t){ notes([[DO,0,0.5],[MI,0.18,0.5],[SOL,0.36,0.5],[MI,0.54,0.5],[DO2,0.72,0.8]],t,{v:0.35}); }],
    ['Olas del mar',function(t){ noise(t,1.6,{f:400,fTo:1500,v:0.35,a:0.7}); noise(t+1.4,1.8,{f:350,fTo:1300,v:0.3,a:0.8}); }],
    ['Búho',function(t){ tone(390,t,0.35,{v:0.35,vib:6,vibDepth:8,a:0.05}); tone(370,t+0.5,0.25,{v:0.3,a:0.05}); tone(380,t+0.8,0.6,{v:0.35,vib:6,vibDepth:8,a:0.05}); }],
    ['Abeja',function(t){ tone(220,t,1.8,{type:'sawtooth',v:0.07,vib:9,vibDepth:20,a:0.2}); }],
    ['Latido del corazón',function(t){ [0,0.8,1.6].forEach(function(d){ tone(70,t+d,0.15,{to:45,v:0.7}); tone(65,t+d+0.22,0.15,{to:40,v:0.5}); }); }],
    ['Trueno',function(t){ noise(t,0.3,{f:3000,v:0.4}); noise(t+0.1,2.6,{f:300,fTo:80,v:0.5,a:0.2,lfo:4}); }],
    ['Arpa',function(t){ [DO*0.5,MI*0.5,SOL*0.5,DO,MI,SOL,DO2,MI*2].forEach(function(f,i){ tone(f,t+i*0.08,1.4,{type:'triangle',v:0.15}); }); }],
    ['Rana',function(t){ [0,0.35].forEach(function(d){ tone(180,t+d,0.22,{type:'square',v:0.08,am:45,to:140}); }); }],
    ['Tic tac del reloj',function(t){ for(var i=0;i<6;i++) tone(i%2?1500:1900,t+i*0.5,0.03,{type:'square',v:0.12}); }],
    ['Viento',function(t){ noise(t,3,{filter:'bandpass',f:400,fTo:900,q:4,v:0.35,a:1}); }],
    ['Xilófono',function(t){ [DO,RE,MI,FA,SOL,LA,SI,DO2].forEach(function(f,i){ tone(f*2,t+i*0.12,0.3,{v:0.2}); }); }],
    ['Cohete',function(t){ noise(t,2,{filter:'bandpass',f:200,fTo:3000,q:2,v:0.35,a:0.3}); tone(200,t,2,{to:1800,v:0.06,type:'sawtooth'}); }],
    ['Aplausos',function(t){ for(var i=0;i<40;i++) noise(t+Math.random()*2,0.05,{filter:'bandpass',f:1500+Math.random()*1500,q:1,v:0.25}); }],
    ['Fuegos artificiales',function(t){ [0,0.9].forEach(function(d){ tone(800,t+d,0.6,{to:2400,v:0.08}); noise(t+d+0.6,1.2,{f:2000,fTo:200,v:0.5,a:0.005}); }); }]
  ];

  function play(name){
    if(!soundsOn()) return;
    var c=ac(); if(!c) return; var t=c.currentTime+0.03;
    try{ if(AVISOS[name]) AVISOS[name](t); }catch(e){}
  }
  function playCol(n){ // n = número de lección (1..)
    var c=ac(); if(!c) return; var s=COLECCION[(n-1)%COLECCION.length]; try{ s[1](c.currentTime+0.03); }catch(e){}
  }
  function colName(n){ return COLECCION[(n-1)%COLECCION.length][0]; }

  window.TOCA={get:get,set:set,all:all,play:play,playCol:playCol,colName:colName,soundsOn:soundsOn,setSounds:setSounds,total:COLECCION.length};
})();
