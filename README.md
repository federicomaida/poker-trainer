# Poker Trainer

Sito per imparare il poker dalle basi alla teoria avanzata: 73 lezioni in 6 livelli + lo strumento di revisione delle mani.

- Mappa a percorso con nodi per ogni lezione (lampadina = teoria, guantone = esercizi)
- Lavagna con le regole, mascotte che spiega passo passo
- Tavolo 6-max realistico e matrice 13x13 a 9 colori
- Progressi salvati nel browser (localStorage)

## Provarlo in locale
Apri `index.html` nel browser. Nessuna installazione necessaria.

## Pubblicazione
Sito statico: GitHub Pages dal branch `main`, cartella `/` (root).

## Struttura
- `js/data.js`: elenco dei capitoli e delle 73 lezioni
- `js/lessons.js`: contenuto delle lezioni scritte per intero
- `js/components.js`: tavolo, matrice, lavagna, mascotte
- `js/app.js`: mappa, lezioni, quiz, progressi
