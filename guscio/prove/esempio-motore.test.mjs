// Prove del motore dell'ESEMPIO: le voci con nome e importo. DA SOSTITUIRE insieme a src/25-motore.js
// e alla parte "forma dei dati" di src/30-archivio.js, con le prove delle regole dell'app vera.
import test from 'node:test';
import assert from 'node:assert/strict';
import { carica, depositoFinto } from './carica.mjs';

const MOTORE = ['20-formati.js', '25-motore.js', '30-archivio.js'];
const CHIAVE = '{{NOME}}-dati';
const uguale = (a, b) => assert.deepEqual(JSON.parse(JSON.stringify(a)), JSON.parse(JSON.stringify(b)));

test('voci di esempio: ordine e somma', () => {
  const m = carica(MOTORE), voci = m('VOCI_DI_ESEMPIO'), ordina = m('ordinaVoci');
  assert.equal(voci.length, 8);
  assert.equal(m('sommaVoci')(voci), 1380.44);
  assert.equal(ordina(voci, 'importo')[0].nome, 'Affitto');
  assert.equal(ordina(voci, 'nome')[0].nome, 'Abbonamento ai mezzi');
  assert.equal(ordina(voci, 'recenti')[0].nome, 'Palestra');
  assert.equal(voci[0].nome, 'Affitto', 'ordinare non cambia l\'elenco di partenza');
  const nuova = m('nuovaVoce')('Pane', 2.499);
  assert.equal(nuova.importo, 2.5);
  assert.ok(nuova.id && nuova.modificato > 0);
});

test('dati di partenza: con le voci di esempio alla prima apertura, senza per chi ricomincia', () => {
  const m = carica(MOTORE);
  assert.equal(m('datiNuovi')().voci.length, 8);
  assert.equal(m('datiNuovi')(false).voci.length, 0);
  uguale(m('datiNuovi')().imp, { tema: 'auto', avvio: 'tempo', aiuti: true, ordine: 'recenti' });
  assert.equal(m('riassuntoDati')(m('datiNuovi')()), '8 voci');
  assert.equal(m('riassuntoDati')({ voci: [1] }), '1 voce');
});

for (const [caso, grezzo] of [['forma sbagliata', '{"voci":"tante"}'], ['voce senza importo', '{"voci":[{"id":"a","nome":"Pane"}]}'], ['voce con importo non numerico', '{"voci":[{"id":"a","nome":"Pane","importo":"due"}]}']]) {
  test('dati illeggibili (' + caso + '): riconosciuti e non sovrascritti', () => {
    const deposito = depositoFinto({ [CHIAVE]: grezzo }), m = carica(MOTORE, { localStorage: deposito });
    assert.equal(m('leggiArchivio')().esito, 'illeggibile');
    assert.equal(m('salvaArchivio')(m('datiNuovi')()), false);
    assert.equal(deposito.mappa.get(CHIAVE), grezzo);
  });
}

test('controlla: tiene i campi in più di una voce e toglie i doppioni con lo stesso id', () => {
  const controlla = carica(MOTORE)('controlla');
  const d = controlla({ voci: [{ id: 'a', nome: 'Pane', importo: 2.5, nota: 'integrale' }, { id: 'b', nome: 'Latte', importo: 1, modificato: 5 }, { id: 'b', nome: 'Latte fresco', importo: 1.2, modificato: 9 }] });
  uguale(d.voci, [{ id: 'a', nome: 'Pane', importo: 2.5, nota: 'integrale', modificato: 0 }, { id: 'b', nome: 'Latte fresco', importo: 1.2, modificato: 9 }]);
});

test('unione dei dati: voci nuove e aggiornate, preferenze di chi unisce, anteprima a parole', () => {
  const m = carica(MOTORE), controlla = m('controlla');
  const miei = controlla({ voci: [{ id: 'a', nome: 'Pane', importo: 2, modificato: 10 }, { id: 'b', nome: 'Latte', importo: 1, modificato: 20 }], imp: { ordine: 'nome' } });
  const altri = controlla({ voci: [{ id: 'a', nome: 'Pane nero', importo: 2.2, modificato: 15 }, { id: 'b', nome: 'Latte vecchio', importo: 9, modificato: 5 }, { id: 'd', nome: 'Sale', importo: 0.5, modificato: 1 }], imp: { ordine: 'importo' } });
  const insieme = m('unisciDati')(miei, altri);
  uguale(insieme.voci.map(v => v.nome).sort(), ['Latte', 'Pane nero', 'Sale']);
  assert.equal(insieme.imp.ordine, 'nome');
  assert.equal(m('novitaUnione')(miei, altri), '1 voce nuova, 1 aggiornata');
  assert.equal(m('novitaUnione')(miei, controlla({ voci: [{ id: 'x', nome: 'A', importo: 1 }, { id: 'y', nome: 'B', importo: 1 }] })), '2 voci nuove');
  assert.equal(m('novitaUnione')(altri, miei), '1 aggiornata');
  assert.equal(m('novitaUnione')(miei, miei), '');
});
