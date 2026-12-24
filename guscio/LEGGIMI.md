# guscio

Il punto di partenza di ogni app **nautargo**: un'app web vuota ma già completa della dotazione minima (le Regole da R1 a R11 delle linee guida di fabbrica). Si copia una volta, alla nascita dell'app, e da lì in poi appartiene all'app: non resta legata a fabbrica.

Il contenuto è volutamente finto: una sola schermata "Esempio", con una piccola lista di voci, che mostra i componenti e va sostituita.

## Far nascere un'app nuova

1. **Copia** tutta questa cartella in una repo nuova, con il nome dell'app.
2. **Dai il nome**: apri `versione.json` e scrivi nome (una parola minuscola), versione (tre numeri separati da punti) e descrizione. È l'unico punto in cui nome e versione si scrivono a mano.
3. **Costruisci**: `node build.mjs`. Nascono `index.html`, `sw.js` e `manifest.webmanifest`. Serve Node 20.11 o più recente, nient'altro.
4. **Guarda**: dalla cartella, `python3 -m http.server 8000`, poi apri `http://localhost:8000`. Aprendo il file con un doppio clic l'app si vede ma non funziona senza rete.
5. **Prova subito**: `node prove/tutte.mjs`. Con il solo nome cambiato devono passare tutte.
6. **Sostituisci l'esempio** con l'app vera. Sono sei pezzi, e vanno cambiati insieme:
   1. `src/25-motore.js`: le regole dell'app, senza pagina (qui: le voci di esempio).
   2. `src/30-archivio.js`, solo la parte "forma dei dati": `PREFERENZE`, `controlla`, `datiNuovi`, `riassuntoDati`, `unisciDati`, `novitaUnione`. Il resto dell'app conosce i dati solo attraverso queste funzioni (vedi "Il patto sui dati").
   3. `src/60-esempio.js`: le schermate. Una schermata è una funzione che restituisce gli elementi da mostrare. Il file si può rinominare.
   4. `src/90-avvio.js`, elenco `VISTE`: una riga per ogni schermata.
   5. `src/40-aiuto.js`: le prime tre voci sono dell'esempio e si tolgono; le altre si tengono, adattando le parole (per esempio "voci").
   6. `prove/esempio-motore.test.mjs` e `prove/esempio-schermo.test.mjs`: sono le prove dell'esempio. Si tolgono e al loro posto si scrivono le prove dell'app, prendendole a modello.
7. **Riprova**: `node prove/tutte.mjs`. Le prove della dotazione comune (`motore`, `contrasti`, `regole`, `schermo`) devono passare senza essere toccate: se una fallisce dopo la sostituzione, è l'app nuova che ha rotto la dotazione oppure non rispetta il patto sui dati.
8. **Cambia il marchio**: il cerchio nella schermata di avvio (`src/00-pagina.html`, in fondo) e i file in `icone/`. Le icone .png si rifanno dai due .svg, per esempio con `rsvg-convert -w 512 -h 512 icona.svg -o icona-512.png` (192 e 512 da `icona.svg`, 512 da `icona-maschera.svg`, che è a tutto campo).
9. **Cambia i colori**, se vuoi: i due blocchi dei temi in cima a `src/10-stile.css`. Il fondo chiaro va riportato anche in `src/00-pagina.html` (riga `theme-color`) e in `src/servizio/manifest.webmanifest`: una prova controlla che coincidano. Se usi un ruolo su un fondo nuovo, aggiungi la coppia in `prove/contrasti.test.mjs`.
10. **Pubblica** i file `index.html`, `sw.js`, `manifest.webmanifest` e la cartella `icone/`. A ogni pubblicazione: cambia la versione in `versione.json`, rifai la build, rifai le prove.
11. **Scrivi nell'handoff** la versione di fabbrica da cui l'app è partita e spunta le Regole da R1 a R11.

## Il patto sui dati

Impostazioni, copia di sicurezza, importazione e schede aperte insieme non sanno come sono fatti i dati dell'app. Chiedono a sei cose, tutte nella parte "forma dei dati" di `src/30-archivio.js`:

