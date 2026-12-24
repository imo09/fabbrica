# Ricetta: schermata di avvio con i freni

**Cosa fa.** All'apertura mostra marchio, nome, firma e versione. Tre scelte, sempre presenti nelle Impostazioni: A tempo (predefinita, circa 1,6 secondi, un tocco la salta), A tocco (resta finché non si entra con un tocco in qualsiasi punto, Invio, Spazio o Esc; l'invito "Tocca per continuare" è una riga di testo, non un pulsante), Spenta. In basso la versione e sotto la firma, nello stesso ordine delle Impostazioni. Freni: non compare alla ricarica nella stessa sessione; quella a tempo non compare con "riduci movimento"; non può bloccare l'app.

**Serve a.** R1, R2, R7; schede S1, S2, S3, S4, S5; Buone prassi B1, B2.

**Origine.** plico 2.6.0 (`src/00-guscio.html` righe 17-39: codice in testa alla pagina, copia della preferenza in localStorage, una volta per sessione); teca 1.6 (`index.html` righe 3519-3536: tocco per saltare); nembo 1.4.0 (riga 18: preferenza letta prima del primo disegno); la scelta "a tocco" da sestante 1.9.0, nembo e hora 1.9; l'indipendenza dall'app da meridian 2.0. Semplificato: un solo blocco di codice decide e toglie la schermata; il marchio è un cerchio provvisorio; i colori sono quelli del tema, non un fondo scuro fisso.

**Dove sta nel guscio.** `src/00-pagina.html`: codice in testa (seconda parte) e blocco `#avvio` in fondo. `src/10-stile.css`: sezione "schermata di avvio". `src/55-stato.js`: `applicaPreferenze` scrive la copia leggera. `src/70-impostazioni.js`: segmenti "Schermata di avvio".

**Come si usa in un'app nuova.**
1. Sostituisci il cerchio dentro `#avvio` con il marchio dell'app. Per i colori usa le classi e i ruoli del tema, non colori scritti a mano.
2. Per cambiare la durata, cambia `1600` nel codice in testa alla pagina e il testo della voce `avvio` in `40-aiuto.js`.
3. Non spostare la decisione dentro il codice dell'app: deve restare in testa alla pagina, altrimenti la schermata spenta lampeggia.

**Errori già incontrati.**
- Splash rimasta fissa dopo un aggiornamento o con archivio muto (meridian 2.0, legato a E1): qui la schermata non aspetta l'app. Esce con il suo orologio o con il tocco, e se il codice in testa inciampa resta nascosta.
- E4 (gesti che scattano due volte): l'uscita ascolta un solo evento, il clic, e si disarma alla prima chiamata; la dissolvenza assorbe il tocco, che non arriva a ciò che sta sotto.
- E15 (decorazione invisibile in un tema): il cerchio usa il ruolo `accento-testo`, misurato nei due temi.

**Scelta da confermare.** Con "riduci movimento" la schermata a tocco compare lo stesso, ferma: è una scelta esplicita di chi usa l'app. Il freno "una volta per sessione" vale per tutte e due le modalità.
