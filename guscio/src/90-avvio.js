// AVVIO: percorsi fra le schermate, disegno, partenza dell'app.

// ---------- percorsi ----------
// L'indirizzo dopo il # dice quale schermata mostrare: niente = esempio, #impostazioni, #guida, #guida/tema.
// Così il tasto Indietro del telefono torna alla schermata precedente senza uscire dall'app (errore E2).
const VISTE = {
  '': { titolo: '{{NOME}}', vista: () => vistaEsempio() },
  impostazioni: { titolo: 'Impostazioni', vista: () => vistaImpostazioni() },
  guida: { titolo: 'Guida', vista: chiave => vistaGuida(chiave) }
};
const percorso = () => { const [nome, chiave] = location.hash.slice(1).split('/'); return VISTE[nome] ? [nome, chiave] : ['', undefined]; };

// disegna(): ricostruisce la schermata dai dati. Si chiama dopo ogni modifica.
// Ciò che si stava scrivendo nei campi non si perde: resta anche passando da un'altra schermata, finché il modulo non lo usa.
// Il fuoco torna sul controllo che lo aveva.
const bozze = {};   // testo dei campi, per id
try { Object.assign(bozze, JSON.parse(sessionStorage.getItem('{{NOME}}-bozze'))); sessionStorage.removeItem('{{NOME}}-bozze'); } catch (e) {}
function raccogliBozze() { for (const casella of document.querySelectorAll('#vista input[id], #vista textarea[id]')) bozze[casella.id] = casella.value; }
// ricarica(): quando la pagina deve ricaricarsi da sola (versione nuova), ciò che si stava scrivendo torna al suo posto
function ricarica() {
  raccogliBozze();
  try { sessionStorage.setItem('{{NOME}}-bozze', JSON.stringify(bozze)); } catch (e) {}
  location.reload();
}
function disegna() {
  const [nome, chiave] = percorso(), { titolo, vista } = VISTE[nome];
  const pagina = document.getElementById('vista'), fuoco = document.activeElement && document.activeElement.id;
  chiudiInfo();
  raccogliBozze();
  const t = document.getElementById('titolo');
  t.textContent = titolo;
  t.classList.toggle('nome-app', nome === '');
  document.title = nome === '' ? titolo : titolo + ' - {{NOME}}';
  document.getElementById('indietro').hidden = nome === '';
  document.getElementById('ingranaggio').hidden = nome === 'impostazioni' || nome === 'guida';   // dove non porterebbe altrove non c'è
  pagina.replaceChildren(...vista(chiave).filter(Boolean));
  for (const casella of pagina.querySelectorAll('input[id], textarea[id]')) if (bozze[casella.id]) casella.value = bozze[casella.id];
  if (fuoco && document.getElementById(fuoco)) document.getElementById(fuoco).focus();
}

// cambio di schermata: disegna e porta in cima, oppure sulla voce della Guida richiesta
function rotta() {
  disegna();
  const [nome, chiave] = percorso();
  const voce = nome === 'guida' && chiave && document.getElementById('guida-' + chiave);
  if (voce) voce.scrollIntoView(); else scrollTo(0, 0);
}

// Ogni passo dentro l'app porta il suo numero: "Indietro" in barra torna di un passo solo se quel passo esiste,
// altrimenti porta alla schermata principale. Mai fuori dall'app.
let passo = 0;
function segnaPasso() {
  if (!history.state) history.replaceState({ passo: passo + 1 }, '');
  passo = history.state.passo;
}
function indietro(evento) {
  evento.preventDefault();
  if (passo > 0) { history.back(); return; }
  history.replaceState({ passo: 0 }, '', '#');
  rotta();
}

// ---------- partenza ----------
function parti() {
  applicaPreferenze();
  passo = history.state.passo;
  addEventListener('hashchange', () => { segnaPasso(); rotta(); });
  document.getElementById('indietro').addEventListener('click', indietro);
  rotta();
  chiediProtezione();
}

// Dati salvati che non si leggono (Regola R10): l'app non riparte vuota. Dice che cosa è successo davvero e lascia scegliere.
// "Ricomincia" scrive sopra i dati vecchi: lo fa subito solo se una copia esiste (messa da parte, o scaricata adesso);
// altrimenti chiede un sì esplicito.
function recupero({ grezzo, daParte, piuNuovi }) {
  let scaricati = false;
  const scaricaGrezzi = () => { scaricaDaParte(grezzo); scaricati = true; };
  const riparti = () => {
    const adesso = leggiArchivio();   // un'altra scheda può aver già ricominciato: allora si prende ciò che c'è, senza sovrascrivere
    sbloccaArchivio();
    if (adesso.esito === 'ok') D = adesso.dati; else { D = datiNuovi(false); salva(); }
    parti();
  };
  document.getElementById('ingranaggio').hidden = true;
  document.getElementById('vista').replaceChildren(el('section.scheda.recupero', { role: 'alert' },
    el('h2', { testo: piuNuovi ? 'Dati di una versione più nuova' : 'I dati salvati non si leggono' }),
    el('p', { testo: daParte ? 'Non è stato cancellato nulla: i dati sono stati messi da parte così come sono.'
      : 'Non è stato cancellato nulla, ma manca lo spazio per metterne da parte una copia: scaricali prima di ricominciare.' }),
    el('p', { testo: piuNuovi ? 'Li ha scritti una versione più nuova dell\'app: ricarica la pagina con la rete attiva per aggiornarla. Ricominciare serve solo se non basta.'
      : 'Scaricali per conservarli, poi puoi ricominciare con un archivio nuovo.' }),
    el('div.azioni', {},
      el('button.btn.principale', { type: 'button', id: 'scarica-grezzi', testo: 'Scarica i dati', onclick: scaricaGrezzi }),
      el('button.btn', { type: 'button', id: 'ricomincia', testo: 'Ricomincia', onclick: () => {
        if (daParte || scaricati) { riparti(); return; }
        const f = finestra('Ricomincia',
          el('h2', { testo: 'Cancellare i dati vecchi?' }),
          el('p', { testo: 'Non sono stati messi da parte né scaricati: ricominciando non si recuperano più.' }),
          el('div.azioni', {},
            el('button.btn', { type: 'button', testo: 'Annulla', onclick: () => f.close() }),
            el('button.btn', { type: 'button', id: 'cancella', testo: 'Cancella e ricomincia', onclick: () => { f.close(); riparti(); } }),
            el('button.btn.principale', { type: 'button', id: 'scarica-prima', testo: 'Scarica i dati', onclick: () => { scaricaGrezzi(); f.close(); } })));
      } }))));
}

function avvia() {
  document.getElementById('ingranaggio').append(icona('ingranaggio'));
  document.getElementById('indietro').append(icona('indietro'));
  if (!history.state) history.replaceState({ passo: 0 }, '');   // il primo passo dentro l'app
  if (history.state.finestra) history.back();                   // pagina ricaricata con una finestra aperta: il suo passo in più si restituisce
  servizio();   // parte comunque: se i dati non si leggono, una versione nuova può ancora arrivare
  const letto = leggiArchivio();
  if (letto.esito === 'illeggibile') { recupero(letto); return; }
  D = letto.dati;
  if (letto.esito === 'chiuso') striscia('Archivio negato: nulla resta salvato.',
    [{ testo: 'Esporta', fai: () => esporta() }, { testo: 'Riprova', fai: () => location.reload() }], info('salvataggio'));
  parti();
}
avvia();
