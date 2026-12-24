# Ricetta: avviso di versione nuova

**Cosa fa.** Il service worker fa partire l'app senza rete. Quando è pubblicata una versione nuova, l'app aperta mostra in basso "Nuova versione pronta" con il pulsante "Aggiorna": salva, ricarica sulla versione nuova e lo conferma ("Aggiornata alla versione..."). L'avviso dura 10 secondi e poi si toglie da solo: per rimandare non serve fare nulla. Finché la versione nuova aspetta, in fondo alle Impostazioni resta il pulsante "Aggiorna alla versione nuova". Controlla all'apertura e ogni volta che torna in primo piano. Se escono due versioni di fila l'avviso resta uno e "Aggiorna" porta all'ultima. Se tutto viene ignorato, la versione nuova entra alla prossima apertura.

**Serve a.** R9; schede S62, S63; Buone prassi B29.

**Origine.** plico 2.6.0 (`src/90-avvio.js`, funzione `servizio`; `src/servizio/sw.js`): versione nuova in attesa, messaggio "aggiorna", controllo al ritorno in primo piano. hora 1.9 (`sorgenti/src/parts/08-app.jsx` righe 286-301) usa un file di versione interrogato a intervalli: non ripreso, il service worker basta. Da nodo 0.4 il ricaricamento di tutte le schede al cambio di comando, da meridian 2.0 l'impronta del contenuto. Semplificato: niente file in arrivo né memoria a richiesta; un solo elenco di file da tenere.

**Dove sta nel guscio.** `src/80-aggiornamento.js`: `servizio`, `aggiorna`. `src/70-impostazioni.js`: pulsante nel piede. `src/servizio/sw.js`. `build.mjs`: impronta nel nome della memoria. Prova: `prove/schermo.test.mjs`, con una pubblicazione vera (cambio di versione e nuova build) e una a numero invariato.

**Come si usa in un'app nuova.**
1. Se l'app ha altri file da tenere senza rete, aggiungili all'elenco `FILE` in `src/servizio/sw.js`.
2. Se una modifica può restare non salvata, fai in modo che `salva()` la raccolga: "Aggiorna" la chiama prima di ricaricare e, se fallisce, non ricarica. Il testo scritto nei campi con un `id` torna al suo posto dopo la ricarica (`ricarica` in `src/90-avvio.js`).
3. Non rendere automatico l'aggiornamento: la pagina in uso e la sua memoria devono restare della stessa versione finché chi usa l'app non sceglie.

**Errori già incontrati.**
- E1 (dopo una pubblicazione si vede la versione vecchia, meridian 2.0 e nodo 0.2): tre difese. Il file del service worker si chiede sempre alla rete (`updateViaCache: 'none'`); i file entrano in memoria saltando la copia del browser (`cache: 'reload'`); l'impronta fa cambiare `sw.js` anche se il numero di versione è rimasto uguale. La prova serve i file con una scadenza di dieci minuti, come un servizio di pagine statiche, e pretende la pagina nuova.
- Ricarica a sorpresa alla prima apertura: il primo passaggio di comando non ricarica.
- Dalla revisione di conformità del guscio: "Aggiorna" in una scheda ricaricava le altre senza salvare (ora una scheda con modifiche che non riesce a salvare non si ricarica e tiene la sua striscia); con due versioni pubblicate di seguito il primo "Aggiorna" non faceva nulla; la prova passava anche togliendo il controllo al ritorno in primo piano (ora verifica che senza quel ritorno non succeda nulla).
- Dalla revisione d'uso del guscio: l'avviso restava a schermo finché non si aggiornava, copriva il contenuto e toglieva posto agli altri avvisi. Ora è a tempo, e l'aggiornamento resta raggiungibile dalle Impostazioni.
