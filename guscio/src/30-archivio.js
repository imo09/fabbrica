// ARCHIVIO SUL DISPOSITIVO (Regola R10). Solo questo file legge e scrive i dati dell'app.
// Due promesse: ogni salvataggio dichiara il suo esito; dati salvati che non si leggono non vengono mai sovrascritti in silenzio.
// Qui l'archivio è localStorage: basta per pochi dati di testo. Un'app con molti dati o con file passa a IndexedDB
// tenendo le stesse funzioni (vedi ricette/salvataggio.md).

const SCHEMA = 1;                                   // sale di uno ogni volta che cambia la forma dei dati
const CHIAVE_DATI = '{{NOME}}-dati';
const CHIAVE_DA_PARTE = '{{NOME}}-da-parte';        // qui finiscono, intatti, i dati che non si sono letti

// ---------- forma dei dati: DA ADATTARE all'app vera ----------
// Il resto dell'app (Impostazioni, importazione, schede aperte insieme) conosce i dati solo attraverso queste funzioni:
// PREFERENZE, controlla, datiNuovi, riassuntoDati, unisciDati, novitaUnione.

// Preferenze: per ognuna i valori ammessi; il primo è il predefinito. Le prime tre sono della dotazione comune.
const PREFERENZE = {
  tema: ['auto', 'chiaro', 'scuro'],
  avvio: ['tempo', 'tocco', 'no'],
  aiuti: [true, false],
  ordine: ['recenti', 'nome', 'importo']
};

// controlla(dati) -> gli stessi dati, completi e in ordine. Lancia un errore se non sono dati che l'app può usare.
// Ciò che non conosce (un campo in più, scritto a mano o da una versione più nuova) lo conserva: non butta via nulla.
// Due voci con lo stesso id diventano una, la più recente.
function controlla(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.voci)) throw new Error('forma non riconosciuta');
  const voci = unisci([], d.voci.map(v => {
    if (!v || typeof v.id !== 'string' || typeof v.nome !== 'string' || !Number.isFinite(v.importo)) throw new Error('voce non valida');
    return { ...v, modificato: Number(v.modificato) || 0 };
  }));
  const imp = { ...d.imp };
  for (const [nome, ammessi] of Object.entries(PREFERENZE)) if (!ammessi.includes(imp[nome])) imp[nome] = ammessi[0];
  return { ...d, schema: SCHEMA, voci, imp };
}

// datiNuovi() -> i dati della prima apertura, con le voci di esempio. datiNuovi(false) -> senza, per chi ricomincia (errore E14).
function datiNuovi(conEsempi = true) { return controlla({ voci: conEsempi ? VOCI_DI_ESEMPIO : [] }); }

// riassuntoDati(dati) -> poche parole che dicono quanto c'è dentro: "8 voci"
function riassuntoDati(dati) { return conta(dati.voci.length, 'voce', 'voci'); }

// unisciDati(miei, altri) -> i due insieme: le preferenze restano le mie, le voci si uniscono una per una
function unisciDati(miei, altri) { return { ...miei, voci: unisci(miei.voci, altri.voci) }; }

// novitaUnione(miei, altri) -> che cosa porterebbe l'unione, a parole: "1 voce nuova, 2 aggiornate". Vuoto se non porta nulla.
function novitaUnione(miei, altri) {
  const mie = new Map(miei.voci.map(v => [v.id, v.modificato]));
  const nuove = altri.voci.filter(v => !mie.has(v.id)).length, aggiornate = altri.voci.filter(v => mie.has(v.id) && v.modificato > mie.get(v.id)).length;
  return [nuove && conta(nuove, 'voce nuova', 'voci nuove'), aggiornate && conta(aggiornate, 'aggiornata', 'aggiornate')].filter(Boolean).join(', ');
}

// ---------- lettura e scrittura: DA TENERE ----------

let fermo = false;   // true quando i dati salvati non si leggono: finché resta true non si scrive nulla

