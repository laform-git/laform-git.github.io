import json, sys, html
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from contenido import LECCIONES as NIVEL1
from nivel2 import LECCIONES2, APPS
from lupa import LUPA_SECS, LUPA_APPLE, LUPA_SUM
from encontrar import PAGINAS as ENC
from nivel3 import LECCIONES3
from nivel4 import LECCIONES4, REPASO_INTRO
LECCIONES = NIVEL1 + LECCIONES2 + LECCIONES3 + LECCIONES4
NIVELES = [('Nivel 1 · Primeros pasos', NIVEL1), ('Nivel 2 · Apps, música y mensajes', LECCIONES2), ('Nivel 3 · Seguridad, llamadas, cámara y braille', LECCIONES3), ('Nivel 4 · La escuela y hacer cosas sola', LECCIONES4)]

OUT = sys.argv[1]
SERIE = "Toca, escucha y aprende"
FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap">'
HEAD = '<!doctype html><html lang="es-MX"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n'
N = len(LECCIONES)

def ultimo_de_nivel(n):
    for k, (_, Ls) in enumerate(NIVELES, 1):
        if Ls[-1]['num'] == n: return k
    return 0

def leccion(L):
    n = L['num']
    data = {k: L[k] for k in ('num', 'titulo', 'nivel', 'intro', 'despedida')}
    for k in ('clave', 'rotulo'):
        if L.get(k): data[k] = L[k]
    data['secciones'] = L['secciones']
    if L.get('siguiente'):
        data['siguiente'] = L['siguiente']
    elif ultimo_de_nivel(n):
        data['siguiente'] = {'texto': f'Repaso del Nivel {ultimo_de_nivel(n)}', 'href': f'repaso-{ultimo_de_nivel(n)}.html'}
    else:
        data['siguiente'] = {'texto': 'Siguiente lección', 'href': f'leccion-{n+1}.html'}
    # Mensajes de voz grabados por la familia (opcionales): voces/hola-N.m4a y voces/fin-N.m4a
    voz = {}
    for k in ('hola', 'fin'):
        f = f"voces/{k}-{L.get('clave') or n}.m4a"
        if os.path.exists(os.path.join(OUT, f)): voz[k] = f
    if voz: data['voz'] = voz
    js = json.dumps(data, ensure_ascii=False, indent=1).replace('</', '<\\/')
    # Texto de respaldo si el script no carga
    nos = ''.join(f'<p>{html.escape(p["text"])}</p>' for s in L['secciones'] for p in s['pantallas'])
    rot = L.get('rotulo') or f'Lección {n}'
    return (HEAD + f'<title>{rot} · {SERIE}</title>\n{FONT}\n<link rel="stylesheet" href="estilo.css">\n<script src="../lib/tech-theme.js" data-toggle="bottom" data-lang="es"></script>\n</head><body>\n'
            f'<main id="app"></main>\n<noscript><div style="padding:20px;font-size:24px"><h1>{rot}: {html.escape(L["titulo"])}</h1>{nos}</div></noscript>\n'
            f'<script>window.LECCION={js};</script>\n<script src="toca.js"></script>\n<script src="leccion.js"></script>\n</body></html>\n')

def repaso(k, nombre, Ls):
    """Un repaso por nivel: la primera pregunta y el primer «busca» de cada lección del nivel."""
    qs = []
    for L in Ls:
        ps = [p for s in L['secciones'] if s['nombre'] in ('Juego', 'Práctica') for p in s['pantallas'] if p['t'] in ('pregunta', 'busca')]
        pr = [p for p in ps if p['t'] == 'pregunta' and 'lección' not in p.get('fb', '').lower()]
        bu = [p for p in ps if p['t'] == 'busca']
        if pr: qs.append(pr[0])
        if bu: qs.append(bu[0])
        elif len(pr) > 1: qs.append(pr[1])
    mitad = (len(qs) + 1) // 2
    ultimo = k == len(NIVELES)
    sig = ({'texto': 'Mi diploma', 'href': 'diploma.html'} if ultimo else
           {'texto': f'Lección {Ls[-1]["num"]+1}', 'href': f'leccion-{Ls[-1]["num"]+1}.html'})
    L = dict(num=0, clave=f'r{k}', rotulo=f'Repaso del Nivel {k}', titulo=nombre.split(' · ', 1)[1], nivel='c', intro=REPASO_INTRO,
             secciones=[dict(nombre='Parte 1', pantallas=qs[:mitad]), dict(nombre='Parte 2', pantallas=qs[mitad:])],
             despedida=('¡Ya repasaste todo! Abre tu diploma.' if ultimo else f'¡Muy bien! Ya estás lista para el Nivel {k+1}.'),
             siguiente=sig)
    return leccion(L)

