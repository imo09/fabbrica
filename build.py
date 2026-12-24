#!/usr/bin/env python3
"""Costruisce index.html da linee-guida.md, src/pagina.html, src/campioni.html e dati/palette.json.
Uso: python3 build.py   (nessuna dipendenza)"""
import html, json, re, sys
from pathlib import Path

QUI = Path(__file__).parent
sys.path.insert(0, str(QUI / 'src'))
from contrasti import rapporto

md = (QUI / 'linee-guida.md').read_text(encoding='utf-8')
VERSIONE = re.search(r'^Versione (\d+\.\d+(?:\.\d+)?)', md, re.M).group(1)
STATI = ('deciso', 'proposto', 'aperto', 'candidata', 'ricorrente', 'osservata')
SIGLE = set(re.findall(r'^- \*\*([PRBLMO]\d+)\b', md, re.M)) | set(re.findall(r'^\| ([SE]\d+) \|', md, re.M))


def riga(t, propria=None):
    """Testo in linea: grassetto, codice, rimandi alle sigle."""
    t = html.escape(t, quote=False)
    t = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', t)
    t = re.sub(r'`(.+?)`', r'<code>\1</code>', t)

    def rim(m):
        s = m.group(1)
        return f'<a href="#{s}">{s}</a>' if s in SIGLE and s != propria else s
    return re.sub(r'(?<![#\w])([PRBLSEMO]\d{1,2})\b(?![\w])', rim, t)


def etichette(testo, predefinito=''):
    """Toglie dal testo gli stati fra parentesi quadre e li rende etichette."""
    trovati = re.findall(r'\[([^\]]+)\]', testo)
    stato = next((s for t in trovati for s in STATI if t.startswith(s)), predefinito)
    pulito = re.sub(r'\s*\[([^\]]+)\]', '', testo).strip()
    note = [t for t in trovati if not any(t == s for s in STATI)]
    return pulito, stato, note


def carta(sig, strato, titolo, corpo, stato='', tipo='', meta=None, note=None):
    e = ''
    if stato:
        e += f'<span class="et s-{stato}">{stato}</span>'
    if tipo:
        e += f'<span class="et">{tipo}</span>'
    h = f'<span class="sig">{sig}</span>' if sig else ''
    h += f'<h4>{riga(titolo, sig)}</h4>' if titolo else ''
    out = f'<article class="c" id="{sig}" data-s="{strato}" data-st="{stato}" data-tipo="{tipo}"><header>{h}{e}</header>'
    if corpo:
        out += f'<p>{riga(corpo, sig)}</p>'
    for m in (meta or []):
        out += f'<p class="meta">{riga(m, sig)}</p>'
    for n in (note or []):
        out += f'<p class="meta">Censimento: {riga(n, sig)}</p>'
    return out + '</article>'


def tabella(righe):
    celle = [[c.strip() for c in r.strip().strip('|').split('|')] for r in righe]
    testa, corpo = celle[0], celle[2:]
    if testa[0] == 'Sigla':
        out = []
        for c in corpo:
            if c[0].startswith('S'):
                out.append(carta(c[0], 'S', '', c[1], stato=c[4], tipo=c[2], meta=['Vista in: ' + c[3]]))
            else:
                out.append(carta(c[0], 'E', '', c[1], meta=['Dove: ' + c[2], 'Rimedio: ' + c[3]]))
        return ''.join(out), len(out)
    h = '<div class="tab libero"><table><thead><tr>' + ''.join(f'<th>{riga(c)}</th>' for c in testa) + '</tr></thead><tbody>'
    for c in corpo:
        h += '<tr>' + ''.join(f'<td>{riga(x)}</td>' for x in c) + '</tr>'
    return h + '</tbody></table></div>', 0


