/* Livello 3 · Flop di base: lezioni 19-29 */
(function () {
  var VAL = "#e5383b", BLUFF = "#4cc9f0", CALL = "#22c55e", FOLDC = "#6b7280", MID = "#d4a900";
  var FOLD = { folded: true };
  function hu(hero, heroCards, villain, board, pot, toAct, actions, extra) {
    var seats = { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: FOLD, SB: FOLD, BB: FOLD };
    seats[hero] = { hero: true, cards: heroCards, stack: 95 };
    seats[villain] = { stack: 95 };
    if (extra) for (var k in extra) seats[k] = Object.assign({}, seats[k], extra[k]);
    return { seats: seats, button: "BTN", pot: pot, board: board, toAct: toAct, actions: actions, rake: "Rake 5% (max 3 bb)" };
  }

  Object.assign(window.LESSONS, {
    /* ===================== 19 · C-BET ===================== */
    19: {
      steps: [
        {
          say: "La <b>C-bet</b> (continuation bet) è la puntata al flop di chi ha rilanciato preflop. È la giocata postflop più frequente del poker. La fai perché hai l'<b>iniziativa</b>: il tuo range è più forte e l'avversario lo sa.",
          table: hu("BTN", ["Ah", "Qc"], "BB", ["Kd", "7s", "2h"], 5.5, "BB", ["Check", "Punta 2"])
        },
        {
          say: "Una C-bet può avere tre scopi. Capire quale stai usando ti aiuta a scegliere size e frequenza. In ogni mano chiediti: <b>sto puntando per value, per protezione o come bluff?</b>",
          examples: { title: "I tre scopi della C-bet", items: [
            { cards: ["Ks", "Qd"], name: "Value", board: ["Kd", "7s", "2h"], text: "Coppia di re con buon kicker: vuoi essere pagato da K peggiori, 7x e coppie medie." },
            { cards: ["9c", "9d"], name: "Protezione", board: ["8d", "5s", "2h"], text: "Sei avanti, ma A, K, Q, J, T possono superarti. Una puntata fa foldare overcard che hanno equity." },
            { cards: ["Ah", "Qc"], name: "Bluff", board: ["Kd", "7s", "2h"], text: "Non hai niente, ma l'avversario ha poche mani forti: spesso folda. E hai ancora outs con A e Q." }
          ] }
        },
        {
          say: "Quanto spesso deve funzionare un bluff? Usa la formula: <b>puntata ÷ (piatto + puntata)</b>. Con una C-bet piccola, da un terzo del piatto, basta che l'avversario foldi il <b>25%</b> delle volte. Per questo le C-bet piccole sono così potenti.",
          board: { title: "Fold necessari per un bluff", rules: [
            "Puntata <b>1/3</b> del piatto → serve il <b>25%</b> di fold.",
            "Puntata <b>1/2</b> → <b>33%</b>.",
            "Puntata <b>2/3</b> → <b>40%</b>.",
            "Puntata <b>pari al piatto</b> → <b>50%</b>."
          ] }
        },
        {
          say: "Quando fai C-bet spesso? Quando sei <b>in posizione</b> e il board è <b>alto e asciutto</b>, cioè favorisce il tuo range. Quando la fai poco? Quando sei <b>fuori posizione</b>, il board è <b>basso e collegato</b> o ci sono <b>più avversari</b>.",
          board: { title: "Frequenza della C-bet", rules: [
            "<b>In posizione</b> su board alti dry → C-bet molto spesso, size piccola.",
            "<b>Fuori posizione</b> → C-bet meno spesso, più check.",
            "Board <b>bassi e collegati</b> → più check, il chiamante ha più mani forti.",
            "<b>Multiway</b> → C-bet solo con mani forti o ottimi progetti."
          ] }
        },
        {
          say: "Confronta due flop dalla stessa posizione. Il BTN ha rilanciato e il BB ha chiamato. Sul primo board punti quasi tutto, sul secondo fai molti più check.",
          examples: { title: "Stessa posizione, board diversi", items: [
            { cards: ["Qh", "Jh"], name: "BTN su A♠ 8♦ 3♣", board: ["As", "8d", "3c"], text: "Board alto e dry: il tuo range ha molti assi e il BB pochi. <b>C-bet piccola</b>, anche senza niente." },
            { cards: ["Qh", "Jh"], name: "BTN su 7♥ 6♠ 5♥", board: ["7h", "6s", "5h"], text: "Board basso e collegato: il BB ha 98, 43, 64, coppie piccole. Con QJ senza niente fai <b>check</b> e prendi una carta gratis." }
          ] }
        },
        {
          say: "Errore tipico: fare C-bet al 100% \"perché ho rilanciato\". Gli avversari attenti se ne accorgono e iniziano a chiamare o rilanciare con niente. La C-bet funziona perché <b>scegli</b> quando farla.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "C-bet = puntata di chi ha l'<b>iniziativa</b>.",
            "Una C-bet da 1/3 deve funzionare solo il <b>25%</b> delle volte.",
            "Più spesso <b>IP</b> e su board <b>alti e dry</b>.",
            "Meno spesso <b>OOP</b>, su board <b>bassi</b> e in <b>multiway</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Punti 1/3 del piatto come bluff. Quanto spesso deve foldare l'avversario per guadagnare subito?",
          options: ["25%", "40%", "50%"],
          correct: 0,
          explain: "Puntata ÷ (piatto + puntata) = 1 ÷ 4 = 25%."
        },
        {
          q: "Hai rilanciato dal BTN, il BB chiama. Su quale flop fai C-bet più spesso?",
          options: ["A♠ 8♦ 3♣", "7♥ 6♠ 5♥", "Uguale"],
          correct: 0,
          explain: "A-8-3 dry favorisce il range del BTN. 7-6-5 colpisce molto di più il BB."
        },
        {
          q: "Hai 99 su 8♦ 5♠ 2♥ come preflop raiser. Qual è lo scopo principale della C-bet?",
          examples: { title: "La mano", items: [{ cards: ["9c", "9d"], name: "Tu: 99", board: ["8d", "5s", "2h"], text: "Overpair al board." }] },
          options: ["Bluff", "Value e protezione", "Nessuno, devi fare check"],
          correct: 1,
          explain: "Sei avanti ma molte carte alte possono superarti: punti per farti pagare e per far foldare le overcard."
        },
        {
          q: "Sei in un piatto a tre giocatori con A-alto senza progetti. Cosa fai di solito?",
          options: ["C-bet grande", "Check", "All-in"],
          correct: 1,
          explain: "In multiway la probabilità che qualcuno abbia colpito è alta: i bluff funzionano poco, meglio check."
        },
        {
          q: "Perché fare C-bet al 100% è un errore?",
          options: ["Gli avversari se ne accorgono e ti attaccano", "Perché è vietato", "Perché perdi sempre"],
          correct: 0,
          explain: "Se punti sempre, la tua puntata non dice niente e un avversario attento può chiamare o rilanciare leggero."
        }
      ]
    },

    /* ===================== 20 · RANGE BET ===================== */
    20: {
      steps: [
        {
          say: "A volte la strategia migliore è puntare con <b>tutto il range</b>: ogni mano, dalla più forte alla più debole, con la stessa piccola size. Si chiama <b>range bet</b>. Sembra strano, ma su alcuni board è proprio quello che fanno i solver.",
          table: hu("BTN", ["5c", "3c"], "BB", ["As", "Kd", "4c"], 5.5, "BB", ["Check", "Punta 2"])
        },
        {
          say: "Quando funziona? Quando hai un <b>vantaggio di range</b> enorme e il board è <b>dry</b>. L'avversario ha pochissime mani forti, quindi qualsiasi puntata piccola lo mette in difficoltà, e tu non rischi molto puntando anche le mani peggiori.",
          board: { title: "Condizioni per il range bet", rules: [
            "Grande <b>vantaggio di range</b> (es. A-K-x per chi ha rilanciato).",
            "Board <b>dry</b>: poche carte cambiano la situazione.",
            "Size <b>piccola</b>: 1/4 o 1/3 del piatto.",
            "Spesso nei <b>piatti 3-bet</b> su board con A o K."
          ] }
        },
        {
          say: "Perché puntare anche con 53 su A♠ K♦ 4♣? Perché l'avversario non sa se hai AK o 53: con una puntata piccola deve difendere molte mani deboli, e 53 ha comunque un gutshot (un 2 ti dà la scala A-2-3-4-5). Se invece facessi check solo con le mani deboli, il tuo check direbbe <b>\"sono debole\"</b>.",
          examples: { title: "Tutte le mani puntano", items: [
            { cards: ["Ah", "Kh"], name: "AK", board: ["As", "Kd", "4c"], text: "Doppia coppia: value puro. Con size piccola ti pagano anche K e 4." },
            { cards: ["Qh", "Qd"], name: "QQ", board: ["As", "Kd", "4c"], text: "Mano media: punti piccolo per far foldare J, T, 9 e togliere equity a mani come JT." },
            { cards: ["5c", "3c"], name: "53s", board: ["As", "Kd", "4c"], text: "Quasi niente, ma con il gutshot al 2 e il backdoor di fiori, una puntata che costa poco è profittevole." }
          ] }
        },
        {
          say: "Il range bet ha anche un vantaggio pratico: è <b>semplice</b>. Non devi scegliere mano per mano, e l'avversario non può leggerti dalla decisione. Ma attenzione: non funziona su board dove il chiamante colpisce bene, come 8-7-6 o J-T-9.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range bet = punti <b>tutto il range</b>, size piccola.",
            "Solo con <b>grande vantaggio</b> su board <b>dry</b>.",
            "Tipico su <b>A-K-x, A-Q-x, K-K-x</b> per chi ha rilanciato.",
            "Mai su board bassi e collegati che favoriscono il chiamante."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cosa significa range bet?",
          options: ["Puntare con tutte le mani del tuo range", "Puntare solo i nuts", "Puntare all-in"],
          correct: 0,
          explain: "Range bet = punti con tutto il range, di solito con una size piccola."
        },
        {
          q: "Su quale board il preflop raiser può fare range bet?",
          options: ["A♠ K♦ 4♣", "8♥ 7♥ 6♣", "J♠ T♠ 9♦"],
          correct: 0,
          explain: "A-K-4 dry dà un enorme vantaggio a chi ha rilanciato. Gli altri sono collegati e favoriscono il chiamante."
        },
        {
          q: "Che size usi per un range bet?",
          options: ["1/4 - 1/3 del piatto", "Pari al piatto", "Il doppio del piatto"],
          correct: 0,
          explain: "Puntando con tutto il range, la size deve essere piccola: rischi poco con le mani deboli."
        },
        {
          q: "Perché punti anche con 53 su A-K-4?",
          examples: { title: "La mano", items: [{ cards: ["5c", "3c"], name: "53s", board: ["As", "Kd", "4c"], text: "Gutshot al 2." }] },
          options: ["Perché il tuo check non deve sembrare debole e la puntata costa poco", "Perché 65 è la mano migliore", "Per perdere meno"],
          correct: 0,
          explain: "Con una puntata piccola il bluff è economico, hai equity con il gutshot e il tuo range resta coperto."
        },
        {
          q: "Il range bet è una buona idea su board che favoriscono il chiamante?",
          options: ["Sì", "No"],
          correct: 1,
          explain: "Se il chiamante ha più mani forti, puntare con tutto il range regala fiches. Lì serve più check."
        }
      ]
    },

    /* ===================== 21 · RANGE CHECK E TIPI DI BOARD ===================== */
    21: {
      steps: [
        {
          say: "L'opposto del range bet è il <b>range check</b>: fai check con tutto il range, anche con le mani forti. Lo fai quando il board <b>favorisce il chiamante</b> o quando sei fuori posizione su un board dove l'avversario ha molto più equity.",
          table: hu("UTG", ["Ah", "Ad"], "BB", ["6h", "5h", "4c"], 5.5, "BB", ["Check", "Punta 2"])
        },
        {
          say: "Esempio classico: UTG rilancia, BB chiama, flop <b>6♥ 5♥ 4♣</b>. Il BB ha 87s, 73s, 32s, coppie piccole per i set, progetti ovunque. UTG ha soprattutto carte alte e overpair. Se UTG punta, il BB rilancia spesso con mani fortissime. Qui il check è la scelta migliore anche con AA.",
          examples: { title: "Perché fare check anche con AA", items: [
            { cards: ["Ah", "Ad"], name: "UTG: AA", board: ["6h", "5h", "4c"], text: "Overpair, ma vulnerabile a scale e colori. Con il check controlli il piatto e proteggi le mani deboli del tuo range di check." },
            { cards: ["7s", "3s"], name: "BB: 73s", board: ["6h", "5h", "4c"], text: "Ha già la scala. Su questo board il BB ha molte più combinazioni di mani fortissime." }
          ] }
        },
        {
          say: "Ora guarda gli altri tipi di board che incontrerai spesso. Ognuno ha un comportamento tipico. Impara a riconoscerli a colpo d'occhio.",
          board: { title: "Tipi di board", rules: [
            "<b>Alto dry</b> (A-8-3, K-7-2): favorisce chi ha rilanciato → puntate piccole spesso.",
            "<b>Basso collegato</b> (6-5-4, 8-7-5): favorisce chi ha chiamato → più check.",
            "<b>Accoppiato</b> (K-K-5, 7-7-2): poche mani migliorano → puntate piccole frequenti.",
            "<b>Monocolore</b> (tre stesso seme): chi ha la carta alta del seme comanda → size piccole, prudenza.",
            "<b>Medio collegato</b> (J-T-8, T-9-7): dinamico → puntate grandi polarizzate o check."
          ] }
        },
        {
          say: "Guarda i board accoppiati e monocolore con le carte vere. Sono due casi in cui molti principianti sbagliano size.",
          examples: { title: "Board particolari", items: [
            { cards: ["Qh", "Jh"], name: "Accoppiato", board: ["Ks", "Kd", "5c"], text: "Quasi nessuno ha un re. Una puntata piccola fa foldare tante mani: chi ha rilanciato può puntare spesso con size minima." },
            { cards: ["As", "Jc"], name: "Monocolore", board: ["Ks", "8s", "4s"], text: "Con A♠ hai il <b>blocker</b> al colore massimo. Puoi puntare piccolo; senza picche invece giochi con più cautela." }
          ] }
        },
        {
          say: "La regola d'oro: prima di guardare le tue carte, chiediti <b>\"chi ha più mani forti su questo board?\"</b>. Se sei tu, punta spesso. Se è l'avversario, fai check spesso, anche con mani buone.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range check = <b>check con tutto il range</b>.",
            "Tipico <b>OOP</b> su board bassi e collegati.",
            "Accoppiati: puntate <b>piccole e frequenti</b>.",
            "Monocolore: conta chi ha la carta alta del seme."
          ] }
        }
      ],
      quiz: [
        {
          q: "UTG rilancia, BB chiama. Flop 6♥ 5♥ 4♣. Cosa fa spesso UTG?",
          options: ["Range bet", "Check con gran parte del range", "All-in"],
          correct: 1,
          explain: "Il board favorisce il BB, che ha scale, set e progetti. UTG fa check spesso, anche con overpair."
        },
        {
          q: "Su un board K♠ K♦ 5♣ chi ha rilanciato preflop di solito:",
          options: ["Punta piccolo e spesso", "Fa sempre check", "Punta il doppio del piatto"],
          correct: 0,
          explain: "Sui board accoppiati pochi migliorano: puntate piccole e frequenti funzionano bene."
        },
        {
          q: "Board K♠ 8♠ 4♠. Hai A♣ J♣. Rispetto ad avere A♠ J♣:",
          options: ["Sei più forte", "Sei più debole: non hai il blocker al colore", "È uguale"],
          correct: 1,
          explain: "Con A♠ blocchi il colore massimo e hai il progetto al nut. Senza picche sei molto più vulnerabile."
        },
        {
          q: "Un board come 8-7-5 è:",
          options: ["Alto dry", "Basso collegato", "Accoppiato"],
          correct: 1,
          explain: "Carte basse e vicine: tante scale e progetti. Favorisce di solito chi ha chiamato."
        },
        {
          q: "Qual è la prima domanda da farti al flop?",
          options: ["Quanto è forte la mia mano?", "Chi ha più mani forti su questo board?", "Quanto ho perso oggi?"],
          correct: 1,
          explain: "Prima valuti i range sul board, poi la tua mano all'interno del tuo range."
        }
      ]
    },

    /* ===================== 22 · PUNTATE POLARIZZATE ===================== */
    22: {
      steps: [
        {
          say: "Una puntata <b>polarizzata</b> si fa con due tipi di mani: quelle <b>molto forti</b> e i <b>bluff</b>. Le mani medie fanno check. È lo stesso concetto dei range polarizzati della lezione 2, applicato al flop, al turn e al river.",
          table: hu("BTN", ["Ah", "Jh"], "BB", ["Jd", "8s", "6c", "2h"], 16, "BTN", ["Check", "Punta 5", "Punta 12"])
        },
        {
          say: "Perché le mani medie fanno check? Perché se punti, l'avversario folda le mani peggiori e chiama o rilancia solo con quelle migliori. La tua mano media non guadagna niente puntando: guadagna di più facendo check e arrivando allo showdown.",
          examples: { title: "Al turn: J♦ 8♠ 6♣ 2♥", items: [
            { cards: ["8h", "8d"], name: "Set di 8", tag: "Punta grande", tagColor: VAL, board: ["Jd", "8s", "6c", "2h"], text: "Value: vuoi che ti paghino J e progetti. Punta grande." },
            { cards: ["9c", "7c"], name: "Scala aperta", tag: "Punta grande", tagColor: BLUFF, board: ["Jd", "8s", "6c", "2h"], text: "Semi-bluff: se folda vinci subito, se chiama hai 8 outs per la scala." },
            { cards: ["Tc", "Td"], name: "TT", tag: "Check", tagColor: MID, board: ["Jd", "8s", "6c", "2h"], text: "Mano media: batte i bluff ma perde contro J, 8 e set. Fai check e controlla il piatto." }
          ] }
        },
        {
          say: "Una puntata polarizzata è di solito <b>grande</b> (2/3 del piatto o più). Il motivo: con le mani forti vuoi costruire un piatto grande, e con i bluff vuoi massimo fold equity. Le puntate piccole, invece, si usano con range più ampi che includono anche mani medie.",
          board: { title: "Puntate polarizzate", rules: [
            "Range: <b>mani forti + bluff</b>, check con le medie.",
            "Size: <b>grande</b>, da 2/3 al piatto o più.",
            "I bluff migliori hanno <b>equity</b> (progetti) o <b>blocker</b>.",
            "Più vai avanti (turn, river), più i range diventano polarizzati."
          ] }
        },
        {
          say: "Scegli i bluff con cura. Al turn i bluff migliori sono i <b>progetti</b>: se l'avversario chiama, hai ancora carte per vincere. Al river, dove non ci sono più carte, scegli mani che <b>bloccano</b> i call dell'avversario e che non vincono allo showdown.",
          examples: { title: "Buoni e cattivi bluff al turn", items: [
            { cards: ["9c", "7c"], name: "Buon bluff", board: ["Jd", "8s", "6c", "2h"], text: "8 outs per la scala: anche quando ti chiamano, hai circa il 17% di vincere al river." },
            { cards: ["Kc", "3c"], name: "Cattivo bluff", board: ["Jd", "8s", "6c", "2h"], text: "Solo re alto, quasi nessun out. Se ti chiamano hai perso tutto: meglio check e rinunciare." }
          ] }
        },
        {
          say: "Quando affronti una puntata polarizzata grande, ricorda: l'avversario ha <b>o tanto o niente</b>. Le tue mani medie diventano bluff catcher: chiamale solo se pensi che lui abbia abbastanza bluff.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Puntata polarizzata = <b>forti + bluff</b>.",
            "Mani medie: <b>check</b> per arrivare allo showdown.",
            "Size <b>grande</b>.",
            "Bluff con <b>progetti</b> al flop/turn, con <b>blocker</b> al river."
          ] }
        }
      ],
      quiz: [
        {
          q: "In un range polarizzato al turn, cosa fai con una mano media come TT su J-8-6-2?",
          examples: { title: "La mano", items: [{ cards: ["Tc", "Td"], name: "TT", board: ["Jd", "8s", "6c", "2h"], text: "Sotto il jack." }] },
          options: ["Punti grande", "Check", "All-in"],
          correct: 1,
          explain: "TT batte i bluff ma perde contro le mani forti. Puntando faresti foldare solo le peggiori: check."
        },
        {
          q: "Quale mano è un buon semi-bluff al turn su J♦ 8♠ 6♣ 2♥?",
          options: ["9♣7♣", "K♣3♣", "T♣T♦"],
          correct: 0,
          explain: "97 ha 8 outs per la scala: se ti chiamano hai ancora equity."
        },
        {
          q: "Che size si usa di solito per una puntata polarizzata?",
          options: ["Piccola (1/4)", "Grande (2/3 o più)", "Nessuna"],
          correct: 1,
          explain: "Con value e bluff vuoi un piatto grande e massima fold equity: size grande."
        },
        {
          q: "Al river, i bluff migliori sono mani che:",
          options: ["Vincono spesso allo showdown", "Non vincono allo showdown e hanno blocker", "Hanno coppia alta"],
          correct: 1,
          explain: "Al river non ci sono più carte: bluffa con mani che perderebbero comunque e che riducono i call dell'avversario."
        },
        {
          q: "L'avversario punta grande in modo polarizzato. Le tue mani medie sono:",
          options: ["Value bet", "Bluff catcher", "Bluff"],
          correct: 1,
          explain: "Contro un range polarizzato, una mano media batte solo i bluff: è un bluff catcher."
        }
      ]
    },

    /* ===================== 23 · SIZE IN BASE AL BOARD ===================== */
    23: {
      steps: [
        {
          say: "Quanto puntare? La risposta dipende dal <b>board</b>. Regola principale: board <b>statici</b> → puntate <b>piccole</b>; board <b>dinamici</b> → puntate <b>grandi</b>. Un board è dinamico quando le carte future possono cambiare molto chi è avanti.",
          board: { title: "Statico contro dinamico", rules: [
            "<b>Statico</b>: K-7-2 rainbow, A-A-6. Le carte future cambiano poco.",
            "<b>Dinamico</b>: J-T-8 con due cuori, 9-8-6. Ogni carta cambia qualcosa.",
            "Statico → size <b>1/4 - 1/3</b>.",
            "Dinamico → size <b>2/3 - piatto</b>."
          ] }
        },
        {
          say: "Perché sui board statici si punta piccolo? Perché l'avversario ha poche mani che possono migliorare, quindi non devi \"proteggerti\". Con una puntata piccola fai pagare tante mani deboli e rischi poco con i bluff.",
          examples: { title: "Board statico", items: [
            { cards: ["Kc", "Qd"], name: "KQ su K♠ 7♦ 2♣", board: ["Ks", "7d", "2c"], text: "Top pair: punta <b>1/3</b>. Ti pagano 7x, 22, coppie medie. Con una puntata grande foldano tutte." },
            { cards: ["Ah", "4h"], name: "A4 su K♠ 7♦ 2♣", board: ["Ks", "7d", "2c"], text: "Bluff con asso alto: <b>1/3</b> basta a far foldare tante mani, rischiando poco." }
          ] }
        },
        {
          say: "Sui board dinamici invece punti grande. Primo motivo: le tue mani forti sono <b>vulnerabili</b> e devi far pagare caro i progetti. Secondo: l'avversario ha tante mani con equity, e con una puntata piccola gli dai il prezzo giusto per continuare.",
          examples: { title: "Board dinamico", items: [
            { cards: ["Jc", "Js"], name: "Set su J♥ T♥ 8♣", board: ["Jh", "Th", "8c"], text: "Set forte ma con scale e colori possibili: punta <b>2/3 o più</b>. Con 1/3 i progetti ti seguono quasi gratis." },
            { cards: ["Qh", "9h"], name: "Progetto su J♥ T♥ 8♣", board: ["Jh", "Th", "8c"], text: "Hai già la scala (8-9-T-J-Q) e progetto di colore: punta grande, sei tu ad avere i nuts." }
          ] }
        },
        {
          say: "C'è anche un secondo fattore: il <b>nut advantage</b>. Se hai molte più mani fortissime dell'avversario, puoi usare puntate grandi o addirittura overbet. Se hai solo un vantaggio medio, punta piccolo.",
          board: { title: "Come scegliere la size", rules: [
            "1. Il board è <b>statico o dinamico</b>?",
            "2. Chi ha più <b>mani fortissime</b> (nut advantage)?",
            "3. Statico + vantaggio di range → <b>piccola</b>.",
            "4. Dinamico o nut advantage → <b>grande</b>."
          ] }
        },
        {
          say: "Errore comune: cambiare size in base alla <b>forza della tua mano</b> (piccolo con i bluff, grande con i nuts). Un avversario attento ti legge subito. La size si sceglie in base al <b>board e al range</b>, poi tutte le mani che puntano usano quella.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Board <b>statico</b> → 1/4 - 1/3.",
            "Board <b>dinamico</b> → 2/3 - piatto.",
            "<b>Nut advantage</b> → puoi andare più grande.",
            "Stessa size per value e bluff nello stesso spot."
          ] }
        }
      ],
      quiz: [
        {
          q: "Board K♠ 7♦ 2♣. Con top pair, che size usi di solito?",
          options: ["1/3 del piatto", "Pari al piatto", "Overbet"],
          correct: 0,
          explain: "Board statico: una puntata piccola fa pagare molte mani peggiori."
        },
        {
          q: "Board J♥ T♥ 8♣ e hai un set. Che size?",
          examples: { title: "La mano", items: [{ cards: ["Jc", "Js"], name: "Set di J", board: ["Jh", "Th", "8c"], text: "Board molto dinamico." }] },
          options: ["1/4", "2/3 o più", "Check sempre"],
          correct: 1,
          explain: "Board dinamico: proteggi la mano facendo pagare caro scale e colori."
        },
        {
          q: "Un board è dinamico quando:",
          options: ["Le carte future cambiano poco", "Le carte future possono cambiare molto chi è avanti", "È accoppiato"],
          correct: 1,
          explain: "Carte vicine e dello stesso seme rendono il board dinamico."
        },
        {
          q: "Perché non usare size diverse per value e bluff?",
          options: ["Perché l'avversario ti legge", "Perché costa di più", "Non è un problema"],
          correct: 0,
          explain: "Se la size rivela la forza della mano, l'avversario sa sempre cosa fare."
        },
        {
          q: "Hai molte più mani fortissime dell'avversario. Puoi:",
          options: ["Puntare più grande", "Solo fare check", "Puntare sempre 1/4"],
          correct: 0,
          explain: "Con il nut advantage puoi usare size grandi o overbet: l'avversario non ha abbastanza mani per difendersi."
        }
      ]
    },

    /* ===================== 24 · VALUE E BLUFF ===================== */
    24: {
      steps: [
        {
          say: "Quanti bluff servono per ogni mano di value? Al <b>river</b>, dove non ci sono più carte, c'è una risposta precisa. L'idea: devi mettere l'avversario in una situazione in cui chiamare o foldare gli rende <b>uguale</b>. Così non può sfruttarti.",
          table: hu("BTN", ["Ac", "Kc"], "BB", ["Kh", "9d", "5s", "2c", "7h"], 20, "BTN", ["Check", "Punta 10", "Punta 20"])
        },
        {
          say: "La percentuale di bluff nel tuo range di puntata deve essere uguale alle <b>pot odds</b> che dai all'avversario. Se punti il piatto, lui paga 1 per vincere 3: gli serve il 33%. Quindi un terzo delle tue puntate deve essere bluff: <b>1 bluff ogni 2 value</b>.",
          board: { title: "Bluff per size al river", rules: [
            "Puntata <b>1/2 piatto</b> → 25% bluff (1 bluff ogni 3 value).",
            "Puntata <b>2/3 piatto</b> → 28,5% bluff.",
            "Puntata <b>pari al piatto</b> → 33% bluff (1 ogni 2).",
            "Puntata <b>2 volte il piatto</b> → 40% bluff (2 ogni 3)."
          ] }
        },
        {
          say: "Vedi con le carte. River K♥ 9♦ 5♠ 2♣ 7♥, punti il piatto. Se nel tuo range di puntata hai 10 combinazioni di value, ti servono circa 5 combinazioni di bluff. Con troppi bluff l'avversario chiama sempre; con troppo pochi folda sempre e non ti paga.",
          examples: { title: "Un range bilanciato", items: [
            { cards: ["Ac", "Kc"], name: "Value: AK", board: ["Kh", "9d", "5s", "2c", "7h"], text: "Top pair top kicker: vuoi essere pagato da K peggiori e 9x." },
            { cards: ["Qd", "Jd"], name: "Bluff: QJ", board: ["Kh", "9d", "5s", "2c", "7h"], text: "Mancato progetto di scala: non vince mai allo showdown. Ottimo bluff in giusta proporzione." }
          ] }
        },
        {
          say: "Al <b>flop e al turn</b> invece puoi avere <b>più bluff</b> di quanto dica la formula. Perché? Perché i tuoi bluff hanno ancora carte per migliorare: un progetto che chiude diventa value. Più street mancano, più bluff puoi permetterti.",
          board: { title: "Bluff nelle varie street", rules: [
            "<b>Flop</b>: tanti bluff, spesso con progetti.",
            "<b>Turn</b>: meno bluff, scegli quelli con più equity.",
            "<b>River</b>: proporzione esatta in base alla size.",
            "Contro avversari che chiamano troppo: <b>meno bluff</b>."
          ] }
        },
        {
          say: "In pratica non conterai le combo esatte a ogni mano. Ma ricorda l'idea: se al river punti grande, devi avere <b>abbastanza value</b> da rendere credibili i bluff, e abbastanza bluff da farti pagare il value.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Bluff % = <b>puntata ÷ (piatto + 2 × puntata)</b>.",
            "Pot bet → <b>1 bluff ogni 2 value</b>.",
            "Più grande la puntata, <b>più bluff</b> puoi avere.",
            "Prima del river puoi avere più bluff grazie all'equity."
          ] }
        }
      ],
      quiz: [
        {
          q: "Al river punti il piatto. Che percentuale di bluff ti serve per essere bilanciato?",
          options: ["20%", "33%", "50%"],
          correct: 1,
          explain: "L'avversario paga 1 per vincere 3: 1 ÷ 3 = 33%. Un terzo delle tue puntate deve essere bluff."
        },
        {
          q: "Punti metà piatto al river. Quanti bluff per ogni value?",
          options: ["1 bluff ogni 3 value", "1 bluff ogni value", "2 bluff ogni value"],
          correct: 0,
          explain: "Con mezzo piatto l'avversario ha bisogno del 25%: 1 bluff su 4 mani, cioè 1 ogni 3 value."
        },
        {
          q: "Perché al flop puoi avere più bluff che al river?",
          options: ["Perché i bluff hanno ancora equity", "Perché al flop nessuno chiama", "Non è vero"],
          correct: 0,
          explain: "I progetti possono chiudere: un bluff al flop può diventare value al turn o al river."
        },
        {
          q: "Al river hai Q♦J♦ su K-9-5-2-7, nessun progetto chiuso. Questa mano è:",
          examples: { title: "La mano", items: [{ cards: ["Qd", "Jd"], name: "QJ", board: ["Kh", "9d", "5s", "2c", "7h"], text: "Solo donna alta." }] },
          options: ["Value", "Un buon candidato al bluff", "Un bluff catcher"],
          correct: 1,
          explain: "Non vince mai allo showdown: è il candidato ideale per bluffare in giusta proporzione."
        },
        {
          q: "Contro un avversario che chiama sempre, come cambi il rapporto?",
          options: ["Più bluff", "Meno bluff, più value", "Uguale"],
          correct: 1,
          explain: "Se chiama troppo i bluff perdono e il value guadagna di più: punta per value e taglia i bluff."
        }
      ]
    },

    /* ===================== 25 · FOLD EQUITY E SEMI-BLUFF ===================== */
    25: {
      steps: [
        {
          say: "Un <b>semi-bluff</b> è una puntata con una mano che ora non è la migliore, ma ha buone possibilità di diventarlo. Hai <b>due modi di vincere</b>: l'avversario folda subito (questa è la <b>fold equity</b>), oppure chiama e tu chiudi il progetto.",
          table: hu("BTN", ["Ah", "Th"], "BB", ["Kh", "8h", "3c"], 10, "BTN", ["Check", "Punta 6", "Punta 10"])
        },
        {
          say: "Prova a contare insieme le due fonti di vittoria. Hai progetto di colore al nut al flop (circa 35% di vincere fino al river). Punti e l'avversario folda il 40% delle volte. Quando chiama (60%), vinci ancora circa il 35%. In totale vinci il piatto circa <b>6 volte su 10</b>.",
          board: { title: "Due modi di vincere", rules: [
            "Fold subito: <b>40%</b>.",
            "Chiama (60%) e chiudi il colore (35%): 0,6 × 0,35 = <b>21%</b>.",
            "Totale: 40% + 21% = <b>61%</b> delle volte vinci il piatto.",
            "Con il check avresti avuto solo il tuo 35% (se vedi tutte le carte gratis)."
          ] }
        },
        {
          say: "Quali mani sono buoni semi-bluff? Quelle con <b>tante outs pulite</b>: progetti di colore al nut, scale aperte, combo di colore + scala. Meno buoni: i gutshot e i progetti a colore basso, che hanno poche outs o reverse implied odds.",
          examples: { title: "Semi-bluff forti e deboli", items: [
            { cards: ["Ah", "Th"], name: "Colore al nut", tag: "Ottimo", tagColor: BLUFF, board: ["Kh", "8h", "3c"], text: "9 outs al colore massimo, più A come carta alta. Semi-bluff ideale." },
            { cards: ["Jh", "Th"], name: "Combo draw", tag: "Ottimo", tagColor: BLUFF, board: ["9h", "8h", "2c"], text: "Colore + scala aperta: circa 15 outs. Sei quasi favorito anche contro una top pair!" },
            { cards: ["6c", "5c"], name: "Gutshot", tag: "Debole", tagColor: FOLDC, board: ["Kd", "8s", "4h"], text: "Solo 4 outs (il 7). Se ti chiamano hai poca equity: usalo con moderazione." }
          ] }
        },
        {
          say: "La fold equity dipende dall'<b>avversario</b> e dalla <b>size</b>. Contro chi non folda mai, il semi-bluff perde metà del suo valore: punta solo con i progetti più forti. Contro chi folda spesso, puoi semi-bluffare anche progetti più deboli.",
          board: { title: "Cosa aumenta la fold equity", rules: [
            "Avversario <b>prudente</b> che folda spesso.",
            "Board che <b>favorisce il tuo range</b>.",
            "Size <b>più grande</b> (ma rischi di più).",
            "Una storia <b>credibile</b>: le tue azioni devono avere senso con mani forti."
          ] }
        },
        {
          say: "Il semi-bluff è più forte <b>al flop e al turn</b>, quando hai ancora carte. Al river non esiste: lì un bluff è un bluff puro. Per questo i giocatori forti sono aggressivi con i progetti nelle prime street.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Semi-bluff = <b>fold equity + equity</b>.",
            "Scegli progetti con <b>tante outs pulite</b>.",
            "Contro chi chiama sempre, semi-bluff <b>solo i migliori</b>.",
            "Funziona al flop e al turn, non al river."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è la fold equity?",
          options: ["La probabilità di vincere allo showdown", "Il valore che ottieni quando l'avversario folda", "Le fiches del rake"],
          correct: 1,
          explain: "È la parte di valore che deriva dai fold dell'avversario: vinci il piatto senza showdown."
        },
        {
          q: "Punti con un progetto. L'avversario folda il 50% e quando chiama hai il 30%. Quanto spesso vinci il piatto?",
          options: ["50%", "65%", "80%"],
          correct: 1,
          explain: "50% fold + 50% × 30% = 50% + 15% = 65%."
        },
        {
          q: "Quale mano è il semi-bluff migliore su 9♥ 8♥ 2♣?",
          options: ["J♥T♥", "6♣5♣", "A♣3♦"],
          correct: 0,
          explain: "JT di cuori ha colore e scala aperta: circa 15 outs."
        },
        {
          q: "Contro un avversario che non folda mai, come usi il semi-bluff?",
          options: ["Di più", "Solo con i progetti più forti", "Sempre con tutto"],
          correct: 1,
          explain: "Senza fold equity resta solo l'equity del progetto: punta solo quelli forti."
        },
        {
          q: "Al river si può fare semi-bluff?",
          options: ["Sì", "No, al river non ci sono più carte"],
          correct: 1,
          explain: "Il semi-bluff conta sulle carte future. Al river un bluff vince solo se l'avversario folda."
        }
      ]
    },

    /* ===================== 26 · ALFA E MDF ===================== */
    26: {
      steps: [
        {
          say: "Due numeri che userai in tutto il poker avanzato. <b>Alfa</b> è quanto spesso deve funzionare un bluff. <b>MDF</b> (Minimum Defense Frequency) è quanto spesso devi difenderti per non farti sfruttare dai bluff. Sono due facce della stessa medaglia.",
          board: { title: "Le due formule", rules: [
            "<b>Alfa</b> = puntata ÷ (piatto + puntata)",
            "<b>MDF</b> = piatto ÷ (piatto + puntata) = 1 − alfa",
            "Alfa: quanto spesso <b>deve foldare</b> chi subisce un bluff.",
            "MDF: quanto spesso <b>devi continuare</b> per non regalare profitto ai bluff."
          ] }
        },
        {
          say: "Esempio. Il piatto è 10 bb e l'avversario punta 10 bb. Alfa = 10 ÷ 20 = 50%: il suo bluff guadagna se tu foldi più della metà delle volte. Quindi devi difendere almeno il <b>50%</b> del tuo range, altrimenti può bluffare con qualsiasi cosa.",
          table: hu("BB", ["Qc", "Jd"], "BTN", ["Qs", "8h", "4c", "2d", "Kc"], 10, "BB", ["Fold", "Call 10", "Raise 30"], { BTN: { bet: 10 } })
        },
        {
          say: "Ecco la tabella da ricordare. Nota la relazione: <b>puntate piccole</b> richiedono di difendere tanto, <b>puntate grandi</b> permettono di foldare di più.",
          board: { title: "Alfa e MDF per size", rules: [
            "1/3 piatto → alfa <b>25%</b>, MDF <b>75%</b>",
            "1/2 piatto → alfa <b>33%</b>, MDF <b>67%</b>",
            "Piatto → alfa <b>50%</b>, MDF <b>50%</b>",
            "2 volte il piatto → alfa <b>67%</b>, MDF <b>33%</b>"
          ] }
        },
        {
          say: "Come si usa la MDF in pratica? Ordina mentalmente le mani del tuo range dalla più forte alla più debole e difendi la <b>parte alta</b>, fino alla percentuale della MDF. Le mani sotto quella soglia le foldi.",
          examples: { title: "Contro una puntata pari al piatto (MDF 50%)", items: [
            { cards: ["Qc", "Jd"], name: "Coppia di Q", tag: "Difendi", tagColor: CALL, board: ["Qs", "8h", "4c", "2d", "Kc"], text: "Nella metà alta del tuo range su questo board: chiami." },
            { cards: ["7c", "7d"], name: "77", tag: "Fold", tagColor: FOLDC, board: ["Qs", "8h", "4c", "2d", "Kc"], text: "Nella metà bassa: anche se a volte batte un bluff, foldarla è corretto per rispettare la soglia." }
          ] }
        },
        {
          say: "Attenzione: la MDF è una <b>difesa teorica</b> contro un avversario che bluffa perfettamente. Molti giocatori reali, soprattutto al river, bluffano <b>meno</b> del dovuto. Contro di loro puoi foldare più della MDF. È un exploit: lo vedrai nelle lezioni 29 e 72.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Alfa = puntata ÷ (piatto + puntata).",
            "MDF = 1 − alfa.",
            "Difendi la <b>parte alta</b> del range fino alla MDF.",
            "Contro chi bluffa poco puoi <b>scendere sotto</b> la MDF."
          ] }
        }
      ],
      quiz: [
        {
          q: "Il piatto è 30 bb e l'avversario punta 15 bb. Qual è l'alfa del suo bluff?",
          options: ["25%", "33%", "50%"],
          correct: 1,
          explain: "15 ÷ (30 + 15) = 15 ÷ 45 = 33%."
        },
        {
          q: "Stessa situazione: qual è la tua MDF?",
          options: ["33%", "50%", "67%"],
          correct: 2,
          explain: "MDF = 1 − alfa = 1 − 33% = 67%."
        },
        {
          q: "Contro una puntata di 2 volte il piatto, quanto devi difendere?",
          options: ["Circa 33%", "Circa 50%", "Circa 75%"],
          correct: 0,
          explain: "Alfa = 2 ÷ 3 = 67%, quindi MDF = 33%."
        },
        {
          q: "Con la MDF, quali mani difendi?",
          options: ["Quelle più deboli", "La parte alta del range", "A caso"],
          correct: 1,
          explain: "Ordini il range per forza e difendi le mani migliori fino alla percentuale della MDF."
        },
        {
          q: "L'avversario al river non bluffa quasi mai. Puoi foldare più della MDF?",
          options: ["Sì, è un exploit corretto", "No, mai"],
          correct: 0,
          explain: "La MDF protegge contro chi bluffa in modo bilanciato. Contro chi bluffa poco, foldare di più guadagna."
        }
      ]
    },

    /* ===================== 27 · CALL CON LE COMBO ===================== */
    27: {
      steps: [
        {
          say: "In questa lezione impari a <b>contare le combinazioni</b> del range avversario al river. È il modo più preciso per decidere se chiamare: conti quante mani di value e quante di bluff può avere, e confronti con le tue pot odds.",
          table: hu("BB", ["Kd", "Jc"], "BTN", ["Ks", "9h", "5h", "2c", "3s"], 20, "BB", ["Fold", "Call 15", "Raise 45"], { BTN: { bet: 15 } })
        },
        {
          say: "Ripassa i numeri base, tenendo conto delle <b>carte già visibili</b>. Ogni carta sul board o in mano tua toglie combinazioni all'avversario: è l'effetto blocker.",
          board: { title: "Contare le combo", rules: [
            "Coppia: <b>6</b> combo. Se una carta di quel valore è sul board: <b>3</b>.",
            "Suited: <b>4</b> combo. Offsuit: <b>12</b>. Entrambe: <b>16</b>.",
            "AK con un K sul board: 4 assi × 3 re = <b>12</b> combo.",
            "Se hai un K anche tu: 4 × 2 = <b>8</b> combo."
          ] }
        },
        {
          say: "Fai i conti insieme. River K♠ 9♥ 5♥ 2♣ 3♠. Hai K♦J♣. L'avversario punta 15 bb nel piatto di 20. Supponi che con questa linea ha come value i set e AK, come bluff i progetti di colore a cuori mancati.",
          examples: { title: "Il range dell'avversario", items: [
            { cards: ["9c", "9d"], name: "Set di 9 e di 5", tag: "Value", tagColor: VAL, board: ["Ks", "9h", "5h", "2c", "3s"], text: "99: 3 combo, 55: 3 combo. Totale <b>6</b>." },
            { cards: ["Ah", "Kc"], name: "AK", tag: "Value", tagColor: VAL, board: ["Ks", "9h", "5h", "2c", "3s"], text: "4 assi × 2 re rimasti (hai K♦ tu, K♠ è sul board) = <b>8</b> combo." },
            { cards: ["Qh", "Jh"], name: "Colori mancati", tag: "Bluff", tagColor: BLUFF, board: ["Ks", "9h", "5h", "2c", "3s"], text: "QhJh, JhTh, Qh8h, Jh8h, Th8h, 8h7h, 7h6h, Ah6h: circa <b>8</b> combo." }
          ] }
        },
        {
          say: "Ora confronta. Value: 6 + 8 = 14 combo. Bluff: 8 combo. Il bluff è 8 su 22 = <b>36%</b> del suo range. Le tue pot odds: chiami 15 per un piatto finale di 50 → ti serve il <b>30%</b>. Siccome 36% è più del 30%, il <b>call è profittevole</b>.",
          board: { title: "La decisione", rules: [
            "Value: <b>14</b> combo. Bluff: <b>8</b> combo.",
            "Frequenza di bluff: 8 ÷ 22 = <b>36%</b>.",
            "Equity richiesta: 15 ÷ 50 = <b>30%</b>.",
            "36% &gt; 30% → <b>call</b>."
          ] }
        },
        {
          say: "Nota quanto contano i <b>blocker</b>: avere K♦ in mano ha tolto 4 combo di AK dall'avversario. Se avessi avuto un cuori, avresti tolto combo di bluff e il call sarebbe peggiorato. Le carte che hai non servono solo per vincere: cambiano anche <b>il range dell'avversario</b>.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Conta <b>value</b> e <b>bluff</b> del range avversario.",
            "Togli le combo <b>bloccate</b> da board e dalla tua mano.",
            "Bluff% = bluff ÷ (value + bluff).",
            "Se bluff% &gt; equity richiesta → <b>call</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Quante combo di AK ha l'avversario se c'è un K sul board e uno in mano tua?",
          options: ["16", "12", "8"],
          correct: 2,
          explain: "Restano 2 re e 4 assi: 2 × 4 = 8 combo."
        },
        {
          q: "Quante combo ha un set di 9 se un 9 è sul board?",
          options: ["6", "3", "1"],
          correct: 1,
          explain: "Restano 3 nove: le coppie possibili sono 3."
        },
        {
          q: "L'avversario ha 10 combo di value e 5 di bluff. Paghi con il 30% di equity richiesta. Call o fold?",
          options: ["Call", "Fold"],
          correct: 0,
          explain: "Bluff% = 5 ÷ 15 = 33%, più del 30% richiesto: call."
        },
        {
          q: "Hai in mano una carta che l'avversario userebbe per bluffare. Il tuo call:",
          options: ["Migliora", "Peggiora", "Non cambia"],
          correct: 1,
          explain: "Bloccando i suoi bluff, la proporzione di value nel suo range aumenta: il call peggiora."
        },
        {
          q: "Hai K♦J♣ su K♠ 9♥ 5♥ 2♣ 3♠. Perché il K♦ ti aiuta?",
          examples: { title: "La mano", items: [{ cards: ["Kd", "Jc"], name: "KJ", board: ["Ks", "9h", "5h", "2c", "3s"], text: "Contro una puntata al river." }] },
          options: ["Riduce le combo di AK dell'avversario", "Riduce i suoi bluff", "Non aiuta"],
          correct: 0,
          explain: "Con un re in mano tua l'avversario ha meno AK e KQ: meno value nel suo range."
        }
      ]
    },

    /* ===================== 28 · MANI DA DIFENDERE ===================== */
    28: {
      steps: [
        {
          say: "Quando l'avversario punta, il tuo range si divide in tre: mani che <b>difendi sicuramente</b>, mani che <b>foldi sicuramente</b> e le <b>mani di confine</b>, dove la scelta è difficile. I soldi veri si vincono e si perdono proprio sulle mani di confine.",
          table: hu("BB", ["8c", "8d"], "BTN", ["Kh", "7s", "3d"], 5.5, "BB", ["Fold", "Call 2", "Raise 7"], { BTN: { bet: 2 } })
        },
        {
          say: "Per decidere le mani di confine guarda tre cose, oltre alla forza pura: l'<b>equity futura</b> (può migliorare?), i <b>blocker</b> (blocca il value o i bluff dell'avversario?) e la <b>giocabilità</b> (saprai giocarla nelle street successive?).",
          board: { title: "Come scegliere tra due mani simili", rules: [
            "<b>Equity futura</b>: progetti e backdoor danno punti extra.",
            "<b>Blocker</b>: meglio bloccare il value dell'avversario, non i suoi bluff.",
            "<b>Giocabilità</b>: mani che sai giocare al turn e al river.",
            "A parità di tutto, difendi la mano che <b>vince più spesso allo showdown</b>."
          ] }
        },
        {
          say: "Esempio al flop K♥ 7♠ 3♦, il BTN fa C-bet piccola. Due mani deboli simili: una ha backdoor di colore e scala, l'altra niente. Il backdoor fa la differenza.",
          examples: { title: "Mani di confine al flop", items: [
            { cards: ["6h", "5h"], name: "6♥5♥", tag: "Difendi", tagColor: CALL, board: ["Kh", "7s", "3d"], text: "Gutshot (4) + backdoor di colore a cuori. Molte carte al turn ti danno un progetto: <b>call</b>." },
            { cards: ["Qc", "4d"], name: "Q♣4♦", tag: "Fold", tagColor: FOLDC, board: ["Kh", "7s", "3d"], text: "Solo donna alta, nessun progetto, nessun backdoor. Anche se a volte è avanti, si gioca male: <b>fold</b>." }
          ] }
        },
        {
          say: "Al river l'equity futura non c'è più: contano solo la <b>forza allo showdown</b> e i <b>blocker</b>. Tra due bluff catcher di forza simile, difendi quello che <b>non blocca</b> i bluff dell'avversario.",
          examples: { title: "Bluff catcher al river su 9♠ 8♠ 4♥ 2♦ K♣", items: [
            { cards: ["9h", "6h"], name: "9♥6♥", tag: "Call", tagColor: CALL, board: ["9s", "8s", "4h", "2d", "Kc"], text: "Coppia di 9 e nessuna picca: <b>non blocca</b> i colori mancati dell'avversario, che sono i suoi bluff." },
            { cards: ["9d", "6s"], name: "9♦6♠", tag: "Fold", tagColor: FOLDC, board: ["9s", "8s", "4h", "2d", "Kc"], text: "Stessa forza, ma il 6♠ <b>blocca</b> alcuni progetti di picche mancati: l'avversario ha meno bluff." }
          ] }
        },
        {
          say: "Un buon esercizio: dopo ogni sessione rivedi le mani dove hai foldato o chiamato al limite e chiediti quale dei tre criteri hai usato. Con il tempo le decisioni di confine diventano naturali.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range = <b>difendi + confine + fold</b>.",
            "Al flop/turn: conta l'<b>equity futura</b> e i backdoor.",
            "Al river: conta la <b>forza allo showdown</b> e i blocker.",
            "Meglio <b>non bloccare</b> i bluff dell'avversario."
          ] }
        }
      ],
      quiz: [
        {
          q: "Flop K♥ 7♠ 3♦, C-bet piccola. Quale mano difendi?",
          options: ["6♥5♥", "Q♣4♦"],
          correct: 0,
          explain: "65 di cuori ha gutshot e backdoor di colore: più equity futura e giocabilità."
        },
        {
          q: "Al river, tra due bluff catcher simili, quale chiami?",
          options: ["Quello che blocca i bluff dell'avversario", "Quello che non blocca i bluff", "È uguale"],
          correct: 1,
          explain: "Se non blocchi i suoi bluff, l'avversario ne ha di più nel range: il tuo call guadagna di più."
        },
        {
          q: "Cosa conta di più per una mano di confine al flop?",
          options: ["L'equity futura e i backdoor", "Il colore delle fiches", "Solo la carta più alta"],
          correct: 0,
          explain: "Al flop ci sono ancora due carte: i progetti e i backdoor rendono una mano difendibile."
        },
        {
          q: "River 9♠ 8♠ 4♥ 2♦ K♣. I bluff dell'avversario sono soprattutto colori mancati. Quale mano è un call migliore?",
          options: ["9♥6♥", "9♦6♠"],
          correct: 0,
          explain: "9♥6♥ non ha picche, quindi non blocca i colori mancati dell'avversario."
        },
        {
          q: "Le mani di confine sono importanti perché:",
          options: ["Lì si vincono o perdono i soldi più difficili", "Sono le più frequenti in assoluto", "Non sono importanti"],
          correct: 0,
          explain: "Le mani ovvie le giocano bene tutti: la differenza la fanno le decisioni al limite."
        }
      ]
    },

    /* ===================== 29 · BASI EXPLOIT ===================== */
    29: {
      steps: [
        {
          say: "Nella lezione 9 hai visto cosa sono gli exploit. Ora li usi davvero: impari a riconoscere i <b>quattro tipi di avversario</b> più comuni e gli aggiustamenti contro ognuno. Ai tavoli bassi, questa è la fonte di guadagno più grande.",
          board: { title: "I quattro tipi di avversario", rules: [
            "<b>Calling station</b>: chiama tutto, punta poco.",
            "<b>Nit</b>: gioca pochissime mani, folda tanto.",
            "<b>Maniac</b>: punta e rilancia sempre, bluffa troppo.",
            "<b>TAG</b> (tight-aggressive): giocatore solido. Contro di lui resta vicino al GTO."
          ] }
        },
        {
          say: "Contro la <b>calling station</b>: niente bluff, perché tanto chiama. In cambio fai <b>value bet sottili</b>: punta anche con mani medie come seconda coppia, perché ti paga con mani peggiori.",
          examples: { title: "Contro chi chiama tutto", items: [
            { cards: ["Qs", "Jd"], name: "Value sottile", tag: "Punta", tagColor: VAL, board: ["Ks", "Qh", "6c", "3d", "2s"], text: "Seconda coppia al river: contro un giocatore normale farei check. Contro una station, <b>punta</b>: ti paga con J, T, 6x." },
            { cards: ["Th", "9h"], name: "Bluff", tag: "Check", tagColor: FOLDC, board: ["Ks", "Qh", "6c", "3d", "2s"], text: "Niente in mano: contro una station il bluff non funziona. <b>Rinuncia</b>." }
          ] }
        },
        {
          say: "Contro il <b>nit</b>: rubagli i bui e bluffa spesso, perché folda troppo. Ma quando lui punta o rilancia forte, <b>credigli</b>: ha quasi sempre una mano forte.",
          examples: { title: "Contro chi folda troppo", items: [
            { cards: ["8c", "7c"], name: "C-bet bluff", tag: "Punta", tagColor: BLUFF, board: ["As", "Kd", "3h"], text: "Il nit folda tutto quello che non ha colpito. Una C-bet piccola guadagna quasi sempre." },
            { cards: ["Jd", "Jc"], name: "Contro il suo 3-bet", tag: "Fold", tagColor: FOLDC, text: "Un nit che fa 3-bet ha QQ+ o AK. Anche JJ diventa un fold." }
          ] }
        },
        {
          say: "Contro il <b>maniac</b>: lascialo bluffare. Con mani forti fai <b>check e chiama</b> invece di puntare, e allarga i call con le mani medie. Lui metterà le fiches nel piatto al posto tuo.",
          examples: { title: "Contro chi bluffa troppo", items: [
            { cards: ["Ah", "Kc"], name: "Trappola", tag: "Check-call", tagColor: CALL, board: ["Ks", "8d", "4c"], text: "Top pair top kicker: invece di puntare, <b>fai check</b>. Il maniac punterà con tutto e tu chiami street dopo street." }
          ] }
        },
        {
          say: "Regola fondamentale: non classificare un giocatore dopo una sola mano. Osserva le tendenze per un po', poi aggiusta. E se non sai niente, resta vicino alla strategia standard.",
          mood: "wow",
          board: { title: "Exploit in sintesi", rules: [
            "<b>Station</b> → più value sottile, niente bluff.",
            "<b>Nit</b> → più bluff e furti, rispetta le sue puntate.",
            "<b>Maniac</b> → trappole e call più larghi.",
            "<b>Sconosciuto o TAG</b> → strategia standard."
          ] }
        }
      ],
      quiz: [
        {
          q: "Contro una calling station, al river con seconda coppia cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Qs", "Jd"], name: "QJ", board: ["Ks", "Qh", "6c", "3d", "2s"], text: "Seconda coppia." }] },
          options: ["Check", "Punta per value", "Bluff grande"],
          correct: 1,
          explain: "La station paga con mani peggiori: punta per value sottile."
        },
        {
          q: "Contro un nit, il bluff:",
          options: ["Funziona spesso", "Non funziona mai", "È vietato"],
          correct: 0,
          explain: "Il nit folda troppo: i bluff e i furti guadagnano molto contro di lui."
        },
        {
          q: "Un nit ti fa 3-bet e hai JJ. Cosa fai di solito?",
          options: ["4-bet all-in", "Fold", "Call sempre"],
          correct: 1,
          explain: "Il range di 3-bet di un nit è QQ+ e AK: JJ è dietro quasi sempre."
        },
        {
          q: "Contro un maniac con top pair top kicker al flop:",
          options: ["Check e chiami, lasci che bluffi", "Punti grande per farlo foldare", "Foldi"],
          correct: 0,
          explain: "Il maniac punta con tutto: lascialo mettere le fiches e chiama."
        },
        {
          q: "Contro un giocatore che non conosci:",
          options: ["Lo bluffi sempre", "Resti sulla strategia standard", "Lo consideri una station"],
          correct: 1,
          explain: "Senza informazioni non inventare exploit: gioca standard e osserva."
        }
      ]
    }
  });
})();