VOICE = '''  <button type="button" class="all" id="all"><span id="all-i" aria-hidden="true">▶</span><span id="all-t">Escuchar todo</span></button>
  <div class="voice">
    <label for="voz">Voz</label>
    <select id="voz"><option value="">Automática</option></select>
    <button type="button" id="probar">Probar</button>
    <p class="hint">¿No aparece la voz que quieres? En Configuración busca «Voces», descarga una en español, cierra Safari por completo y vuelve a abrir esta página.</p>
  </div>
'''

def mama(L):
    n = L['num']
    secs = []
    for k, (h, parts) in enumerate(L['mama']):
        secs.append(f'  <section class="sec say" style="--k:var(--c{k%6+1})">\n    <h2>{h}</h2>\n    ' + '\n    '.join(parts) + '\n  </section>\n')
    if L.get('apple'):
        lis = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{html.escape(t)}</a></li>' for t, u in L['apple'])
        secs.append(f'  <section class="sec say apple" style="--k:var(--sky)">\n    <h2>Aprende más con Apple</h2>\n    <p>Guías oficiales de Apple, en español, sobre lo que vio esta lección:</p>\n    <ul>{lis}</ul>\n  </section>\n')
    nxt = (f'<a class="next" href="leccion-{n+1}-mama.html"><small>Siguiente</small>Notas de la lección {n+1}</a>' if n < N
           else '<a class="next" href="./"><small>Inicio</small>Todas las lecciones</a>')
    return (HEAD + f'<title>Lección {n} · Notas para mamá · {SERIE}</title>\n{FONT}\n<link rel="stylesheet" href="mama.css">\n<script src="../lib/tech-theme.js" data-toggle="top" data-lang="es"></script>\n</head><body>\n<main class="wrap">\n'
            f'  <p class="kicker">{SERIE} · Lección {n}</p>\n  <h1>Notas para mamá: {html.escape(L["titulo"])}</h1>\n  <p class="vo-link"><a href="voiceover.html">Encender o apagar VoiceOver</a></p>\n\n' + VOICE + '\n' + '\n'.join(secs) +
            f'\n  <nav class="end" aria-label="Más">\n    <a href="leccion-{n}.html"><small>Volver</small>La lección de ella</a>\n    {nxt}\n  </nav>\n</main>\n<script src="mama.js"></script>\n</body></html>\n')

VO_SECS = [
 ("La forma más rápida: tres clics", [
  "<p><b>Una sola vez, para prepararlo:</b> <span class=\"path\">Configuración → Accesibilidad → Atajo de accesibilidad</span> y elige VoiceOver.</p>",
  "<p><b>Desde entonces:</b> aprieta <b>tres veces rápido el botón lateral</b> (el botón largo del lado derecho).</p>",
  "<ul><li><b>Encendido:</b> se oye «VoiceOver activado» y el iPhone empieza a hablar.</li><li><b>Apagado:</b> la voz deja de hablar.</li></ul>"]),
 ("Con la voz: Siri", [
  "<ul><li>Para encender: di <b>«Oye Siri, activa VoiceOver»</b>.</li><li>Para apagar: di <b>«Oye Siri, desactiva VoiceOver»</b>.</li></ul>",
  "<p>Sirve aunque no encuentres el botón lateral.</p>"]),
 ("Desde Configuración", [
  "<p>Abre <span class=\"path\">Configuración → Accesibilidad → VoiceOver</span> y cambia el interruptor.</p>",
  "<p><b>Si VoiceOver ya está encendido,</b> el interruptor no cambia con un solo toque: tócalo una vez para que VoiceOver lo lea y luego toca dos veces rápido en cualquier parte de la pantalla.</p>"]),
 ("Si te pierdes con VoiceOver encendido", [
  "<ul><li><b>No toques al azar.</b> Con VoiceOver, un toque solo lee; para presionar hay que tocar dos veces.</li><li><b>Apágalo</b> con los tres clics o con Siri, y vuelve a empezar.</li><li><b>Para desplazar la pantalla</b> se usan tres dedos, no uno.</li><li><b>Si el iPhone pide el código,</b> toca cada número para oírlo y luego toca dos veces para escribirlo.</li><li><b>Si la pantalla está negra pero habla,</b> está la cortina de pantalla: toca tres veces con tres dedos.</li></ul>"]),
 ("Prestar el teléfono", [
  "<p>Antes de prestarlo, apaga VoiceOver con los tres clics. Cuando te lo regresen, tres clics otra vez.</p>"]),
]
VO_APPLE = [("Activar y practicar con VoiceOver", "https://support.apple.com/es-lamr/guide/iphone/iph3e2e415f/ios"), ("Activar y desactivar rápidamente las funciones de accesibilidad (el atajo)", "https://support.apple.com/es-lamr/guide/iphone/iph3e2e31a5/ios")]

