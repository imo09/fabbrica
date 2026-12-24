# Ricetta: temi a ruoli e verifica dei contrasti

**Cosa fa.** Tema chiaro, scuro e automatico (segue il sistema anche ad app aperta), scelto con un controllo a segmenti e applicato prima del primo disegno. I colori sono variabili con ruoli fissi, uguali nei due temi. Una prova misura le coppie ruolo-fondo dichiarate: almeno 4,50 per i testi, almeno 3,00 per segni e contorni dei controlli, zero coppie sotto soglia. Una seconda difesa rifiuta ogni colore scritto fuori dai ruoli (con il cancelletto, con il nome, con `rgb()`) e ogni testo attenuato con la trasparenza; una terza misura i testi sui colori davvero a schermo, in ogni schermata e nei due temi. La scelta del tema vale anche quando l'archivio non c'è o non scrive.

**Serve a.** R6; schede S39, S40, S2, S46, S37; Buone prassi B15, B16; Ambito libero L1.

**Origine.** Variabili a ruoli e scelta a tre da plico 2.6.0 (`src/10-stile.css`); misura da meridian 2.0 (`tools/contrasti.js`: elenco di coppie con soglia) e da nodo 0.4 (`app/test/aspetti.test.js`: la prova legge i valori dal CSS). Semplificato: i valori scuri sono scritti una volta sola (in plico due volte), perché il codice in testa alla pagina traduce "automatico" in chiaro o scuro; un solo tema per tipo, niente caratteri o raggi dentro il tema.

**Dove sta nel guscio.** `src/10-stile.css`: blocchi `:root` e `:root[data-tema="scuro"]`. `src/00-pagina.html`: funzione `applicaTema`. `src/70-impostazioni.js`: segmenti "Tema". Prove: `prove/contrasti.test.mjs` (elenco `COPPIE`, colori fuori dai ruoli, trasparenze), `prove/regole.test.mjs` (nessun colore nel codice), `composta` in `prove/banco.mjs` (misura a schermo).

**Come si usa in un'app nuova.**
1. Cambia i valori nei due blocchi. I nomi dei ruoli restano.
2. Se usi un ruolo su un fondo nuovo (per esempio un testo sopra `--ok`), aggiungi la coppia a `COPPIE` con la sua soglia.
3. Rifai `node prove/tutte.mjs`: la prova elenca ogni coppia con il suo rapporto.
4. L'accento chiaro non regge come testo né come contorno su fondo chiaro: per scrivere e per i bordi dei controlli pieni c'è `--accento-testo`.
5. Ciò che il browser colora di suo va riportato a un ruolo: il segnaposto dei campi usa `--testo-2`, e la prova controlla che la regola ci sia.

**Errori già incontrati.**
- E3 (contrasti sotto soglia scoperti tardi; variabili che rimandano a se stesse): la prova fa parte delle prove dell'app e pretende che ogni ruolo sia un colore scritto per esteso, non un rimando. Caso trovato dalla revisione d'uso: il segnaposto "0,00" prendeva il grigio del browser, 3,34 nel tema scuro, e sfuggiva alla misura perché non era un ruolo.
- E15 (decorazione invisibile in un tema): fuori dai due blocchi non si scrivono colori, quindi ogni elemento cambia con il tema; le prove a schermo girano in chiaro e in scuro.
- Dalla revisione di conformità del guscio: `color: silver`, `rgb(200 205 205)` e `opacity: .35` aggiunti allo stile passavano tutte le prove; con l'archivio negato la scelta del tema non si applicava. Corretti: le tre rotture ora fanno fallire le prove.
- Dal censimento di plico: il pulsante dentro l'avviso scendeva a circa 1,7 nel tema scuro. Qui l'avviso usa il piano `rialzo` e i pulsanti comuni, coppie già misurate.
