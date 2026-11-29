/* Livello 4 · Flop e turn intermedi: lezioni 30-45 */
(function () {
  var VAL = "#e5383b", BLUFF = "#4cc9f0", CALL = "#22c55e", FOLDC = "#6b7280", MID = "#d4a900";
  var FOLD = { folded: true };
  function hu(hero, heroCards, villain, board, pot, toAct, actions, extra, stack) {
    var seats = { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: FOLD, SB: FOLD, BB: FOLD };
    seats[hero] = { hero: true, cards: heroCards, stack: stack || 90 };
    seats[villain] = { stack: stack || 90 };
    if (extra) for (var k in extra) seats[k] = Object.assign({}, seats[k], extra[k]);
    return { seats: seats, button: "BTN", pot: pot, board: board, toAct: toAct, actions: actions, rake: "Rake 5% (max 3 bb)" };
  }

  Object.assign(window.LESSONS, {
    /* ===================== 30 · C-BET NEI SRP PER POSIZIONE ===================== */
    30: {
      steps: [
        {
          say: "Un <b>SRP</b> (single raised pot) è un piatto dove c'è stato solo un rilancio preflop: open e call. È il tipo di piatto più comune. La tua strategia di C-bet cambia molto in base a una cosa: sei <b>in posizione</b> o <b>fuori posizione</b> rispetto a chi ha chiamato?",
          board: { title: "Le due situazioni tipiche", rules: [
            "<b>IP</b>: hai aperto dal BTN o dal CO e ti ha chiamato il BB.",
            "<b>OOP</b>: hai aperto da UTG/HJ/CO e ti ha chiamato il BTN.",
            "IP: C-bet <b>più spesso</b>, size <b>piccola</b>.",
            "OOP: C-bet <b>meno spesso</b>, più check, size <b>un po' più grande</b>."
          ] }
        },
        {
          say: "Perché IP punti di più? Perché se l'avversario fa check-raise o chiama, giocherai il turn e il river con l'informazione. E quando fai check dietro, vedi una carta gratis senza rischi. Per questo, in posizione, anche mani deboli con un po' di equity diventano buone C-bet piccole.",
          table: hu("BTN", ["Jc", "Tc"], "BB", ["Ad", "7s", "3h"], 5.5, "BB", ["Check", "Punta 2"]),
          examples: { title: "BTN contro BB su A♦ 7♠ 3♥", items: [
            { cards: ["Jc", "Tc"], name: "JT", tag: "C-bet 1/3", tagColor: BLUFF, board: ["Ad", "7s", "3h"], text: "Niente in mano, ma il board è tuo e la puntata costa poco. Il BB folda spesso le sue mani senza asso." }
          ] }
        },
        {
          say: "OOP le cose cambiano. Il BTN che ha chiamato ha un range forte e la posizione. Se punti con tutto, ti chiama e ti attacca nelle street dopo. Per questo fai <b>check</b> con molte mani, incluse alcune forti, e punti in modo più selettivo.",
          table: hu("CO", ["Ks", "Qs"], "BTN", ["Kd", "9h", "6c"], 5.5, "CO", ["Check", "Punta 2", "Punta 4"]),
          examples: { title: "CO contro BTN su K♦ 9♥ 6♣", items: [
            { cards: ["Ks", "Qs"], name: "KQ", tag: "C-bet 1/2", tagColor: VAL, board: ["Kd", "9h", "6c"], text: "Top pair buon kicker: punti per value." },
            { cards: ["Ah", "Jd"], name: "AJ", tag: "Check", tagColor: MID, board: ["Kd", "9h", "6c"], text: "Asso alto senza progetti: OOP contro un range forte, meglio check e decidere dopo." }
          ] }
        },
        {
          say: "Un'altra differenza: OOP serve un <b>range di check protetto</b>. Se fai check solo con le mani deboli, il BTN punta sempre e vince. Mettere qualche mano forte nel check (per esempio un set su un board bagnato) lo costringe a essere prudente.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "IP: C-bet <b>alta frequenza</b>, size <b>1/3</b> su board favorevoli.",
            "OOP: C-bet <b>più bassa</b>, size <b>1/2 - 2/3</b>.",
            "OOP: proteggi il check con <b>alcune mani forti</b>.",
            "Board che favoriscono il chiamante: <b>più check</b> in entrambi i casi."
          ] }
        }
      ],
      quiz: [
        {
          q: "BTN apre, BB chiama. Flop A♦ 7♠ 3♥. Il BTN con JT senza niente cosa fa spesso?",
          options: ["C-bet piccola", "Check sempre", "Overbet"],
          correct: 0,
          explain: "In posizione su un board alto e dry, la C-bet piccola funziona anche con mani senza valore."
        },
        {
          q: "OOP contro un chiamante al BTN, la tua frequenza di C-bet è:",
          options: ["Più alta che IP", "Più bassa che IP", "Uguale"],
          correct: 1,
          explain: "OOP l'avversario ha la posizione e un range forte: punti meno e fai più check."
        },
        {
          q: "Perché OOP metti anche qualche mano forte nel check?",
          options: ["Per proteggere il range di check", "Per perdere meno", "Non serve"],
          correct: 0,
          explain: "Se il tuo check contiene solo mani deboli, l'avversario punta sempre e ti sfrutta."
        },
        {
          q: "CO contro BTN su K♦ 9♥ 6♣. Hai KQ. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Ks", "Qs"], name: "KQ", board: ["Kd", "9h", "6c"], text: "Top pair, buon kicker." }] },
          options: ["C-bet per value", "Check-fold", "All-in"],
          correct: 0,
          explain: "Top pair buon kicker è una mano di value: punta."
        }
      ]
    },

    /* ===================== 31 · C-BET CONTRO AVVERSARIO IN POSIZIONE ===================== */
    31: {
      steps: [
        {
          say: "Approfondisci il caso più difficile: hai aperto e un giocatore <b>in posizione</b> ti ha chiamato. Il suo range è forte (ha chiamato un open, non un furto) e non contiene quasi mai mani spazzatura. Le tue C-bet devono essere <b>più ragionate</b>.",
          table: hu("HJ", ["Ah", "Kh"], "BTN", ["Qs", "8d", "4c"], 5.5, "HJ", ["Check", "Punta 2", "Punta 4"])
        },
        {
          say: "Una buona strategia OOP divide il range in tre parti. Punti con le mani <b>forti</b> e con i <b>progetti</b> migliori. Fai <b>check-call</b> con mani medie che possono reggere. Fai <b>check-fold</b> con le mani senza niente.",
          examples: { title: "HJ contro BTN su Q♠ 8♦ 4♣", items: [
            { cards: ["Qd", "Qc"], name: "Set di Q", tag: "Punta o check-raise", tagColor: VAL, board: ["Qs", "8d", "4c"], text: "Mano fortissima: a volte punti, a volte fai check per proteggere il range e fare check-raise." },
            { cards: ["Ah", "Kh"], name: "AK", tag: "Check-call", tagColor: CALL, board: ["Qs", "8d", "4c"], text: "Due overcard: batte i bluff e ha 6 outs. Check e chiama una puntata piccola." },
            { cards: ["7c", "6c"], name: "76", tag: "Check-fold", tagColor: FOLDC, board: ["Qs", "8d", "4c"], text: "Solo un gutshot al 5. Senza fold equity contro un range forte, rinuncia." }
          ] }
        },
        {
          say: "Quando punti OOP usa una size <b>media</b> (1/2 o 2/3 del piatto): una puntata troppo piccola dà all'avversario un prezzo perfetto per chiamare in posizione e giocare il turn con vantaggio. La parte (2) di questa lezione: anche al <b>turn</b> resta selettivo, e punta soprattutto quando la carta ti aiuta.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range OOP in tre parti: <b>punta</b>, <b>check-call</b>, <b>check-fold</b>.",
            "Size media: <b>1/2 - 2/3</b>.",
            "Proteggi il check con mani forti (per check-raise).",
            "Al turn punta quando la carta <b>favorisce il tuo range</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "OOP con AK su Q♠ 8♦ 4♣ contro un chiamante al BTN, cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Kh"], name: "AK", board: ["Qs", "8d", "4c"], text: "Due overcard." }] },
          options: ["Check-call", "Check-fold", "All-in"],
          correct: 0,
          explain: "AK batte i bluff e ha 6 outs: check e difendi contro una puntata piccola."
        },
        {
          q: "Perché OOP eviti C-bet troppo piccole?",
          options: ["Danno all'avversario un ottimo prezzo per chiamare in posizione", "Costano troppo", "Non è vero"],
          correct: 0,
          explain: "In posizione l'avversario realizza bene l'equity: una puntata piccola lo invita a chiamare con tutto."
        },
        {
          q: "In quante parti dividi il range OOP al flop?",
          options: ["Una: punta tutto", "Tre: punta, check-call, check-fold", "Due: all-in o fold"],
          correct: 1,
          explain: "Punti con forti e progetti, check-call con le medie, check-fold con le mani senza niente."
        },
        {
          q: "Con un set OOP, a volte fai check perché:",
          options: ["Proteggi il range di check e puoi fare check-raise", "Il set è debole", "È obbligatorio"],
          correct: 0,
          explain: "Mettendo mani forti nel check, l'avversario non può puntare liberamente."
        }
      ]
    },

    /* ===================== 32 · C-BET NEI 3BP ===================== */
    32: {
      steps: [
        {
          say: "Un <b>3BP</b> (piatto 3-bet) è un piatto con due rilanci preflop. Il piatto al flop è già grande (circa 20 bb) e gli stack rimasti sono circa 90 bb: lo <b>SPR</b> (stack ÷ piatto) è intorno a <b>4</b>. Con SPR basso, una top pair è spesso una mano da all-in.",
          table: hu("BTN", ["Ac", "Qc"], "CO", ["Ah", "8s", "3d"], 20, "CO", ["Check", "Punta 7"], null, 90)
        },
        {
          say: "Chi ha fatto 3-bet ha un range <b>molto forte</b>: AA, KK, QQ, AK, AQ. Su board con <b>A o K</b> il suo vantaggio è enorme e spesso può fare <b>range bet piccola</b> (1/4 - 1/3). Su board medi e collegati, che colpiscono di più chi ha chiamato, usa una strategia <b>polarizzata</b>: punta grande con forti e progetti, check con il resto.",
          examples: { title: "Due board nello stesso 3BP", items: [
            { cards: ["Ac", "Qc"], name: "A♥ 8♠ 3♦", tag: "Range bet piccola", tagColor: VAL, board: ["Ah", "8s", "3d"], text: "Il tuo range è pieno di assi forti e coppie alte: punta piccolo con tutto." },
            { cards: ["Ac", "Qc"], name: "9♥ 8♥ 7♣", tag: "Polarizza o check", tagColor: MID, board: ["9h", "8h", "7c"], text: "Chi ha chiamato ha 98s, T9s, coppie medie: qui AQ senza niente fa check." }
          ] }
        },
        {
          say: "Con SPR intorno a 4, pianifica subito: se hai top pair forte o meglio, sei pronto a mettere <b>tutto lo stack</b>. Due puntate da metà piatto e un river portano all-in in modo naturale. Non fare check-fold con mani che dovresti giocare per lo stack.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "3BP: SPR circa <b>4</b>, top pair spesso è <b>all-in</b>.",
            "Board alti → <b>range bet piccola</b>.",
            "Board medi collegati → <b>polarizzato</b> o check.",
            "Pianifica lo stack <b>dal flop</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "In un 3BP al flop, lo SPR tipico è circa:",
          options: ["1", "4", "13"],
          correct: 1,
          explain: "Piatto circa 20 bb, stack circa 90 bb: SPR intorno a 4-4,5."
        },
        {
          q: "Hai fatto 3-bet. Flop A♥ 8♠ 3♦. Strategia tipica?",
          options: ["Range bet piccola", "Check con tutto", "Overbet con tutto"],
          correct: 0,
          explain: "Su un board con l'asso il tuo range è molto più forte: punta piccolo con tutto."
        },
        {
          q: "Con SPR 4 e top pair top kicker, sei pronto a:",
          options: ["Mettere tutto lo stack", "Fare check-fold", "Puntare solo 1 bb"],
          correct: 0,
          explain: "Con SPR basso la top pair forte è una mano da stack."
        },
        {
          q: "Su 9♥ 8♥ 7♣ in un 3BP, AQ senza niente:",
          examples: { title: "La mano", items: [{ cards: ["Ac", "Qc"], name: "AQ", board: ["9h", "8h", "7c"], text: "Nessun progetto." }] },
          options: ["Fa range bet", "Fa check", "Va all-in"],
          correct: 1,
          explain: "Il board colpisce chi ha chiamato: senza equity, check."
        }
      ]
    },

    /* ===================== 33 · POSIZIONE NEI 3BP ===================== */
    33: {
      steps: [
        {
          say: "Anche nei piatti 3-bet la <b>posizione</b> cambia tutto. Se hai fatto 3-bet <b>in posizione</b> (per esempio dal BTN contro il CO), puoi fare C-bet molto spesso. Se l'hai fatto <b>dai bui</b>, sei fuori posizione e devi essere più selettivo.",
          board: { title: "Due 3BP diversi", rules: [
            "<b>BTN 3-bet vs CO</b>: IP, C-bet frequente e piccola.",
            "<b>BB 3-bet vs BTN</b>: OOP, il BTN ha un range più largo ma ha la posizione.",
            "OOP: punti di più sui board alti, fai check sui board bassi.",
            "In entrambi: lo SPR basso semplifica le decisioni con le mani forti."
          ] }
        },
        {
          say: "Esempio OOP: hai fatto 3-bet dal BB, il BTN ha chiamato. Il suo range di call contiene molte coppie medie e suited (TT-55, KQs, QJs, JTs, T9s). Su un board basso come 6♠ 5♦ 4♣, lui colpisce molto: tu fai check spesso, anche con overpair come KK.",
          table: hu("BB", ["Kh", "Kc"], "BTN", ["6s", "5d", "4c"], 22, "BB", ["Check", "Punta 7", "Punta 15"], null, 89),
          examples: { title: "Overpair su board basso, OOP", items: [
            { cards: ["Kh", "Kc"], name: "KK", tag: "Check", tagColor: MID, board: ["6s", "5d", "4c"], text: "Ancora forte, ma il BTN ha 87s, 66, 55 e 33. Check e decidi in base alla sua azione." }
          ] }
        },
        {
          say: "Esempio IP: hai fatto 3-bet dal BTN e il CO ha chiamato. Sul flop K♦ 7♠ 2♥ hai un vantaggio netto e la posizione: puoi puntare piccolo molto spesso, anche con mani come A5s senza coppia.",
          mood: "wow",
          table: hu("BTN", ["As", "5s"], "CO", ["Kd", "7s", "2h"], 22, "CO", ["Check", "Punta 7"], null, 89)
        }
      ],
      quiz: [
        {
          q: "3-bet dal BTN contro CO, il CO chiama. Flop K♦ 7♠ 2♥. Strategia del BTN?",
          options: ["C-bet piccola e frequente", "Check sempre", "Fold"],
          correct: 0,
          explain: "In posizione con vantaggio di range su un board alto e dry: punta piccolo spesso."
        },
        {
          q: "3-bet dal BB, il BTN chiama. Flop 6♠ 5♦ 4♣. Hai KK. Cosa fai spesso?",
          options: ["Check", "Overbet", "Fold"],
          correct: 0,
          explain: "Il board colpisce il range di call del BTN: OOP fai check anche con overpair."
        },
        {
          q: "Nei 3BP la posizione:",
          options: ["Non conta", "Conta come nei SRP", "Conta solo preflop"],
          correct: 1,
          explain: "In posizione realizzi di più e puoi puntare più spesso, anche nei piatti 3-bet."
        },
        {
          q: "Perché il range di call del BTN contro un 3-bet colpisce bene i board bassi?",
          options: ["Contiene coppie medie e suited collegate", "Contiene solo AA", "Non li colpisce"],
          correct: 0,
          explain: "Chi chiama un 3-bet ha molte coppie e suited: set e scale sui board bassi."
        }
      ]
    },

    /* ===================== 34 · CHECK-RAISE AL FLOP ===================== */
    34: {
      steps: [
        {
          say: "Il <b>check-raise</b> è l'arma principale del BB contro le C-bet. Fai check, l'avversario punta, tu rilanci. Come ogni rilancio, il range deve avere <b>value</b> e <b>bluff</b>: se rilanci solo con i set, l'avversario folda sempre tranne quando ti batte.",
          table: hu("BB", ["9h", "8h"], "BTN", ["Th", "7c", "2h"], 5.5, "BB", ["Fold", "Call 2", "Raise 7"], { BTN: { bet: 2 } }, 97.5)
        },
        {
          say: "Costruisci il range così. <b>Value</b>: set, doppie coppie, a volte top pair forti su board bagnati. <b>Bluff</b>: progetti con tante outs (scale aperte, colori, combo draw) e qualche gutshot con backdoor. Al flop puoi avere circa <b>2 bluff ogni value</b>, perché i progetti hanno ancora equity.",
          examples: { title: "Check-raise su T♥ 7♣ 2♥", items: [
            { cards: ["7d", "7s"], name: "Set di 7", tag: "Value", tagColor: VAL, board: ["Th", "7c", "2h"], text: "Mano fortissima su board con progetti: rilancia e costruisci il piatto." },
            { cards: ["9h", "8h"], name: "Combo draw", tag: "Bluff", tagColor: BLUFF, board: ["Th", "7c", "2h"], text: "Scala aperta + colore: circa 15 outs. Il semi-bluff perfetto." },
            { cards: ["Td", "5d"], name: "Top pair debole", tag: "Call", tagColor: CALL, board: ["Th", "7c", "2h"], text: "Mano media: se rilanci, foldano le peggiori. Meglio chiamare." }
          ] }
        },
        {
          say: "Size: circa <b>3 volte</b> la C-bet (contro una puntata di 2 bb, rilancia a 6-7 bb). Su board molto dinamici puoi andare più grande. Attenzione: sui board dove il preflop raiser ha un vantaggio enorme (A-K-x) il check-raise si fa <b>raramente</b>.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range: <b>value</b> (set, doppie) + <b>bluff con equity</b> (progetti).",
            "Al flop circa <b>2 bluff per value</b>.",
            "Size: circa <b>3 volte</b> la puntata.",
            "Più frequente su board <b>bassi e collegati</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Quale mano è un ottimo check-raise bluff su T♥ 7♣ 2♥?",
          options: ["9♥8♥", "A♣4♦", "K♦3♣"],
          correct: 0,
          explain: "98 di cuori ha scala aperta e progetto di colore: tanta equity anche se ti chiamano."
        },
        {
          q: "Con top pair debole (T5) su T-7-2, cosa fai di solito contro una C-bet?",
          options: ["Check-raise", "Call", "Fold"],
          correct: 1,
          explain: "Mano media: rilanciando foldano solo le peggiori. Il call la tiene nel piatto."
        },
        {
          q: "Che size usi per il check-raise contro una C-bet di 2 bb?",
          options: ["3 bb", "6-7 bb", "20 bb"],
          correct: 1,
          explain: "Circa 3 volte la puntata: 6-7 bb."
        },
        {
          q: "Perché al flop puoi avere più bluff che value nel check-raise?",
          options: ["Perché i bluff sono progetti con equity", "Perché l'avversario folda sempre", "Non si può"],
          correct: 0,
          explain: "I progetti possono chiudere: anche quando ti chiamano hanno buone possibilità di vincere."
        }
      ]
    },

    /* ===================== 35 · STAB IN POSIZIONE ===================== */
    35: {
      steps: [
        {
          say: "Lo <b>stab</b> è una puntata in posizione dopo che chi aveva l'iniziativa fa <b>check</b>. Quando il preflop raiser rinuncia alla C-bet, spesso il suo range è più debole: puoi attaccarlo. È uno dei modi più semplici per vincere piatti senza showdown.",
          table: hu("BTN", ["6h", "6d"], "CO", ["Jc", "8s", "3d"], 5.5, "BTN", ["Check", "Punta 2", "Punta 4"], { CO: { cards: null } })
        },
        {
          say: "Il CO ha fatto check su J♣ 8♠ 3♦. Le sue mani migliori (JJ, AJ, overpair) di solito avrebbero puntato, quindi il suo check contiene più mani medie e deboli. Puoi puntare con un <b>range ampio</b> e una <b>size piccola</b>, oppure in modo <b>polarizzato</b> e più grande sui board dinamici.",
          examples: { title: "Scegliere le mani per lo stab", items: [
            { cards: ["6h", "6d"], name: "66", tag: "Stab piccolo", tagColor: BLUFF, board: ["Jc", "8s", "3d"], text: "Coppia sotto il board: con il check ha poco valore allo showdown. Una puntata piccola fa foldare A-alto e K-alto, e protegge." },
            { cards: ["Qh", "Th"], name: "QT", tag: "Stab", tagColor: BLUFF, board: ["Jc", "8s", "3d"], text: "Gutshot al 9 + overcard: buona equity se ti chiamano." },
            { cards: ["Ah", "8h"], name: "A8", tag: "Check", tagColor: MID, board: ["Jc", "8s", "3d"], text: "Seconda coppia, buon valore allo showdown: check dietro e controlla il piatto." }
          ] }
        },
        {
          say: "Selezione delle mani: lo stab è perfetto con mani che <b>non vincono spesso allo showdown</b> ma hanno un po' di equity, e con mani forti che vogliono value. Le mani medie con buon valore allo showdown preferiscono il check.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Stab = puntata IP dopo il <b>check del preflop raiser</b>.",
            "Il suo check è spesso <b>più debole</b>.",
            "Range ampio → size <b>piccola</b>; board dinamico → <b>polarizzato</b>.",
            "Mani medie con showdown value: <b>check</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è uno stab?",
          options: ["Una puntata IP dopo il check del preflop raiser", "Un 3-bet preflop", "Un limp"],
          correct: 0,
          explain: "Quando chi ha l'iniziativa fa check, lo stab attacca il suo range più debole."
        },
        {
          q: "Il CO fa check su J♣ 8♠ 3♦. Hai A8 al BTN. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "8h"], name: "A8", board: ["Jc", "8s", "3d"], text: "Seconda coppia." }] },
          options: ["Stab grande", "Check dietro", "All-in"],
          correct: 1,
          explain: "Seconda coppia ha buon valore allo showdown: check e controlla il piatto."
        },
        {
          q: "Quale mano è un buon stab sullo stesso board?",
          options: ["QT con gutshot e overcard", "JJ (set)", "A8"],
          correct: 0,
          explain: "QT ha poco valore allo showdown ma buona equity: perfetta per lo stab."
        },
        {
          q: "Perché il check del preflop raiser è spesso debole?",
          options: ["Perché con le mani forti di solito punta", "Perché ha sempre aria", "Non lo è mai"],
          correct: 0,
          explain: "Molte mani forti fanno C-bet: il range di check ne contiene meno."
        }
      ]
    },

    /* ===================== 36 · DONK BET ===================== */
    36: {
      steps: [
        {
          say: "La <b>donk bet</b> è una puntata fatta per primo, fuori posizione, verso il giocatore che aveva l'iniziativa. Di solito è un errore dei principianti, ma in alcuni casi precisi è una giocata forte. Impara a distinguerli.",
          table: hu("BB", ["7s", "6s"], "UTG", ["8h", "5d", "4c"], 5.5, "BB", ["Check", "Punta 2", "Punta 4"])
        },
        {
          say: "Quando ha senso? Quando il board <b>favorisce nettamente il tuo range</b>, soprattutto contro un preflop raiser con range stretto e alto. Per esempio UTG apre, tu difendi dal BB e il flop è 8♥ 5♦ 4♣: tu hai molte scale, set e progetti; UTG ha soprattutto carte alte e overpair.",
          examples: { title: "Donk bet sensata", items: [
            { cards: ["7s", "6s"], name: "Scala fatta", tag: "Donk", tagColor: VAL, board: ["8h", "5d", "4c"], text: "Hai già la scala. UTG raramente ha 76s. Puntando per primo costruisci il piatto con il tuo vantaggio." },
            { cards: ["6c", "3c"], name: "Gutshot + backdoor", tag: "Donk bluff", tagColor: BLUFF, board: ["8h", "5d", "4c"], text: "Un 7 ti dà la scala: buon bluff piccolo su un board che è tuo." }
          ] }
        },
        {
          say: "Le donk bet si fanno con size <b>piccola</b> (1/4 - 1/3) e su board specifici. Anche al <b>turn</b> possono servire, quando arriva una carta che completa progetti tipici del tuo range. In tutti gli altri casi, fai check al preflop raiser.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Donk = puntata OOP verso chi ha l'iniziativa.",
            "Solo su board che <b>favoriscono il tuo range</b>.",
            "Size <b>piccola</b>.",
            "Nella maggior parte dei casi: <b>check</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è una donk bet?",
          options: ["Una puntata OOP verso chi aveva l'iniziativa", "Una C-bet", "Un 4-bet"],
          correct: 0,
          explain: "È una puntata per primo contro il preflop raiser."
        },
        {
          q: "UTG apre, BB chiama. Su quale flop la donk bet del BB ha più senso?",
          options: ["A♠ K♦ 3♣", "8♥ 5♦ 4♣", "K♠ K♦ 2♣"],
          correct: 1,
          explain: "8-5-4 colpisce molto il range del BB e poco quello di UTG."
        },
        {
          q: "Che size usi di solito per la donk bet?",
          options: ["Piccola", "Overbet", "All-in"],
          correct: 0,
          explain: "Si usa una size piccola, 1/4 - 1/3 del piatto."
        },
        {
          q: "Sulla maggior parte dei board, contro il preflop raiser, il BB:",
          options: ["Fa donk bet", "Fa check", "Va all-in"],
          correct: 1,
          explain: "Di solito il preflop raiser ha il vantaggio: il BB fa check e lascia a lui l'iniziativa."
        }
      ]
    },

    /* ===================== 37 · ROBUST E VULNERABLE EQUITY ===================== */
    37: {
      steps: [
        {
          say: "Non tutta l'equity è uguale. Un'equity <b>robusta</b> resta buona su quasi tutte le carte che arrivano. Un'equity <b>vulnerabile</b> crolla quando arrivano certe carte. Capire la differenza ti dice <b>quando proteggere</b> la mano e quando puoi rallentare.",
          board: { title: "Due tipi di equity", rules: [
            "<b>Robusta</b>: la mano resta forte su gran parte dei turn e river.",
            "<b>Vulnerabile</b>: molte carte future la superano.",
            "Mani vulnerabili → <b>punta</b> per proteggerle e farti pagare subito.",
            "Mani robuste → puoi anche <b>fare check</b> e lasciar bluffare."
          ] }
        },
        {
          say: "Guarda due overpair su due board. Stessa forza al flop, ma una è molto più vulnerabile.",
          examples: { title: "QQ su due flop diversi", items: [
            { cards: ["Qh", "Qd"], name: "Robusta", board: ["8c", "4s", "2d"], text: "Board dry: solo A e K (8 carte) ti preoccupano. Puoi giocare con calma, anche con un check per indurre bluff." },
            { cards: ["Qh", "Qd"], name: "Vulnerabile", board: ["Js", "Ts", "8c"], text: "Board bagnato: A, K, 9, 7 e tutte le picche possono cambiare tutto. Punta ora, prima che arrivino." }
          ] }
        },
        {
          say: "Anche i progetti hanno equity più o meno robusta. Un <b>progetto al nut</b> è robusto: quando chiude vince. Un progetto basso è vulnerabile: anche quando chiude può perdere. Per questo i progetti al nut sono semi-bluff migliori.",
          mood: "wow",
          examples: { title: "Progetti robusti e vulnerabili", items: [
            { cards: ["As", "5s"], name: "Colore al nut", board: ["Ks", "9s", "4d"], text: "Se arriva una picca hai la mano migliore possibile: equity robusta." },
            { cards: ["6s", "5s"], name: "Colore basso", board: ["Ks", "9s", "4d"], text: "Se arriva una picca, chi ha A♠, Q♠, J♠ ti batte: equity vulnerabile." }
          ] }
        }
      ],
      quiz: [
        {
          q: "QQ su J♠ T♠ 8♣ ha equity:",
          examples: { title: "La mano", items: [{ cards: ["Qh", "Qd"], name: "QQ", board: ["Js", "Ts", "8c"], text: "Overpair su board bagnato." }] },
          options: ["Robusta", "Vulnerabile"],
          correct: 1,
          explain: "Molte carte future (picche, 9, K, 7) possono superarti: equity vulnerabile."
        },
        {
          q: "Con una mano vulnerabile al flop, di solito:",
          options: ["Punti per proteggerla", "Fai check per nasconderla", "Foldi"],
          correct: 0,
          explain: "Punta ora per farti pagare e togliere equity ai progetti."
        },
        {
          q: "Quale progetto ha equity più robusta su K♠ 9♠ 4♦?",
          options: ["A♠5♠", "6♠5♠"],
          correct: 0,
          explain: "Con A♠ fai il colore massimo: quando chiudi vinci."
        },
        {
          q: "Con equity robusta su un board dry puoi:",
          options: ["Fare check per indurre bluff", "Solo all-in", "Foldare"],
          correct: 0,
          explain: "Se poche carte ti battono, puoi rallentare e lasciare che l'avversario bluffi."
        }
      ]
    },

    /* ===================== 38 · EQUITY NEI SRP E NEI 3BP ===================== */
    38: {
      steps: [
        {
          say: "Nei piatti 3-bet (e 4-bet) i range sono <b>più stretti e più forti</b>. Questo cambia due cose: le mani che contano sono soprattutto carte alte e coppie, e lo <b>SPR basso</b> fa sì che mani medie come la top pair diventino mani da stack.",
          board: { title: "SRP contro 3BP", rules: [
            "<b>SRP</b>: range larghi, SPR circa 13 → servono mani molto forti per lo stack.",
            "<b>3BP</b>: range stretti, SPR circa 4 → top pair forte spesso va all-in.",
            "<b>4BP</b>: SPR circa 1-2 → quasi ogni coppia è all-in.",
            "Più il range è stretto, più le <b>equity sono vicine</b>."
          ] }
        },
        {
          say: "Esempio pratico: AK su A♦ 9♣ 4♥. In un SRP con 100 bb dietro, è una mano forte ma se l'avversario mette tutto lo stack spesso ha due coppie o un set. In un 3BP con SPR 4, AK è una mano felice di andare all-in: il range avversario contiene molti AQ, AJ, KK, QQ.",
          examples: { title: "La stessa mano, piatti diversi", items: [
            { cards: ["Ah", "Kc"], name: "SRP (SPR 13)", board: ["Ad", "9c", "4h"], text: "Punta per value, ma <b>non</b> sei felice di mettere 100 bb contro un rilancio grosso." },
            { cards: ["Ah", "Kc"], name: "3BP (SPR 4)", board: ["Ad", "9c", "4h"], text: "Mano da stack: ti pagano AQ, AJ, KK, QQ. <b>All-in</b> va benissimo." }
          ] }
        },
        {
          say: "Regola pratica: prima di ogni mano postflop, guarda lo SPR. Ti dice subito <b>quanto forte</b> deve essere una mano per impegnare tutto lo stack. Lo approfondirai nella lezione 46.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range più stretti = equity più vicine.",
            "SPR basso = mani medie diventano mani da stack.",
            "SRP: serve di più per lo stack.",
            "Guarda sempre lo <b>SPR</b> al flop."
          ] }
        }
      ],
      quiz: [
        {
          q: "In un 3BP con SPR 4, AK su A-9-4 è:",
          options: ["Una mano da stack", "Una mano da check-fold", "Un bluff"],
          correct: 0,
          explain: "Con SPR basso e range avversario stretto, top pair top kicker è felice di andare all-in."
        },
        {
          q: "Lo SPR tipico al flop in un SRP con 100 bb è circa:",
          options: ["1", "4", "13"],
          correct: 2,
          explain: "Piatto circa 5,5-6 bb e stack circa 97 bb: SPR intorno a 13-17."
        },
        {
          q: "Nei piatti 4-bet:",
          options: ["Quasi ogni coppia va all-in", "Si fa sempre check", "Lo SPR è altissimo"],
          correct: 0,
          explain: "Con SPR 1-2 basta poco per impegnare lo stack."
        },
        {
          q: "Più i range sono stretti, le equity sono:",
          options: ["Più vicine", "Più lontane", "Uguali a prima"],
          correct: 0,
          explain: "Con range stretti entrambi hanno mani forti: le equity si avvicinano."
        }
      ]
    },

    /* ===================== 39 · PIANIFICARE LA MANO ===================== */
    39: {
      steps: [
        {
          say: "I giocatori forti non decidono una street alla volta: già al flop hanno un <b>piano</b> per turn e river. Prima di puntare, chiediti: <b>quante street di value</b> ha la mia mano? E se mi chiamano, su quali carte continuo?",
          board: { title: "I piani più comuni", rules: [
            "<b>Tre street di value</b>: mani fortissime (set, scale).",
            "<b>Due street</b>: mani buone (top pair forte), poi check.",
            "<b>Una street</b>: mani medie, poi check-call o check-fold.",
            "<b>Bluff</b>: decidi su quali carte continui e su quali rinunci."
          ] }
        },
        {
          say: "Esempio. Al flop K♠ 8♦ 3♣ con KQ punti. Piano: punto il turn su quasi tutte le carte; al river punto se la carta è innocua, faccio check se arriva un'altra carta alta o un progetto chiuso. Con il piano, al river non improvvisi.",
          table: hu("BTN", ["Kh", "Qd"], "BB", ["Ks", "8d", "3c"], 5.5, "BB", ["Check", "Punta 2", "Punta 4"]),
          examples: { title: "Piani per mani diverse", items: [
            { cards: ["8h", "8c"], name: "Set di 8", board: ["Ks", "8d", "3c"], text: "<b>Tre street</b>: punta flop, turn e river, aumentando le size verso l'all-in." },
            { cards: ["Kh", "Qd"], name: "KQ", board: ["Ks", "8d", "3c"], text: "<b>Due street</b>: flop e turn, al river decidi in base alla carta." },
            { cards: ["Ah", "8s"], name: "A8", board: ["Ks", "8d", "3c"], text: "<b>Una o zero</b>: seconda coppia, controlla il piatto." }
          ] }
        },
        {
          say: "Uno strumento utile è la <b>size geometrica</b>: la puntata uguale su ogni street che ti porta all-in al river. Con SPR circa 13 servono puntate di circa 2/3 del piatto per tre street. La vedrai bene nella lezione 62.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Decidi <b>quante street</b> di value vale la mano.",
            "Prepara le carte su cui <b>continui</b> e quelle su cui ti fermi.",
            "Le mani fortissime puntano <b>tre volte</b>, crescendo verso l'all-in.",
            "Un piano evita le decisioni improvvisate al river."
          ] }
        }
      ],
      quiz: [
        {
          q: "Con un set su un board dry, quante street di value punti di solito?",
          options: ["Una", "Due", "Tre"],
          correct: 2,
          explain: "Mano fortissima: vuoi costruire il piatto su flop, turn e river."
        },
        {
          q: "Con seconda coppia, il piano tipico è:",
          options: ["Tre street di value", "Controllare il piatto", "All-in al flop"],
          correct: 1,
          explain: "Seconda coppia vince spesso allo showdown ma non regge tre puntate: controlla il piatto."
        },
        {
          q: "Cos'è la size geometrica?",
          options: ["La stessa proporzione su ogni street che porta all-in al river", "Una puntata a caso", "Il minimo consentito"],
          correct: 0,
          explain: "Punti la stessa frazione del piatto su ogni street in modo da arrivare all-in al river."
        },
        {
          q: "Perché pianificare dal flop?",
          options: ["Per evitare decisioni improvvisate dopo", "Perché è obbligatorio", "Non serve"],
          correct: 0,
          explain: "Sapendo già cosa fare su ogni carta, decidi meglio e più velocemente."
        }
      ]
    },

    /* ===================== 40 · STRATEGIA AL TURN ===================== */
    40: {
      steps: [
        {
          say: "Il <b>turn</b> è la street dove i piatti diventano grandi: dopo una puntata al flop, una puntata al turn porta spesso il piatto a un terzo o metà degli stack. Gli errori qui costano caro. La domanda chiave è sempre: <b>questa carta aiuta me o l'avversario?</b>",
          table: hu("BTN", ["As", "Qs"], "BB", ["Kd", "7c", "3s", "Ah"], 11.5, "BB", ["Check", "Punta 7", "Punta 11"])
        },
        {
          say: "Al turn i range sono più stretti: l'avversario che ha chiamato al flop ha qualcosa (coppie, progetti) o mani deboli che sperano. Le tue puntate diventano <b>più polarizzate</b>: punti con mani forti e con progetti buoni, fai check con le mani medie.",
          examples: { title: "Turn A♥ su K♦ 7♣ 3♠", items: [
            { cards: ["As", "Qs"], name: "AQ", tag: "Punta", tagColor: VAL, board: ["Kd", "7c", "3s", "Ah"], text: "L'asso migliora te e il tuo range (che ha più assi). Ora sei avanti a tutti i K: punta." },
            { cards: ["Jh", "Tc"], name: "JT", tag: "Punta (bluff)", tagColor: BLUFF, board: ["Kd", "7c", "3s", "Ah"], text: "Gutshot alla Q. L'asso è una carta che spaventa il BB: buon secondo bluff." },
            { cards: ["8s", "8c"], name: "88", tag: "Check", tagColor: MID, board: ["Kd", "7c", "3s", "Ah"], text: "Mano media che ora perde contro K e A: check e cerca lo showdown economico." }
          ] }
        },
        {
          say: "Errore tipico: continuare a puntare \"perché ho puntato al flop\" anche quando la carta favorisce l'avversario. Una seconda puntata deve avere un motivo: value, protezione o un bluff con equity e una buona carta.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Chiediti: la carta <b>aiuta me o lui</b>?",
            "Turn = range più stretti → puntate <b>più polarizzate</b>.",
            "Mani medie: spesso <b>check</b>.",
            "Ogni puntata deve avere un <b>motivo</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Al turn le puntate sono di solito:",
          options: ["Più polarizzate che al flop", "Più larghe che al flop", "Sempre all-in"],
          correct: 0,
          explain: "I range si stringono: punti con forti e progetti, check con le medie."
        },
        {
          q: "Turn A♥ su K♦ 7♣ 3♠. Hai 88. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["8s", "8c"], name: "88", board: ["Kd", "7c", "3s", "Ah"], text: "Coppia sotto due carte alte." }] },
          options: ["Check", "Overbet", "All-in"],
          correct: 0,
          explain: "Mano media che perde contro K e A: cerca lo showdown con il check."
        },
        {
          q: "Prima di puntare al turn chiediti:",
          options: ["La carta aiuta me o l'avversario?", "Quante fiches ho vinto ieri?", "Che ora è?"],
          correct: 0,
          explain: "La carta del turn sposta il vantaggio: valutala prima di decidere."
        },
        {
          q: "Perché il turn è importante?",
          options: ["Perché il piatto diventa grande", "Perché è l'ultima carta", "Non è importante"],
          correct: 0,
          explain: "Dopo flop e turn il piatto cresce molto: gli errori costano di più."
        }
      ]
    },

    /* ===================== 41 · TIPI DI CARTA AL TURN ===================== */
    41: {
      steps: [
        {
          say: "Le carte del turn si dividono in quattro famiglie. Ognuna sposta il vantaggio in modo tipico. Impara a riconoscerle e saprai subito se continuare a puntare.",
          board: { title: "Le quattro famiglie", rules: [
            "<b>Rag card</b> (carta bassa innocua): cambia poco, favorisce chi era avanti.",
            "<b>Overcard</b> (carta più alta del board): favorisce di solito chi ha rilanciato preflop.",
            "<b>Draw completato</b> (terza carta di un seme o scala): favorisce chi ha più progetti.",
            "<b>Board accoppiato</b>: favorisce chi ha più tris e full."
          ] }
        },
        {
          say: "Guarda gli effetti con un esempio. BTN contro BB, flop K♦ 8♠ 4♠. Ecco quattro turn diversi.",
          examples: { title: "Turn su K♦ 8♠ 4♠", items: [
            { cards: ["2c"], name: "Rag: 2♣", board: ["Kd", "8s", "4s"], text: "Non cambia niente: chi puntava continua con le stesse mani." },
            { cards: ["Ah"], name: "Overcard: A♥", board: ["Kd", "8s", "4s"], text: "Il BTN ha più assi: buona carta per una seconda puntata." },
            { cards: ["Qs"], name: "Colore: Q♠", board: ["Kd", "8s", "4s"], text: "Chiude i colori: chi ha difeso molte suited (spesso il BB) ne beneficia. Rallenta." },
            { cards: ["8d"], name: "Accoppiato: 8♦", board: ["Kd", "8s", "4s"], text: "Chi ha più 8 (il BB difende tanti 8x) migliora; ma molti progetti restano senza valore." }
          ] }
        },
        {
          say: "In pratica: sulle <b>rag</b> continua il tuo piano; sulle <b>overcard</b> che favoriscono il tuo range spingi; sui <b>draw completati</b> rallenta con le mani medie e punta grande solo con i nuts; sui <b>board accoppiati</b> puntate piccole sono spesso sufficienti.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Rag → <b>continua</b> il piano.",
            "Overcard favorevole → <b>seconda puntata</b>.",
            "Draw completato → <b>rallenta</b>, polarizza.",
            "Accoppiato → puntate <b>piccole</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Flop K♦ 8♠ 4♠, turn 2♣. Che tipo di carta è?",
          options: ["Rag card", "Overcard", "Draw completato"],
          correct: 0,
          explain: "Una carta bassa che non cambia niente: rag card."
        },
        {
          q: "Turn Q♠ su K♦ 8♠ 4♠. Cosa fai con una mano media?",
          options: ["Rallenti", "Punti grande sempre", "All-in"],
          correct: 0,
          explain: "Il colore è arrivato: le mani medie perdono valore, rallenta."
        },
        {
          q: "Un'overcard al turn favorisce di solito:",
          options: ["Chi ha rilanciato preflop", "Chi ha chiamato", "Nessuno"],
          correct: 0,
          explain: "Chi ha rilanciato ha più carte alte nel range."
        },
        {
          q: "Su un turn che accoppia il board, le puntate sono spesso:",
          options: ["Piccole", "Overbet", "Inesistenti"],
          correct: 0,
          explain: "Poche mani migliorano: una puntata piccola fa già il suo lavoro."
        }
      ]
    },

    /* ===================== 42 · DOUBLE BARREL ===================== */
    42: {
      steps: [
        {
          say: "Il <b>double barrel</b> è la seconda puntata al turn dopo la C-bet al flop. È una giocata potente, ma solo se scegli bene <b>le mani</b> e <b>le carte</b>. Il range che punta due volte deve essere credibile e avere abbastanza value.",
          table: hu("BTN", ["Qh", "Jh"], "BB", ["Ks", "7h", "3c", "Ad"], 11.5, "BB", ["Check", "Punta 7", "Punta 11"])
        },
        {
          say: "Mani da double barrel: <b>value</b> (top pair forte o meglio), <b>progetti</b> con buona equity e <b>bluff</b> che hanno qualcosa (gutshot, backdoor chiuso) su carte che spaventano l'avversario. Le mani medie e i bluff senza equity si fermano.",
          examples: { title: "Turn A♦ su K♠ 7♥ 3♣", items: [
            { cards: ["Kc", "Qd"], name: "KQ", tag: "Barrel value", tagColor: VAL, board: ["Ks", "7h", "3c", "Ad"], text: "Top pair buon kicker: punta di nuovo, ti pagano Kx peggiori e 7x." },
            { cards: ["Qh", "Jh"], name: "QJ", tag: "Barrel bluff", tagColor: BLUFF, board: ["Ks", "7h", "3c", "Ad"], text: "Gutshot al T e l'asso spaventa il BB: buon secondo bluff." },
            { cards: ["6s", "5s"], name: "65", tag: "Rinuncia", tagColor: FOLDC, board: ["Ks", "7h", "3c", "Ad"], text: "Gutshot al 4 ma nessun blocker e poca credibilità: meglio fermarsi." }
          ] }
        },
        {
          say: "Le carte migliori per il double barrel sono quelle che <b>migliorano il tuo range</b> (overcard come A e K) o che ti danno equity. Le carte peggiori sono quelle che completano i progetti dell'avversario o che lo aiutano (carte basse collegate al board).",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Double barrel con <b>value, progetti, bluff con equity</b>.",
            "Carte buone: <b>overcard</b> che favoriscono il tuo range.",
            "Carte cattive: progetti completati, carte basse collegate.",
            "Mani medie: <b>check</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Turn A♦ su K♠ 7♥ 3♣. Quale mano è un buon bluff per il double barrel?",
          options: ["QJ con gutshot", "65 senza niente di utile", "88"],
          correct: 0,
          explain: "QJ ha equity e l'asso spaventa l'avversario: bluff credibile."
        },
        {
          q: "Quali carte sono buone per il double barrel?",
          options: ["Overcard che favoriscono il tuo range", "Carte che completano i progetti dell'avversario", "Nessuna"],
          correct: 0,
          explain: "Le carte alte rafforzano il range di chi ha rilanciato."
        },
        {
          q: "Con una mano media al turn dopo la C-bet:",
          options: ["Double barrel sempre", "Spesso check", "All-in"],
          correct: 1,
          explain: "Le mani medie preferiscono arrivare allo showdown con il check."
        },
        {
          q: "Il double barrel funziona meglio quando:",
          options: ["Il tuo range resta credibile e forte", "Hai sempre aria", "L'avversario non folda mai"],
          correct: 0,
          explain: "Serve abbastanza value perché i bluff siano credibili."
        }
      ]
    },

    /* ===================== 43 · TURN DOPO CHECK/CHECK ===================== */
    43: {
      steps: [
        {
          say: "A volte il flop finisce <b>check/check</b>: il preflop raiser in posizione rinuncia alla C-bet. Al turn i range sono cambiati: chi ha fatto check dietro di solito ha poche mani fortissime (le avrebbe puntate) e molte mani medie e deboli.",
          board: { title: "Cosa significa check/check", rules: [
            "Il range di chi ha fatto check dietro è <b>cappato</b>.",
            "Contiene mani medie, overcard, progetti deboli.",
            "Il giocatore OOP al turn può <b>prendere l'iniziativa</b>.",
            "Molte carte al turn diventano buone per <b>puntare</b>."
          ] }
        },
        {
          say: "Quali turn favoriscono chi? Le carte <b>basse e collegate</b> aiutano il BB, che ha più mani basse. Le carte <b>alte</b> (A, K) aiutano chi ha rilanciato preflop, anche se ha fatto check. Le carte che completano progetti aiutano chi ha difeso più suited.",
          examples: { title: "Flop Q♠ 7♦ 2♣, check/check", items: [
            { cards: ["6h"], name: "Turn 6♥", board: ["Qs", "7d", "2c"], text: "Carta bassa collegata al 7: aiuta il BB (98, 85, 54, 66). Buon momento per puntare dal BB." },
            { cards: ["Ah"], name: "Turn A♥", board: ["Qs", "7d", "2c"], text: "Carta alta: il BTN ha più assi. Il BB punta meno e il BTN può fare una delayed C-bet." }
          ] }
        },
        {
          mood: "wow",
          say: "Ricorda: dopo un check/check, il range di chi ha fatto check dietro è più debole. Il giocatore OOP può puntare più spesso al turn, soprattutto sulle carte che aiutano il suo range. Nella prossima lezione vedi come si chiama questa puntata: il <b>probe</b>.",
          board: { title: "Regole rapide", rules: [
            "Check dietro al flop = range <b>cappato</b>.",
            "Turn bassi e collegati → favoriscono il <b>BB</b>.",
            "Turn alti → favoriscono il <b>preflop raiser</b>.",
            "Il BB può prendere l'iniziativa al turn."
          ] }
        }
      ],
      quiz: [
        {
          q: "Il BTN fa check dietro al flop. Il suo range al turn è:",
          options: ["Cappato", "Polarizzato", "Pieno di nuts"],
          correct: 0,
          explain: "Con le mani fortissime avrebbe puntato: il check dietro rende il range cappato."
        },
        {
          q: "Flop Q♠ 7♦ 2♣ check/check, turn 6♥. Chi è favorito?",
          options: ["Il BB", "Il BTN", "Nessuno"],
          correct: 0,
          explain: "Carta bassa collegata: aiuta le mani basse del BB."
        },
        {
          q: "Stesso flop, turn A♥. Chi è favorito?",
          options: ["Il BB", "Il BTN, che ha più assi", "Nessuno"],
          correct: 1,
          explain: "L'asso favorisce chi ha rilanciato preflop."
        },
        {
          q: "Dopo un check/check al flop, il BB al turn:",
          options: ["Può puntare più spesso", "Deve sempre fare check", "Deve foldare"],
          correct: 0,
          explain: "Contro un range cappato il BB può prendere l'iniziativa."
        }
      ]
    },

    /* ===================== 44 · PROBE E DELAYED C-BET ===================== */
    44: {
      steps: [
        {
          say: "Due giocate al turn dopo un flop check/check. Il <b>probe</b> è la puntata del giocatore OOP (spesso il BB) al turn, dopo che il preflop raiser ha fatto check dietro al flop. La <b>delayed C-bet</b> è la puntata al turn del preflop raiser che al flop ha fatto check.",
          table: hu("BB", ["9h", "8h"], "BTN", ["Qs", "7d", "2c", "6h"], 5.5, "BB", ["Check", "Punta 3", "Punta 4"])
        },
        {
          say: "Il <b>probe</b> funziona perché il range del BTN è cappato. Il BB punta con un range abbastanza ampio: mani che sono migliorate, coppie, progetti. Size tipica: <b>metà piatto</b> o 2/3.",
          examples: { title: "Probe dal BB su Q♠ 7♦ 2♣ 6♥", items: [
            { cards: ["9h", "8h"], name: "98", tag: "Probe", tagColor: BLUFF, board: ["Qs", "7d", "2c", "6h"], text: "Scala aperta (5 o T) + backdoor di cuori. Ottima puntata." },
            { cards: ["7c", "6c"], name: "76", tag: "Probe value", tagColor: VAL, board: ["Qs", "7d", "2c", "6h"], text: "Doppia coppia: punta per value, il BTN ha tante Q e 7 peggiori." }
          ] }
        },
        {
          say: "La <b>delayed C-bet</b> la fa il preflop raiser OOP (per esempio dal CO contro il BTN) o IP quando al flop ha controllato. È utile con mani che al flop volevano controllare il piatto o con carte del turn che favoriscono il suo range.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "<b>Probe</b>: OOP punta al turn dopo il check dietro dell'IP.",
            "<b>Delayed C-bet</b>: il preflop raiser punta al turn dopo un check al flop.",
            "Probe: range ampio contro un range cappato.",
            "Delayed: su carte che favoriscono il tuo range."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è un probe?",
          options: ["Una puntata OOP al turn dopo il check dietro dell'avversario al flop", "Una C-bet al flop", "Un 3-bet"],
          correct: 0,
          explain: "Il probe attacca il range cappato di chi ha fatto check dietro."
        },
        {
          q: "Cos'è una delayed C-bet?",
          options: ["La C-bet del preflop raiser al turn dopo il check al flop", "Una C-bet in ritardo di tempo", "Una puntata al river"],
          correct: 0,
          explain: "Il preflop raiser salta il flop e punta al turn."
        },
        {
          q: "Con 98 su Q♠ 7♦ 2♣ 6♥ dal BB dopo check/check:",
          examples: { title: "La mano", items: [{ cards: ["9h", "8h"], name: "98", board: ["Qs", "7d", "2c", "6h"], text: "Scala aperta." }] },
          options: ["Probe", "Check-fold", "Fold"],
          correct: 0,
          explain: "Hai un buon progetto contro un range cappato: punta."
        },
        {
          q: "Che size usi tipicamente per il probe?",
          options: ["Metà piatto o 2/3", "1 bb", "Tre volte il piatto"],
          correct: 0,
          explain: "Una size media mette pressione al range cappato."
        }
      ]
    },

    /* ===================== 45 · OVERBET ===================== */
    45: {
      steps: [
        {
          say: "Un <b>overbet</b> è una puntata <b>più grande del piatto</b>. Sembra esagerato, ma in alcune situazioni è la size che guadagna di più. Serve una condizione: tu hai molte mani fortissime (<b>nut advantage</b>) e l'avversario no.",
          table: hu("BTN", ["Ah", "Th"], "BB", ["Kh", "9h", "4c", "2h"], 12, "BTN", ["Check", "Punta 8", "Overbet 18"])
        },
        {
          say: "Quando succede? Quando il range dell'avversario è <b>cappato</b> e la carta favorisce te. Per esempio il BB ha chiamato al flop e al turn arriva la terza cuori: tu hai il colore al nut, mentre il BB con i colori forti avrebbe spesso fatto check-raise al flop.",
          examples: { title: "Overbet polarizzato", items: [
            { cards: ["Ah", "Th"], name: "Colore al nut", tag: "Overbet value", tagColor: VAL, board: ["Kh", "9h", "4c", "2h"], text: "Hai la mano migliore possibile. L'overbet fa pagare il massimo a K e colori peggiori." },
            { cards: ["Ad", "Qc"], name: "Asso alto con A♦", tag: "Overbet bluff", tagColor: BLUFF, board: ["Kh", "9h", "4c", "2h"], text: "Non blocca il colore, ma blocca AK. Un bluff grande mette in crisi le coppie medie del BB." }
          ] }
        },
        {
          say: "L'overbet è sempre <b>polarizzato</b>: mani fortissime e bluff, niente mani medie. Le size tipiche vanno da <b>1,25 a 2 volte</b> il piatto. Contro un overbet, ricorda la MDF: con una puntata da 2 volte il piatto devi difendere solo circa un terzo del range.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Overbet = puntata <b>più grande del piatto</b>.",
            "Serve il <b>nut advantage</b> e un avversario <b>cappato</b>.",
            "Range <b>polarizzato</b>: nuts + bluff.",
            "Size tipiche: <b>125% - 200%</b> del piatto."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è un overbet?",
          options: ["Una puntata più grande del piatto", "Una puntata minima", "Un limp"],
          correct: 0,
          explain: "Overbet = puntata superiore al piatto."
        },
        {
          q: "Quando ha senso l'overbet?",
          options: ["Quando hai il nut advantage e l'avversario è cappato", "Con le mani medie", "Sempre"],
          correct: 0,
          explain: "Serve avere molte mani fortissime che l'avversario non può avere."
        },
        {
          q: "Il range dell'overbet è:",
          options: ["Lineare", "Polarizzato", "Cappato"],
          correct: 1,
          explain: "Solo mani fortissime e bluff: le medie fanno check."
        },
        {
          q: "Hai A♥T♥ su K♥ 9♥ 4♣ 2♥. Cosa fai spesso al turn?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Th"], name: "Colore al nut", board: ["Kh", "9h", "4c", "2h"], text: "La mano migliore possibile." }] },
          options: ["Check", "Overbet per value", "Puntata minima"],
          correct: 1,
          explain: "Con i nuts contro un range cappato, l'overbet massimizza il value."
        }
      ]
    }
  });
})();
