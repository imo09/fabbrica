# Ricetta: avviso in basso, unico

**Cosa fa.** Un solo modo di dire le cose brevi: un avviso in basso, sempre su una riga (il testo lungo si tronca), con dentro l'eventuale azione ("Annulla", "Aggiorna"). Dura 3 secondi, 6 se ha un'azione. Al massimo due insieme: quando ne arriva un altro esce la notizia più vecchia. Un avviso con un'azione non viene mai spinto fuori dagli altri: resta per tutto il suo tempo. Da tastiera il primo Tab porta sulla sua azione e un altro Tab riporta dove si era. Per ciò che non deve sparire da solo c'è la striscia fissa sotto la barra, una alla volta, con una frase corta e la sua "i".

**Serve a.** Schede S32, S30; Buone prassi B21; R9 e R10 lo usano.

**Origine.** plico 2.6.0 (`src/25-interfaccia.js`, funzioni `avviso` e `striscia`). Stessa idea in folio 9.3.2, teca 1.6 e meridian 2.0. Semplificato: niente pausa al passaggio del puntatore; la durata si dà in secondi. Cambiato: plico tiene un avviso solo, qui due; quelli con un'azione non vengono spinti fuori; il pulsante dentro l'avviso è senza cornice.

**Dove sta nel guscio.** `src/50-interfaccia.js`: `avviso`, `striscia`, `togliStriscia`. `src/00-pagina.html`: `#avvisi` e `#striscia`. `src/10-stile.css`: sezioni "avviso in basso" e "striscia fissa". Prove: `prove/schermo.test.mjs` per il componente, `prove/esempio-schermo.test.mjs` per l'uso con le eliminazioni.

**Come si usa in un'app nuova.**
1. Notizia breve: `avviso('Copiato')`.
2. Azione che si può annullare: `avviso('Eliminata: Pane', { azione: { testo: 'Annulla', fai: rimetti } })`, al posto della finestra di conferma.
3. Azioni dello stesso tipo ravvicinate: un solo avviso che le riprende tutte. Chi chiama tiene l'avviso precedente e lo toglie prima di mostrare il nuovo, come fa `eliminaVoce` in `src/60-esempio.js` ("Eliminate 3 voci").
4. Durata diversa: `avviso(testo, { durata: 10, azione })`.
5. Testi corti: a 320 px, accanto a un pulsante, stanno circa 20 caratteri.
6. Guasto che riguarda i dati: `striscia(testo, [{ testo, fai }], info('chiave'))`. Non usarla per le notizie.
7. Mai `alert` o `confirm` del browser.

**Errori già incontrati.**
- E7 (avvisi impilati che coprono testo e pulsanti, folio 9.0 e meridian): una riga per avviso, posizione fissa in basso, le notizie non si accumulano; la pagina fa spazio in fondo solo finché c'è un avviso.
- "Annulla" perso con eliminazioni ravvicinate (revisione d'uso del guscio): il terzo avviso spingeva fuori il primo dopo meno di un secondo. Ora un avviso con un'azione resta per tutto il suo tempo, e le eliminazioni di fila stanno in un avviso solo. Per questo, e solo in questo caso, gli avvisi possono essere più di due.
- Messaggio di errore che copre il campo da correggere (stessa revisione): gli errori di un modulo non passano dall'avviso, si scrivono accanto al campo.
- E3, per la parte vista in plico (pulsante dell'avviso poco leggibile nel tema scuro): l'avviso sta sul piano `rialzo` con i pulsanti comuni, coppie misurate dalla prova dei contrasti.