// leggiArchivio() -> { esito, dati, ... }
//   'nuovo'        non c'era niente: dati di partenza
//   'ok'           dati letti
//   'illeggibile'  c'è qualcosa ma non si capisce. Resta dov'è; dati è null; in più:
//                    grezzo     il testo così com'è
//                    daParte    true solo se la copia messa da parte esiste davvero (se manca lo spazio non si può fare)
//                    piuNuovi   true se i dati sono stati scritti da una versione più nuova dell'app
//   'chiuso'       il browser non concede l'archivio (per esempio in certe finestre anonime)
function leggiArchivio() {
  let grezzo;
  try { grezzo = localStorage.getItem(CHIAVE_DATI); }
  catch (e) { return { esito: 'chiuso', dati: datiNuovi() }; }
  if (grezzo === null) return { esito: 'nuovo', dati: datiNuovi() };
  let piuNuovi = false, daParte = false;
  try {
    const letti = JSON.parse(grezzo);
    piuNuovi = !!letti && letti.schema > SCHEMA;   // scritti da una versione più nuova: non si provano nemmeno a usare
    if (!piuNuovi) return { esito: 'ok', dati: controlla(letti) };
  } catch (e) { /* il testo non si legge, oppure non ha la forma giusta */ }
  fermo = true;
  try { localStorage.setItem(CHIAVE_DA_PARTE, grezzo); daParte = localStorage.getItem(CHIAVE_DA_PARTE) === grezzo; }
  catch (e) { /* manca lo spazio: l'originale resta comunque intatto, e chi chiama sa che la copia non c'è */ }
  return { esito: 'illeggibile', dati: null, grezzo, daParte, piuNuovi };
}

// salvaArchivio(dati) -> true se ha scritto, false se non ci è riuscito. Chi chiama deve guardare la risposta.
function salvaArchivio(dati) {
  if (fermo) return false;
  try { localStorage.setItem(CHIAVE_DATI, JSON.stringify(dati)); return true; }
  catch (e) { return false; }
}

// sbloccaArchivio(): solo dopo la scelta esplicita di ricominciare. La copia messa da parte resta.
function sbloccaArchivio() { fermo = false; }

function datiDaParte() { try { return localStorage.getItem(CHIAVE_DA_PARTE); } catch (e) { return null; } }

// ---------- copia di sicurezza e unione (Buona prassi B22, scheda S49) ----------

// pacchetto(dati) -> il testo del file .json da scaricare: si legge anche fuori dall'app
function pacchetto(dati, quando = new Date()) {
  return JSON.stringify({ app: '{{NOME}}', versione: '{{VERSIONE}}', esportato: quando.toISOString(), dati }, null, 2);
}

// apriPacchetto(testo) -> i dati contenuti, controllati. Se il file non va bene lancia un errore il cui messaggio dice perché,
// con parole da mostrare a schermo. Accetta anche i dati senza involucro, come il file scaricato dalla schermata di recupero.
function apriPacchetto(testo) {
  let p;
  try { p = JSON.parse(testo); } catch (e) { throw new Error('Questo file non si legge'); }
  if (p && p.app && p.app !== '{{NOME}}') throw new Error('È la copia di un\'altra app');
  const dati = p && p.app ? p.dati : p;
  if (dati && dati.schema > SCHEMA) throw new Error('Copia più nuova: aggiorna l\'app');
  try { return controlla(dati); } catch (e) { throw new Error('Questo file non è una copia'); }
}

// unisci(miei, altri) -> un elenco solo: a parità di id vince la modifica più recente, il resto si somma.
// Vale per qualsiasi elenco di oggetti con "id" e "modificato". Non conosce le eliminazioni.
function unisci(miei, altri) {
  const tutti = new Map(miei.map(v => [v.id, v]));
  for (const v of altri) {
    const mio = tutti.get(v.id);
    if (!mio || v.modificato > mio.modificato) tutti.set(v.id, v);
  }
  return [...tutti.values()];
}