def voiceover():
    secs = [f'  <section class="sec say" style="--k:var(--c{k%6+1})">\n    <h2>{h}</h2>\n    ' + '\n    '.join(parts) + '\n  </section>\n' for k, (h, parts) in enumerate(VO_SECS)]
    lis = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{html.escape(t)}</a></li>' for t, u in VO_APPLE)
    secs.append(f'  <section class="sec say apple" style="--k:var(--sky)">\n    <h2>Aprende más con Apple</h2>\n    <ul>{lis}</ul>\n  </section>\n')
    return (HEAD + f'<title>Encender y apagar VoiceOver · {SERIE}</title>\n{FONT}\n<link rel="stylesheet" href="mama.css">\n<script src="../lib/tech-theme.js" data-toggle="top" data-lang="es"></script>\n</head><body>\n<main class="wrap">\n'
            f'  <p class="kicker">{SERIE} · Para empezar</p>\n  <h1>Encender y apagar VoiceOver</h1>\n  <p class="vo-sum"><b>Tres clics</b> al botón lateral, o di <b>«Oye Siri, activa VoiceOver»</b> o <b>«desactiva VoiceOver»</b>.</p>\n\n' + VOICE + '\n' + '\n'.join(secs) +
            '\n  <nav class="end" aria-label="Más">\n    <a href="./"><small>Inicio</small>Todas las lecciones</a>\n    <a class="next" href="leccion-1.html"><small>Empezar</small>Lección 1</a>\n  </nav>\n</main>\n<script src="mama.js"></script>\n</body></html>\n')

def lupa():
    secs = [f'  <section class="sec say" style="--k:var(--c{k%6+1})">\n    <h2>{h}</h2>\n    ' + '\n    '.join(parts) + '\n  </section>\n' for k, (h, parts) in enumerate(LUPA_SECS)]
    lis = ''.join(f'<li><a href="{u}" target="_blank" rel="noopener">{html.escape(t)}</a></li>' for t, u in LUPA_APPLE)
    secs.append(f'  <section class="sec say apple" style="--k:var(--sky)">\n    <h2>Aprende más con Apple</h2>\n    <ul>{lis}</ul>\n  </section>\n')
    return (HEAD + f'<title>Cómo usar la Lupa · {SERIE}</title>\n{FONT}\n<link rel="stylesheet" href="mama.css">\n<script src="../lib/tech-theme.js" data-toggle="top" data-lang="es"></script>\n</head><body>\n<main class="wrap">\n'
            f'  <p class="kicker">{SERIE} · Para ella y para mamá</p>\n  <h1>Cómo usar la Lupa</h1>\n  <p class="vo-sum">{LUPA_SUM}</p>\n\n' + VOICE + '\n' + '\n'.join(secs) +
            '\n  <nav class="end" aria-label="Más">\n    <a href="./"><small>Inicio</small>Todas las lecciones</a>\n    <a class="next" href="apps.html"><small>Para mamá</small>Apps recomendadas</a>\n  </nav>\n</main>\n<script src="mama.js"></script>\n</body></html>\n')

def encontrar(i):
    f, t, suma, S = ENC[i]
    secs = [f'  <section class="sec say" style="--k:var(--c{k%6+1})">\n    <h2>{h}</h2>\n    ' + '\n    '.join(parts) + '\n  </section>\n' for k, (h, parts) in enumerate(S)]
    sig = ENC[i+1] if i+1 < len(ENC) else None
    nxt = f'    <a class="next" href="{sig[0]}"><small>Siguiente</small>{sig[1]}</a>\n' if sig else '    <a class="next" href="para-mama.html"><small>Para mamá</small>Todo para mamá</a>\n'
    ini = '' if i == 0 else '    <a href="encontrar.html"><small>Inicio</small>Cómo encontrar contenido</a>\n'
    return (HEAD + f'<title>{t} · {SERIE}</title>\n{FONT}\n<link rel="stylesheet" href="mama.css">\n<script src="../lib/tech-theme.js" data-toggle="top" data-lang="es"></script>\n</head><body>\n<main class="wrap">\n'
            f'  <p class="kicker">{SERIE} · Para mamá · Encontrar contenido</p>\n  <h1>{t}</h1>\n  <p class="vo-sum">{suma}</p>\n\n' + VOICE + '\n' + '\n'.join(secs) +
            '\n  <nav class="end" aria-label="Más">\n' + ini + nxt + '  </nav>\n</main>\n<script src="mama.js"></script>\n</body></html>\n')

