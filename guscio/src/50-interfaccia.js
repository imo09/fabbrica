// INTERFACCIA: i pezzi comuni a tutte le schermate. Ogni funzione restituisce un elemento pronto da mettere nella pagina.

// ---------- elementi ----------

// el('button.btn.principale', { type: 'button', testo: 'Salva', onclick: salva }, figli...)
// Dopo il nome del tag, i punti separano le classi. "testo" è il testo dentro; ciò che inizia per "on" è un evento.
function el(tag, attributi = {}, ...figli) {
  const [nome, ...classi] = tag.split('.');
  const nodo = document.createElement(nome);
  if (classi.length) nodo.className = classi.join(' ');
  for (const [chiave, valore] of Object.entries(attributi)) {
    if (valore === false || valore === null || valore === undefined) continue;
    if (chiave.startsWith('on')) nodo.addEventListener(chiave.slice(2), valore);
    else if (chiave === 'testo') nodo.textContent = valore;
    else nodo.setAttribute(chiave, valore === true ? '' : valore);
  }
  nodo.append(...figli.flat().filter(f => f !== false && f !== null && f !== undefined));
  return nodo;
}

// Icone a tratto (B18), su una griglia di 24: un solo tracciato per icona. L'ingranaggio è un ingranaggio vero, a otto denti (R3).
const ICONE = {
  ingranaggio: 'M10.3 4.9L10.6 2.4L13.4 2.4L13.7 4.9A7.3 7.3 0 0 1 15.8 5.8L17.8 4.2L19.8 6.2L18.2 8.2A7.3 7.3 0 0 1 19.1 10.3L21.6 10.6L21.6 13.4L19.1 13.7A7.3 7.3 0 0 1 18.2 15.8L19.8 17.8L17.8 19.8L15.8 18.2A7.3 7.3 0 0 1 13.7 19.1L13.4 21.6L10.6 21.6L10.3 19.1A7.3 7.3 0 0 1 8.2 18.2L6.2 19.8L4.2 17.8L5.8 15.8A7.3 7.3 0 0 1 4.9 13.7L2.4 13.4L2.4 10.6L4.9 10.3A7.3 7.3 0 0 1 5.8 8.2L4.2 6.2L6.2 4.2L8.2 5.8A7.3 7.3 0 0 1 10.3 4.9ZM12 9.1a2.9 2.9 0 1 0 0 5.8a2.9 2.9 0 0 0 0-5.8Z',
  info: 'M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18ZM12 11v5.2M12 7.7v.1',
  indietro: 'M14.5 5.5L8 12l6.5 6.5',
  freccia: 'M6.5 9.5L12 15l5.5-5.5',
  cestino: 'M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7'
};
function icona(nome) {
  const stampo = document.createElement('template');
  stampo.innerHTML = `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONE[nome]}"/></svg>`;
  return stampo.content.firstChild;
}

// ---------- avviso in basso, unico per tutta l'app (scheda S32) ----------
// avviso('Copia esportata')                                                  una notizia: dura 3 secondi
// avviso('Eliminata: Pane', { azione: { testo: 'Annulla', fai: rimetti } })   con un'azione: dura 6 secondi
// Sempre su una riga: il testo troppo lungo viene troncato. Al massimo due insieme: quando ne arriva un altro esce la notizia
// più vecchia. Un avviso con un'azione non viene mai spinto fuori: resta per tutto il suo tempo, perché chi lo vede conta
// di poterlo usare (P9). Solo per questo, quando più di uno ha un'azione ancora valida, possono essere più di due (errore E7).
function avviso(testo, { azione, durata = azione ? 6 : 3 } = {}) {
  const area = document.getElementById('avvisi');
  const notizie = area.querySelectorAll('.avviso:not(.con-azione)');
  if (area.children.length >= 2 && notizie.length) notizie[0].remove();
  let prima = null;   // dove stava il fuoco prima di passare sull'azione con il tasto Tab
  const togli = () => { if (prima && prima.isConnected && nodo.contains(document.activeElement)) prima.focus(); nodo.remove(); };
  const nodo = el('div.avviso' + (azione ? '.con-azione' : ''), {}, el('span', { testo }),
    azione && el('button.btn.piatto', { type: 'button', testo: azione.testo, onclick: () => { togli(); azione.fai(); },
      onkeydown: e => { if (e.key === 'Tab' && prima && prima.isConnected) { e.preventDefault(); prima.focus(); } } }));   // un altro Tab riporta dove si era
  area.append(nodo);
  setTimeout(togli, durata * 1000);
  // Da tastiera l'avviso è l'ultimo elemento della pagina e scadrebbe prima di arrivarci: il primo Tab porta sulla sua azione.
  if (azione) addEventListener('keydown', function salto(e) {
    if (e.key !== 'Tab') return;
    removeEventListener('keydown', salto, true);
    if (e.shiftKey || !nodo.isConnected) return;
    prima = document.activeElement;
    e.preventDefault();
    nodo.lastChild.focus();
  }, true);
  return nodo;
}

