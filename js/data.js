/* Struttura del corso: 6 livelli, 72 lezioni. Lo strumento di allenamento (revisione mani) è separato: vedi TOOLS.
   type: "teoria" (lampadina) | "esercizio" (guantone)
   badge: null | "Avanzato" | "Esperto" */
window.COURSE = [
  {
    id: 1, name: "Fondamenta", label: "LIVELLO 1",
    desc: "Le basi su cui si costruisce tutto il resto.",
    lessons: [
      [1, "Range preflop a colori (9 livelli di forza)", "teoria", "Impari a leggere le 169 mani di partenza divise in 9 colori, dalla più forte alla più debole."],
      [2, "I tre tipi di range: lineare, cappato, polarizzato", "teoria", "Come è fatto un range: solo mani forti in ordine, senza le mani top, oppure con mani fortissime e bluff."],
      [3, "Posizione e iniziativa", "teoria", "Perché agire per ultimi e aver fatto l'ultimo rilancio preflop ti dà un vantaggio enorme."],
      [4, "Pot odds ed equity", "esercizio", "Il calcolo che ti dice se un call è profittevole: quanto paghi rispetto a quanto puoi vincere."],
      [5, "Affinare il range di open", "teoria", "Quali mani aprire da ogni posizione al tavolo 6-max."],
      [6, "Difesa dal BB (range di call)", "esercizio", "Dal big blind hai lo sconto: scopri quante mani puoi difendere."],
      [7, "Chi è favorito dal board (dry e wet)", "teoria", "Board asciutti e bagnati: quale range colpiscono meglio."],
      [8, "Implied odds", "teoria", "Le fiches che puoi vincere dopo, quando chiudi il tuo progetto."],
      [9, "Cosa sono GTO ed exploit", "teoria", "Strategia di equilibrio contro strategia che sfrutta gli errori altrui."],
      [10, "Tilt, bankroll e gestione mentale", "teoria", "Proteggere i soldi e la testa: le regole che tengono in vita un giocatore."]
    ]
  },
  {
    id: 2, name: "Preflop intermedio", label: "LIVELLO 2",
    desc: "3-bet, squeeze e situazioni preflop più complesse.",
    lessons: [
      [11, "Affinare 3-bet e cold call", "teoria", "Quando rilanciare e quando solo chiamare un open."],
      [12, "Cold call da BTN e SB", "teoria", "Le due posizioni dove il cold call cambia di più."],
      [13, "Rispondere al 3-bet (sistema a livelli)", "esercizio", "Un sistema semplice per decidere fold, call o 4-bet."],
      [14, "3-bet dal BB", "teoria", "Rilanciare dal big blind: value, bluff e size."],
      [15, "Isolation raise e gioco contro i limper", "teoria", "Come punire chi entra nel piatto solo chiamando."],
      [16, "Blind vs blind (SB contro BB)", "teoria", "La battaglia tra i bui: range larghi e tanta aggressività."],
      [17, "Squeeze", "teoria", "Il 3-bet dopo un open e uno o più call."],
      [18, "Come il rake cambia la strategia", "teoria", "Il rake rende alcune giocate marginali non più profittevoli."]
    ]
  },
  {
    id: 3, name: "Flop di base", label: "LIVELLO 3",
    desc: "C-bet, size e i primi concetti di teoria postflop.",
    lessons: [
      [19, "Concetti base della C-bet", "teoria", "La puntata di continuazione: perché e quando farla."],
      [20, "Range bet", "teoria", "Puntare con tutto il range: quando conviene."],
      [21, "Board di range check e altri tipi di board", "teoria", "I board dove è meglio fare check con tutto."],
      [22, "Puntate polarizzate (1) e (2)", "teoria", "Puntare con mani molto forti e bluff, fare check con il resto."],
      [23, "Size della puntata in base al board (1) e (2)", "teoria", "Puntata piccola o grande? Dipende dalla texture."],
      [24, "Rapporto tra value e bluff", "teoria", "Quanti bluff servono per ogni mano di value."],
      [25, "Fold equity e semi-bluff con i draw", "teoria", "Vincere subito o migliorare dopo: il doppio modo di guadagnare."],
      [26, "Alfa e MDF", "teoria", "Quanto spesso deve funzionare un bluff, quanto spesso devi difendere."],
      [27, "Call basati su combo e MDF", "esercizio", "Contare le combinazioni per scegliere le mani da chiamare."],
      [28, "Mani da difendere e mani di confine", "esercizio", "Riconoscere le mani al limite tra call e fold."],
      [29, "Basi del gioco exploitative (1) e (2)", "teoria", "Primi aggiustamenti contro avversari reali."]
    ]
  },
  {
    id: 4, name: "Flop e turn intermedi", label: "LIVELLO 4",
    desc: "Piatti 3-bet, check-raise, turn e pianificazione.",
    lessons: [
      [30, "Posizione e C-bet nei SRP (1) e (2)", "teoria", "C-bet nei piatti rilanciati una sola volta, in e fuori posizione."],
      [31, "C-bet contro un avversario in posizione (1) e (2)", "teoria", "Puntare fuori posizione: frequenze e size."],
      [32, "C-bet nei 3BP: concetti, range bet, polarizzata", "teoria", "Nei piatti 3-bet gli stack sono più corti e i range più stretti."],
      [33, "Posizione e C-bet nei piatti 3-bet", "teoria", "Come cambia la C-bet nel 3BP in base alla posizione."],
      [34, "Check-raise al flop: costruire il range (1) e (2)", "teoria", "Quali mani mettere nel check-raise per value e per bluff."],
      [35, "Stab in posizione: polarizzato, range ampio, selezione delle mani", "teoria", "Puntare quando l'aggressore fa check."],
      [36, "Donk bet dal BB", "teoria", "Puntare per primi contro l'aggressore: i rari casi giusti."],
      [37, "Robust EQ e vulnerable EQ", "teoria", "Equity che regge sulle carte future contro equity fragile."],
      [38, "Equity nei SRP rispetto ai piatti 3-bet e oltre", "teoria", "Come cambia la distribuzione dell'equity con piatti più grandi."],
      [39, "Pianificare la mano su più street", "teoria", "Decidere già al flop cosa farai al turn e al river."],
      [40, "Concetti base della strategia al turn", "teoria", "La street dove i piatti diventano grandi."],
      [41, "Turn con rag card, overcard, draw completati o board accoppiato", "teoria", "Come ogni tipo di carta al turn sposta il vantaggio."],
      [42, "Double barrel al turn", "teoria", "Seconda puntata: con cosa continuare."],
      [43, "Quali turn favoriscono chi dopo flop check/check", "teoria", "Dopo un check/check al flop, chi beneficia della carta al turn."],
      [44, "Probe del BB e delayed C-bet nei 2BP", "teoria", "Puntare al turn dopo che il flop è passato in check."],
      [45, "Overbet: quando e perché", "teoria", "Puntare più del piatto per massimizzare value e pressione."]
    ]
  },
  {
    id: 5, name: "Avanzato", label: "LIVELLO 5", badge: "Avanzato",
    desc: "SPR, 4-bet, check-raise al turn e multiway.",
    lessons: [
      [46, "SPR e impegno nel piatto", "teoria", "Il rapporto stack/piatto decide quanto puoi impegnarti."],
      [47, "Range advantage contro nut advantage", "teoria", "Avere più equity non è come avere più mani fortissime."],
      [48, "Strategie pure e strategie miste", "teoria", "Quando una mano fa sempre la stessa cosa e quando mescola."],
      [49, "Range di 3-bet e 4-bet polarizzati", "teoria", "Costruire range di rilancio con value forte e bluff con blocker."],
      [50, "Cold 4-bet e rispondere a un 4-bet", "teoria", "Le decisioni preflop con il piatto già enorme."],
      [51, "C-bet nei 4BP", "teoria", "SPR bassissimo: si punta piccolo e spesso."],
      [52, "Stab contro chi ha fatto 3-bet", "teoria", "Attaccare il check di chi ha rilanciato preflop."],
      [53, "Check-raise al turn", "teoria", "Il colpo più forte al turn: range e frequenze."],
      [54, "Probe e delayed C-bet nei 3BP (OOP e IP)", "teoria", "Puntate ritardate nei piatti 3-bet."],
      [55, "Block bet da OOP", "teoria", "Una puntata piccola per controllare il prezzo."],
      [56, "Protezione del range di check", "teoria", "Mettere mani forti nel check per non diventare prevedibili."],
      [57, "Call precisi su board specifici (1), (2), (3)", "esercizio", "Esercizi su board reali per affinare i call."],
      [58, "Considera il tuo range e valuta il call (1) e (2)", "esercizio", "Decidere guardando tutto il range, non solo la mano."],
      [59, "Concetto di coverage", "teoria", "Avere mani in ogni parte del range per ogni carta che arriva."],
      [60, "Basi della strategia multiway", "teoria", "Con più avversari i range si stringono e i bluff calano."],
      [61, "Stack profondi e stack corti", "teoria", "Come cambia tutto con 40bb o con 200bb."]
    ]
  },
  {
    id: 6, name: "Esperto (teoria GTO e river)", label: "LIVELLO 6", badge: "Esperto",
    desc: "Toy game, river e sfruttamento delle statistiche.",
    lessons: [
      [62, "Toy game: AKQ game e geometric size", "teoria", "Un gioco semplificato che spiega la teoria del river."],
      [63, "0-1 game e strategie a frequenza", "teoria", "Mani che vincono o perdono sempre: le frequenze ottimali."],
      [64, "Classificare le strategie al river", "teoria", "Riconoscere il tipo di situazione al river."],
      [65, "River tipo AKQ game e tipo 0-1 game, e i casi dubbi", "teoria", "Applicare i toy game a mani reali."],
      [66, "Strategia con differenza di equity", "teoria", "Chi ha più equity punta di più."],
      [67, "Puntare guardando come cambia l'equity", "teoria", "La size segue lo spostamento di equity."],
      [68, "Thin value al river", "teoria", "Puntare per value con mani medie."],
      [69, "Bluff catching e bluff con i blocker", "esercizio", "Scegliere bluff catcher e bluff in base alle carte che blocchi."],
      [70, "Rispondere a overbet e raise al river", "teoria", "Le decisioni più costose della mano."],
      [71, "Statistiche avversarie (VPIP, PFR, 3-bet %)", "teoria", "Leggere l'avversario dai numeri dell'HUD."],
      [72, "Exploit contro tough-caller, over-folder, chi punta molto e chi punta poco", "teoria", "Aggiustamenti concreti per ogni tipo di avversario."]
    ]
  }
];

/* Indice piatto per id */
window.LESSON_INDEX = {};
window.COURSE.forEach(function (ch) {
  ch.lessons.forEach(function (l) {
    window.LESSON_INDEX[l[0]] = { id: l[0], title: l[1], type: l[2], intro: l[3], chapter: ch };
  });
});

/* Strumenti di allenamento: pannello a sinistra nella home, non sono lezioni */
window.TOOLS = [
  { id: "revisione", name: "Revisione mani", desc: "Gioca mani realistiche e rivedi ogni errore con la giocata corretta.", status: "In arrivo" }
];
window.TOTAL_LESSONS = Object.keys(window.LESSON_INDEX).length;
