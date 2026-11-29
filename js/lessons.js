/* Lezioni scritte per intero. Le altre usano il modello "in arrivo" generato in app.js.
   Ogni step: { say, mood?, board?, table?, matrix? }
   Ogni domanda del quiz: { q, table?, matrix?, options:[], correct, explain } */
window.LESSONS = {
  1: {
    steps: [
      {
        say: "Ciao! Sono Gettone e ti accompagno in questo percorso. Partiamo dalla base: le mani di partenza.",
        board: { title: "Quante mani esistono?", rules: [
          "Ci sono <b>169</b> mani di partenza diverse.",
          "<b>13</b> coppie (AA, KK … 22).",
          "<b>78</b> mani <b>suited</b> (stesso seme, es. AKs).",
          "<b>78</b> mani <b>offsuit</b> (semi diversi, es. AKo)."
        ] }
      },
      {
        say: "Le mettiamo tutte in una griglia 13×13. È lo strumento che userai in ogni lezione.",
        board: { title: "Come si legge la matrice", rules: [
          "<b>Diagonale</b>: le coppie.",
          "<b>Sopra</b> la diagonale: le suited (s).",
          "<b>Sotto</b> la diagonale: le offsuit (o).",
          "In alto a sinistra le mani più forti."
        ] }
      },
      {
        say: "Ogni mano ha un colore. Il colore dice quanto è forte: dal viola (fortissima) al grigio (da buttare quasi sempre).",
        matrix: {}
      },
      {
        say: "Il trucco: ricorda l'ordine dei colori. Più la posizione è buona, più colori puoi giocare.",
        board: { title: "I 9 livelli di forza", rules: [
          "1 <b style='color:#c39bff'>Viola</b> › 2 <b style='color:#ff6b6e'>Rosso</b> › 3 <b style='color:#ffa94d'>Arancione</b>",
          "4 <b style='color:#f6d32d'>Giallo</b> › 5 <b style='color:#3fbf68'>Verde scuro</b> › 6 <b style='color:#9ff07a'>Verde chiaro</b>",
          "7 <b style='color:#4cc9f0'>Azzurro</b> › 8 <b>Bianco</b> › 9 <b style='color:#9ca3af'>Grigio</b>",
          "Da UTG giochi pochi colori, dal BTN molti di più."
        ] }
      },
      {
        say: "Guarda: queste sono solo le mani dal viola al giallo. È più o meno un range di apertura da UTG.",
        matrix: { maxTier: 3 }
      },
      {
        say: "Perché le suited valgono di più delle offsuit? Fanno colore più spesso e hanno più modi di vincere. Ora mettiti alla prova!",
        mood: "wow",
        board: { title: "Da ricordare", rules: [
          "Coppie alte e assi forti in cima.",
          "Suited › offsuit con le stesse carte.",
          "Carte collegate (es. 98s) giocano meglio di carte staccate (es. 93s)."
        ] }
      }
    ],
    quiz: [
      {
        q: "A che livello di colore si trova AKs?",
        options: ["Viola", "Arancione", "Verde scuro"],
        correct: 0,
        explain: "AKs è nel livello più forte, insieme ad AA, KK, QQ e JJ."
      },
      {
        q: "Nella matrice, dove si trovano le mani offsuit?",
        options: ["Sulla diagonale", "Sopra la diagonale", "Sotto la diagonale"],
        correct: 2,
        explain: "Diagonale = coppie, sopra = suited, sotto = offsuit."
      },
      {
        q: "Quale mano è più forte?",
        options: ["KJo", "KJs", "Sono uguali"],
        correct: 1,
        explain: "Con le stesse carte, la suited vale di più: può fare colore."
      },
      {
        q: "Guarda la matrice: 72o di che colore è?",
        matrix: {},
        options: ["Bianco", "Azzurro", "Grigio"],
        correct: 2,
        explain: "72o è la mano più debole del poker: grigio, da foldare quasi sempre."
      }
    ]
  },

  3: {
    steps: [
      {
        say: "Oggi scopri due vantaggi enormi: la posizione e l'iniziativa. Ecco il tavolo 6-max che userai sempre.",
        table: {
          seats: { UTG: {}, HJ: {}, CO: {}, BTN: { hero: true, cards: ["Ah", "Qh"] }, SB: { bet: 0.5 }, BB: { bet: 1 } },
          button: "BTN", pot: 1.5, rake: "Rake 5% (max 3 bb)"
        }
      },
      {
        say: "Preflop si parla in quest'ordine. I bui (SB e BB) hanno già messo le fiches, quindi parlano per ultimi.",
        board: { title: "Ordine preflop", rules: [
          "<b>UTG</b> › HJ › CO › BTN › SB › <b>BB</b>",
          "UTG parla per primo: deve giocare stretto.",
          "Il BB chiude l'azione preflop."
        ] }
      },
      {
        say: "Dal flop in poi l'ordine cambia: parte chi è più vicino a sinistra del bottone. Il BTN parla sempre per ultimo!",
        board: { title: "Ordine postflop", rules: [
          "<b>SB</b> › BB › UTG › HJ › CO › <b>BTN</b>",
          "Chi parla <b>dopo</b> è <b>in posizione (IP)</b>.",
          "Chi parla <b>prima</b> è <b>fuori posizione (OOP)</b>."
        ] }
      },
      {
        say: "Qui BTN ha rilanciato e il BB ha chiamato. Al flop il BB deve agire per primo, senza sapere cosa farai tu.",
        table: {
          seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Ah", "Qh"], stack: 97.5 }, SB: { folded: true }, BB: { stack: 97.5 } },
          button: "BTN", pot: 5.5, board: ["Kd", "7h", "2c"], toAct: "BB", actions: ["Check", "Punta 2", "Punta 4"],
          rake: "Rake 5% (max 3 bb)", highlight: ["BTN"]
        }
      },
      {
        say: "Perché la posizione conta così tanto? Perché giochi con più informazioni.",
        board: { title: "Vantaggi della posizione", rules: [
          "Vedi cosa fa l'avversario <b>prima</b> di decidere.",
          "Controlli la size del piatto.",
          "Puoi vedere carte gratis con un check dietro.",
          "Risultato: vinci più piatti con mani più deboli."
        ] }
      },
      {
        say: "Il secondo vantaggio è l'iniziativa: è di chi ha fatto l'ultimo rilancio preflop. Ha il range più forte e può puntare per primo il colpo.",
        mood: "wow",
        board: { title: "Iniziativa", rules: [
          "Ce l'ha chi ha fatto <b>l'ultimo raise</b> preflop.",
          "Chi ha solo chiamato <b>non</b> ce l'ha.",
          "Posizione + iniziativa = la situazione migliore.",
          "OOP senza iniziativa = la più difficile."
        ] }
      }
    ],
    quiz: [
      {
        q: "Preflop, chi parla per primo?",
        options: ["SB", "UTG", "BTN"],
        correct: 1,
        explain: "Preflop parla per primo UTG, perché i bui hanno già messo le fiches."
      },
      {
        q: "In questa mano chi è in posizione al flop?",
        table: {
          seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { stack: 94 }, BTN: { folded: true }, SB: { folded: true }, BB: { hero: true, cards: ["9s", "8s"], stack: 94 } },
          button: "BTN", pot: 12.5, board: ["Td", "6s", "3h"], toAct: "BB", actions: ["Check", "Punta 4", "Punta 8"]
        },
        options: ["BB (tu)", "CO", "Nessuno"],
        correct: 1,
        explain: "Postflop il BB parla prima del CO: il CO è in posizione, tu sei OOP."
      },
      {
        q: "CO rilancia, BTN fa 3-bet, CO chiama. Chi ha l'iniziativa?",
        options: ["CO", "BTN", "Il BB"],
        correct: 1,
        explain: "L'iniziativa è di chi ha fatto l'ultimo rilancio: il BTN con il 3-bet."
      }
    ]
  },

  4: {
    steps: [
      {
        say: "Questa è la matematica più importante del poker. Tranquillo: bastano una divisione e due regole veloci.",
        board: { title: "Due parole chiave", rules: [
          "<b>Pot odds</b>: quanto paghi rispetto al piatto finale.",
          "<b>Equity</b>: la percentuale di volte che vinci la mano.",
          "Se equity ≥ equity richiesta → <b>call</b>."
        ] }
      },
      {
        say: "Ecco la formula. La usi ogni volta che qualcuno punta e tu devi decidere se chiamare.",
        board: { title: "La formula", rules: [
          "Equity richiesta = <b>call ÷ (piatto + puntata + call)</b>",
          "Esempio: piatto 10, puntano 5.",
          "5 ÷ (10 + 5 + 5) = 5 ÷ 20 = <b>25%</b>",
          "Ti serve vincere almeno 1 volta su 4."
        ] }
      },
      {
        say: "Le size più comuni tornano sempre. Impara questa tabellina e ti risparmi i conti al tavolo.",
        board: { title: "Tabellina rapida", rules: [
          "Puntata 1/3 piatto → serve <b>20%</b>",
          "Puntata 1/2 piatto → serve <b>25%</b>",
          "Puntata 2/3 piatto → serve <b>28,5%</b>",
          "Puntata = piatto → serve <b>33%</b>"
        ] }
      },
      {
        say: "Ora l'equity. Conta gli outs: le carte che ti fanno vincere. Un progetto di colore ha 9 outs.",
        board: { title: "Regola del 2 e del 4", rules: [
          "Al <b>flop</b> (2 carte da vedere, se vai all-in): outs × <b>4</b>",
          "Al <b>turn</b> (1 carta da vedere): outs × <b>2</b>",
          "Colore: 9 outs → ~36% al flop, ~18% al turn.",
          "Scala bilaterale: 8 outs → ~32% / ~16%."
        ] }
      },
      {
        say: "Proviamo. Sei al turn con progetto di colore a cuori. Il piatto è 20 bb e il BB punta 10 bb.",
        table: {
          seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Ah", "5h"], stack: 85 }, SB: { folded: true }, BB: { stack: 75, bet: 10 } },
          button: "BTN", pot: 20, board: ["Kh", "9h", "4c", "2s"], toAct: "BTN", actions: ["Fold", "Call 10", "Raise 30"],
          rake: "Rake 5% (max 3 bb)"
        }
      },
      {
        say: "Facciamo i conti insieme. Il prezzo è troppo alto: senza altri vantaggi è un fold.",
        mood: "wow",
        board: { title: "Soluzione", rules: [
          "Equity richiesta: 10 ÷ (20 + 10 + 10) = <b>25%</b>",
          "Equity: 9 outs × 2 = <b>~18%</b>",
          "18% &lt; 25% → <b>Fold</b> (solo pot odds).",
          "Le implied odds possono cambiare tutto: lezione 8!"
        ] }
      }
    ],
    quiz: [
      {
        q: "Il piatto è 30 bb e l'avversario punta 15 bb. Quanta equity ti serve per chiamare?",
        options: ["15%", "25%", "50%"],
        correct: 1,
        explain: "15 ÷ (30 + 15 + 15) = 15 ÷ 60 = 25%. Una puntata da metà piatto chiede sempre 25%."
      },
      {
        q: "Al flop hai una scala bilaterale (8 outs) e andrai fino al river. Quanta equity hai circa?",
        options: ["~16%", "~32%", "~50%"],
        correct: 1,
        explain: "Al flop con due carte da vedere: 8 outs × 4 = circa 32%."
      },
      {
        q: "Turn: piatto 24 bb, il BB punta 6 bb. Hai progetto di colore (9 outs). Cosa fai?",
        table: {
          seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Js", "Ts"], stack: 80 }, SB: { folded: true }, BB: { stack: 70, bet: 6 } },
          button: "BTN", pot: 24, board: ["As", "7s", "3d", "8c"], toAct: "BTN", actions: ["Fold", "Call 6", "Raise 20"]
        },
        options: ["Fold", "Call"],
        correct: 1,
        explain: "Serve 6 ÷ (24 + 6 + 6) = 16,7%. Hai circa 18%: il call è profittevole."
      }
    ]
  }
};
