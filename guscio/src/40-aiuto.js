// AIUTO: l'unica fonte di testo per le "i" e per la Guida (Regole R4 e R5, scheda S10).
// Il riquadro della "i" mostra titolo e breve; la Guida mostra la stessa voce per esteso. Scritti una volta sola, non possono divergere.
//
// Ogni voce:
//   titolo      poche parole
//   breve       una o due frasi: è ciò che si legge nel riquadro della "i"
//   serve, come, opzioni, esempio, attenzione     i paragrafi della Guida (B11); si mostrano solo quelli compilati
//
// Per aggiungere una "i" in una schermata si scrive, per esempio, info('tema'). La chiave deve esistere qui, e una prova lo controlla.

const PARAGRAFI = [['serve', 'A cosa serve'], ['come', 'Come funziona'], ['opzioni', 'Opzioni'], ['esempio', 'Esempio'], ['attenzione', 'Attenzione']];

const AIUTO = {
  // ----- voci della schermata di esempio: DA SOSTITUIRE con quelle dell'app vera -----
  esempio: {
    titolo: 'Schermata di esempio',
    breve: 'Questa schermata mostra i componenti di partenza con dati finti. Va sostituita con le schermate dell\'app vera.',
    serve: 'Far vedere, in poco spazio, come sono fatti i pezzi comuni: la risposta in alto, le sezioni che si chiudono, gli elenchi corti, le scelte su una riga.',
    come: 'In alto c\'è la frase che risponde, sotto i numeri che la spiegano. Subito dopo viene l\'azione più comune, aggiungere una voce. Le sezioni si aprono e si chiudono con un tocco sulla testata, che riassume il contenuto anche da chiusa.',
    attenzione: 'Le voci che vedi alla prima apertura sono dati di esempio: puoi eliminarle o sostituirle importando una copia. Dopo un\'eliminazione l\'avviso in basso offre Annulla per 6 secondi; più eliminazioni di fila si annullano insieme.'
  },
  ordine: {
    titolo: 'Ordine delle voci',
    breve: 'Sceglie in che ordine compaiono le voci nell\'elenco. Il totale non cambia.',
    opzioni: 'Recenti: prima le ultime aggiunte. Nome: in ordine alfabetico. Importo: dalla più alta alla più bassa.',
    esempio: 'Con Importo, la voce da 650,00 € sale in cima all\'elenco.'
  },
  importo: {
    titolo: 'Importo',
    breve: 'Scrivi la cifra con la virgola o con il punto: 12,5 e 12.5 valgono 12,50.',
    come: 'L\'importo si salva sempre con due decimali. Il punto delle migliaia è facoltativo.',
    esempio: '1.234,5 diventa 1.234,50 €.'
  },

  // ----- voci comuni a tutte le app: da tenere, adattando le parole -----
  tema: {
    titolo: 'Tema',
    breve: 'Colori chiari o scuri. Automatico segue la scelta del telefono o del computer.',
    opzioni: 'Automatico: cambia da solo quando il dispositivo passa da chiaro a scuro, anche ad app aperta. Chiaro e Scuro: restano fissi.',
    attenzione: 'La scelta vale solo su questo dispositivo.'
  },
  avvio: {
    titolo: 'Schermata di avvio',
    breve: 'La schermata con marchio e nome che compare aprendo l\'app. Puoi lasciarla breve, farla restare finché non entri, oppure spegnerla.',
    opzioni: 'A tempo: resta circa 1,6 secondi e un tocco la salta. A tocco: resta finché non tocchi lo schermo, in qualsiasi punto, o premi Invio, Spazio o Esc. Spenta: l\'app si apre direttamente.',
    come: 'Compare una sola volta per sessione: ricaricando la pagina non torna.',
    attenzione: 'Se sul dispositivo è attiva l\'opzione "riduci movimento", la schermata a tempo non compare e quella a tocco resta ferma, senza animazione.'
  },
  aiuti: {
    titolo: 'Icone di aiuto',
    breve: 'Le piccole "i" accanto alle etichette aprono una spiegazione breve. Se non ti servono più puoi nasconderle.',
    come: 'Ogni "i" apre un riquadro con una o due frasi e il rimando Approfondisci, che porta al punto giusto della Guida. Il riquadro si chiude toccando fuori, con Esc o toccando di nuovo la "i".',
    attenzione: 'Con le icone nascoste la Guida resta qui, nelle Impostazioni.'
  },
  copia: {
    titolo: 'Copia di sicurezza',
    breve: 'Esporta scarica tutti i dati in un file. Importa li riporta dentro, unendoli a quelli presenti o sostituendoli.',
    serve: 'Tenere al sicuro i dati e portarli su un altro dispositivo. I dati stanno solo qui: senza una copia, cancellando i dati del browser si perdono.',
    come: 'Esporta crea un file di testo .json, leggibile anche fuori dall\'app, e lo conferma con un avviso. Importa mostra prima che cosa cambierebbe, poi chiede di scegliere.',
    opzioni: 'Unisci: aggiunge le voci nuove e, per quelle presenti da tutte e due le parti, tiene la modifica più recente; le preferenze restano le tue. Sostituisci: tiene solo il contenuto del file, preferenze comprese.',
    attenzione: 'Prima di importare, l\'app esporta da sola una copia dei dati di adesso. L\'avviso in basso offre Annulla per 6 secondi, e solo finché non cambi altro: dopo, per tornare indietro si importa quella copia. Unisci non conosce le eliminazioni: una voce eliminata qui torna, se è nel file.'
  },
  protezione: {
    titolo: 'Archiviazione protetta',
    breve: 'L\'app chiede al browser di non cancellare i dati quando lo spazio scarseggia. È il browser a decidere se concederlo.',
    come: 'Di solito il browser lo concede alle app installate o usate spesso. La richiesta si ripete a ogni apertura e l\'app non ne mostra l\'esito.',
    attenzione: 'Anche con la protezione attiva conviene esportare una copia ogni tanto.'
  },
  salvataggio: {
    titolo: 'Salvataggio',
    breve: 'Ogni modifica si salva subito su questo dispositivo. Se un salvataggio non riesce, le ultime modifiche restano solo finché l\'app è aperta: esporta una copia per non perderle.',
    come: 'Quando il salvataggio non riesce compare una striscia sotto la barra, che resta finché il problema non è risolto: Esporta scarica una copia con tutte le modifiche, Riprova tenta di nuovo. Dopo ogni modifica, nelle Impostazioni alla voce Dati compare l\'ora dell\'ultimo salvataggio riuscito.',
    esempio: 'Succede se lo spazio del dispositivo è finito. In certe finestre anonime il browser nega del tutto l\'archivio: la striscia lo dice all\'apertura e nulla resta salvato.',
    attenzione: 'Se all\'apertura i dati salvati non si leggono, l\'app non li cancella: li mette da parte, se c\'è spazio, e ti chiede se scaricarli o ricominciare. Con due schede aperte vale l\'ultimo salvataggio; una scheda che non riesce a salvare tiene le sue modifiche e le unisce a quelle dell\'altra.'
  },
  aggiornamento: {
    titolo: 'Versione e aggiornamenti',
    breve: 'Il numero di versione è in fondo alle Impostazioni. Quando esce una versione nuova compare un avviso con il pulsante Aggiorna.',
    come: 'L\'app controlla all\'apertura e ogni volta che torna in primo piano. L\'avviso resta 10 secondi; dopo, il pulsante per aggiornare si trova in fondo alle Impostazioni. Aggiorna salva i dati, ricarica e conferma la versione; se lo ignori, la versione nuova entra alla prossima apertura.',
    attenzione: 'Dopo la prima apertura l\'app funziona anche senza rete.'
  }
};
