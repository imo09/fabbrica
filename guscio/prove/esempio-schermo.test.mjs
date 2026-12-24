// Prove a schermo della SCHERMATA DI ESEMPIO (src/60-esempio.js): la risposta in alto, il modulo, l'elenco, le eliminazioni,
// l'unione delle voci. DA SOSTITUIRE insieme all'esempio, con le prove delle schermate dell'app vera: restano come modello
// di ciò che vale la pena provare (errori del modulo, bozze, Annulla, stato vuoto, due schede).
// Le prove della dotazione comune stanno in schermo.test.mjs e non dipendono da queste.
import assert from 'node:assert/strict';
import { giri, NOME, CHIAVE, AIUTO, ruolo, rgb, pausa, finche, apri, vai, scarico, importa, finestraChiusa, finestraAperta, avvisoIntero, svuotaAvvisi, guasta, ripara, composta } from './banco.mjs';

const TESTO_2 = ruolo('testo-2');

giri('schermata di esempio', async ({ t, p, contesto, ascolta, largo, tema, immagine }) => {
  const quante = () => p.evaluate(() => D.voci.length);
  const nomi = q => (q || p).evaluate(() => D.voci.map(v => v.nome).sort());
  const salvate = () => p.evaluate(k => JSON.parse(localStorage.getItem(k)).voci.map(v => v.nome).sort(), CHIAVE);
  const manda = () => p.click('#nuova-voce button[type="submit"]');
  await apri(p);

  await t.test('schermata bassa: risposta in alto, azione principale nella prima schermata, segmenti su una riga, sezione con riassunto, "Altri N"', async () => {
    if (largo === 390 && tema === 'chiaro') await immagine('esempio');
    const s = await p.evaluate(() => {
      const r = e => document.querySelector(e).getBoundingClientRect(), seg = [...document.querySelectorAll('.segmenti button')].map(b => Math.round(b.getBoundingClientRect().top));
      return { rispostaInAlto: r('.risposta').top < r('#nuova').top && r('#nuova').top < r('.elenco').top, risposta: document.querySelector('.risposta').textContent, dettaglio: document.querySelector('.blocco .tenue').textContent,
        cifreInMono: getComputedStyle(document.querySelector('.risposta .mono')).fontFamily.includes('Space Mono') && getComputedStyle(document.querySelector('.elenco .importo')).fontFamily.includes('Space Mono'),
        azioneInVista: r('#nuova summary').bottom <= innerHeight, moduloChiuso: !document.getElementById('nuova').open, primaRigaInVista: r('.elenco li').bottom <= innerHeight, unaRiga: new Set(seg).size === 1 && seg.length === 3,
        riassunto: document.querySelector('#voci .sezione-riassunto').textContent, righe: document.querySelectorAll('.elenco li').length, altri: document.getElementById('altri').textContent,
        colonna: Math.round(r('#vista').width), unaVolta: document.getElementById('vista').textContent.split('8 voci').length - 1 };
    });
    assert.deepEqual(s, { rispostaInAlto: true, risposta: 'In tutto 1.380,44\u00a0€', dettaglio: 'La più alta è Affitto, 650,00\u00a0€.', cifreInMono: true, azioneInVista: true, moduloChiuso: true, primaRigaInVista: true, unaRiga: true,
      riassunto: '8 voci', righe: 5, altri: 'Altri 3', colonna: Math.min(largo, 672), unaVolta: 1 });
    await composta(p, 'esempio');
    // aperto, il modulo sta tutto nella prima schermata, senza scorrere
    await p.click('#nuova summary');
    assert.ok(await p.evaluate(() => document.querySelector('#nuova-voce button[type="submit"]').getBoundingClientRect().bottom <= innerHeight && scrollY === 0), 'modulo intero a schermo');
    await composta(p, 'esempio con il modulo aperto');
    // stessa distanza fra etichetta e campo, con o senza la "i"; il segnaposto usa un ruolo del tema
    assert.ok(await p.evaluate(() => { const g = (a, b) => document.querySelector(b).getBoundingClientRect().top - document.querySelector(a).getBoundingClientRect().bottom; return Math.abs(g('label[for="nome"]', '#nome') - g('#nuova .campo-testa .etichetta', '#importo')) <= 3; }));
    assert.equal(await p.evaluate(() => getComputedStyle(document.getElementById('importo'), '::placeholder').color), rgb(TESTO_2[tema]));
    await p.click('#nuova summary');
    await p.click('#voci summary');   // chiusa: il riassunto resta nella testata e la pagina si accorcia
    assert.deepEqual(await p.evaluate(() => [document.getElementById('voci').open, document.getElementById('voci').getBoundingClientRect().height < 60, document.querySelector('.elenco').checkVisibility({ contentVisibilityAuto: true }), document.querySelector('#voci .sezione-riassunto').textContent]), [false, true, false, '8 voci']);
    await p.click('#voci summary');
    await p.click('#altri');
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('.elenco li').length, document.getElementById('altri').textContent]), [8, 'Mostra meno']);
    // righe su una o più righe di testo: la stessa aria sopra e sotto, nome e importo sulla stessa linea di base
    const righe = await p.evaluate(() => [...document.querySelectorAll('.elenco li')].map(li => {
      const giro = document.createRange(); giro.selectNodeContents(li.querySelector('.cresce'));
      const testo = giro.getBoundingClientRect(), riga = li.getBoundingClientRect();
      const base = e => { const s = document.createElement('span'); s.style.cssText = 'display:inline-block;width:0;height:0'; e.prepend(s); const y = s.getBoundingClientRect().bottom; s.remove(); return y; };
      return { sopra: Math.round(testo.top - riga.top), sotto: Math.round(riga.bottom - testo.bottom), base: Math.round(base(li.querySelector('.cresce')) - base(li.querySelector('.importo'))) };
    }));
    for (const r of righe) assert.deepEqual([r.sopra >= 10, Math.abs(r.sopra - r.sotto) <= 2, r.base], [true, true, 0], JSON.stringify(r));
    await p.click('#altri');
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('.elenco li').length, document.getElementById('altri').textContent]), [5, 'Altri 3'], 'l\'elenco lungo si riaccorcia');
    await p.click('#ordine-importo');
    assert.equal(await p.textContent('.elenco li .cresce'), 'Affitto');
    await p.click('#ordine-recenti');
  });

  await t.test('le "i" dell\'esempio non coprono ciò che spiegano; il tocco fuori non elimina; senza icone la riga in cima resta composta', async () => {
    const nonCopre = chiave => p.evaluate(chiave => { const pulsante = document.querySelector(`[data-i="${chiave}"]`), b = document.querySelector('.riquadro').getBoundingClientRect(), s = (pulsante.closest('.campo, .riga') || pulsante).getBoundingClientRect();
      return [document.querySelector('.riquadro h3').textContent, b.bottom <= s.top || b.top >= s.bottom, b.left >= 0 && b.right <= innerWidth]; }, chiave);
    for (const chiave of ['esempio', 'ordine']) {
      await p.click(`[data-i="${chiave}"]`);
      assert.deepEqual(await nonCopre(chiave), [AIUTO[chiave].titolo, true, true]);
      await p.keyboard.press('Escape');
    }
    await p.click('[data-i="ordine"]'); await p.click('.elenco li button');   // un tocco sul cestino, a riquadro aperto: chiude soltanto
    assert.deepEqual(await p.evaluate(() => [document.querySelectorAll('.riquadro').length, D.voci.length, document.querySelectorAll('.avviso').length]), [0, 8, 0]);
    await p.click('#nuova summary'); await p.click('[data-i="importo"]');
    assert.deepEqual(await nonCopre('importo'), [AIUTO.importo.titolo, true, true]);
    await p.keyboard.press('Escape'); await p.click('#nuova summary');
    const marca = () => p.evaluate(() => Math.round(document.querySelector('.marca').getBoundingClientRect().height));
    const conLeIcone = await marca();
    await p.evaluate(() => imposta('aiuti', false));
    assert.deepEqual([await marca(), conLeIcone >= 32], [conLeIcone, true]);
    await composta(p, 'esempio senza icone');
    await p.evaluate(() => imposta('aiuti', true));
  });

  await t.test('eliminazioni di fila: un solo avviso che le riprende tutte; stato vuoto con un solo messaggio e il modulo aperto; "1 voce"', async () => {
    await p.evaluate(() => scrollTo(0, 0));
    for (let n = 8; n > 0; n--) {
      if (n === 1) assert.deepEqual(await p.evaluate(() => [document.querySelector('#voci .sezione-riassunto').textContent, document.getElementById('altri')]), ['1 voce', null]);
      await p.click('.elenco li button');
      assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.avviso')].map(a => a.textContent)), [n === 8 ? 'Eliminata: PalestraAnnulla' : `Eliminate ${9 - n} voci` + 'Annulla'], 'un solo avviso, che conta tutte le eliminazioni');
    }
    const vuoto = await p.evaluate(() => ({ risposta: document.querySelector('.risposta').textContent, invito: document.querySelector('.blocco .tenue').textContent, messaggi: (document.getElementById('vista').textContent.match(/essuna voce/g) || []).length,
      elenco: !!document.getElementById('voci'), ordine: !!document.getElementById('ordine-recenti'), moduloAperto: document.getElementById('nuova').open, fuoco: document.activeElement.id }));
    assert.deepEqual(vuoto, { risposta: 'Ancora nessuna voce', invito: 'Aggiungi la prima qui sotto.', messaggi: 1, elenco: false, ordine: false, moduloAperto: true, fuoco: 'nome' });
    await composta(p, 'stato vuoto');
    await p.click('.avviso button');   // Annulla: tornano tutte e otto
    assert.deepEqual(await p.evaluate(() => [D.voci.length, JSON.parse(localStorage.getItem(CHIAVE_DATI)).voci.length, document.querySelectorAll('.avviso').length, document.querySelector('.risposta').textContent]), [8, 8, 0, 'In tutto 1.380,44\u00a0€']);
  });

  await t.test('eliminare con un altro avviso a schermo e da tastiera: l\'Annulla c\'è sempre, il fuoco resta nell\'elenco', async () => {
    // con un avviso di versione in attesa, tre eliminazioni di fila: l'Annulla c'è ancora e le riprende tutte e tre
    await p.evaluate(() => avviso('Nuova versione pronta', { durata: 10, azione: { testo: 'Aggiorna', fai: () => {} } }));
    for (let n = 0; n < 3; n++) await p.click('.elenco li button');
    assert.deepEqual(await p.evaluate(() => [D.voci.length, [...document.querySelectorAll('.avviso > span')].map(s => s.textContent)]), [5, ['Nuova versione pronta', 'Eliminate 3 voci']]);
    await avvisoIntero(p, 'Nuova versione pronta'); await avvisoIntero(p, 'Eliminate 3 voci');
    await composta(p, 'due avvisi');
    await p.click('.avviso >> nth=1 >> button');
    assert.deepEqual([await quante(), (await salvate()).length, await p.evaluate(() => [...document.querySelectorAll('.avviso > span')].map(s => s.textContent))], [8, 8, ['Nuova versione pronta']]);
    await svuotaAvvisi(p);
    // tastiera: Invio sul cestino, il fuoco passa alla riga vicina; Tab va su "Annulla", un altro Tab riporta alla riga
    await p.focus('.elenco li button');
    await p.keyboard.press('Enter');
    const fuoco = () => p.evaluate(() => document.activeElement.id || document.activeElement.textContent);
    const vicina = await fuoco();
    assert.deepEqual([await quante(), vicina.startsWith('elimina-')], [7, true], 'dopo Elimina il fuoco è sulla riga vicina');
    await p.keyboard.press('Tab');
    assert.equal(await fuoco(), 'Annulla', '"Annulla" è il passo successivo del Tab');
    await p.keyboard.press('Tab');
    assert.equal(await fuoco(), vicina, 'un altro Tab riporta dove si era');
    await p.keyboard.press('Enter');   // seconda eliminazione, poi Tab e Invio su "Annulla": tornano tutte e due
    await p.keyboard.press('Tab');
    await p.keyboard.press('Enter');
    assert.deepEqual([await quante(), (await fuoco()).startsWith('elimina-'), await p.locator('.avviso').count()], [8, true, 0], 'annullato da tastiera, il fuoco resta nell\'elenco');
  });

  await t.test('modulo: l\'errore nomina il campo, ci porta il fuoco e non copre nulla; ciò che si sta scrivendo non si perde; conferma dopo "Aggiungi"', async () => {
    await vai(p, '');
    const stato = () => p.evaluate(() => { const e = document.getElementById('errore-voce').getBoundingClientRect(), tocca = s => { const r = document.querySelector(s).getBoundingClientRect(); return !(e.bottom <= r.top || e.top >= r.bottom); };
      return { errore: document.getElementById('errore-voce').textContent, fuoco: document.activeElement.id, segnati: [...document.querySelectorAll('[aria-invalid="true"]')].map(c => c.id), copre: tocca('#nome') || tocca('#importo') || tocca('#nuova-voce button'), avvisi: document.querySelectorAll('.avviso').length, voci: D.voci.length }; });
    await p.fill('#importo', '3'); await manda();
    assert.deepEqual(await stato(), { errore: 'Manca il nome.', fuoco: 'nome', segnati: ['nome'], copre: false, avvisi: 0, voci: 8 });
    await p.fill('#nome', 'Pane'); await p.fill('#importo', 'dodici'); await manda();
    assert.deepEqual(await stato(), { errore: 'L\'importo non è un numero: scrivi per esempio 12,50.', fuoco: 'importo', segnati: ['importo'], copre: false, avvisi: 0, voci: 8 });
    await composta(p, 'modulo con errore');
    await p.fill('#importo', '1000000000000'); await manda();
    assert.deepEqual(await stato(), { errore: 'L\'importo è troppo grande.', fuoco: 'importo', segnati: ['importo'], copre: false, avvisi: 0, voci: 8 });
    // la bozza resta: cambiando l'ordine, eliminando e riprendendo una voce, andando alla Guida e tornando, e se la pagina si ricarica da sola
    await p.fill('#nome', 'Bozza in corso'); await p.fill('#importo', '  7 ');
    await p.click('#ordine-nome'); await p.click('#ordine-recenti');
    await p.click('.elenco li button'); await p.click('.avviso button');
    await p.click('[data-i="importo"]'); await p.click('.riquadro a');
    await finche(p, () => location.hash === '#guida/importo' && document.getElementById('guida-importo'));
    await p.click('#indietro');
    await finche(p, () => location.hash === '' && document.getElementById('nome'));
    const bozza = () => p.evaluate(() => [document.getElementById('nome').value, document.getElementById('importo').value, D.voci.length]);
    assert.deepEqual(await bozza(), ['Bozza in corso', '  7 ', 8]);
    await p.evaluate(() => ricarica());   // come quando arriva una versione nuova
    await finche(p, () => document.getElementById('nome') && document.getElementById('nome').value);
    assert.deepEqual(await bozza(), ['Bozza in corso', '  7 ', 8]);
    // "Aggiungi": conferma con il nome, campi vuoti, fuoco di nuovo su Nome; l'importo con gli spazi intorno è accettato
    await p.evaluate(() => { document.getElementById('nuova').open = true; });
    await manda();
    assert.deepEqual(await p.evaluate(() => [D.voci.length, D.voci.at(-1).importo, document.getElementById('nome').value, document.getElementById('importo').value, document.activeElement.id, document.getElementById('errore-voce').textContent]), [9, 7, '', '', 'nome', '']);
    await avvisoIntero(p, 'Aggiunta: Bozza in corso');
    await vai(p, 'impostazioni'); await vai(p, '');
    assert.deepEqual(await p.evaluate(() => [document.getElementById('nome').value, document.getElementById('importo').value]), ['', ''], 'la bozza usata non torna');
    await p.evaluate(() => { D.voci.pop(); salva(); disegna(); });
    await svuotaAvvisi(p);
  });

  await t.test('salvataggio che non riesce mentre si aggiunge: la voce resta a schermo e nella copia esportata', async () => {
    await vai(p, '');
    const prima = await p.evaluate(k => localStorage.getItem(k), CHIAVE);
    await guasta(p);
    const lungo = 'Una voce dal nome piuttosto lungo, per vedere come va a capo';
    await p.fill('#nome', lungo); await p.fill('#importo', '1.234,5');
    await manda();
    await finche(p, () => document.querySelector('#striscia p'));
    assert.ok(await p.evaluate(nome => [...document.querySelectorAll('.elenco li')].some(li => li.textContent.includes(nome) && li.textContent.includes('1.234,50')), lungo), 'la voce resta a schermo');
    assert.equal(await p.evaluate(k => localStorage.getItem(k), CHIAVE), prima, 'ciò che era salvato è intatto');
    assert.ok(await p.evaluate(() => document.querySelector('.avviso').getBoundingClientRect().height <= 56), 'avviso basso anche con un nome lungo');
    await composta(p, 'esempio con striscia e avviso');
    const copia = await scarico(p, () => p.click('#striscia .azioni .btn >> nth=0'));
    assert.ok(JSON.parse(copia.testo).dati.voci.some(v => v.nome === lungo && v.importo === 1234.5), 'la copia esportata contiene anche l\'ultima modifica');
    await ripara(p);
    await p.click('#striscia .azioni .btn >> nth=1');
    await finche(p, () => !document.querySelector('#striscia p'));
    assert.ok((await salvate()).includes(lungo));
    await svuotaAvvisi(p);
  });

  await t.test('importa con Unisci: plurali giusti, copia di sicurezza prima, Annulla, e mai una voce doppia', async () => {
    await vai(p, 'impostazioni');
    const copia = await scarico(p, () => p.click('#esporta'));
    const pacco = JSON.parse(copia.testo), prima = pacco.dati.voci.map(v => v.nome).sort();
    await svuotaAvvisi(p);
    // nel file: una voce modificata più di recente, una nuova, e quattro in meno
    const nelFile = structuredClone(pacco);
    nelFile.dati.voci = nelFile.dati.voci.slice(0, 5);
    Object.assign(nelFile.dati.voci[0], { nome: 'Modificata altrove', modificato: Date.now() + 60000 });
    nelFile.dati.voci.push({ id: 'da-fuori', nome: 'Arrivata dal file', importo: 3.2, modificato: 5 });
    nelFile.dati.imp.ordine = 'nome';
    const uniti = [...prima.filter(n => n !== pacco.dati.voci[0].nome), 'Modificata altrove', 'Arrivata dal file'].sort();
    const testi = () => p.evaluate(() => [...document.querySelectorAll('dialog p')].map(e => e.textContent).slice(0, 2));
    await importa(p, JSON.stringify(nelFile)); await finestraAperta(p);
    assert.deepEqual(await testi(), ['Nel file: 6 voci. Qui: 9 voci.', 'Unisci: 1 voce nuova, 1 aggiornata. Il resto non cambia.']);
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('dialog .azioni button')].map(b => b.textContent)), ['Annulla', 'Sostituisci', 'Unisci']);
    await composta(p, 'finestra di importazione con Unisci');
    // Unisci: prima esporta da sola la copia dei dati di adesso; le preferenze restano; Annulla rimette tutto
    const sicurezza = await scarico(p, () => p.click('#unisci'));
    await finestraChiusa(p);
    assert.match(sicurezza.nome, new RegExp(`^${NOME}-prima-di-importare-`));
    assert.deepEqual(JSON.parse(sicurezza.testo).dati.voci.map(v => v.nome).sort(), prima, 'la copia ha la voce com\'era prima di essere aggiornata');
    assert.deepEqual([await nomi(), await p.evaluate(() => D.imp.ordine)], [uniti, 'recenti']);
    await avvisoIntero(p, 'Dati uniti');
    await p.click('.avviso.con-azione button');
    assert.deepEqual([await nomi(), await salvate()], [prima, prima]);
    await svuotaAvvisi(p);
    // Unisci, poi si elimina una voce, poi i due Annulla: il primo non vale più, il secondo riporta la voce. Nessun doppione
    await importa(p, JSON.stringify(nelFile)); await finestraAperta(p);
    await scarico(p, () => p.click('#unisci'));
    await finestraChiusa(p);
    await vai(p, '');
    await p.click('.elenco li button');
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('.avviso.con-azione > span')].map(s => s.textContent.replace(/: .*/, ''))), ['Dati uniti', 'Eliminata']);
    await p.click('.avviso.con-azione >> nth=0 >> button');   // Annulla dell'unione
    await avvisoIntero(p, 'Non più annullabile: c\'è la copia');
    await p.click('.avviso.con-azione button');               // Annulla dell'eliminazione
    const ids = await p.evaluate(k => [D.voci.map(v => v.id), JSON.parse(localStorage.getItem(k)).voci.map(v => v.id)], CHIAVE);
    assert.deepEqual([await nomi(), new Set(ids[0]).size === ids[0].length, new Set(ids[1]).size === ids[1].length], [uniti, true, true], 'tutte le voci una volta sola, a schermo e in archivio');
    await svuotaAvvisi(p);
    // una sola voce nel file: concordanze al singolare, senza le quantità a zero. Un file con due voci dallo stesso id ne porta una
    await vai(p, 'impostazioni');
    await importa(p, JSON.stringify({ ...pacco, dati: { ...pacco.dati, voci: [{ id: 'sola', nome: 'Unica', importo: 3, modificato: 1 }, { id: 'sola', nome: 'Unica, più vecchia', importo: 3, modificato: 0 }] } })); await finestraAperta(p);
    assert.deepEqual(await testi(), ['Nel file: 1 voce. Qui: 10 voci.', 'Unisci: 1 voce nuova. Il resto non cambia.']);
    await p.click('dialog button >> nth=0'); await finestraChiusa(p);
    // si torna alle otto voci di esempio
    const partenza = structuredClone(pacco);
    partenza.dati.voci = partenza.dati.voci.filter(v => v.id.startsWith('esempio-'));
    await importa(p, JSON.stringify(partenza)); await finestraAperta(p);
    await scarico(p, () => p.click('#sostituisci'));
    await finestraChiusa(p);
    assert.equal(await quante(), 8);
    await svuotaAvvisi(p);
  });

  await t.test('due schede: le voci passano dall\'una all\'altra, e nessuna si perde se una scheda non riesce a salvare o se l\'altra annulla un\'importazione', async () => {
    const q = ascolta(await contesto.newPage());
    await apri(q);
    await vai(p, '');
    const aggiungi = async (scheda, nome) => { await vai(scheda, ''); await scheda.fill('#nome', nome); await scheda.fill('#importo', '2'); await scheda.click('#nuova-voce button[type="submit"]'); };
    await aggiungi(p, 'Dalla prima scheda');
    await finche(q, () => [...document.querySelectorAll('.elenco li')].some(li => li.textContent.includes('Dalla prima scheda')));
    // la seconda non riesce a salvare e tiene una voce solo in memoria; la prima salva altro: nella seconda la voce resta, insieme a quella nuova
    await guasta(q);
    await aggiungi(q, 'Solo in memoria');
    await finche(q, () => document.querySelector('#striscia p'));
    await aggiungi(p, 'Salvata dalla prima');
    await finche(q, () => D.voci.some(v => v.nome === 'Salvata dalla prima'));
    assert.deepEqual((await nomi(q)).filter(n => /scheda|memoria|prima$/.test(n)), ['Dalla prima scheda', 'Salvata dalla prima', 'Solo in memoria']);
    assert.equal(await q.locator('#striscia p').count(), 1, 'e la striscia continua a dirlo');
    await ripara(q);
    await q.click('#striscia .azioni .btn >> nth=1');
    await finche(p, () => D.voci.some(v => v.nome === 'Solo in memoria'));
    assert.equal(await quante(), 11);
    // nella prima si importa con Unisci; nella seconda si aggiunge una voce; l'Annulla della prima non la cancella
    await vai(p, 'impostazioni');
    const copia = JSON.parse((await scarico(p, () => p.click('#esporta'))).testo);
    copia.dati.voci.push({ id: 'dal-file', nome: 'Dal file', importo: 1, modificato: 1 });
    await svuotaAvvisi(p);
    await importa(p, JSON.stringify(copia)); await finestraAperta(p);
    await scarico(p, () => p.click('#unisci'));
    await finestraChiusa(p);
    await aggiungi(q, 'Aggiunta nel frattempo');
    await finche(p, () => D.voci.some(v => v.nome === 'Aggiunta nel frattempo'));
    await p.click('.avviso.con-azione button');
    await avvisoIntero(p, 'Non più annullabile: c\'è la copia');
    await pausa(200);
    assert.ok((await salvate()).includes('Aggiunta nel frattempo') && (await nomi(q)).includes('Aggiunta nel frattempo'), 'la voce dell\'altra scheda è ancora in archivio e a schermo');
    await q.close();
  });
});
