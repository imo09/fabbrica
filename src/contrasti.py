#!/usr/bin/env python3
"""Rapporto di contrasto WCAG 2.x fra coppie di colori esadecimali.
Uso: contrasti.py file.tsv  (righe: app<TAB>tema<TAB>ruolo<TAB>#primo<TAB>#fondo)"""
import sys


def lum(h):
    h = h.strip().lstrip('#')
    if len(h) == 3:
        h = ''.join(c * 2 for c in h)
    r, g, b = (int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def rapporto(a, b):
    la, lb = lum(a), lum(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


if __name__ == '__main__':
    for riga in open(sys.argv[1], encoding='utf-8'):
        riga = riga.rstrip('\n')
        if not riga or riga.startswith('//'):
            continue
        app, tema, ruolo, fg, bg = riga.split('\t')
        r = rapporto(fg, bg)
        print(f"{app}\t{tema}\t{ruolo}\t{fg}\t{bg}\t{r:.2f}".replace('.', ','))
