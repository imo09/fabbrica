# Ricetta: barra, Impostazioni e schermate basse

**Cosa fa.** Barra fissa in alto: nome dell'app a sinistra, ingranaggio vero a destra, unico accesso alle Impostazioni. Nelle altre schermate il nome lascia il posto a "Indietro" e al titolo, e l'ingranaggio non c'è perché non porterebbe altrove. Le Impostazioni sono sezioni chiudibili con il riassunto nella testata (Aspetto e Aiuto aperte in partenza: il tema è a due tocchi), scelte a segmenti, e in fondo nome, versione e firma. La schermata di esempio mostra gli accorgimenti per restare bassi: risposta in alto e dettaglio sotto, azione principale subito dopo e raggiungibile senza scorrere, scelte su una riga, primi elementi e "Altri N" (che si riaccorcia con "Mostra meno"), colonna larga al massimo 672 px. Le finestre di scelta si chiudono anche con Indietro e toccando il velo.

**Serve a.** R3, R8, R2, R7; schede S20, S37, S19, S17, S26, S35; Buone prassi B5, B6, B9, B10, B19.

**Origine.** plico 2.6.0: barra con nome e ingranaggio (`src/50-libreria.js`), sezioni delle Impostazioni con riassunto in testata e segmenti (`src/70-impostazioni.js`), percorsi dopo il # (`src/90-avvio.js`). "Altri N" e frase-risposta da sestante 1.9.0 e nodo 0.4. Semplificato: niente barra in basso né pannello laterale, niente fogli; le sezioni sono l'elemento `details` del browser. Corretto: in plico l'icona chiamata ingranaggio disegna due cursori, qui è una ruota a otto denti.

**Dove sta nel guscio.** `src/00-pagina.html`: blocco `.testata`. `src/50-interfaccia.js`: `ICONE.ingranaggio`, `sezione`, `segmenti`, `interruttore`, `campo`, `finestra`. `src/70-impostazioni.js`: `vistaImpostazioni`. `src/60-esempio.js`: `vistaEsempio`. `src/90-avvio.js`: `VISTE`, `disegna` (con `bozze`), `rotta`, `indietro`. Prove: `prove/schermo.test.mjs` per barra e Impostazioni, `prove/esempio-schermo.test.mjs` per la schermata di esempio; in ogni schermata `composta` controlla scorrimento laterale a 320, 360, 390 e 1280 px, bersagli di almeno 44 px, contrasto dei testi e didascalie fisse.

**Come si usa in un'app nuova.**
1. Una schermata nuova: una funzione che restituisce gli elementi, più una riga in `VISTE`. Si raggiunge con un collegamento a `#nome`. Le Impostazioni non conoscono la forma dei dati: chiedono a `riassuntoDati`, `unisciDati` e `novitaUnione` (LEGGIMI, "Il patto sui dati").
2. Una preferenza nuova: una riga in `PREFERENZE` (`30-archivio.js`) e un `campo` con `segmenti` o `interruttore` in `vistaImpostazioni`, che chiama `imposta('nome', valore)`.
3. Non aggiungere altre strade verso le Impostazioni: la prova conta i collegamenti e ne vuole uno.
4. Una sezione che contiene dati o scelte ha un riassunto che si legge da chiusa e che sta nella riga a 320 px. Una sezione che è solo un'azione ("Aggiungi una voce") e le voci della Guida non ne hanno.
5. I campi di un modulo hanno un `id`: `disegna` conserva ciò che ci si sta scrivendo, anche passando da un'altra schermata. Dopo l'uso il modulo si svuota con `reset()`.
6. L'errore di un modulo si scrive accanto al campo, lo nomina e ci porta il fuoco (vedi `aggiungiVoce`).
7. Una scelta da fare in una finestra: `finestra('Titolo', contenuto...)`.

**Errori già incontrati.**
- E2 (il tasto Indietro esce dall'app o agisce a sorpresa): ogni schermata è un passo di cronologia, quindi il tasto del telefono torna di un passo; "Indietro" in barra sa quanti passi ha dietro e, se non ne ha, porta alla schermata principale. Una finestra aperta tiene un passo suo: Indietro chiude lei e lascia la schermata dov'era.
- E9 (troppo scorrimento, titoli schiacciati): sezioni chiuse con riassunto, scelte su una riga, elenco corto.
- E5 (ridisegno che fa perdere ciò che si scriveva): `disegna` conserva il testo dei campi e rimette il fuoco sul controllo che lo aveva; non è legato alla misura della finestra. Nella prima stesura il testo si perdeva a ogni ridisegno: lo ha trovato la revisione d'uso, ora c'è una prova.

**Non compreso.** Tasto Indietro a più livelli per fogli e menu impilati (S33: qui c'è un solo livello, la finestra) e telefono girato (E6, S24): il guscio non ha fogli né viste che dipendono dalla larghezza. Segmenti di pari larghezza: a 320 px "Automatico" non sta in un terzo della riga.
