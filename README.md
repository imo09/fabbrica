# fabbrica

Il sistema con cui nascono le app **nautargo**: linee guida, guscio di partenza, ricette, campionario.

Versione 0.5 - 24/12/2026.

## Cosa c'è

| Pezzo | File o cartella | Stato |
|---|---|---|
| Linee guida e Metodo | `linee-guida.md` | versione 0.5 |
| Guscio di partenza | `guscio/` | versione 0.1.0 |
| Ricette | `ricette/` | 9 schede |
| Pagina di consultazione e campionario | `index.html` (costruita da `build.py`) | prima versione |

## Come si usa

1. Un'app nuova parte dal guscio e segue le Regole di `linee-guida.md`.
2. Le Buone prassi valgono come scelta predefinita; le deroghe si scrivono nell'handoff dell'app.
3. Il Repertorio, dentro le linee guida, raccoglie le scelte già viste nelle app, da cui prendere spunto.
4. Ogni app dichiara la versione di fabbrica con cui è stata costruita.

## Versioni

Un solo numero vale per tutto il sistema. Il registro è in fondo a `linee-guida.md`.

## La pagina

`index.html` mostra linee guida, Repertorio e campioni in sezioni chiudibili, con ricerca e filtri. Non si modifica a mano: si costruisce dalle fonti.

1. Fonte dei testi: `linee-guida.md`.
2. Fonte dei campioni: `src/campioni.html`. Ogni campione dichiara le sigle a cui appartiene.
3. Fonte delle palette: `dati/palette.json`.
4. Costruzione: `python3 build.py`, senza dipendenze.

## Il guscio

`guscio/` è un'app vuota con la dotazione comune: schermata di avvio, barra con ingranaggio, Impostazioni, icone "i" e Guida, temi chiaro e scuro, avviso di versione nuova, salvataggio con esito dichiarato. Per far nascere un'app nuova si copia la cartella e si seguono i passi di `guscio/LEGGIMI.md`. Le prove si eseguono con `node prove/tutte.mjs`.
