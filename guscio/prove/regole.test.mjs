// Regole di testo e di costruzione, controllate sul sorgente e sul risultato della build (scheda S72, Regole R7 e R11).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { RADICE, CONF, leggi } from './carica.mjs';

const TESTUALI = ['.js', '.mjs', '.css', '.html', '.md', '.json', '.webmanifest', '.svg', '.txt'];
function elenco(cartella) {
  const qui = path.join(RADICE, cartella);
  if (!fs.existsSync(qui)) return [];
  return fs.readdirSync(qui, { withFileTypes: true }).flatMap(v =>
    v.isDirectory() ? elenco(path.join(cartella, v.name)) : TESTUALI.includes(path.extname(v.name)) ? [path.join(cartella, v.name)] : []);
}
const RISULTATO = ['index.html', 'sw.js', 'manifest.webmanifest'];
const SORGENTE = [...elenco('src'), ...elenco('icone'), 'build.mjs', 'LEGGIMI.md'].filter(f => fs.existsSync(path.join(RADICE, f)));
const PROVE = elenco('prove');
const RICETTE = elenco('../ricette');   // le schede delle ricette, quando stanno accanto a questa cartella
const righe = f => leggi(f).split('\n').map((riga, i) => ({ riga, dove: `${f}:${i + 1}` }));

test('nessuna lineetta lunga o media, nessun punto mediano', () => {
  const vietati = /[\u2012\u2013\u2014\u2015\u00b7]/;
  const trovati = [...SORGENTE, ...PROVE, ...RICETTE, ...RISULTATO, 'versione.json'].flatMap(righe).filter(r => vietati.test(r.riga)).map(r => r.dove);
  assert.deepEqual(trovati, []);
});

test('il nome dello studio è sempre minuscolo', () => {
  const trovati = [...SORGENTE, ...PROVE, ...RICETTE, ...RISULTATO, 'versione.json'].flatMap(righe)
    .filter(r => (r.riga.match(/nautargo/gi) || []).some(parola => parola !== 'nautargo')).map(r => r.dove);
  assert.deepEqual(trovati, []);
});

test('il nome dello studio è sempre in grassetto nei testi', () => {
  // forme ammesse: <b>...</b> nella pagina, el('b', ...) nel codice, **...** nei documenti; a parte, gli indirizzi dei siti
  const ammesse = /<b>nautargo<\/b>|el\('b', \{ testo: 'nautargo' \}\)|\*\*nautargo\*\*|\bnautargo\.com\b/g;
  const trovati = [...SORGENTE, ...RICETTE, ...RISULTATO, 'versione.json'].flatMap(righe).filter(r => /nautargo/.test(r.riga.replace(ammesse, ''))).map(r => r.dove);
  assert.deepEqual(trovati, []);
  assert.ok(leggi('index.html').includes('<b>nautargo</b>'), 'la firma è nella schermata di avvio');
});

test('la versione è scritta a mano in un solo punto: versione.json', () => {
  const numero = new RegExp('(?<![\\d.])' + CONF.versione.replaceAll('.', '\\.') + '(?![\\d.])');   // il numero intero, non un pezzo di un altro numero
  const scritta = [...SORGENTE, ...PROVE, ...RICETTE].flatMap(righe).filter(r => numero.test(r.riga)).map(r => r.dove);
  assert.deepEqual(scritta, [], 'numero di versione trovato fuori da versione.json');
  // nel sorgente dell'app nessun numero a tre parti che somigli a una versione (le migliaia all'italiana, come 1.234.567, non contano)
  const numeri = elenco('src').flatMap(righe).filter(r => (r.riga.match(/\b\d+\.\d+\.\d+\b/g) || []).some(n => !/^\d{1,3}(\.\d{3})+$/.test(n))).map(r => r.dove);
  assert.deepEqual(numeri, []);
});

test('la build porta nome e versione in pagina, manifest e service worker', () => {
  const pagina = leggi('index.html'), sw = leggi('sw.js'), manifest = JSON.parse(leggi('manifest.webmanifest'));
  assert.ok(pagina.includes(`<title>${CONF.nome}</title>`));
  assert.ok(pagina.includes(`versione ${CONF.versione}</span>`), 'versione nella schermata di avvio');
  assert.ok(pagina.includes(`testo: 'versione ${CONF.versione}'`), 'versione in fondo alle Impostazioni');
  assert.equal(manifest.name, CONF.nome);
  assert.equal(manifest.version, CONF.versione);
  assert.match(sw, new RegExp(`const MEMORIA = '${CONF.nome}-${CONF.versione.replaceAll('.', '\\.')}-[0-9a-f]{8}';`), 'nome della memoria nel service worker');
  for (const f of RISULTATO) assert.equal(leggi(f).match(/\{\{[A-Z_]+\}\}/), null, f + ': segnaposto non sostituito');
});

test('il risultato è quello dei sorgenti di adesso', () => {
  // l'impronta nel service worker è calcolata sulla pagina: se non coincide, la build non è stata rifatta
  const attesa = createHash('sha256').update(fs.readFileSync(path.join(RADICE, 'index.html'))).digest('hex').slice(0, 8);
  assert.ok(leggi('sw.js').includes(`-${attesa}'`), 'rifai la build: node build.mjs');
});

test('niente dalla rete: nessun indirizzo esterno e regola CSP nella pagina', () => {
  const esterni = [...elenco('src'), 'index.html', 'sw.js', 'manifest.webmanifest'].flatMap(righe)
    .filter(r => /https?:\/\/|\/\/[a-z0-9-]+\.[a-z]{2,}\//i.test(r.riga.replaceAll('http://www.w3.org/', ''))).map(r => r.dove);
  assert.deepEqual(esterni, []);
  const csp = leggi('index.html').match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /default-src 'none'/);
  assert.equal(/unsafe-inline|unsafe-eval|\*/.test(csp), false, 'la regola non ha aperture generiche');
  assert.equal((csp.match(/'sha256-/g) || []).length, 3, 'due script e uno stile, riconosciuti dalla loro impronta');
});

test('i colori stanno solo nei temi: codice senza colori, barra di sistema e manifest uguali al fondo chiaro', () => {
  const fondo = leggi('src/10-stile.css').match(/--fondo:\s*(#[0-9A-Fa-f]{6})/)[1];
  for (const f of elenco('src').filter(f => f.endsWith('.js'))) assert.equal(leggi(f).match(/#[0-9A-Fa-f]{6}\b/), null, f);
  assert.deepEqual(leggi('src/00-pagina.html').match(/#[0-9A-Fa-f]{6}\b/g), [fondo]);
  const manifest = JSON.parse(leggi('manifest.webmanifest'));
  assert.equal(manifest.background_color, fondo);
  assert.equal(manifest.theme_color, fondo);
});

test('pagina in italiano, con le icone dichiarate presenti', () => {
  assert.match(leggi('index.html'), /<html lang="it">/);
  const manifest = JSON.parse(leggi('manifest.webmanifest'));
  for (const i of manifest.icons) assert.ok(fs.existsSync(path.join(RADICE, i.src)), i.src);
  // l'icona "maskable" è un file a parte, a tutto campo (errore E16)
  assert.equal(manifest.icons.filter(i => i.purpose === 'maskable').length, 1);
  for (const f of leggi('sw.js').match(/const FILE = \[([^\]]+)\]/)[1].split(',').map(s => s.trim().slice(1, -1)).filter(f => f !== './')) assert.ok(fs.existsSync(path.join(RADICE, f)), f);
});