AYUDA_APPLE = ('  <section class="help" aria-labelledby="ap"><h2 id="ap">Ayuda de Apple</h2><p>Apple tiene guías en español y un equipo de soporte de accesibilidad por teléfono, chat o en tienda: '
               '<a href="https://support.apple.com/es-lamr/111749" target="_blank" rel="noopener">cómo pedir ayuda</a> · '
               '<a href="https://support.apple.com/es-lamr/guide/iphone/iph3e2e4367/ios" target="_blank" rel="noopener">guía de accesibilidad del iPhone</a>.</p></section>\n')

VO_BOX = ('  <a class="vo" href="voiceover.html"><span class="t">Encender y apagar VoiceOver</span>'
          '<span class="s">Tres clics al botón lateral, o «Oye Siri, activa VoiceOver». Aquí están todas las formas.</span></a>\n'
          '  <a class="vo" href="lupa.html" style="background:#7a3e0f"><span class="t">Cómo usar la Lupa</span>'
          '<span class="s">Mantén presionado el botón de acción: lee etiquetas, encuentra puertas y personas. Para ella y para mamá.</span></a>\n')

ENC_BOX = ('  <a class="vo" href="encontrar.html" style="background:#1d4ed8"><span class="t">Cómo encontrar contenido para Noemi</span>'
           '<span class="s">Audible, Podcasts, Spotify, YouTube y audiolibros gratis: una página por app.</span></a>\n')

MAMA_SERIE = '  <a class="apps" href="../iphone-y-ios/" style="margin-bottom:14px">iPhone y iOS<small>Para mamá: clases de iPhone desde cero, y cómo enseñarle a su hija.</small></a>\n'

# Estilo de las páginas de ella fuera de las lecciones (inicio, sonidos, diploma) y de la página de mamá.
CSS_HOME = (
 ':root{color-scheme:light;--bg:#fff;--fg:#14213d;--muted:#4a5568;--line:#e2e8f0;--sky:#1d4ed8;--sun:#ffd23f;--ok:#0f7a4a;--pur:#7a3fb8;--org:#F97316;--font:"Atkinson Hyperlegible",Verdana,"Segoe UI",system-ui,sans-serif}\n'
 '*{box-sizing:border-box}\nbody{background:var(--bg);color:var(--fg);font-family:var(--font);margin:0;line-height:1.5}\n'
 '.wrap{max-width:760px;margin:0 auto;padding-block:max(16px,env(safe-area-inset-top,0px)) 60px;padding-left:max(16px,env(safe-area-inset-left,0px));padding-right:max(16px,env(safe-area-inset-right,0px))}\n'
 'h1{font-size:clamp(34px,8vw,48px);line-height:1.05;margin:0 0 8px}\n.lede{font-size:22px;color:var(--muted);margin:0 0 22px;max-width:34em}\nh2{font-size:26px;margin:0 0 12px}\n'
 '.lvl{border-top:6px solid var(--sky);border-radius:4px 4px 18px 18px;box-shadow:0 0 0 1px var(--line) inset;padding:18px;margin-bottom:24px}\n'
 'ol{list-style:none;margin:0;padding:0;display:grid;gap:12px}\n'
 'a.l{display:flex;align-items:center;gap:14px;min-height:76px;border-radius:16px;padding:12px 16px;font-size:22px;font-weight:700;text-decoration:none;background:var(--sun);color:#5c4400}\n'
 'a.l .tt{flex:1}\na.l .st{font-size:17px;font-weight:700;white-space:nowrap}\na.l.ok{background:#e6f6ee;color:var(--ok);box-shadow:0 0 0 3px var(--ok) inset}\n'
 'a.l.rep{background:#f5efff;color:var(--pur);box-shadow:0 0 0 3px var(--pur) inset}\na.l.rep.ok{background:#e6f6ee;color:var(--ok);box-shadow:0 0 0 3px var(--ok) inset}\n'
 '.n{flex:none;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;background:#fff;font-weight:700}\n'
 'a.big{display:block;border-radius:22px;padding:20px;margin:0 0 16px;text-decoration:none;color:#fff}\na.big .t{display:block;font-size:28px;font-weight:700;line-height:1.15}\na.big .s{display:block;font-size:19px;margin-top:4px}\n'
 'a.cont{background:var(--org)}\na.col{background:var(--pur)}\na.dip{background:var(--ok)}\n'
 'a.apps{display:block;border-radius:16px;padding:16px;font-size:20px;font-weight:700;text-decoration:none;color:var(--sky);box-shadow:0 0 0 2px var(--sky) inset;margin-bottom:14px}\na.apps small{display:block;font-size:16px;font-weight:400;color:var(--muted)}\n'
 'a.vo{display:block;border-radius:18px;padding:18px;margin:0 0 20px;text-decoration:none;background:#0f7a4a;color:#fff}\na.vo .t{display:block;font-size:24px;font-weight:700}\na.vo .s{display:block;font-size:17px;margin-top:4px}\n'
 '.m{display:block;font-size:17px;font-weight:700;padding:4px 0 0 4px;color:var(--muted)}\n.m a{color:var(--sky)}\nli.lm{display:grid;gap:2px;padding:10px 0;border-bottom:1px solid var(--line)}\nli.lm b{font-size:20px}\n'
 '.help{margin:22px 0;border-radius:18px;background:#f5f7fa;padding:16px 18px;font-size:18px}\n.help h2{font-size:22px;margin:0 0 6px}\n.help a{color:var(--sky);font-weight:700}\n'
 'button.snd{display:flex;align-items:center;gap:14px;width:100%;min-height:76px;border:0;border-radius:16px;padding:12px 16px;font:700 22px/1.2 var(--font);text-align:left;background:#f5efff;color:var(--pur);box-shadow:0 0 0 3px var(--pur) inset;cursor:pointer}\n'
 'button.snd.locked{background:#f5f7fa;color:var(--muted);box-shadow:0 0 0 2px var(--line) inset}\n'
 'button.tog{width:100%;min-height:64px;border-radius:16px;border:3px solid var(--fg);background:#fff;color:var(--fg);font:700 21px var(--font);margin:0 0 18px;cursor:pointer}\n'
 'button.danger{min-height:56px;border-radius:14px;border:2px solid #b42318;background:#fff;color:#b42318;font:700 18px var(--font);padding:0 18px;cursor:pointer}\n'
 '.diploma{border:6px double var(--ok);border-radius:24px;padding:26px 20px;text-align:center;margin:10px 0 20px}\n.diploma h1{color:var(--ok)}\n.diploma p{font-size:24px}\n'
 '.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}\n'
 'a:focus-visible,button:focus-visible{outline:4px solid var(--sky);outline-offset:3px}\n')