// ---------- striscia fissa sotto la barra: per ciò che non deve sparire da solo (Regola R10) ----------
// striscia('Non riesco a salvare.', [{ testo: 'Esporta', fai: esporta }], info('salvataggio'))
// Una frase corta, il resto lo spiega la "i". Una alla volta: la nuova sostituisce la vecchia.
function striscia(testo, azioni = [], aiuto) {
  document.getElementById('striscia').replaceChildren(el('p', { testo }),
    el('div.azioni', {}, azioni.map(a => el('button.btn', { type: 'button', testo: a.testo, onclick: a.fai })), aiuto));
}
function togliStriscia() { document.getElementById('striscia').replaceChildren(); }

// ---------- "i": la piccola icona tonda che spiega a richiesta (Regola R4) ----------
// info('tema') -> il pulsante. Apre un riquadro con titolo, testo breve e il rimando alla Guida.
// Il riquadro si chiude toccando fuori, con Esc, o toccando di nuovo la "i". Ce n'è al massimo uno aperto.
let infoAperta = null;   // { pulsante, riquadro }
function chiudiInfo() {
  if (!infoAperta) return;
  const { pulsante, riquadro } = infoAperta;
  infoAperta = null;
  if (riquadro.contains(document.activeElement)) pulsante.focus();   // da tastiera il fuoco torna sulla "i" di partenza
  riquadro.remove();
  pulsante.setAttribute('aria-expanded', 'false');
}
// Posizione del riquadro: sopra il blocco che la "i" spiega (etichetta e controllo), o sotto se sopra non c'è posto.
// Così non copre mai ciò che sta spiegando. Resta nei margini della colonna e segue la pagina che scorre;
// quando la sua "i" esce dalla vista si chiude.
function mettiInfo() {
  if (!infoAperta) return;
  const { pulsante, riquadro } = infoAperta;
  const p = pulsante.getBoundingClientRect(), r = riquadro.getBoundingClientRect();
  const blocco = (pulsante.closest('.campo, .riga') || pulsante).getBoundingClientRect();
  const colonna = document.getElementById('vista').getBoundingClientRect();
  const testata = document.querySelector('.testata').getBoundingClientRect().bottom;
  const centro = p.top + p.height / 2;
  if (!pulsante.closest('.testata') && (centro < testata || centro > innerHeight)) { chiudiInfo(); return; }
  const sopra = blocco.top - r.height - 6 >= testata;
  riquadro.style.top = (sopra ? blocco.top - r.height - 6 : blocco.bottom + 6) + 'px';
  riquadro.style.left = Math.max(colonna.left + 16, Math.min(p.left + p.width / 2 - r.width / 2, colonna.right - 16 - r.width)) + 'px';
}
function info(chiave) {
  const voce = AIUTO[chiave];
  if (!voce) throw new Error('Manca la voce di aiuto "' + chiave + '" in 40-aiuto.js');
  const pulsante = el('button.i', { type: 'button', 'data-i': chiave, 'aria-label': 'Informazioni: ' + voce.titolo, 'aria-expanded': 'false', onclick: () => {
    if (infoAperta) { chiudiInfo(); return; }   // era la sua: toccarla di nuovo la chiude
    const riquadro = el('div.riquadro', { role: 'dialog', 'aria-label': voce.titolo },
      el('h3', { testo: voce.titolo }), el('p', { testo: voce.breve }),
      el('a.rimando', { href: '#guida/' + chiave, testo: 'Approfondisci' }));
    pulsante.after(riquadro);
    pulsante.setAttribute('aria-expanded', 'true');
    infoAperta = { pulsante, riquadro };
    mettiInfo();
  } }, icona('info'));
  return pulsante;
}
// Un tocco fuori dal riquadro lo chiude soltanto: non arriva a ciò che sta sotto (niente azioni fatte per sbaglio).
addEventListener('click', evento => {
  if (!infoAperta || infoAperta.riquadro.contains(evento.target) || infoAperta.pulsante.contains(evento.target)) return;
  evento.preventDefault();
  evento.stopPropagation();
  chiudiInfo();
}, true);
addEventListener('keydown', evento => { if (evento.key === 'Escape') chiudiInfo(); });
addEventListener('scroll', mettiInfo, { passive: true });
addEventListener('resize', mettiInfo);

