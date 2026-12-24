// build.mjs - costruisce l'app pronta da pubblicare. Uso: node build.mjs
//
// 1. legge nome, versione e descrizione da versione.json (l'unico punto in cui si scrivono a mano)
// 2. unisce src/*.css e src/*.js, in ordine di numero, dentro src/00-pagina.html; i caratteri entrano in base64
// 3. sostituisce i segnaposto {{NOME}}, {{VERSIONE}}, {{DESCRIZIONE}}, {{CSP_SCRIPT}}, {{CSP_STILE}}, {{IMPRONTA}}
// 4. scrive index.html e copia accanto i file di src/servizio/ (service worker e manifest)
//
// Nessuna dipendenza e nessuna trasformazione del codice: i file si uniscono così come sono.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const QUI = import.meta.dirname;
const leggi = f => fs.readFileSync(path.join(QUI, f), 'utf8');
const scrivi = (f, testo) => fs.writeFileSync(path.join(QUI, f), testo);
const sha = (testo, forma) => createHash('sha256').update(testo).digest(forma);

// ---------- 1. nome e versione ----------
const { nome, versione, descrizione } = JSON.parse(leggi('versione.json'));
if (!/^[a-z][a-z0-9-]*$/.test(nome)) throw new Error('versione.json: il nome è una parola minuscola, senza spazi');
if (!/^\d+\.\d+\.\d+$/.test(versione)) throw new Error('versione.json: la versione ha tre numeri, per esempio 1.2.0');
if (/["<>&\\]/.test(descrizione)) throw new Error('versione.json: la descrizione non può contenere " < > & \\');
const metti = testo => testo.replaceAll('{{NOME}}', nome).replaceAll('{{VERSIONE}}', versione).replaceAll('{{DESCRIZIONE}}', descrizione);

// ---------- 2. stile e codice ----------
const file = fs.readdirSync(path.join(QUI, 'src')).sort();
const css = file.filter(f => f.endsWith('.css')).map(f => leggi('src/' + f)).join('\n')
  .replace(/url\((font\/[\w-]+\.woff2)\)/g, (_, f) => `url(data:font/woff2;base64,${fs.readFileSync(path.join(QUI, f)).toString('base64')})`);
const moduli = file.filter(f => f.endsWith('.js'));
const js = moduli.map(f => `// ---- ${f} ----\n${leggi('src/' + f)}`).join('\n');
if (/<\/?(script|style)/i.test(js + css)) throw new Error('Nel codice c\'è scritto un tag script o style: spezza la stringa in due');

let html = leggi('src/00-pagina.html');
for (const segno of ['<!--STILE-->', '<!--CODICE-->', '{{CSP_SCRIPT}}', '{{CSP_STILE}}']) if (!html.includes(segno)) throw new Error('In 00-pagina.html manca ' + segno);
html = metti(html.replace('<!--STILE-->', () => `<style>\n${css}</style>`).replace('<!--CODICE-->', () => `<script>\n${js}</script>`));

// ---------- 3. regola di sicurezza (CSP) ----------
// La pagina esegue solo gli script e gli stili messi qui dalla build: il browser li riconosce dalla loro impronta.
const impronte = tag => [...html.matchAll(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`, 'g'))].map(m => `'sha256-${sha(m[1], 'base64')}'`).join(' ');
html = html.replace('{{CSP_SCRIPT}}', impronte('script')).replace('{{CSP_STILE}}', impronte('style'));

// ---------- 4. file pronti ----------
// L'impronta del contenuto entra nel service worker: a ogni pubblicazione il file cambia, anche se la versione è rimasta uguale.
const impronta = sha(html, 'hex').slice(0, 8);
scrivi('index.html', html);
for (const f of fs.readdirSync(path.join(QUI, 'src', 'servizio'))) scrivi(f, metti(leggi('src/servizio/' + f)).replaceAll('{{IMPRONTA}}', impronta));
console.log(`${nome} ${versione} - index.html ${Math.round(Buffer.byteLength(html) / 1024)} KB, ${moduli.length} moduli, impronta ${impronta}`);