def pagina(titulo, cuerpo, script=''):
    return (HEAD + f'<title>{titulo}</title>\n{FONT}\n<style>\n{CSS_HOME}</style>\n<script src="../lib/tech-theme.js" data-toggle="top" data-lang="es"></script>\n</head><body>\n<main class="wrap">\n'
            + cuerpo + '</main>\n<p class="sr" id="aviso" aria-live="assertive"></p>\n<script src="toca.js"></script>\n' + (f'<script>\n{script}\n</script>\n' if script else '') + '</body></html>\n')

def orden():
    """Todas las actividades en orden: lecciones y, al final de cada nivel, su repaso."""
    o = []
    for k, (nombre, Ls) in enumerate(NIVELES, 1):
        for L in Ls: o.append({'k': str(L['num']), 'href': f'leccion-{L["num"]}.html', 'rot': f'Lección {L["num"]}', 't': L['titulo']})
        o.append({'k': f'r{k}', 'href': f'repaso-{k}.html', 'rot': f'Repaso del Nivel {k}', 't': nombre.split(' · ', 1)[1]})
    return o

INDEX_JS = r"""
(function(){
  var O=window.ORDEN, P=TOCA.all(), fin=0, total=O.length;
  function est(p){ return p.est?(p.est+(p.est===1?' estrella':' estrellas')):''; }
  O.forEach(function(o){
    var a=document.querySelector('[data-k="'+o.k+'"]'), p=P[o.k]||{}; if(!a) return;
    var st=a.querySelector('.st'), sr=a.querySelector('.sr');
    if(p.fin){ fin++; a.classList.add('ok'); st.textContent='✓ '+(p.est?p.est+' ⭐':''); sr.textContent='. Terminada'+(p.est?', '+est(p):'')+'.'; }
    else if(p.r && p.r!=='p0' && p.r!=='menu'){ st.textContent='A la mitad'; sr.textContent='. A la mitad.'; }
  });
  // Continúa: la primera que empezó y no terminó; si no, la primera que no ha terminado.
  var c=null; O.forEach(function(o){ var p=P[o.k]||{}; if(!c && !p.fin && p.r && p.r!=='p0' && p.r!=='menu') c=o; });
  if(!c) O.forEach(function(o){ if(!c && !(P[o.k]||{}).fin) c=o; });
  var b=document.getElementById('cont');
  if(c){ b.href=c.href; b.querySelector('.t').textContent=(fin?'Continúa: ':'Empieza: ')+c.rot; b.querySelector('.s').textContent=c.t; }
  else { b.href='diploma.html'; b.querySelector('.t').textContent='¡Terminaste todo!'; b.querySelector('.s').textContent='Abre tu diploma.'; }
  var n=0; for(var i=1;i<=TOCA.total;i++) if((P[String(i)]||{}).fin) n++;
  document.getElementById('colN').textContent=n?('Tienes '+n+' de '+TOCA.total+' sonidos.'):'Gana un sonido con cada lección.';
  document.getElementById('dipN').textContent= fin===total?'¡Ya lo ganaste! Escúchalo.':'Llevas '+fin+' de '+total+'. Termina todo para ganarlo.';
})();
"""

