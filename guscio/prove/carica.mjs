// Aiuto per le prove del motore: carica i file di src/ in un ambiente isolato, senza pagina, e ne restituisce i nomi.
// I sorgenti sono script semplici (niente import): qui si eseguono in fila, come farà la pagina.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

export const RADICE = path.join(import.meta.dirname, '..');
export const leggi = f => fs.readFileSync(path.join(RADICE, f), 'utf8');
export const CONF = JSON.parse(leggi('versione.json'));

// Un localStorage finto, con due guasti a comando: pieno (non scrive) e chiuso (non legge né scrive).
export function depositoFinto(iniziale = {}) {
  const mappa = new Map(Object.entries(iniziale));
  const d = {
    pieno: false, chiuso: false, mappa,
    getItem(k) { if (d.chiuso) throw new Error('chiuso'); return mappa.has(k) ? mappa.get(k) : null; },
    setItem(k, v) { if (d.chiuso || d.pieno) throw new Error('pieno'); mappa.set(k, String(v)); },
    removeItem(k) { mappa.delete(k); }
  };
  return d;
}

// carica(['20-formati.js', ...], { localStorage }) -> prendi('nome'): il valore di una funzione o costante dei file caricati
export function carica(file, ambiente = {}) {
  const contesto = vm.createContext({ console, ...ambiente });
  for (const f of file) vm.runInContext(leggi('src/' + f), contesto, { filename: f });
  return nome => vm.runInContext(nome, contesto);
}