// ---------- controlli ----------

// campo('Tema', info('tema'), controllo): l'etichetta, accanto la sua "i", sotto il controllo
function campo(etichetta, aiuto, controllo) {
  return el('div.campo', {}, el('div.campo-testa', {}, el('span.etichetta', { testo: etichetta }), aiuto), controllo);
}

// segmenti('tema', 'Tema', [['auto', 'Automatico'], ['chiaro', 'Chiaro']], 'auto', valore => ...): scelte brevi su una riga (R8)
function segmenti(nome, etichetta, opzioni, attuale, alCambio) {
  return el('div.segmenti', { role: 'group', 'aria-label': etichetta }, opzioni.map(([valore, testo]) =>
    el('button', { type: 'button', id: nome + '-' + valore, 'aria-pressed': String(valore === attuale), testo, onclick: () => alCambio(valore) })));
}

// interruttore('aiuti', 'Icone di aiuto', true, acceso => ...)
function interruttore(nome, etichetta, acceso, alCambio) {
  return el('button.interruttore', { type: 'button', id: nome, role: 'switch', 'aria-label': etichetta, 'aria-checked': String(acceso), onclick: () => alCambio(!acceso) });
}

// sezione('voci', 'Voci', '8 voci', contenuto...): sezione chiudibile con il riassunto nella testata (R8, S20).
// Le sezioni aperte si ricordano finché l'app è aperta, così ridisegnare la schermata non le richiude.
const sezioniAperte = new Set(['aspetto', 'aiuto']);   // quelle aperte in partenza; una schermata aggiunge le sue con sezioniAperte.add('nome')
function sezione(nome, titolo, riassunto, ...contenuto) {
  return el('details.sezione.scheda', { id: nome, open: sezioniAperte.has(nome), ontoggle: e => { e.target.open ? sezioniAperte.add(nome) : sezioniAperte.delete(nome); } },
    el('summary', {}, el('span.sezione-titolo', { testo: titolo }), el('span.sezione-riassunto', { testo: riassunto }), icona('freccia')),
    el('div.sezione-corpo', {}, contenuto));
}

// finestra('Importa', contenuto...) -> la finestra di scelta, già aperta. Si chiude con finestra.close() dai suoi pulsanti,
// con Esc, toccando il velo intorno, o con il tasto Indietro, che chiude lei e lascia la schermata dov'era (B8, errore E2):
// finché è aperta tiene un passo in più nella cronologia, e lo restituisce quando si chiude in un altro modo.
function finestra(etichetta, ...contenuto) {
  const f = el('dialog.finestra', { 'aria-label': etichetta,
    onclick: e => { if (e.target === f) f.close(); },
    onclose: () => { f.remove(); if (history.state && history.state.finestra) history.back(); } }, el('div', {}, contenuto));
  document.body.append(f);
  f.showModal();
  history.pushState({ ...history.state, finestra: true }, '');
  return f;
}
addEventListener('popstate', () => { const f = document.querySelector('dialog[open]'); if (f) f.close(); });

// scarica('copia.json', testo): fa scaricare un file creato sul momento
function scarica(nomeFile, testo, tipo = 'application/json') {
  const indirizzo = URL.createObjectURL(new Blob([testo], { type: tipo }));
  const legame = el('a', { href: indirizzo, download: nomeFile });
  document.body.append(legame);
  legame.click();
  legame.remove();
  setTimeout(() => URL.revokeObjectURL(indirizzo), 10000);
}