def index():
    def lista(k, Ls, nombre):
        items = [f'      <li><a class="l" data-k="{L["num"]}" href="leccion-{L["num"]}.html"><span class="n">{L["num"]}</span><span class="tt">{html.escape(L["titulo"])}</span><span class="st" aria-hidden="true"></span><span class="sr"></span></a></li>' for L in Ls]
        items.append(f'      <li><a class="l rep" data-k="r{k}" href="repaso-{k}.html"><span class="n" aria-hidden="true">★</span><span class="tt">Repaso del Nivel {k}</span><span class="st" aria-hidden="true"></span><span class="sr"></span></a></li>')
        return '\n'.join(items)
    niveles = ''.join(f'  <section class="lvl" aria-labelledby="n{k}">\n    <h2 id="n{k}">{html.escape(nombre.replace(" · ", ": "))}</h2>\n    <ol>\n{lista(k, Ls, nombre)}\n    </ol>\n  </section>\n'
                      for k, (nombre, Ls) in enumerate(NIVELES, 1))
    cuerpo = (f'  <h1>{SERIE}</h1>\n  <p class="lede">Aprende a usar tu iPhone con tus oídos y tus manos.</p>\n'
              '  <a class="big cont" id="cont" href="leccion-1.html"><span class="t">Empieza: Lección 1</span><span class="s">¿Qué es la accesibilidad?</span></a>\n'
              '  <a class="big col" href="sonidos.html"><span class="t">Mis sonidos</span><span class="s" id="colN">Gana un sonido con cada lección.</span></a>\n'
              + niveles +
              '  <a class="big dip" href="diploma.html"><span class="t">Mi diploma</span><span class="s" id="dipN">Termina todo para ganarlo.</span></a>\n'
              '  <a class="apps" href="para-mama.html">Para mamá<small>Notas de cada lección, cómo encender VoiceOver, la Lupa, apps recomendadas y ayuda de Apple.</small></a>\n')
    return pagina(SERIE, cuerpo, 'window.ORDEN=' + json.dumps(orden(), ensure_ascii=False) + ';' + INDEX_JS)

MAMA_JS = r"""
document.getElementById('borrar').onclick=function(){
  if(!confirm('¿Borrar el progreso de este iPhone? Se pierden las estrellas, los sonidos ganados y dónde se quedó en cada lección.')) return;
  try{ localStorage.removeItem('toca-progreso'); }catch(e){}
  document.getElementById('aviso').textContent='Listo. El progreso se borró.';
};
"""

def para_mama():
    def lista(Ls):
        return '\n'.join(f'      <li class="lm"><b>Lección {L["num"]}: {html.escape(L["titulo"])}</b><span class="m"><a href="leccion-{L["num"]}-mama.html">Notas para mamá</a> · <a href="{L["apple"][0][1]}" target="_blank" rel="noopener">Guía de Apple</a> · <a href="leccion-{L["num"]}.html">La lección de ella</a></span></li>' for L in Ls)
    niveles = ''.join(f'  <section class="lvl" aria-labelledby="n{k}">\n    <h2 id="n{k}">{html.escape(nombre)}</h2>\n    <ol>\n{lista(Ls)}\n    </ol>\n  </section>\n'
                      for k, (nombre, Ls) in enumerate(NIVELES, 1))
    cuerpo = (f'  <h1>Para mamá</h1>\n  <p class="lede">{SERIE}: notas de cada lección y todo lo que necesitas para acompañarla. La página de ella quedó solo con sus lecciones, para que con VoiceOver llegue rápido.</p>\n'
              + VO_BOX + ENC_BOX + niveles + AYUDA_APPLE + MAMA_SERIE +
              '  <a class="apps" href="apps.html">Apps recomendadas<small>Las mejores apps para personas con discapacidad visual, y cómo elegir una nueva.</small></a>\n'
              '  <section class="help" aria-labelledby="pr"><h2 id="pr">Su progreso y sus premios</h2>'
              '<p>Cada lección guarda en su iPhone dónde se quedó, cuántas estrellas ganó y si la terminó. Al terminar una lección gana un sonido para «Mis sonidos». Al terminar todo, su diploma. Las lecciones suenan al acertar y al terminar; ella puede apagar esos sonidos en «Mis sonidos». Si el iPhone está en silencio, quizá no se oigan.</p>'
              '<p><b>Mensajes con tu voz:</b> graben un saludo y una felicitación para una lección y pónganlos en la carpeta <code>voces/</code> con los nombres <code>hola-N.m4a</code> y <code>fin-N.m4a</code> (N es el número de la lección). La lección muestra un botón «Un mensaje para ti».</p>'
              '<p><button type="button" class="danger" id="borrar">Borrar el progreso de este iPhone</button></p></section>\n')
    return atras(pagina(f'Para mamá · {SERIE}', cuerpo, MAMA_JS), './', 'lecciones de ella')

