# fabbrica - linee guida nautargo

Versione 0.5 - 24/12/2026. fabbrica è il sistema con cui nascono le app nautargo. Questo documento ne è la base: logica di funzionamento, principi, regole, buone prassi, repertorio delle scelte osservate nelle app, metodo di lavoro, mappa del sistema.

Fonte: repo `fabbrica`, file `linee-guida.md`. Nel progetto di lavoro ne esiste una copia con lo stesso numero di versione.

Legenda degli stati: **[deciso]** confermato. **[proposto]** testo o livello da confermare. **[aperto]** non deciso.

---

## A. Come funziona

1. **Scopo**: far nascere ogni app nuova già con la dotazione comune e con lo stesso carattere, senza ridecidere ogni volta ciò che è già stato deciso.
2. **Cinque strati**:

| Strato | Sigla | Cos'è | Quanto vincola | Come cambia |
|---|---|---|---|---|
| Principi | P | il perché: poche idee stabili | sempre, senza deroghe | di rado, con una versione maggiore |
| Regole | R | il cosa: comportamenti verificabili, la dotazione minima | sempre nelle app nuove, si spuntano a ogni versione | con una nuova versione delle linee guida |
| Buone prassi | B | la scelta predefinita | si seguono salvo motivo, la deroga si scrive nell'handoff | salgono a Regola o tornano nel Repertorio |
| Ambito libero | L | ciò che ogni app decide da sé | vincolano solo i confini dichiarati | quando si sposta un confine |
| Repertorio | S | scelte osservate nelle app, di concetto o di dettaglio | nessun vincolo, si consulta | cresce a ogni handoff |

3. **Analogia**: i Principi sono la costituzione, le Regole le leggi, le Buone prassi le consuetudini, l'Ambito libero le materie lasciate alla singola app, il Repertorio l'archivio dei precedenti.
4. **Catena**: ogni Regola e ogni Buona prassi cita il Principio che serve. Una scelta che non si aggancia a nessun Principio è una preferenza: resta nel Repertorio.
5. **Ciclo di vita di una scelta**: nasce in un'app, entra nel Repertorio come scheda, diventa candidata a Buona prassi quando ricorre in almeno due app mature, diventa Regola quando è verificabile e vale per ogni tipo di app. Il percorso vale anche all'indietro: una Regola che non regge più torna Buona prassi o scheda.
6. **Passaggi di livello**: sono sempre decisioni esplicite, mai automatiche. Il censimento e gli handoff propongono, non promuovono.
7. **Comportamenti, non codice**: le linee guida dicono cosa fa l'app ("la versione compare nello splash"), non come è scritta. Linguaggio e tecnica si scelgono in coerenza con ciò che si realizza. Il guscio di partenza è un esempio pronto, non un vincolo.
8. **Sigle fisse**: ogni voce ha una sigla (P4, R2, B17, S31) che non cambia quando il documento cresce. Una voce eliminata lascia la sigla vuota, non si rinumera.
9. **Uso per un'app nuova**: si parte dal guscio; le Regole si applicano tutte; le Buone prassi valgono come scelta predefinita; per l'Ambito libero si decide e si dichiara nell'handoff; il Repertorio si consulta per prendere spunti.
10. **App esistenti** [deciso]: per ora le linee guida valgono per le app nuove. Le app esistenti non hanno obbligo di adeguamento.
11. **Aggiornamento**: ogni handoff chiude con la sezione "Scelte orizzontali", cioè le scelte nuove di quella versione che potrebbero servire ad altre app. Da lì entrano nel Repertorio.
12. **Skill collegata**: la skill è l'estratto operativo di questo documento (Regole come lista di controllo, guscio di partenza, verifica dei contrasti) e rimanda qui. Non contiene nulla che non sia scritto qui.
13. **Versioni**: numerate, con registro in fondo. Ogni handoff dichiara la versione delle linee guida seguita.
30. **"Predefinito" dentro una Regola**: quando una Regola indica una scelta predefinita, la deroga è ammessa solo con il motivo scritto nell'handoff.

## B. Principi (P)

- **P1 - Calma**: tono, colori e movimento non chiedono attenzione.
- **P2 - Un'app, un problema**: ogni app ha un solo scopo e confini espliciti con le altre.
- **P3 - Sottrarre prima di aggiungere**: si preferisce togliere complessità piuttosto che aggiungere funzioni.
- **P4 - Semplicità a vista**: grafiche semplici, minimali, colori tenui, funzioni immediate e intuitive.
- **P5 - Spiegare a richiesta**: poche parole a schermo; chi vuole capire trova la spiegazione a un tocco, senza appesantire chi non la cerca.
- **P6 - I dati sono di chi usa l'app**: restano sul dispositivo, nessun server nautargo, nessun account dove non è indispensabile.
- **P7 - Mai inventare**: dove manca un dato si dice; stime e ricostruzioni sono dichiarate come tali.
- **P8 - Fonti a vista**: dati, procedure e numeri portano la loro fonte.
- **P9 - Tutto reversibile**: ogni eliminazione e ogni importazione si può annullare o recuperare.
- **P10 - Mai perdite silenziose**: se qualcosa non si salva o non parte, l'app lo dice e offre una scelta.
- **P11 - Limiti detti chiari**: ciò che l'app non può fare è scritto, con il rimedio accanto.
- **P12 - Aria di famiglia**: le app si riconoscono come parenti anche quando fanno cose lontane.
- **P13 - Meno codice**: a parità di risultato vince la soluzione con meno codice e meno complessità.
- **P14 - Italiano di partenza**: i concetti nascono in italiano, con parole comuni; le altre lingue arrivano quando i testi sono stabili.
- **P15 - Premium con nome**: freemium con funzioni premium nominate e separate, mai funzioni a metà nel piano gratuito.