| Nome | Cosa deve fare |
|---|---|
| `PREFERENZE` | per ogni preferenza i valori ammessi, il primo è il predefinito. `tema`, `avvio` e `aiuti` sono della dotazione e restano |
| `controlla(dati)` | restituisce i dati completi; lancia un errore se non può usarli; conserva i campi che non conosce; mette le preferenze in `dati.imp` |
| `datiNuovi(conEsempi)` | i dati della prima apertura; con `false`, senza contenuti di esempio (serve a chi ricomincia) |
| `riassuntoDati(dati)` | poche parole che dicono quanto c'è dentro, al massimo 24 caratteri: "8 voci" |
| `unisciDati(miei, altri)` | i due insieme, senza perdere nulla; le preferenze restano le mie |
| `novitaUnione(miei, altri)` | che cosa porterebbe l'unione, a parole; testo vuoto se non porta nulla. Le preferenze diverse non contano |

La prova "le funzioni che descrivono i dati rispettano il loro patto" in `prove/motore.test.mjs` le controlla tutte.

## Cosa c'è dentro

| File | Cosa contiene | Si tiene o si sostituisce |
|---|---|---|
| `versione.json` | nome, versione, descrizione | si riscrive |
| `build.mjs` | unisce i sorgenti e sostituisce i segnaposto | si tiene |
| `src/00-pagina.html` | scheletro, barra, schermata di avvio, codice che gira prima del primo disegno | si tiene, cambia il marchio |
| `src/10-stile.css` | caratteri, temi a ruoli, componenti | si tiene, cambia la palette |
| `src/20-formati.js` | numeri, importi, plurali, ora in formato italiano | si tiene |
| `src/25-motore.js` | regole dell'esempio | si sostituisce |
| `src/30-archivio.js` | lettura e scrittura con esito, copia di sicurezza, unione | si tiene, cambia la forma dei dati |
| `src/40-aiuto.js` | unica fonte di testo per "i" e Guida | si tiene, cambiano i testi |
| `src/50-interfaccia.js` | avviso, striscia, "i", segmenti, interruttore, sezione, finestra | si tiene |
| `src/55-stato.js` | dati in memoria, salvataggio, preferenze, schede aperte insieme | si tiene |
| `src/60-esempio.js` | schermata di esempio | si sostituisce |
| `src/70-impostazioni.js` | Impostazioni, Guida, esporta e importa | si tiene, si aggiungono le voci dell'app |
| `src/80-aggiornamento.js` | service worker e avviso di versione nuova | si tiene |
| `src/90-avvio.js` | percorsi, disegno, recupero, partenza | si tiene, cambia l'elenco delle schermate |
| `src/servizio/` | service worker e manifest, copiati dalla build | si tengono |
| `font/` | caratteri, licenza OFL | si tengono |
| `icone/` | icone dell'app | si sostituiscono |
| `prove/` | prove automatiche | quelle della dotazione si tengono, quelle dell'esempio si sostituiscono |

## Come è scritto

1. JavaScript semplice, senza librerie. I file di `src/` sono script comuni: la build li mette in fila, in ordine di numero, in un'unica pagina. Un file può usare ciò che è definito in qualsiasi altro file; i numeri servono a leggerli nell'ordine giusto, dal motore all'avvio.
2. Dopo ogni modifica ai dati si chiamano `salva()` e `disegna()`: la prima scrive e dichiara l'esito, la seconda ricostruisce la schermata. Ciò che si sta scrivendo in un campo non si perde, purché il campo abbia un `id`.
3. I segnaposto `{{NOME}}`, `{{VERSIONE}}`, `{{DESCRIZIONE}}` si possono usare in qualsiasi file di `src/`: li sostituisce la build.
4. Ogni colore è una variabile a ruolo (`--testo`, `--carta`, `--accento`): nel codice e nello stile non si scrivono colori a mano, nemmeno con il nome o con `rgb()`, e non si attenua un testo con la trasparenza. Una prova lo controlla.
5. Le notizie brevi passano da `avviso()`, i guasti che riguardano i dati da `striscia()`, le scelte da `finestra()`, gli errori di un modulo si scrivono accanto al campo. Un avviso con un'azione ("Annulla") resta sempre per tutto il suo tempo.
6. Accanto ai controlli stanno solo etichette, pulsanti e collegamenti: niente didascalie fisse, la spiegazione va nella "i". Una prova lo controlla su ogni schermata.
7. Nessuna risorsa arriva dalla rete. La pagina dichiara una regola di sicurezza (CSP) che lascia eseguire solo il codice messo dalla build. Se l'app deve chiamare un servizio esterno, l'indirizzo va aggiunto a quella regola in `src/00-pagina.html` con la voce `connect-src`.

