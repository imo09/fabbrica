// SCHERMATA DI ESEMPIO - DA SOSTITUIRE con le schermate dell'app vera.
// Mostra gli accorgimenti della Regola R8 (schermate basse): risposta in alto e dettaglio sotto, azione principale raggiungibile
// senza scorrere, scelte brevi su una riga, sezioni chiudibili con il riassunto nella testata, elenco con i primi elementi e "Altri N".
// Una schermata è una funzione che restituisce gli elementi da mostrare; dopo ogni modifica: salva() e disegna().

const PRIMI = 5;          // quanti elementi mostra l'elenco prima di "Altri N" (S19)
const IMPORTO_MASSIMO = 999999999.99;
let tuttiVisibili = false;
sezioniAperte.add('voci');   // la sezione dell'elenco parte aperta

function vistaEsempio() {
  const voci = ordinaVoci(D.voci, D.imp.ordine);
  const piuAlta = ordinaVoci(voci, 'importo')[0];
  const mostrate = tuttiVisibili ? voci : voci.slice(0, PRIMI);
  if (!voci.length) sezioniAperte.add('nuova');   // stato vuoto: un solo messaggio e il modulo già aperto (S26)

  return [
    el('div.marca', {}, el('span', { testo: 'Schermata di esempio, da sostituire' }), info('esempio')),

    // la risposta prima del dato (B10): in alto la frase, sotto ciò che la spiega
    el('section.scheda.blocco', {},
      voci.length ? el('p.risposta', {}, 'In tutto ', el('span.mono', { testo: importo(sommaVoci(voci)) })) : el('p.risposta', { testo: 'Ancora nessuna voce' }),   // le cifre in Space Mono (B17)
      el('p.tenue', { testo: voci.length ? `La più alta è ${piuAlta.nome}, ${importo(piuAlta.importo)}.` : 'Aggiungi la prima qui sotto.' })),

    // l'azione più comune sta in alto, a un tocco dalla prima schermata
    sezione('nuova', 'Aggiungi una voce', '',
      el('form.modulo', { id: 'nuova-voce', novalidate: true, onsubmit: aggiungiVoce },
        el('label.etichetta', { for: 'nome', testo: 'Nome' }),
        el('input.casella', { id: 'nome', name: 'nome', autocomplete: 'off', maxlength: 60 }),
        campo('Importo', info('importo'), el('input.casella.mono', { id: 'importo', name: 'importo', 'aria-label': 'Importo', inputmode: 'decimal', autocomplete: 'off', placeholder: '0,00' })),
        el('p.errore', { id: 'errore-voce', role: 'alert' }),   // l'errore si scrive qui, accanto al campo: non copre nulla
        el('button.btn.principale', { type: 'submit', testo: 'Aggiungi' }))),

    voci.length > 0 && sezione('voci', 'Voci', conta(voci.length, 'voce', 'voci'),
      // scelta breve su una riga, con la sua "i" accanto: l'ordine dell'elenco
      el('div.riga', {}, segmenti('ordine', 'Ordine delle voci', [['recenti', 'Recenti'], ['nome', 'Nome'], ['importo', 'Importo']], D.imp.ordine, v => imposta('ordine', v)), info('ordine')),
      el('ul.elenco', {}, mostrate.map(v => el('li', {},
        el('span.cresce', { testo: v.nome }),
        el('span.mono.importo', { testo: importo(v.importo) }),
        el('button.bi', { type: 'button', id: 'elimina-' + v.id, 'aria-label': 'Elimina ' + v.nome, onclick: () => eliminaVoce(v) }, icona('cestino'))))),
      voci.length > PRIMI && el('button.btn.piatto', { type: 'button', id: 'altri', testo: tuttiVisibili ? 'Mostra meno' : 'Altri ' + (voci.length - PRIMI), onclick: () => { tuttiVisibili = !tuttiVisibili; disegna(); } }))
  ];
}

// Il modulo dice quale campo è sbagliato, lì accanto, e ci porta il fuoco. Dopo l'aggiunta conferma e torna pronto sul Nome.
function aggiungiVoce(evento) {
  evento.preventDefault();
  const modulo = evento.target, nome = modulo.nome.value.trim(), valore = leggiNumero(modulo.importo.value);
  const troppo = Math.abs(valore) > IMPORTO_MASSIMO;
  const sbagliato = !nome ? modulo.nome : Number.isNaN(valore) || troppo ? modulo.importo : null;
  for (const casella of [modulo.nome, modulo.importo]) casella.setAttribute('aria-invalid', String(casella === sbagliato));
  document.getElementById('errore-voce').textContent = !sbagliato ? '' : sbagliato === modulo.nome ? 'Manca il nome.' : troppo ? 'L\'importo è troppo grande.' : 'L\'importo non è un numero: scrivi per esempio 12,50.';
  if (sbagliato) { sbagliato.focus(); return; }
  D.voci.push(nuovaVoce(nome, valore));
  modulo.reset();   // la bozza è stata usata: i campi tornano vuoti
  salva();
  disegna();
  document.getElementById('nome').focus();
  avviso('Aggiunta: ' + nome);
}

// Eliminare non chiede conferma: l'avviso in basso offre "Annulla" (S30, B21). Le eliminazioni ravvicinate stanno in un solo
// avviso, che le riprende tutte: così nessun "Annulla" viene perso e gli avvisi non si impilano.
let eliminate = [], avvisoElimina = null;
function eliminaVoce(voce) {
  const pulsanti = [...document.querySelectorAll('.elenco .bi')], qui = pulsanti.findIndex(b => b.id === 'elimina-' + voce.id);
  const vicino = pulsanti[qui + 1] || pulsanti[qui - 1];   // da tastiera il fuoco passa alla riga vicina
  if (avvisoElimina && avvisoElimina.isConnected) avvisoElimina.remove(); else eliminate = [];
  const insieme = eliminate = [...eliminate, voce];
  D.voci = D.voci.filter(v => v.id !== voce.id);
  salva();
  disegna();
  const prossimo = document.getElementById(vicino ? vicino.id : 'nome');
  if (prossimo) prossimo.focus();
  avvisoElimina = avviso(insieme.length === 1 ? 'Eliminata: ' + voce.nome : 'Eliminate ' + insieme.length + ' voci',
    { azione: { testo: 'Annulla', fai: () => { D.voci.push(...insieme.filter(v => !D.voci.some(c => c.id === v.id))); salva(); disegna(); } } });   // solo quelle che non ci sono già: mai una voce doppia
}