## C. Regole (R) - dotazione minima

Ogni Regola ha un enunciato, il Principio che serve e il modo di verificarla. Tutte [deciso].

- **R1 - Splash** (P12, P1): all'avvio compare una schermata breve con marchio e nome dell'app. Predefinita "a tempo": breve, saltabile con un tocco, assente con "riduci movimento" attivo e alla ricarica nella stessa sessione. Nelle Impostazioni c'è sempre la scelta fra a tempo, a tocco (resta finché non si entra) e spenta. Verifica: le tre scelte esistono e funzionano; spenta, l'app si apre direttamente.
- **R2 - Versione a vista** (P12, P11): il numero di versione compare nello splash e nelle Impostazioni. Verifica: i due numeri ci sono e coincidono.
- **R3 - Ingranaggio** (P12, P4): le Impostazioni si aprono da un'icona a ingranaggio vero (non cursori), in barra. Scelta predefinita. Verifica: l'icona è un ingranaggio e nessun'altra icona porta alle Impostazioni.
- **R4 - Icona "i"** (P5): ciò che richiede spiegazione ha accanto una piccola icona di informazioni, che apre un riquadro con titolo breve, una o due frasi e il rimando "Approfondisci" al punto giusto della Guida. Nelle app con valori calcolati il riquadro legge anche il valore mostrato. Verifica: nessuna didascalia fissa a schermo; ogni riquadro ha titolo, testo breve e rimando.
- **R5 - Guida** (P5): l'app contiene una Guida che spiega per esteso ciò che i riquadri "i" riassumono. Verifica: ogni riquadro "i" porta a un punto esistente della Guida.
- **R6 - Chiaro e scuro, con contrasti verificati** (P4, P1): l'app ha tema chiaro e tema scuro. I contrasti si misurano in entrambi con una verifica automatica: almeno 4,50 per i testi, almeno 3,00 per segni e contorni dei controlli. Verifica: la prova dei contrasti fa parte delle prove dell'app e dà zero punti sotto soglia.
- **R7 - nautargo** (P12): il nome dello studio si scrive sempre minuscolo e in grassetto. Firma predefinita dentro le app: "**nautargo**" da solo. Verifica: ricerca del nome in tutti i testi dell'app.
- **R8 - Schermate basse** (P4, P3): si riduce la verticalità delle schermate e si semplifica. Accorgimenti dovuti [elenco proposto]: sezioni chiudibili; elenchi lunghi con i primi elementi e "Altri N"; scelte brevi su una riga; risposta in alto e dettaglio sotto; colonna a larghezza massima su schermo largo. Verifica: nessuno scorrimento laterale a 320, 360 e 390 px di larghezza; gli accorgimenti sono applicati dove il caso si presenta.
- **R9 - Avviso di versione nuova** (P11, P10): quando è pronta una versione nuova l'app lo dice con un avviso e un pulsante per aggiornare; prima di ricaricare salva. Verifica: pubblicata una versione, l'app aperta mostra l'avviso.
- **R10 - Esito del salvataggio** (P10): se un salvataggio non riesce l'app lo dice e propone il rimedio; se i dati salvati non si leggono l'app non riparte vuota sovrascrivendoli. Verifica: prova con archivio non disponibile e con dati illeggibili.
- **R11 - Versione da un'unica fonte** (P13, P10): il numero di versione è scritto in un solo punto e da lì arriva a splash, Impostazioni e service worker. Verifica: ricerca del numero nel codice, una sola occorrenza scritta a mano.

## D. Buone prassi (B)

Livello [proposto] per tutte. Fra parentesi quadre l'esito del censimento sulle app esistenti.

### Avvio e movimento

- **B1 - Splash animato** (P12): breve, con il marchio che si disegna e poi il nome. [confermata]
- **B2 - Riduci movimento** (P1): con l'opzione di sistema attiva le animazioni dell'app si fermano. [parziale: assente in due app]
- **B3**: assorbita in R1.
- **B4 - Movimento con un senso** (P1): poco, solo per accompagnare un passaggio o un cambiamento. [confermata]

### Struttura delle schermate

