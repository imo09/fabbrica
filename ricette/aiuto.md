# Ricetta: "i" e Guida da una sola fonte di testo

**Cosa fa.** Una piccola icona tonda accanto a un'etichetta apre un riquadro con titolo breve, una o due frasi e il rimando "Approfondisci", che apre la Guida sulla voce giusta. Il riquadro si apre sopra il blocco che spiega (sotto, se sopra non c'è posto), così non copre il controllo; resta nei margini della colonna, segue la pagina che scorre e si chiude quando la sua "i" esce dalla vista. Si chiude anche toccando fuori, con Esc o riaprendo; il tocco fuori chiude soltanto, non arriva a ciò che sta sotto. La "i" aperta cambia aspetto. "i" e Guida leggono lo stesso oggetto di testo. Un interruttore nelle Impostazioni nasconde le "i"; la Guida resta raggiungibile.

**Serve a.** R4, R5; schede S9, S10, S12, S15; Buone prassi B11, B12; Principio P5.

**Origine.** nembo 1.4.0 (`index.html`: `INFO` riga 1726, `GUIDA` riga 1770, `tipHTML` riga 1787): un oggetto solo per riquadri e guida. I cinque paragrafi fissi scritti come dati da nodo 0.4 (`app/src/70-guida.js`) e sestante 1.9.0. Il controllo che ogni rimando esista da meridian 2.0. Semplificato: niente lettura del valore mostrato (S11), niente capitoli né glossario; la Guida è l'elenco delle voci, chiuse, con aperta quella richiesta. Nella voce a cui si arriva da "Approfondisci" la frase breve non si ripete.

**Dove sta nel guscio.** `src/40-aiuto.js`: `AIUTO` e `PARAGRAFI`. `src/50-interfaccia.js`: `info`, `chiudiInfo`, `mettiInfo`, `campo`. `src/70-impostazioni.js`: `vistaGuida`, interruttore "Icone di aiuto". Prove: `prove/motore.test.mjs` (ogni "i" ha la sua voce, testo breve di una o due frasi), `prove/schermo.test.mjs`, e `composta` in `prove/banco.mjs`, che in ogni schermata cerca le didascalie fisse accanto ai controlli.

**Come si usa in un'app nuova.**
1. Aggiungi una voce in `AIUTO`: `titolo`, `breve` e i paragrafi che servono fra `serve`, `come`, `opzioni`, `esempio`, `attenzione`. Quelli vuoti non si mostrano.
2. Nella schermata scrivi `info('chiave')`, da sola o dentro `campo('Etichetta', info('chiave'), controllo)`.
3. La chiave si scrive per esteso, non calcolata: è così che la prova la trova.
4. Il riquadro evita il blocco più vicino con classe `campo` o `riga`: una "i" messa altrove evita solo se stessa.
5. Per rimandare alla Guida da un altro punto: un collegamento a `#guida/chiave`.

**Errori già incontrati.**
- E8 (note e didascalie che appesantivano le schermate): nessuna didascalia fissa; la spiegazione sta nella "i". Una prova fallisce se accanto a un controllo compare un testo che non è un'etichetta, un pulsante o un collegamento.
- Testi di "i" e Guida che divergono (il motivo di S10): impossibile, sono lo stesso testo.
- Rimandi a voci inesistenti (S15): `info` si rifiuta di disegnare una "i" senza voce e la prova lo controlla prima.
- Dalla revisione d'uso del guscio: il riquadro copriva il controllo spiegato; un tocco fuori per chiuderlo eliminava la voce che stava sotto; scorrendo, il riquadro saliva sopra la barra. Le prove a schermo ora controllano tutti e tre i casi.