SONIDOS_JS = r"""
(function(){
  var P=TOCA.all(), ol=document.getElementById('lista'), av=document.getElementById('aviso'), tg=document.getElementById('tog');
  function say(t){ av.textContent=''; setTimeout(function(){ av.textContent=t; },80); }
  for(var n=1;n<=TOCA.total;n++)(function(n){
    var got=(P[String(n)]||{}).fin, li=document.createElement('li'), b=document.createElement('button');
    b.type='button'; b.className='snd'+(got?'':' locked');
    b.innerHTML='<span class="n" aria-hidden="true">'+n+'</span>';
    b.appendChild(document.createTextNode(got?TOCA.colName(n):'Sorpresa'));
    b.setAttribute('aria-label', got?(TOCA.colName(n)+'. Lección '+n):('Sorpresa. Termina la lección '+n+' para ganarlo.'));
    b.onclick=function(){ if(got) TOCA.playCol(n); else say('Todavía no. Termina la lección '+n+' para ganar este sonido.'); };
    li.appendChild(b); ol.appendChild(li);
  })(n);
  function lbl(){ var on=TOCA.soundsOn(); tg.textContent='Sonidos de premio en las lecciones: '+(on?'encendidos':'apagados'); tg.setAttribute('aria-pressed',on?'true':'false'); }
  tg.onclick=function(){ TOCA.setSounds(!TOCA.soundsOn()); lbl(); say(TOCA.soundsOn()?'Encendidos':'Apagados'); if(TOCA.soundsOn()) TOCA.play('ok'); };
  lbl();
  var n=0; for(var i=1;i<=TOCA.total;i++) if((P[String(i)]||{}).fin) n++;
  document.getElementById('cuenta').textContent='Tienes '+n+' de '+TOCA.total+' sonidos. Cada lección que terminas te da uno nuevo. Toca dos veces un sonido para escucharlo.';
})();
"""

def sonidos():
    cuerpo = ('  <h1>Mis sonidos</h1>\n  <p class="lede" id="cuenta">Cada lección que terminas te da un sonido nuevo.</p>\n'
              '  <button type="button" class="tog" id="tog">Sonidos de premio</button>\n  <ol id="lista"></ol>\n')
    return atras(pagina(f'Mis sonidos · {SERIE}', cuerpo, SONIDOS_JS), './', 'mis lecciones')

DIPLOMA_JS = r"""
(function(){
  var O=window.ORDEN, P=TOCA.all(), falta=O.filter(function(o){ return !(P[o.k]||{}).fin; });
  var d=document.getElementById('dip'), f=document.getElementById('falta');
  if(!falta.length){
    d.hidden=false; f.hidden=true;
    var est=0, max=0; O.forEach(function(o){ est+=(P[o.k]||{}).est||0; max+=(P[o.k]||{}).max||0; });
    document.getElementById('est').textContent='Ganaste '+est+' estrellas y '+TOCA.total+' sonidos.';
    document.getElementById('fan').onclick=function(){ TOCA.play('fin'); setTimeout(function(){ TOCA.playCol(21); },900); };
    setTimeout(function(){ document.getElementById('dh').focus(); },100);
  } else {
    document.getElementById('fh').textContent='Te falta'+(falta.length===1?' 1 actividad':'n '+falta.length+' actividades')+' para tu diploma';
    var ol=document.getElementById('fl');
    falta.forEach(function(o){ var li=document.createElement('li'), a=document.createElement('a'); a.className='l'; a.href=o.href; a.textContent=o.rot+': '+o.t; li.appendChild(a); ol.appendChild(li); });
  }
})();
"""

