// MOTORE DI ESEMPIO - DA SOSTITUIRE con le regole dell'app vera (Buona prassi B31: la logica sta separata dalla pagina).
// Qui i dati sono una piccola lista di voci, ognuna con nome e importo. Nessuna funzione di questo file tocca la pagina.

// Dati di esempio, mostrati alla prima apertura e dichiarati come tali nella schermata (scheda S57).
// Ogni voce ha: id (non cambia mai), nome, importo, modificato (momento dell'ultima modifica, serve all'unione).
const VOCI_DI_ESEMPIO = [
  ['Affitto', 650], ['Spesa della settimana', 84.3], ['Luce e gas', 121.75], ['Telefono', 9.99],
  ['Abbonamento ai mezzi', 35], ['Assicurazione della casa e dell\'auto', 412.5], ['Libri', 27.9], ['Palestra', 39]
].map(([nome, importo], i) => ({ id: 'esempio-' + (i + 1), nome, importo, modificato: i + 1 }));

// ordinaVoci(voci, 'recenti' | 'nome' | 'importo') -> una copia ordinata, l'originale non cambia
function ordinaVoci(voci, ordine) {
  const criteri = {
    recenti: (a, b) => b.modificato - a.modificato,
    nome: (a, b) => a.nome.localeCompare(b.nome, 'it'),
    importo: (a, b) => b.importo - a.importo
  };
  return [...voci].sort(criteri[ordine] || criteri.recenti);
}

function sommaVoci(voci) { return arrotonda(voci.reduce((somma, v) => somma + v.importo, 0)); }

// nuovaVoce('Pane', 2.5) -> la voce pronta da aggiungere
function nuovaVoce(nome, valore) {
  return { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7), nome, importo: arrotonda(valore), modificato: Date.now() };
}
