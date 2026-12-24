# Ricetta: versione da un'unica fonte

**Cosa fa.** Nome e versione dell'app si scrivono a mano in un solo file, `versione.json`. La build li porta ovunque servono: titolo della pagina, schermata di avvio, fondo delle Impostazioni, manifest, nome della memoria del service worker, file di copia di sicurezza. Nel service worker entra anche un'impronta del contenuto, così il file cambia a ogni pubblicazione.

**Serve a.** R11, R2; schede S6, S67, S63, S64; Buone prassi B27, B28.

**Origine.** plico 2.6.0 (`src/versione.json`, `build.mjs`): moduli numerati, caratteri in base64, segnaposto `{{VERSIONE}}` nella pagina e nel service worker. L'impronta del contenuto viene da meridian 2.0 (`tools/build.py`). Semplificato: i file si uniscono così come sono, senza trasformare il codice (plico riscrive `import` ed `export` e toglie i commenti); tolta la chiave Dropbox; aggiunti nome e descrizione, il manifest e le impronte per la regola CSP.

**Dove sta nel guscio.** `versione.json`; `build.mjs` (funzione `metti` per i segnaposto, `impronte` per la CSP); segnaposto in `src/00-pagina.html`, `src/70-impostazioni.js` (piede), `src/30-archivio.js` (`pacchetto`), `src/servizio/sw.js`, `src/servizio/manifest.webmanifest`. Prova: `prove/regole.test.mjs`.

**Come si usa in un'app nuova.**
1. Cambia `versione.json` e rifai la build: nient'altro.
2. Dove serve il nome o il numero, scrivi `{{NOME}}` o `{{VERSIONE}}` in un file di `src/`.
3. A ogni pubblicazione il numero sale. Se lo dimentichi, l'impronta fa comunque arrivare la versione nuova.

**Errori già incontrati.**
- E1 (dopo una pubblicazione si vede la versione vecchia): la memoria del service worker si chiama nome-versione-impronta, quindi `sw.js` cambia a ogni build diversa, anche a parità di numero.
- Versione assente o diversa fra splash e Impostazioni (dal censimento: nello splash c'è solo in nembo, hora, meridian e plico): qui i due punti ricevono lo stesso segnaposto, e la prova cerca il numero scritto a mano fuori da `versione.json`.