def diploma():
    cuerpo = ('  <section class="diploma" id="dip" hidden>\n    <h1 id="dh" tabindex="-1">Diploma</h1>\n'
              f'    <p>Este diploma es para ti. Terminaste las {N} lecciones y los {len(NIVELES)} repasos de <b>{SERIE}</b>.</p>\n'
              '    <p id="est"></p>\n    <p>Ya sabes usar tu iPhone con tus oídos y tus manos. ¡Felicidades!</p>\n'
              '    <button type="button" class="tog" id="fan">Escuchar la fanfarria</button>\n  </section>\n'
              '  <section id="falta">\n    <h1 id="fh">Tu diploma</h1>\n    <p class="lede">Termina estas lecciones y repasos para ganarlo:</p>\n    <ol id="fl"></ol>\n  </section>\n')
    return atras(pagina(f'Mi diploma · {SERIE}', cuerpo, 'window.ORDEN=' + json.dumps(orden(), ensure_ascii=False) + ';' + DIPLOMA_JS), './', 'mis lecciones')

def apps():
    secs = []
    for k, (h, parts) in enumerate(APPS['secciones']):
        secs.append(f'  <section class="sec say" style="--k:var(--c{k%6+1})">\n    <h2>{h}</h2>\n    ' + '\n    '.join(parts) + '\n  </section>\n')
    return (HEAD + f'<title>{APPS["titulo"]} · {SERIE}</title>\n{FONT}\n<link rel="stylesheet" href="mama.css">\n<script src="../lib/tech-theme.js" data-toggle="top" data-lang="es"></script>\n</head><body>\n<main class="wrap">\n'
            f'  <p class="kicker">{SERIE} · Para mamá</p>\n  <h1>{APPS["titulo"]} para personas con discapacidad visual</h1>\n\n' + VOICE + '\n' + '\n'.join(secs) +
            '\n  <nav class="end" aria-label="Más">\n    <a href="./"><small>Inicio</small>Todas las lecciones</a>\n    <a class="next" href="leccion-12-mama.html"><small>Notas</small>Lección 12: Apps que te ayudan</a>\n  </nav>\n</main>\n<script src="mama.js"></script>\n</body></html>\n')

def redirect(t):
    return ('<!doctype html><html lang="es-MX"><head><meta charset="utf-8">\n<meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<title>{SERIE}</title>\n<meta http-equiv="refresh" content="0; url={t}">\n<link rel="canonical" href="{t}">\n'
            f'<script>location.replace("{t}"+location.hash)</script>\n</head><body><p><a href="{t}">{SERIE}</a></p></body></html>\n')

def atras(s, href, label):
    """Barra de arriba con un botón grande «‹ Atrás» que siempre lleva un nivel arriba."""
    bar = ('<nav class="atras" aria-label="Regresar" style="max-width:760px;margin:0 auto;padding:max(12px,env(safe-area-inset-top,0px)) 16px 4px">'
           f'<a href="{href}" onclick="if(document.referrer.indexOf(location.origin)===0&&history.length>1){{history.back();return false}}" style="display:inline-flex;align-items:center;min-height:56px;padding:8px 22px;border-radius:999px;'
           'border:3px solid #cbd5e1;background:#fff;color:#14213d;font:700 22px/1.1 \'Atkinson Hyperlegible\',Verdana,system-ui,sans-serif;text-decoration:none">'
           f'‹ Atrás<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">: {label}</span></a></nav>\n')
    return s.replace('<body>\n', '<body>\n' + bar, 1)

for L in LECCIONES:
    open(f'{OUT}/leccion-{L["num"]}.html', 'w').write(leccion(L))
    open(f'{OUT}/leccion-{L["num"]}-mama.html', 'w').write(atras(mama(L), './', 'todas las lecciones'))
open(f'{OUT}/index.html', 'w').write(atras(index(), '../#noemi', 'biblioteca de Noemi'))
open(f'{OUT}/para-mama.html', 'w').write(para_mama())
open(f'{OUT}/sonidos.html', 'w').write(sonidos())
open(f'{OUT}/diploma.html', 'w').write(diploma())
for k, (nombre, Ls) in enumerate(NIVELES, 1):
    open(f'{OUT}/repaso-{k}.html', 'w').write(repaso(k, nombre, Ls))
open(f'{OUT}/apps.html', 'w').write(atras(apps(), './', 'todas las lecciones'))
open(f'{OUT}/voiceover.html', 'w').write(atras(voiceover(), './', 'todas las lecciones'))
open(f'{OUT}/lupa.html', 'w').write(atras(lupa(), './', 'todas las lecciones'))
open(f'{OUT}/leccion-1-padres.html', 'w').write(redirect('leccion-1-mama.html'))
for i, P in enumerate(ENC):
    open(f'{OUT}/{P[0]}', 'w').write(atras(encontrar(i), 'para-mama.html' if i == 0 else 'encontrar.html', 'para mamá' if i == 0 else 'cómo encontrar contenido'))
print('ok')
