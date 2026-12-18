#!/usr/bin/env python3
"""Convierte _fuente/lecturas/*.md en home/datos/lecturas/*.json: una lectura por archivo, una página por «## Parte».

Cada página es UN solo bloque de texto plano (los párrafos separados por una línea en blanco), para que
VoiceOver la lea completa de una vez, sin cortarla en pedacitos. La app (home/app.js) la muestra.
"""
import re, json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[2]
SRC, OUT = ROOT/'_fuente'/'lecturas', ROOT/'home'/'datos'/'lecturas'


def limpia(t):
    t = re.sub(r'\*\*(.+?)\*\*', r'\1', t).replace('_', '').strip()
    return t if not t or re.search(r'[.!?:;»"…)]$', t) else t + '.'


def build(md):
    titulo, pags = 'Lectura', [{'t': 'Inicio', 'p': []}]
    for line in md.read_text().splitlines():
        L = line.strip()
        if not L: continue
        if L.startswith('# '): titulo = limpia(L[2:]).rstrip('.')
        elif L.startswith('## '): pags.append({'t': limpia(L[3:]).rstrip('.'), 'p': []})
        elif L.startswith('> '): pags[-1]['p'].append(limpia(L[2:]))
        elif L.startswith('? '): pags[-1]['p'].append('Para pensar en tu corazón: ' + limpia(L[2:]))
        elif L.startswith('~ '): pags[-1]['p'].append(limpia(L[2:]))
        elif L == 'FIN': pags[-1]['p'].append('Fin.')
        else: pags[-1]['p'].append(limpia(L))
    paginas = [{'t': p['t'], 'texto': '\n\n'.join(p['p'])} for p in pags]
    out = {'titulo': titulo, 'paginas': paginas}
    (OUT/f'{md.stem}.json').write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n')
    return md.stem, len(paginas)


OUT.mkdir(parents=True, exist_ok=True)
for f in sorted(SRC.glob('*.md')):
    if f.name == 'LEEME.md': continue
    print('ok', *build(f))