- **B5 - Prima il telefono** (P4): si progetta a misura di telefono, con prove a 360 x 640 e 390 x 844. [confermata, con un'eccezione pensata per il computer]
- **B6 - Barra in alto fissa** (P12): nome dell'app a sinistra, ingranaggio a destra. [confermata]
- **B7 - Barra in basso con poche voci** (P3): tre o quattro. [confermata]
- **B8 - Fogli dal basso** (P4): si impilano e si chiudono un passo alla volta. [confermata]
- **B9 - Sezioni chiudibili** (P3): con conteggio o totale; una sezione vuota mostra un suggerimento, mai un riquadro vuoto. [confermata]
- **B10 - La risposta prima del dato** (P4): in alto una frase che risponde, sotto i numeri che la spiegano. [confermata]

### Aiuto e parole

- **B11 - Guida a schema fisso** (P5): ogni voce della Guida segue gli stessi paragrafi. Schema generale: A cosa serve, Come funziona, Opzioni, Esempio, Attenzione. Nelle app con valori calcolati: cosa indica, cosa comporta, valori di riferimento. [parziale: lo schema c'è, ma di due tipi]
- **B12 - Spiegazioni disattivabili** (P5): le icone "i" si possono spegnere dalle Impostazioni; la Guida resta raggiungibile. [parziale]
- **B13 - Poche parole proprie** (P2): ogni app si spiega con un lessico minimo e suo. [confermata]
- **B14 - Numeri e punteggiatura** (P12): virgola decimale, punto per le migliaia, due decimali per gli importi; mai lineetta lunga né punto mediano, si usa " - ". [confermata]

### Aspetto

- **B15 - Un solo colore che si tocca** (P4): un accento per azioni ed evidenza, il resto neutro; verde e rosso solo per positivo e negativo. Pulsante principale pieno del colore d'accento, scelta predefinita [deciso]. [parziale: nelle app esistono due schemi, vedi S42]
- **B16 - Tema automatico** (P4): oltre a chiaro e scuro, la scelta che segue il sistema; stessi ruoli di colore nei due temi. [confermata]
- **B17 - Caratteri** (P12): Space Grotesk per l'interfaccia, Space Mono per le cifre, Poppins 600 per il nome dell'app, incorporati nell'app. [confermata: 10 app su 15]
- **B18 - Icone a tratto** (P1): calme e riconoscibili, in numero finito. [non rilevata]
- **B19 - Nome dell'app** (P12): una parola breve, tutta minuscola, senza sottotitolo e senza punto. [confermata]
- **B20 - Marchio semplicissimo** (P4): una forma geometrica o un monogramma, in pochi colori pieni. [confermata]

### Dati

- **B21 - Annulla e Cestino** (P9): le eliminazioni si annullano subito o si recuperano dopo. [parziale]
- **B22 - Backup e importazione** (P9, P6): esporta tutto; importa scegliendo fra Sostituisci e Unisci, con anteprima e copia di sicurezza automatica. [parziale: completa in una sola app]
- **B23 - Promemoria di backup** (P10): l'app avvisa se l'ultimo backup è vecchio. [confermata]
- **B24 - Formati aperti** (P6): i file funzionano anche fuori dall'app; il CSV è per Excel italiano (separatore ";", virgola decimale, date gg/mm/aaaa, UTF-8 con BOM). [confermata]
- **B25 - Sincronizzazione per ultima** (P6): facoltativa, sul cloud dell'utente, dopo che l'app funziona in locale. [confermata]
- **B26 - Usabile a mano o con un assistente** (P6): i file sono leggibili anche da strumenti esterni, che aggiungono accanto all'originale e non sovrascrivono. [confermata]

### Tecnica

- **B27 - File unico** (P13): l'app consegnata è un solo file, più service worker, manifest e icone. [parziale: vale per le app piccole]
- **B28 - Niente dall'esterno** (P6): nessuna libreria o carattere caricato dalla rete, salvo gli indirizzi indispensabili. [confermata]
- **B29 - Web app installabile** (P11): si installa e funziona senza rete. L'avviso di versione nuova è passato a R9. [confermata]
- **B30 - Un sottodominio per app** (P6): per tenere separato l'archivio di ogni app. [confermata]
- **B31 - Motore separato** (P13): la logica sta separata dall'interfaccia e si prova da sola. [confermata nelle app recenti]
- **B32 - Prove** (P10): motore, schermate, poi telefono in chiaro e scuro; nessuna regressione fra una versione e l'altra. Le prove restano nella repo, così si rifanno alla versione successiva. [parziale: in 5 repo]
- **B33 - Prima web, poi nativa** (P13). [non rilevabile dal codice]

## E. Ambito libero (L)

Ogni voce dice cosa decide la singola app e qual è il confine.

- **L1 - Palette** [deciso]: ogni app ha la sua, senza colori obbligati. Confine: R6.
- **L2 - Marchio e animazione dello splash** [proposto]. Confine: R1 e B20.
- **L3 - Lessico e metafora** [proposto]. Confine: P14 e B13.
- **L4 - Carattere di lettura** [proposto]: dove il contenuto è testo da leggere. Confine: B17 per interfaccia e nome.
- **L5 - Linguaggio e tecnica** [deciso]. Confine: P13.
- **L6 - Navigazione** [proposto]: numero e tipo di viste. Confine: R8 e B7.
- **L7 - Modello economico** [proposto]: gratuita, freemium o personale. Confine: P15.

## F. Repertorio (S)

Schede raccolte dal censimento del 24/12/2026 su 15 app. Il dettaglio per app, con file e righe, è nel documento di censimento.

14. **Tipo**: "concetto" è un'idea di funzionamento (una sola fonte e il resto calcolato); "dettaglio" è una soluzione puntuale (menu con le azioni distruttive per ultime).
15. **Stato**: "osservata" quando è vista in una sola app; "ricorrente" quando è vista in almeno due app ma meno di due mature; "candidata" quando ricorre in almeno due app mature e attende una decisione.
31. **App mature**: sestante, folio, nembo, hora, teca, meridian, romana.
32. **Schede già promosse**: S6 è diventata R11, S62 è diventata R9, S51 è diventata R10, S40 è entrata in R6, S1 è entrata in R1. Restano nel Repertorio come precedenti.

### Avvio

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S1 | Splash con quattro freni: interruttore, salta con "riduci movimento", una volta per sessione, tocco per saltare | dettaglio | teca, plico; folio con tre | candidata |
| S2 | Tema e "niente splash" applicati prima del primo disegno, da una copia leggera della preferenza | dettaglio | nembo, hora, meridian, folio (lingua), plico, nodo | candidata |
| S3 | Splash "a tocco", che resta finché non si entra | concetto | sestante, nembo, hora, sero, lare | candidata |
| S4 | Splash "a tempo", breve e saltabile | concetto | folio, teca, meridian, plico, nodo, scorta | candidata |
| S5 | Splash indipendente dall'app: esce comunque entro 5 secondi e, se l'app non parte, offre "Ricarica" e rassicura sui dati | concetto | meridian | osservata |
| S6 | Versione da un'unica fonte, portata dalla build a splash, Impostazioni e service worker | dettaglio | plico | osservata |
| S7 | Firma "by **nautargo**", con il solo nome in grassetto | dettaglio | sestante, folio, nembo, meridian, plico, nodo, sero | candidata |
| S8 | Marchio e nome disegnati in un solo punto del codice, con varianti (su scuro, su chiaro, piastrella, un colore) e firma facoltativa | dettaglio | meridian, romana | candidata |

### Aiuto

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S9 | "i" a due livelli: una o due frasi sul posto e rimando al punto giusto della Guida | concetto | sestante, nembo, meridian, nodo, iris, zeno, lare | candidata |
| S10 | Una sola fonte di testo per "i" e Guida, così non possono divergere | concetto | nembo, meridian | candidata |
| S11 | La "i" legge il valore mostrato e dice cosa comporta o cosa fare | concetto | nembo, meridian | candidata |
| S12 | Guida a schede con cinque paragrafi fissi, scritta come dati | concetto | sestante, nodo, iris, zeno | ricorrente |
| S13 | Aiuto a tre livelli: spento, essenziale, completo | concetto | meridian | osservata |
| S14 | Glossario delle parole dell'app in testa alla Guida | dettaglio | meridian, nodo | ricorrente |
| S15 | Controllo automatico che ogni rimando alla Guida esista | dettaglio | meridian | osservata |
| S16 | La guida è un contenuto di esempio dell'app stessa | concetto | folio, teca | candidata |

### Schermate e densità

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S17 | Frase-risposta calcolata in alto, numeri sotto | concetto | sestante, nembo, nodo, sero, lare | candidata |
| S18 | Risposta che resta visibile mentre si scorre | dettaglio | nembo, sero | ricorrente |
| S19 | Elenchi lunghi: i primi N e "Altri N" | dettaglio | sestante, romana, nodo, sero, scorta | candidata |
| S20 | Sezione chiudibile con il riassunto dello stato nella testata | dettaglio | sestante, folio, plico | candidata |
| S21 | Un solo componente finestra: foglio dal basso su telefono, al centro o di lato su schermo largo | dettaglio | folio, plico, nodo, [board] | ricorrente |
| S22 | Azioni che cambiano posto con la larghezza: in barra su largo, nel menu su stretto | dettaglio | folio, teca, meridian | candidata |
| S23 | Tabella su schermo largo, schede su telefono | concetto | meridian, zeno | ricorrente |
| S24 | Telefono girato resta telefono: conta anche l'altezza, non solo la larghezza | dettaglio | hora, nodo | ricorrente |
| S25 | Modifica sul posto, una riga alla volta | dettaglio | meridian, lare | ricorrente |
| S26 | Stato vuoto che propone l'azione o esempi pronti | dettaglio | sestante, teca, plico, zeno, scorta | candidata |
| S27 | Misure fisse per altezze e distanze, controllate da uno script | concetto | meridian | osservata |
| S28 | Titoli che si accorciano a gradini invece di tagliarsi | dettaglio | hora | osservata |
| S29 | Cornici solo quando servono: linea sotto la testata dopo lo scorrimento, pulsante + attenuato mentre si scorre | dettaglio | folio, hora | candidata |

### Azioni e conferme

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S30 | "Annulla" nell'avviso al posto della finestra di conferma | concetto | meridian, romana, plico, nodo, zeno | candidata |
| S31 | Conferma leggera "tocca di nuovo" sullo stesso tasto, con scadenza | dettaglio | teca, scorta, sero | ricorrente |
| S32 | Avviso in basso unico: azione dentro, durata secondo il caso, al massimo 2 o 3 insieme, errori di salvataggio su striscia fissa | dettaglio | folio, teca, meridian, plico | candidata |
| S33 | Tasto Indietro a livelli, con una sola guardia in cronologia | concetto | plico, scorta, [board] | ricorrente |
| S34 | Pressione lunga come seconda azione, segnalata a schermo | dettaglio | hora, plico, [board] | ricorrente |
| S35 | Scelta che salva: toccare l'opzione registra, senza conferma | concetto | sestante | osservata |
| S36 | Impostazioni con anteprima viva; dove serve, "Applica" e "Annulla modifiche" | concetto | folio, teca, meridian | candidata |
| S37 | Scelte a segmenti e a schede con anteprima disegnata, niente menu a tendina | dettaglio | folio, nembo, teca, meridian, nodo | candidata |
| S38 | Impostazioni generali con eccezioni per singolo oggetto, e ritorno alle generali | concetto | teca | osservata |

### Colore e temi

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S39 | Tema come blocco di variabili a ruoli fissi: colori e, dove serve, caratteri, raggi, spessori | concetto | nembo, meridian, nodo | candidata |
| S40 | Verifica automatica dei contrasti su tutte le coppie: 4,5 testi, 3 segni e contorni | dettaglio | meridian, romana, nodo | candidata |
| S41 | Ottone per scrivere su chiaro solo in tono scuro (da #80541A a #876427); #C99A4E e #B8863F solo per campiture e segni | dettaglio | folio, romana, teca, hora, scorta | candidata |
| S42 | Due schemi d'accento. Primo: pulsante pieno Ottone con testo Inchiostro. Secondo: pulsante Inchiostro e Ottone solo come segno | concetto | primo: sestante, plico; secondo: teca, scorta, iris, zeno, lare, [board] | candidata |
| S43 | Colore mai da solo: accanto c'è sempre la parola | dettaglio | romana, nodo | ricorrente |
| S44 | Colori scelti dall'utente adattati ai due temi a partire da un solo valore | dettaglio | hora | osservata |
| S45 | Colore d'allarme riservato a un solo uso | concetto | scorta | osservata |
| S46 | Colore della barra di sistema che segue schermata o tema | dettaglio | sestante, hora, nodo, scorta, lare | candidata |

### Dati

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S47 | Importazione in quattro passi: cosa entra, copia obbligatoria, anteprima prima e dopo, conferma | concetto | sestante | osservata |
| S48 | Niente entra senza anteprima | concetto | sestante, folio, hora, romana | candidata |
| S49 | Unione record per record, con data di modifica ed eliminazioni segnate, in un modulo unico usato da "Unisci" e dalla sincronizzazione | concetto | sestante, romana, plico, scorta | candidata |
| S50 | Promemoria di backup come puntino sull'ingranaggio | dettaglio | sestante, folio, scorta | candidata |
| S51 | Salvataggio che dichiara l'esito e non riparte vuoto se la lettura fallisce | concetto | folio, meridian, plico, scorta, lare | candidata |
| S52 | Una sola finestra che scrive, fra schede o fra dispositivi | concetto | folio, hora, iris, zeno | candidata |
| S53 | Richiesta al browser di archiviazione protetta | dettaglio | folio, meridian, scorta | candidata |
| S54 | Esportare: condivisione di sistema sul telefono, scaricamento sul computer, ripiego sugli appunti | dettaglio | nembo, teca, sero, [board] | candidata |
| S55 | CSV per Excel italiano | dettaglio | nembo, romana, zeno, iris, scorta | candidata |
| S56 | Protezione: backup cifrato con password, blocco con PIN, contenuti protetti | concetto | sestante, folio, scorta | candidata |
| S57 | Dati di esempio dichiarati come tali, con uscita che azzera | concetto | sestante, meridian, plico, scorta | candidata |
| S58 | Campo importo italiano: accetta punto o virgola, due decimali, seleziona tutto al tocco | dettaglio | sestante, lare | ricorrente |
| S59 | Campo unico "Scrivi o detta" con anteprima di ciò che è stato capito | concetto | hora, romana | candidata |

### Assistenti, legami, installazione

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S60 | Istruzioni incorporate per far convertire i dati a un assistente esterno, con rientro tramite anteprima | concetto | sestante, folio, hora, meridian | candidata |
| S61 | Ponte fra app sorelle senza server: collegamento con # e pagina ponte | concetto | folio, hora | candidata |
| S62 | Avviso di versione nuova con pulsante, salvataggio prima della ricarica, controllo al ritorno in primo piano | dettaglio | folio, hora, teca, plico, scorta, iris, zeno | candidata |
| S63 | Impronta del contenuto sui file, contro le copie vecchie in cache | dettaglio | meridian, nodo | ricorrente |
| S64 | Regola CSP rigida, calcolata dalla build | dettaglio | folio, nodo, [board] | ricorrente |
| S65 | Degrado morbido: un servizio che non risponde non blocca il resto | concetto | nembo | osservata |
| S66 | Sempre una via alternativa quando una funzione del telefono manca | concetto | teca, sero, [board] | ricorrente |

### Tecnica

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S67 | Build senza dipendenze: moduli numerati, caratteri incorporati, versione unica, peso massimo provato | concetto | hora, plico, nodo | ricorrente |
| S68 | Soglie e numeri in un file di parametri, nessuna soglia nel codice | concetto | nodo | osservata |
| S69 | Nucleo comune a più app (utilità, archivio, interfaccia, aiuto, guscio, stile), avviato con una sola chiamata di configurazione | concetto | iris, zeno | ricorrente |
| S70 | Traduzione a posteriori con dizionario, e prova che cerca le parole rimaste non tradotte | concetto | plico | osservata |
| S71 | Lingua: prima il parametro, poi la scelta salvata, poi il browser | dettaglio | folio, landing | ricorrente |


### Metodo

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S72 | Regole di testo come controllo automatico: lineette, punto mediano, nome dell'app minuscolo, nautargo in grassetto, colori fuori palette | concetto | meridian | osservata |
| S73 | Giro di prove manuali in una pagina autonoma: passi, atteso, esito con gravità, resoconto da riprendere su un altro dispositivo | concetto | meridian | osservata |
| S74 | Prove a schermo a più misure, in chiaro e scuro, senza scorrimento laterale | dettaglio | folio, meridian, romana, nodo | candidata |
| S75 | Clic su ogni comando alla ricerca di errori e di testi rotti | dettaglio | meridian | osservata |
| S76 | Motore prima dell'interfaccia | concetto | hora, romana, plico, nodo | candidata |
| S77 | File d'ingresso breve per le sessioni: cosa leggere, cosa vuol dire "prosegui", quando fermarsi | concetto | meridian, nodo | ricorrente |
| S78 | Schede di lavoro fisse (Obiettivo, Prima leggi, File, Passi, Non fare, Verifica) e diario a tabella | concetto | meridian | osservata |
| S79 | Decisioni numerate, confermate, che non si riaprono | concetto | meridian | osservata |
| S80 | Handoff per versione con etichette di stato | concetto | folio, romana, plico, nodo, iris | candidata |
| S81 | Dati e ambienti di prova ripetibili: più telefoni finti in una pagina, progetti di collaudo generati | dettaglio | meridian, romana | candidata |
| S82 | Revisione indipendente dopo le versioni grandi | concetto | folio, meridian | candidata |

### Concetti di prodotto

Schede riprese dai documenti delle singole app.

| Sigla | Scelta | Tipo | Vista in | Stato |
|---|---|---|---|---|
| S83 | Una sola fonte dei dati e il resto calcolato: nessun numero salvato può scollarsi dai fatti, eliminare è sempre sicuro | concetto | sestante | osservata |
| S84 | Quello che si ripete gira da solo, recuperando anche ciò che è caduto ad app chiusa | concetto | sestante | osservata |
| S85 | Niente da catalogare dopo: la categoria è già la scelta fatta nel gesto | concetto | sestante | osservata |
| S86 | Contenuti generici separati dai dati personali: nei testi un segnaposto, l'app ci mette il dato di chi la usa | concetto | scorta | osservata |
| S87 | Le assenze sono scelte di progetto e si dichiarano: cosa l'app non fa, di proposito | concetto | sestante, romana, lare | candidata |
| S88 | Dire cosa succede, non cosa fare: nessun consiglio, nessuna diagnosi | concetto | sestante, scorta | ricorrente |
| S89 | Niente punteggi: "pronto" oppure l'elenco di cosa manca | concetto | scorta | osservata |
| S90 | Una metafora che regge nome, marchio e lessico | concetto | sestante | osservata |
| S91 | Occhio che oscura le cifre, per mostrare lo schermo ad altri | dettaglio | sestante, Lente | ricorrente |
| S92 | Legami leggeri fra app: si parlano con file (.ics, CSV) o con un dato esposto, senza fondersi | concetto | sestante, hora, zeno, scorta | candidata |
| S93 | Storie d'uso come collaudo: una frase con situazione, numero di tocchi e tempo | concetto | scorta | osservata |
| S94 | Stime e dati ricostruiti dichiarati come tali; dove il dato manca, un trattino | concetto | sestante, nembo, Lente | candidata |
| S95 | Fonti e data di revisione a vista sui contenuti | concetto | nembo, scorta, lare | ricorrente |
| S96 | Palette d'origine: Inchiostro #0E1D2A, Nebbia #E9EDEC, Ottone #E8A867, Sabbia #E4DCC9, Acciaio #71879A, Verderame #2F9184 (positivo), Ruggine #B4544A (negativo) | dettaglio | sestante, teca, plico, scorta, iris, zeno | candidata |

33. **Nota su S69**: è il precedente diretto del guscio di fabbrica, e mostra anche il suo rischio. Un nucleo copiato in ogni repo e riallineato a mano diverge: per questo il guscio si copia alla nascita e non pretende di restare uguale (vedi punto 24).
34. **Nota su S41**: non è un vincolo (vedi L1). Serve a chi sceglie l'ottone: #C99A4E e #B8863F su chiaro reggono come campitura e segno, non come testo.

### Errori già incontrati (E)

Raccolti da handoff, messaggi dei commit e commenti nel codice. Ogni ricetta riporta quelli che la riguardano.

| Sigla | Errore | Dove | Rimedio adottato |
|---|---|---|---|
| E1 | Dopo una pubblicazione si vede ancora la versione vecchia | meridian 2.0, nodo 0.2 | impronta sui file, pagina letta prima dalla rete (S63) |
| E2 | Il tasto Indietro esce dall'app o agisce a sorpresa | folio 7.5, plico 2.3.0 | un solo passo di cronologia, guardia unica (S33) |
| E3 | Contrasti sotto soglia scoperti tardi; variabili di colore che rimandano a se stesse | nembo 1.4.0, nodo 0.3, romana 0.4, hora 1.6 | misura automatica con soglie (S40) |
| E4 | Gesti al tocco che scattano due volte o perdono il primo tocco | plico 2.3.0, teca, hora 1.3, nodo 0.3 | un solo scatto per gesto, doppio evento ignorato entro un intervallo |
| E5 | L'app si ridisegna quando compare la tastiera e si perde ciò che si scriveva | nodo 0.3, plico 2.4.0 | ridisegno solo se cambia la larghezza |
| E6 | Telefono girato o finestra stretta trattati in base alla sola larghezza | nodo 0.3, meridian | si guarda anche l'altezza, o il tipo di puntatore (S24) |
| E7 | Avvisi impilati che coprono testo e pulsanti | folio 9.0, meridian | numero massimo e posizione fissa (S32) |
| E8 | Note e didascalie che appesantivano le schermate | nembo 1.2.0 | sostituite dalle "i" |
| E9 | Troppo scorrimento, titoli schiacciati sul telefono | nembo 1.4.0, nodo 0.4 | riquadri, sezioni chiuse, scelte su una riga |
| E10 | Decimali persi e date sbagliate passando da altri programmi | meridian 2.0 | sempre due decimali; prova con il programma vero |
| E11 | Importazione che sostituiva tutto in un colpo | sestante 1.8 | scelta, copia, anteprima (S47) |
| E12 | Due finestre che scrivono sullo stesso archivio | folio | una sola finestra attiva (S52) |
| E13 | Scorciatoie che non funzionano sulla tastiera italiana | iris 0.5 | leggere il tasto fisico, non il carattere |
| E14 | Benvenuto ed esempi che tornano, o che non si recuperano più | teca 1.5, 1.6 | solo alla prima apertura, con interruttore per riaverli |
| E15 | Elemento decorativo invisibile in un tema ed evidente nell'altro | romana 0.5.1 | ogni ritocco grafico guardato nei due temi |
| E16 | Icone dell'app con angoli trasparenti usate anche come "maskable" | folio 9.0 | file a tutto campo dedicato |

## G. Metodo (M)

16. **Criterio**: chi controlla non ha visto nascere il lavoro. Le revisioni si affidano a una figura separata, che legge a freddo.
17. **Sequenza**: progetto, redazione, prove automatiche, revisione di conformità, revisione d'uso e d'aspetto, correzioni, prova fisica, handoff con Scelte orizzontali.
18. **Taglie** [deciso]:

| Taglia | Quando | Passi |
|---|---|---|
| Correzione | modifica piccola e circoscritta | redazione, prove automatiche, handoff |
| Versione | versione normale | si aggiunge la revisione di conformità |
| Maggiore | prima versione o versione maggiore | tutti i passi, compresa la prova fisica |

19. **Figure separate al bisogno reale** [deciso]: una figura separata si attiva solo quando la taglia lo richiede, non come passaggio fisso.
20. **Forma dei rilievi**: ogni rilievo ha un numero, una gravità (blocca, da correggere, suggerimento) [proposto], la sigla della voce interessata e il punto dell'app in cui si vede.

- **M1 - Progetto**: prima del codice. Meccaniche d'uso e grafica si decidono nella discussione. Restituisce l'ambito numerato e, quando servono, le storie d'uso. Non è una figura separata.
- **M2 - Redattore**: scrive il codice con tutto il contesto della discussione. Restituisce file completi e prove automatiche superate. Non è una figura separata.
- **M3 - Revisore di conformità**: riceve l'app e le linee guida. Lente: le Regole da R1 a R11 una per una, le Buone prassi con le deroghe dichiarate, la sicurezza dei dati (P9, P10: salvataggio, importazione, backup) [deciso]. Restituisce i rilievi. Figura separata.
- **M4 - Revisore d'uso e d'aspetto**: riceve le schermate vere, a misura di telefono, in chiaro e scuro. Due lenti: grafica (cura, allineamenti, contrasti) e meccaniche d'uso (numero di tocchi, verticalità, semplificazione). Restituisce i rilievi. Figura separata.
- **M5 - Collaudo**: prove automatiche e browser vero. La prova fisica su dispositivo (tocchi, gesti, tastiera) la esegue una persona, seguendo un giro di prove scritto.

35. **Precedenti di metodo**: le schede da S72 a S82 raccolgono ciò che ha già funzionato (regole di testo controllate da uno script, giro di prove in una pagina autonoma, prove a più misure, motore prima dell'interfaccia, handoff con etichette, revisione indipendente dopo le versioni grandi).
36. **Regole del giro di prove** [proposto, da S73]: durante le prove non si corregge; se una prova non torna si controlla prima che non sia sbagliata la prova; ogni problema diventa una voce di lavoro dopo conferma.

## H. Il sistema fabbrica

21. **Nome** [deciso]: fabbrica. I pezzi interni tengono nomi comuni: linee guida, guscio, ricette, campionario.
22. **Mappa**:

| Pezzo | Dove sta | A cosa serve | Stato |
|---|---|---|---|
| Linee guida e Metodo | repo fabbrica, copia nel progetto | regole e perché | versione 0.5 |
| Guscio | repo fabbrica, cartella `guscio/` | la bozza nasce conforme | versione 0.1.0: costruito, provato e rivisto; manca la prova su telefono |
| Ricette | repo fabbrica, cartella `ricette/` | schede del codice collaudato, con gli errori già incontrati | 9 schede, per le 11 Regole |
| Campionario | repo fabbrica, su fabbrica.nautargo.com | consultare regole e scelte, con i campioni a vista | prima versione: campioni dimostrativi e marchi delle app; da collegare al guscio |
| Figure del Metodo | dentro il guscio | revisori pronti in ogni app nuova | da fare |
| Skill | account | procedura che rimanda alla repo | da fare |
| Rimando nell'app | file di istruzioni di ogni repo | dichiara la versione di fabbrica seguita | da fare |
| Handoff | progetto | porta le novità al Repertorio | in uso |

23. **Fonte** [deciso]: la fonte delle linee guida è la repo fabbrica; nel progetto resta una copia con lo stesso numero di versione, aggiornata insieme.
24. **Discesa (uso)**: app nuova, skill, copia del guscio, nota "costruita con fabbrica x.y". Il guscio si copia alla nascita, senza legame vivo: un aggiornamento di fabbrica non tocca le app esistenti.
25. **Risalita (apprendimento)**: versione di un'app, handoff con Scelte orizzontali, Repertorio, decisione, nuova versione di fabbrica.
26. **Un solo numero di versione**: vale per tutto il sistema, non uno per documento, guscio e campionario.
27. **Ricette** [deciso]: piccoli pezzi di codice che girano davvero, estratti dalle app, solo per ciò che è Regola, Buona prassi o candidata. Ogni ricetta dichiara app e versione di origine e gli errori già incontrati. Sono esempi, non vincoli (vedi punto 7). Il guscio è l'insieme delle ricette delle Regole: il codice vive una sola volta, dentro il guscio, e ogni ricetta è una scheda che lo descrive (cosa fa, da quale app viene, dove sta, come si usa, quali errori evita).
28. **Campionario** [deciso]: pagina html che mostra grafica e comportamenti visibili (palette con contrasto misurato, caratteri, icone, marchi e splash, componenti), in chiaro e scuro, con sigla e app di origine per ogni campione. È costruito con le stesse ricette e con i colori presi dal codice, non ridisegnato a mano.
29. **Visibilità** [deciso]: repo pubblica. Cautele: nella repo niente strategia (candidate premium, scelte economiche) né dati personali, che restano nel progetto; campionario escluso dai motori di ricerca; nessun link dalla landing per ora.
37. **Prime ricette, in ordine** [proposto]: splash con le tre scelte e i freni (R1; da teca e plico, S1), preferenze applicate prima del primo disegno (S2), versione da un'unica fonte (R11; da plico), "i" e Guida da una sola fonte di testo (R4, R5; da nembo, S10), verifica dei contrasti (R6; da meridian e nodo), avviso di versione nuova (R9; da plico), esito del salvataggio (R10; da folio e plico), avviso in basso unico (S32), tasto Indietro a livelli (S33), unione dei dati (S49), CSV per Excel italiano (S55), regole di testo (S72).

## I. Marchio e firma

38. **Marchio nautargo**: veliero a facce poligonali, tipo origami. Sette poligoni scuri per le vele, tre arancio per lo scafo, inclinato e rialzato a destra; proporzione circa 2 a 3. Su fondo chiaro le vele vanno da #242F37 a #3F484F e lo scafo usa #CB763F, #D07C49, #C06A37; su fondo scuro le vele vanno da #48525B a #6A747E e lo scafo resta uguale. Esiste una versione animata, ferma con "riduci movimento". Fonte: la landing.
39. **Parola "nautargo"**: Poppins, minuscolo. Dentro le app in grassetto (R7).
40. **Firma nelle app** [deciso]: "**nautargo**" da solo, predefinita. Altre formule già in uso ("by **nautargo**", "un'app **nautargo**") restano ammesse con il motivo scritto nell'handoff.

## J. Punti aperti (O)

- **O1, O2, O3**: chiusi, vedi R4, R6, R8.
- **O4**: chiuso, vedi L1.
- **O5**: chiuso come vincolo; resta la scheda S41.
- **O6**: chiuso dal censimento: dentro le app tutti i nomi sono minuscoli (B19).
- **O7**: chiuso, vedi sezione I.
- **O8**: chiuso, vedi B15.
- **O9 - Accorgimenti di R8**: l'elenco dentro R8 è proposto, da confermare.
- **O10 - Livello delle Buone prassi**: tutte [proposto]; da confermare una per una, anche alla luce degli esiti "parziale".

## K. Registro delle versioni

| Versione | Data | Cosa cambia |
|---|---|---|
| 0.1 | 24/12/2026 | struttura a cinque strati, 15 Principi, 8 Regole, 33 Buone prassi proposte, 7 voci di Ambito libero, Repertorio vuoto |
| 0.2 | 24/12/2026 | nome fabbrica; scheletro del Metodo (sequenza, tre taglie, cinque figure); mappa del sistema, fonte nella repo, ricette, campionario, visibilità |
| 0.3 | 24/12/2026 | censimento di 15 app; Regole precisate (R1 con tre scelte, R3, R4, R6, R7, R8) e tre nuove (R9, R10, R11); esiti del censimento sulle Buone prassi; palette libera; Repertorio con 82 schede e 16 errori; marchio e firma; chiusi O1-O7 |
| 0.4 | 24/12/2026 | pulsante principale predefinito (B15, chiuso O8); 14 schede di concetti di prodotto (S83-S96), per un totale di 96 |
| 0.5 | 24/12/2026 | guscio 0.1.0 con le 11 Regole e le sue prove; 9 schede ricetta; pagina di consultazione con campioni e marchi; verifica delle segnalazioni sui dati |

## Fonti

Censimento delle repo github.com/imo09 al 24/12/2026 (documento `fabbrica-censimento.md` nel progetto); sintesi dei documenti delle singole app del 14/11/2026, ora assorbita qui; decisioni del 24/12/2026.