## Prove

`node prove/tutte.mjs` rifà la build ed esegue tutti i file `prove/*.test.mjs`: prima quelli senza browser, poi quelli a schermo.

| File | Di chi è | Cosa controlla |
|---|---|---|
| `motore.test.mjs` | dotazione | formati, archivio (salva, leggi, dati illeggibili, copia da parte che non riesce, versione più nuova, archivio negato), copia di sicurezza, patto sui dati, ogni "i" ha la sua voce |
| `contrasti.test.mjs` | dotazione | le coppie colore-fondo dichiarate, nei due temi: 4,50 per i testi, 3,00 per segni e contorni; nessun colore scritto fuori dai ruoli |
| `regole.test.mjs` | dotazione | lineette e punto mediano, nome dello studio, versione in un solo punto, niente dalla rete |
| `schermo.test.mjs` | dotazione | in un browser vero, a 320, 360, 390 e 1280 px, in chiaro e scuro: avvio, barra, Impostazioni, "i" e Guida, temi, avvisi, salvataggio, copia di sicurezza, due schede, dati illeggibili, senza rete, versione nuova |
| `esempio-motore.test.mjs` | esempio | voci, ordine, somma, unione delle voci |
| `esempio-schermo.test.mjs` | esempio | la schermata di esempio: modulo, bozze, elenco, eliminazioni e Annulla, stato vuoto, Unisci, due schede |
| `banco.mjs`, `carica.mjs` | dotazione | aiuti comuni delle prove, da usare anche nelle prove dell'app |

In ogni schermata che apre, una prova a schermo chiama `composta(p, 'nome')`: nessuno scorrimento laterale, bersagli di almeno 44 px, testi con contrasto di almeno 4,50 misurato sui colori davvero a schermo, nessuna didascalia fissa. Va chiamata anche nelle prove delle schermate nuove.

Le prove a schermo usano Playwright e un browser Chrome o Chromium, che non fanno parte dell'app. Se non sono fra i pacchetti del progetto si indicano così: `PLAYWRIGHT=/percorso/playwright/index.mjs CHROME=/percorso/chrome node prove/tutte.mjs`. Senza Playwright le prove a schermo falliscono dicendolo: non vengono saltate in silenzio. `node prove/tutte.mjs --veloci` esegue solo le prove senza browser.

## Limiti dichiarati

1. L'archivio è `localStorage`: va bene per pochi dati di testo (fino a un paio di megabyte). Un'app con molti dati, immagini o file passa a IndexedDB, tenendo le stesse funzioni di `src/30-archivio.js`. Oltre metà dello spazio dell'archivio, dati illeggibili non si possono mettere da parte: l'app lo dice e chiede di scaricarli prima di ricominciare.
2. "Unisci" non conosce le eliminazioni: una voce eliminata qui torna se è nel file importato.
3. "Annulla" dopo più eliminazioni di fila le riprende tutte insieme, non una alla volta. Non c'è un Cestino: passati i 6 secondi dell'avviso la voce non si recupera (deroga a B21 per la parte "si recuperano dopo").
4. "Annulla" dopo un'importazione vale finché i dati non cambiano ancora; dopo, si torna indietro importando la copia che l'app esporta da sola prima di ogni importazione. Se il browser impedisce lo scaricamento di quella copia l'app non può saperlo.
5. Due schede aperte: vale l'ultimo salvataggio. Una scheda che non riesce a salvare tiene le sue modifiche e le unisce a quelle dell'altra; per le preferenze restano le sue.
6. Niente promemoria di backup (deroga a B23): l'app non ricorda quando è stata fatta l'ultima copia e non avvisa se è vecchia. Va aggiunto dalle app che tengono dati difficili da ricostruire.
7. Le cifre dentro una frase restano nel carattere del testo; Space Mono è usato per la cifra della risposta, per le colonne di importi e per la versione.
8. La prova fisica su telefono (tocchi, tastiera, installazione) non è automatica: va fatta a mano alla prima versione di ogni app.
9. Le ricette, cioè le schede che spiegano da dove viene ogni pezzo e quali errori evita, stanno in fabbrica, nella cartella `ricette/`.
