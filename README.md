# Poker Trainer

Sito per imparare il poker dalle basi alla teoria avanzata: 72 lezioni in 6 livelli, più lo strumento di allenamento (revisione mani) nel pannello a sinistra della home.

- Mappa a percorso con nodi per ogni lezione (lampadina = teoria, guantone = esercizi)
- Lavagna con le regole, mascotte "Asso" che spiega passo passo, esempi con carte reali
- Tavolo 6-max realistico e matrice 13x13 a 9 colori
- Progressi salvati nel browser (localStorage)

## Provarlo in locale
Apri `index.html` nel browser. Nessuna installazione necessaria.

## Pubblicazione
Sito statico: GitHub Pages dal branch `main`, cartella `/` (root).

## Struttura
- `js/data.js`: elenco dei capitoli, delle 72 lezioni e degli strumenti
- `js/lessons.js`: contenuto delle lezioni scritte per intero
- `js/components.js`: tavolo, matrice, lavagna, mascotte
- `js/app.js`: mappa, lezioni, quiz, progressi
