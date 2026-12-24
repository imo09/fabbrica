// IMPOSTAZIONI E GUIDA. Le Impostazioni si aprono solo dall'ingranaggio in barra (Regola R3); la Guida dalle Impostazioni e dalle "i" (R5).

const TEMI = [['auto', 'Automatico'], ['chiaro', 'Chiaro'], ['scuro', 'Scuro']];
const AVVII = [['tempo', 'A tempo'], ['tocco', 'A tocco'], ['no', 'Spenta']];   // le tre scelte della Regola R1
const nomeDi = (elenco, valore) => elenco.find(([v]) => v === valore)[1];

function vistaImpostazioni() {
  const daParte = datiDaParte();
  return [
    sezione('aspetto', 'Aspetto', 'Tema ' + nomeDi(TEMI, D.imp.tema).toLowerCase(),
      campo('Tema', info('tema'), segmenti('tema', 'Tema', TEMI, D.imp.tema, v => imposta('tema', v))),
      campo('Schermata di avvio', info('avvio'), segmenti('avvio', 'Schermata di avvio', AVVII, D.imp.avvio, v => imposta('avvio', v)))),

    sezione('aiuto', 'Aiuto', D.imp.aiuti ? 'Icone accese' : 'Icone spente',
      el('div.riga', {}, el('span.etichetta', { testo: 'Icone di aiuto' }), info('aiuti'), el('span.cresce'),
        interruttore('aiuti', 'Icone di aiuto', D.imp.aiuti, v => imposta('aiuti', v))),
      el('a.btn', { href: '#guida', id: 'apri-guida', testo: 'Apri la Guida' })),

    sezione('dati', 'Dati', riassuntoDati(D) + (salvatoAlle ? ', salvato ' + ora(salvatoAlle) : ''),
      campo('Copia di sicurezza', info('copia'), el('div.azioni', {},
        el('button.btn', { type: 'button', id: 'esporta', testo: 'Esporta', onclick: () => esporta() }),
        el('button.btn', { type: 'button', id: 'importa', testo: 'Importa', onclick: importa }))),
      daParte !== null && el('div.riga', {}, el('span.etichetta.cresce', { testo: 'Dati messi da parte' }),
        el('button.btn', { type: 'button', id: 'scarica-da-parte', testo: 'Scarica i dati', onclick: () => scaricaDaParte(daParte) }))),

    // versione e firma in fondo (R2, R7): lo stesso numero della schermata di avvio, perché arriva dalla stessa fonte (R11).
    // Se una versione nuova aspetta, qui resta il pulsante per passarci anche dopo che l'avviso è andato via (R9).
    el('footer.piede', {}, el('span', { testo: '{{NOME}}' }), el('span.mono', { id: 'versione', testo: 'versione {{VERSIONE}}' }), el('b', { testo: 'nautargo' }),
      aggiorna && el('button.btn', { type: 'button', id: 'aggiorna', testo: 'Aggiorna alla versione nuova', onclick: aggiorna }))
  ];
}

// La Guida mostra per esteso le stesse voci delle "i" (40-aiuto.js). Con una chiave si apre su quella voce:
// lì la frase breve non si ripete, perché chi arriva da "Approfondisci" l'ha appena letta nel riquadro.
function vistaGuida(chiave) {
  return Object.entries(AIUTO).map(([nome, voce]) =>
    el('details.sezione.scheda', { id: 'guida-' + nome, open: nome === chiave },
      el('summary', {}, el('span.sezione-titolo.cresce', { testo: voce.titolo }), icona('freccia')),
      el('div.sezione-corpo', {}, nome !== chiave && el('p', { testo: voce.breve }),
        PARAGRAFI.filter(([parte]) => voce[parte]).map(([parte, titolo]) => el('p', {}, el('b', { testo: titolo + '. ' }), voce[parte])))));
}

// ---------- copia di sicurezza (Buona prassi B22, versione minima) ----------

function esporta(nomeFile = '{{NOME}}-copia-' + giorno() + '.json') {
  scarica(nomeFile, pacchetto(D));
  avviso('Copia esportata: ' + nomeFile);
}

function scaricaDaParte(grezzo) { scarica('{{NOME}}-dati-da-parte-' + giorno() + '.txt', grezzo, 'text/plain'); }

// Importa: si sceglie il file, l'app dice che cosa cambierebbe, poi si sceglie fra Unisci e Sostituisci (errore E11).
// In tutti e due i casi prima si esporta una copia dei dati di adesso: è da lì che si torna indietro quando "Annulla" non c'è più.
function importa() {
  if (document.getElementById('scelta-file')) document.getElementById('scelta-file').remove();
  const scelta = el('input', { type: 'file', id: 'scelta-file', hidden: true, accept: '.json,.txt,application/json', onchange: async () => {
    scelta.remove();
    let nuovi;
    try { nuovi = apriPacchetto(await scelta.files[0].text()); }
    catch (errore) { avviso(errore.message, { durata: 6 }); return; }   // il messaggio dice che cosa non va nel file
    const novita = novitaUnione(D, nuovi);
    const f = finestra('Importa',
      el('h2', { testo: 'Importa' }),
      el('p', { testo: `Nel file: ${riassuntoDati(nuovi)}. Qui: ${riassuntoDati(D)}.` }),
      el('p', { testo: novita ? `Unisci: ${novita}. Il resto non cambia.` : 'Il file non porta nulla di nuovo: non c\'è niente da unire.' }),
      el('p', { testo: 'Sostituisci: resta solo il contenuto del file. Prima, in ogni caso, si esporta una copia dei dati di adesso.' }),
      el('div.azioni', {},
        el('button.btn', { type: 'button', testo: 'Annulla', onclick: () => f.close() }),
        el('button.btn', { type: 'button', id: 'sostituisci', testo: 'Sostituisci', onclick: () => { f.close(); applicaImportazione(nuovi, true); } }),
        novita !== '' && el('button.btn.principale', { type: 'button', id: 'unisci', testo: 'Unisci', onclick: () => { f.close(); applicaImportazione(nuovi, false); } })));
  } });
  document.body.append(scelta);
  scelta.click();
}

function applicaImportazione(nuovi, sostituisci) {
  const prima = D;
  esporta('{{NOME}}-prima-di-importare-' + giorno() + '.json');   // la copia di sicurezza, sempre (B22)
  D = sostituisci ? nuovi : unisciDati(D, nuovi);
  const rifai = () => { const riuscito = salva(); applicaPreferenze(); disegna(); return riuscito; };
  const esito = rifai() ? (sostituisci ? 'Dati sostituiti' : 'Dati uniti') : (sostituisci ? 'Sostituiti, non salvati' : 'Uniti, non salvati');   // non dice "fatto" se il salvataggio non è riuscito
  const segno = modifiche;
  // "Annulla" rimette i dati di prima, ma solo finché non sono cambiati ancora (qui o in un'altra scheda):
  // dopo, tornare alla fotografia cancellerebbe quelle modifiche. Resta la copia esportata.
  avviso(esito, { azione: { testo: 'Annulla', fai: () => {
    if (modifiche !== segno) { avviso('Non più annullabile: c\'è la copia', { durata: 6 }); return; }
    D = prima;
    rifai();
  } } });
}
