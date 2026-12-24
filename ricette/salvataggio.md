# Ricetta: salvataggio con esito dichiarato

**Cosa fa.** Ogni salvataggio risponde vero o falso. Se fallisce compare una striscia fissa sotto la barra, bassa: una frase ("Non salvato: esporta una copia."), i pulsanti "Esporta" e "Riprova" e la "i" che spiega il resto. Ogni pulsante dà il suo esito con un avviso. Se all'avvio i dati salvati non si leggono, l'app non riparte vuota: li lascia dove sono, ne mette una copia da parte se c'è spazio, dice che cosa è successo davvero e offre di scaricarli o di ricominciare. "Ricomincia" scrive sopra i dati vecchi solo se una copia esiste (messa da parte o scaricata in quel momento), altrimenti chiede un sì esplicito. Dati scritti da una versione più nuova vengono riconosciuti e non toccati. Chiede al browser l'archiviazione protetta, senza mostrarne l'esito (lo spiega la Guida). Comprende la copia di sicurezza in un file .json e l'importazione con Unisci o Sostituisci: prima di ogni importazione l'app esporta da sola una copia dei dati di adesso, e "Annulla" vale finché i dati non cambiano ancora. Con due schede aperte nessuna modifica si perde in silenzio.

**Serve a.** R10; schede S51, S53, S49, S48, S52; Buone prassi B21, B22, B24; Principi P9, P10.

**Origine.** folio 9.3.2 (`index.html` righe 3251-3345: se la lettura fallisce i salvataggi si fermano; avviso con "Esporta"); plico 2.6.0 (striscia fissa con "Salva una copia" e "Riprova", richiesta di archiviazione protetta, unione dove vince la modifica più recente in `src/37-unione.js`); lare 1.1 ("Ultimo salvataggio alle..."). Semplificato: localStorage al posto di IndexedDB, un solo blocco di dati; unione senza lapidi; anteprima a conteggi.

**Dove sta nel guscio.** `src/30-archivio.js`: `leggiArchivio`, `salvaArchivio`, `sbloccaArchivio`, `datiDaParte`, `pacchetto`, `apriPacchetto`, `unisci`, e la parte "forma dei dati" (`controlla`, `datiNuovi`, `riassuntoDati`, `unisciDati`, `novitaUnione`). `src/55-stato.js`: `salva`, `nonSalvato`, `modifiche`, ascolto delle altre schede, `chiediProtezione`. `src/90-avvio.js`: `recupero`. `src/70-impostazioni.js`: `esporta`, `importa`, `applicaImportazione`. Prove: `prove/motore.test.mjs` e `prove/schermo.test.mjs` (archivio pieno, dati rotti, archivio negato, simulati).

**Come si usa in un'app nuova.**
1. Adatta la parte "forma dei dati" di `30-archivio.js`: sei cose, descritte nel LEGGIMI alla voce "Il patto sui dati". `controlla` lancia un errore quando i dati non hanno la forma che l'app sa usare (è ciò che fa scattare il recupero) e conserva i campi che non conosce, invece di buttarli al primo salvataggio.
2. Dopo ogni modifica chiama `salva()`. Non serve altro: la striscia compare e scompare da sola.
3. Una parola per ogni gesto: "Esporta" per la copia di sicurezza, "Scarica i dati" per i dati grezzi messi da parte.
4. Quando cambia la forma dei dati, alza `SCHEMA` e converti i dati vecchi dentro `controlla`.
5. Per passare a IndexedDB si riscrivono solo `leggiArchivio` e `salvaArchivio` (diventano asincrone), tenendo esiti e nomi.

**Errori già incontrati.**
- E11 (importazione che sostituiva tutto in un colpo): scelta fra Unisci e Sostituisci, conteggio prima di decidere (con singolari e plurali giusti, senza le quantità a zero; "Unisci" non viene offerto se non cambierebbe nulla), copia esportata prima di sostituire, "Annulla" nell'avviso.
- E12 (due finestre che scrivono sullo stesso archivio): quando un'altra scheda salva, questa rilegge e ridisegna. Non è un blocco: resta valido l'ultimo salvataggio. Tre casi coperti da prove: una scheda che non riesce a salvare unisce le sue modifiche a quelle dell'altra invece di perderle; l'"Annulla" di un'importazione non cancella ciò che l'altra scheda ha aggiunto nel frattempo; due schede sulla schermata di recupero non si sovrascrivono.
- E10 (decimali persi): gli importi si arrotondano a due decimali quando nascono (`arrotonda`).

- Dalla revisione d'uso del guscio: la striscia occupava un terzo dello schermo piccolo; "Esporta" e "Riprova" non davano riscontro. Corretti, con prove.

- Dalla revisione di conformità del guscio: con dati illeggibili oltre metà dello spazio dell'archivio la copia da parte non si poteva scrivere, l'app diceva di averla fatta e "Ricomincia" cancellava l'originale; "Unisci" sovrascriveva senza copia; due "Annulla" di fila lasciavano una voce doppia con lo stesso id. Corretti, con prove (anche con l'archivio vero pieno a tre milioni e mezzo di caratteri).

**Limiti.** Una sola copia messa da parte: un secondo incidente sostituisce la prima. "Unisci" non conosce le eliminazioni. Se il browser impedisce lo scaricamento della copia prima di importare, l'app non può saperlo. Niente promemoria di backup (deroga a B23, scritta nel LEGGIMI): l'app non ricorda quando è stata fatta l'ultima copia.