def sezioni():
    blocchi = re.split(r'^## ', md, flags=re.M)[1:]
    out = []
    for b in blocchi:
        titolo, _, corpo = b.partition('\n')
        m = re.match(r'([A-Z])\. (.+)', titolo)
        lettera, nome = (m.group(1), m.group(2)) if m else ('Z', titolo)
        pred = {'B': 'deciso', 'C': 'deciso', 'D': 'proposto'}.get(lettera, '')
        h, n, righe, i, aperto = '', 0, corpo.split('\n'), 0, False
        while i < len(righe):
            r = righe[i]
            if r.startswith('### '):
                h += ('</div>' if aperto else '') + f'<div class="grp"><h3>{riga(r[4:])}</h3>'
                aperto = True
            elif r.startswith('|'):
                j = i
                while j < len(righe) and righe[j].startswith('|'):
                    j += 1
                t, k = tabella(righe[i:j])
                h, n, i = h + t, n + k, j - 1
            elif (m := re.match(r'- \*\*([PRBLMO]\d+)(?: - (.+?))?\*\*(?: \(([^)]*)\))?:? ?(.*)', r)):
                sig, tit, serve, testo = m.groups()
                testo, stato, note = etichette(testo, pred)
                testo = re.sub(r'^:\s*', '', testo)
                meta = ['Serve: ' + serve] if serve and re.match(r'[PR]\d', serve) else []
                if serve and not meta:
                    testo = f'({serve}) {testo}'
                h += carta(sig, sig[0], tit or '', testo, stato=stato if sig[0] != 'O' else ('aperto' if 'chius' not in testo else ''), meta=meta, note=note)
                n += 1
            elif (m := re.match(r'(\d+)\. \*\*(.+?)\*\*:? ?(.*)', r)):
                testo, stato, note = etichette(m.group(3))
                h += carta(f'n{m.group(1)}', 'N', m.group(2), testo, stato=stato, note=note)
                n += 1
            elif r.strip() and r.strip() != '---':
                h += f'<p class="libero">{riga(r)}</p>'
            i += 1
        h += '</div>' if aperto else ''
        out.append(f'<details class="sez" id="sez-{lettera}" data-n="{n}"{" open" if lettera == "C" else ""}><summary>{riga(nome)}<span class="n">{n}</span></summary><div class="corpo">{h}</div></details>')
    return '\n'.join(out)


def palette():
    dati = json.loads((QUI / 'dati' / 'palette.json').read_text(encoding='utf-8'))
    f = lambda a, b: ('%.2f' % rapporto(a, b)).replace('.', ',') if a and b else None
    out = '<template data-per="L1 S96 R6"><div class="pal">'
    for p in dati:
        v = [('testo', f(p['testo'], p['carta'])), ('secondario', f(p['secondario'], p['carta'])), ('pulsante', f(p['sul_pulsante'], p['pulsante']))]
        mis = ''.join(f'<span class="{"giu" if float(x.replace(",", ".")) < 4.5 else ""}">{k} {x}</span>' for k, x in v if x)
        sec = f'<div style="color:{p["secondario"]}">testo secondario</div>' if p['secondario'] else ''
        btn = f'<span class="pb" style="background:{p["pulsante"]};color:{p["sul_pulsante"]}">Pulsante</span>' if p['pulsante'] else ''
        out += (f'<div class="sw"><div class="f" style="background:{p["fondo"]}"><div class="k" style="background:{p["carta"]};color:{p["testo"]}">'
                f'<div class="t1">{html.escape(p["app"])} - {html.escape(p["tema"])}</div>{sec}{btn}</div></div><div class="r">{mis}</div></div>')
    return out + '</div><p class="meta">Colori letti dal codice delle app. I numeri sono rapporti di contrasto su carta; in evidenza quelli sotto 4,50.</p></template>'


def marchi():
    dati = json.loads((QUI / 'dati' / 'marchi.json').read_text(encoding='utf-8'))
    cella = lambda m: (f'<figure style="background:{m["fondo"]}"><img src="dati/marchi/{m["file"]}" alt="marchio {html.escape(m["app"])}" loading="lazy">'
                       f'<figcaption>{html.escape(m["app"])}</figcaption></figure>')
    studio = ''.join(cella(m) for m in dati if m['app'] == 'nautargo')
    app = ''.join(cella(m) for m in dati if m['app'] != 'nautargo')
    return (f'<template data-per="n38"><div class="mar">{studio}</div><p class="meta">Il veliero su fondo chiaro e su fondo scuro, come nella landing.</p></template>'
            f'<template data-per="B20 S8"><div class="mar">{app}</div><p class="meta">Marchi presi dal codice delle app, fermi sullo stato finale.</p></template>')


pagina = (QUI / 'src' / 'pagina.html').read_text(encoding='utf-8')
campioni = (QUI / 'src' / 'campioni.html').read_text(encoding='utf-8') + palette() + marchi()
pagina = pagina.replace('{{CONTENUTO}}', sezioni()).replace('{{VERSIONE}}', VERSIONE).replace('{{CAMPIONI}}', campioni)
assert '{{' not in pagina
(QUI / 'index.html').write_text(pagina, encoding='utf-8')
print(f'index.html: fabbrica {VERSIONE}, {pagina.count(chr(60) + "article")} voci, {len(pagina.encode()) // 1024} kB')
