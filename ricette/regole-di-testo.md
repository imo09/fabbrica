# Ricetta: regole di testo come controllo automatico

**Cosa fa.** Una prova legge i sorgenti e il risultato della build e fallisce se trova: una lineetta lunga o media o un punto mediano; il nome dello studio con una maiuscola o non in grassetto; il numero di versione scritto a mano fuori da `versione.json`; un indirizzo esterno o una regola CSP con aperture generiche; un colore scritto fuori dai temi; un segnaposto non sostituito.

**Serve a.** R7, R11; scheda S72; Buone prassi B14, B28.

**Origine.** meridian 2.0 (`tools/regole.js`, `tools/regole.json`): regole di caratteri, minuscole, nome in grassetto e colori fuori palette, accese da un file. Semplificato: le regole sono prove di `node:test`, sempre accese, senza file di interruttori; tolte quelle proprie di meridian (nomi di altri programmi, tasti, articoli). Aggiunte: versione in un solo punto, niente dalla rete, risultato allineato ai sorgenti.

**Dove sta nel guscio.** `prove/regole.test.mjs`. Per il nome in grassetto a schermo c'è anche un controllo in `prove/schermo.test.mjs`, sul testo davvero mostrato.

**Come si usa in un'app nuova.**
1. Non serve fare nulla: la prova gira con `node prove/tutte.mjs` e guarda `src/`, `icone/`, `build.mjs`, `LEGGIMI.md`, `prove/` e i file costruiti. È una prova della dotazione: resta com'è quando l'esempio viene sostituito.
2. Al posto della lineetta si scrive " - ". Il nome dello studio si scrive dentro `<b>` nella pagina, con `el('b', ...)` nel codice, fra due asterischi doppi nei documenti.
3. Una regola nuova dell'app (una parola da non usare, un nome da scrivere sempre uguale) è un'altra `test(...)` nello stesso file.

**Errori già incontrati.**
- Nessuno degli errori da E1 a E16 riguarda direttamente i testi. La ricetta protegge R7 e B14, che senza controllo sfuggono: il censimento trova il nome dello studio con la maiuscola nel piede delle Impostazioni di sestante e un punto mediano rimasto nel codice di sero.
- E3, per la parte "colori fuori palette": un colore scritto a mano sfuggirebbe alla prova dei contrasti. Nel codice lo ferma questa prova (nessun colore con il cancelletto nei file .js); nello stile lo ferma `prove/contrasti.test.mjs`, che rifiuta anche i colori scritti con il nome o con `rgb()` e le trasparenze.
