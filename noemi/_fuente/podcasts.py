#!/usr/bin/env python3
"""Podcasts dentro de su app (Oscar 261218): en vez de abrir la app Podcasts (de donde ella no sabía regresar),
cada podcast de la categoría «Podcasts» de home/datos/medios.json se vuelve un libro con sus episodios más recientes,
que suenan en su propio reproductor. Los audios se enlazan desde el feed público del podcast (no se copian aquí).

    python3 noemi/_fuente/podcasts.py        # vuelve a traer los episodios más recientes (correrlo de vez en cuando)

Cada podcast guarda su número de Apple Podcasts en "podcast". Para agregar uno nuevo, pon en la categoría
{"titulo": "Nombre corto", "podcast": "<número de Apple Podcasts>"} y corre este script.
"""
import json, re, pathlib, urllib.request, xml.etree.ElementTree as ET
ROOT = pathlib.Path(__file__).resolve().parents[1]
F = ROOT / 'home' / 'datos' / 'medios.json'
N = 12  # episodios por podcast

def get(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (Noemi library)'})
    return urllib.request.urlopen(req, timeout=30).read()

def limpio(t):
    t = re.sub(r'\s+', ' ', t or '').strip()
    t = re.sub(r'[|·/#]+', ',', t)              # VoiceOver lee «barra», «punto medio»
    t = re.sub(r'[^\w\s,.;:¿?¡!()«»"\'-]', '', t)  # sin emojis ni símbolos
    return t[:110].strip(' ,')

raw = F.read_text(); D = json.loads(raw)
cat = next(c for c in D['categorias'] if c['nombre'] == 'Podcasts')
nuevos = []
for x in cat['items']:
    pid = x.get('podcast') or (re.search(r'id(\d+)', x.get('enlace', '')) or [None, None])[1]
    if not pid: nuevos.append(x); continue
    try:
        feed = json.loads(get('https://itunes.apple.com/lookup?id=' + pid))['results'][0]['feedUrl']
        rss = ET.fromstring(get(feed))
        eps = []
        for it in rss.iter('item'):
            enc = it.find('enclosure')
            if enc is None or not enc.get('url'): continue
            eps.append({'titulo': limpio(it.findtext('title')), 'archivo': enc.get('url')})
            if len(eps) >= N: break
        if not eps: raise ValueError('sin episodios')
        nuevos.append({'titulo': x['titulo'], 'autor': 'Podcast', 'podcast': pid, 'partes': eps})
        print('ok', len(eps), x['titulo'])
    except Exception as e:
        print('FALLÓ', x['titulo'], e); nuevos.append(x)
cat['items'] = nuevos
F.write_text(json.dumps(D, ensure_ascii=False, indent=1) + '\n')
