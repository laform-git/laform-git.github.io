#!/usr/bin/env python3
"""Toca, escucha y aprende: arma home/datos/toca.json con las lecciones de los cuatro niveles y sus repasos.

    python3 noemi/_fuente/toca/build.py

La app (home/app.js) lee ese archivo y muestra una pantalla a la vez. No edites toca.json a mano:
cambia contenido.py, nivel2.py, nivel3.py o nivel4.py y vuelve a correr este script.
"""
import json, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
from contenido import LECCIONES as NIVEL1
from nivel2 import LECCIONES2
from nivel3 import LECCIONES3
from nivel4 import LECCIONES4, REPASO_INTRO

OUT = HERE.parents[1] / 'home' / 'datos' / 'toca.json'
NIVELES = [('Primeros pasos', NIVEL1), ('Apps, música y mensajes', LECCIONES2),
           ('Seguridad, llamadas, cámara y braille', LECCIONES3), ('La escuela y hacer cosas sola', LECCIONES4)]
TIPOS = {'texto', 'salud', 'pregunta', 'busca', 'mision', 'tesoro'}


def leccion(L):
    for s in L['secciones']:
        for p in s['pantallas']:
            assert p['t'] in TIPOS, (L['num'], p['t'])
    return {k: L[k] for k in ('num', 'titulo', 'nivel', 'intro', 'despedida', 'secciones')}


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
    return dict(num=0, clave=f'r{k}', rotulo=f'Repaso del Nivel {k}', titulo=nombre, nivel='c', intro=REPASO_INTRO,
                secciones=[dict(nombre='Parte 1', pantallas=qs[:mitad]), dict(nombre='Parte 2', pantallas=qs[mitad:])],
                despedida=('¡Ya repasaste todo! Ahora abre tu diploma.' if ultimo else f'¡Muy bien! Ya estás lista para el Nivel {k+1}.'))


data = {'serie': 'Toca, escucha y aprende', 'niveles': []}
for k, (nombre, Ls) in enumerate(NIVELES, 1):
    data['niveles'].append({'n': k, 'nombre': nombre, 'lecciones': [leccion(L) for L in Ls], 'repaso': repaso(k, nombre, Ls)})
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n')
print('ok', OUT.relative_to(HERE.parents[1]), sum(len(n['lecciones']) for n in data['niveles']), 'lecciones')
