/* Livello 6 · Teoria del river ed exploit: lezioni 62-72 */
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
    /* ===================== 62 · AKQ GAME E GEOMETRIC SIZE ===================== */
    62: {
      steps: [
        {
          say: "Il <b>gioco AKQ</b> è un poker semplificato che spiega la logica del river. Il mazzo ha solo tre carte: A, K e Q. Ognuno dei due giocatori riceve una carta. Il primo fa check, il secondo può puntare o fare check. Vince la carta più alta. Sembra un gioco, ma dentro c'è tutta la teoria di value, bluff e bluff catching.",
          examples: { title: "Le tre carte e il loro ruolo", items: [
            { cards: ["As"], name: "A", tag: "Value", tagColor: VAL, text: "Vince sempre: chi ha A punta sempre per value." },
            { cards: ["Kh"], name: "K", tag: "Bluff catcher", tagColor: CALL, text: "Batte solo Q: chi ha K non punta mai, e quando subisce una puntata chiama a volte." },
            { cards: ["Qd"], name: "Q", tag: "Bluff", tagColor: BLUFF, text: "Perde sempre allo showdown: l'unico modo di vincere è bluffare." }
          ] }
        },
        {
          say: "Le frequenze giuste. Se chi punta usa la size del piatto, deve bluffare con Q in modo che i bluff siano <b>1 su 3</b> delle sue puntate: così il K è indifferente tra call e fold. Chi ha K deve chiamare il <b>50%</b> delle volte (la MDF contro una puntata da piatto), così la Q è indifferente tra bluff e check. Nessuno dei due può migliorare cambiando strategia.",
          board: { title: "Le formule", rules: [
            "Bluff sul totale delle puntate = puntata ÷ (piatto + 2 × puntata).",
            "Size piatto: <b>1 bluff ogni 2 value</b> (33% di bluff).",
            "Size 1/2 piatto: <b>1 bluff ogni 3 value</b> (25%).",
            "MDF = piatto ÷ (piatto + puntata)."
          ] }
        },
        {
          say: "Seconda idea: la <b>geometric size</b>. È la puntata uguale su ogni street che porta tutto lo stack nel piatto entro il river. Esempio: piatto 10, stack 45. Su tre street punti circa il <b>58%</b> del piatto ogni volta; su due street circa il <b>108%</b>. È la size che fa crescere il piatto più in fretta senza mai dover fare all-in enormi, ed è ottima con range polarizzati.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range <b>polarizzato</b> (nuts + bluff): puoi puntare grande.",
            "Bluff catcher puri: <b>non puntano</b>, chiamano a frequenza.",
            "Geometric size: stessa % su ogni street per arrivare all-in.",
            "Piatto 10, stack 45, tre street: circa <b>58%</b> per street."
          ] }
        }
      ],
      quiz: [
        {
          q: "Nel gioco AKQ, chi ha il K cosa fa quando deve agire per secondo?",
          examples: { title: "La carta", items: [{ cards: ["Kh"], name: "K", text: "Batte solo la Q." }] },
          options: ["Punta sempre", "Fa check", "Bluffa a volte"],
          correct: 1,
          explain: "Puntando con K lo chiamerebbe solo l'A e la Q folderebbe: è una mano da check e da bluff catching."
        },
        {
          q: "Con una puntata da piatto, quanti bluff servono sul totale delle puntate?",
          options: ["Circa 33%", "Circa 50%", "Circa 10%"],
          correct: 0,
          explain: "Puntata ÷ (piatto + 2 × puntata) = 1 ÷ 3 = 33%: un bluff ogni due value."
        },
        {
          q: "Cos'è la geometric size?",
          options: ["Una puntata uguale su ogni street che porta all-in al river", "Una puntata sempre minima", "L'all-in preflop"],
          correct: 0,
          explain: "Si usa la stessa percentuale del piatto su ogni street, così lo stack finisce dentro esattamente al river."
        },
        {
          q: "Chi ha il K contro una puntata da piatto deve chiamare circa:",
          options: ["Sempre", "Il 50% delle volte", "Mai"],
          correct: 1,
          explain: "La MDF contro una puntata da piatto è 1 ÷ 2 = 50%: così i bluff con Q non guadagnano."
        }
      ]
    },

    /* ===================== 63 · 0-1 GAME ===================== */
    63: {
      steps: [
        {
          say: "Il <b>gioco 0-1</b> è ancora più semplice: chi punta ha solo mani che <b>vincono sempre</b> (nuts) o che <b>perdono sempre</b> (bluff). Chi chiama ha solo bluff catcher: mani che battono i bluff e perdono contro il value. Al river capita spesso: un colore che si chiude, una scala che arriva o non arriva.",
          board: { title: "Le regole del gioco 0-1", rules: [
            "Chi punta: <b>nuts o aria</b>, niente in mezzo.",
            "Chi chiama: solo <b>bluff catcher</b>.",
            "Chi punta: value + bluff nel rapporto giusto per la size.",
            "Chi chiama: difende la <b>MDF</b>."
          ] }
        },
        {
          say: "La cosa più importante: nel gioco 0-1 <b>più grande punti, più guadagni</b>, se hai tanti nuts. Con una puntata più grande puoi aggiungere più bluff e prendere più soldi con il value. Per questo, quando il tuo range è polarizzato e l'avversario ha solo bluff catcher, l'overbet è spesso la scelta migliore.",
          table: hu("BTN", ["Ah", "Th"], "BB", ["Qh", "8h", "4c", "Js", "2h"], 20, "BTN", ["Check", "Punta 15", "Punta 30"]),
          examples: { title: "River 2♥ chiude il colore", items: [
            { cards: ["Ah", "Th"], name: "Colore all'asso", tag: "Overbet value", tagColor: VAL, board: ["Qh", "8h", "4c", "Js", "2h"], text: "Mano che vince sempre: vuoi la size più grande che l'avversario può pagare." },
            { cards: ["Ad", "Kd"], name: "AK senza niente", tag: "Overbet bluff", tagColor: BLUFF, board: ["Qh", "8h", "4c", "Js", "2h"], text: "Perde sempre allo showdown: è un bluff naturale." },
            { cards: ["Qd", "Tc"], name: "Q-T (BB)", tag: "Bluff catcher", tagColor: CALL, board: ["Qh", "8h", "4c", "Js", "2h"], text: "Top pair: batte i bluff, perde contro colori e scale." }
          ] }
        },
        {
          say: "Le frequenze per chi chiama. Contro un overbet di <b>2 volte il piatto</b>, la MDF è 1 ÷ 3 = <b>33%</b>: chiami solo con il terzo migliore dei tuoi bluff catcher. Contro una puntata da metà piatto difendi il 67%. Chi punta, con un overbet 2x, può avere fino al <b>40% di bluff</b>: 2 ÷ (1 + 4) = 40%.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Range polarizzato contro bluff catcher: <b>size grandi</b>.",
            "Overbet 2x: fino al <b>40%</b> di bluff.",
            "Overbet 2x: chi chiama difende il <b>33%</b>.",
            "Più nuts hai, più grande puoi puntare."
          ] }
        }
      ],
      quiz: [
        {
          q: "Nel gioco 0-1 chi punta ha:",
          options: ["Solo mani medie", "Solo nuts o aria", "Solo bluff catcher"],
          correct: 1,
          explain: "Il gioco 0-1 è un range perfettamente polarizzato: vince sempre o perde sempre."
        },
        {
          q: "Range polarizzato con tanti nuts contro bluff catcher. Quale size rende di più?",
          options: ["Piccola", "Grande o overbet", "Check"],
          correct: 1,
          explain: "Con le size grandi prendi più value e puoi aggiungere più bluff."
        },
        {
          q: "Contro un overbet di 2 volte il piatto, la MDF è circa:",
          options: ["67%", "50%", "33%"],
          correct: 2,
          explain: "MDF = 1 ÷ (1 + 2) = 33%."
        },
        {
          q: "River 2♥ su Q♥ 8♥ 4♣ J♠. Hai AK di quadri e punti. Che tipo di puntata è?",
          examples: { title: "La mano", items: [{ cards: ["Ad", "Kd"], name: "AK", board: ["Qh", "8h", "4c", "Js", "2h"], text: "Asso alto, nessun colore." }] },
          options: ["Value", "Bluff", "Block bet"],
          correct: 1,
          explain: "AK senza coppia perde allo showdown contro qualsiasi coppia: puntando, stai bluffando."
        }
      ]
    },

    /* ===================== 64 · CLASSIFICARE LE STRATEGIE AL RIVER ===================== */
    64: {
      steps: [
        {
          say: "Al river ogni situazione ricade in pochi tipi. Riconoscerli ti dice subito <b>se puntare, quanto e con cosa</b>. La domanda chiave è: com'è fatto il mio range e com'è fatto il suo? Polarizzato (forte o debole) oppure condensato (tante mani medie)?",
          board: { title: "I tre tipi principali", rules: [
            "<b>Polarizzato contro condensato</b>: tipo 0-1/AKQ → size grandi.",
            "<b>Condensato contro condensato</b>: tante mani medie → check e thin value piccoli.",
            "<b>Vantaggio di nuts</b> forte da una parte → chi ha i nuts punta grande.",
            "Equilibrio quasi perfetto → tanti check."
          ] }
        },
        {
          say: "Esempio di condensato contro condensato. BTN contro BB, board <b>J♦ 8♣ 5♠ 3♥ 2♦</b>, tutto check fino al river. Nessuno ha mostrato forza, quindi nessuno ha tanti set o scale: entrambi hanno coppie medie e asso alto. Qui le puntate sono piccole e per thin value, oppure si fa check e si va allo showdown.",
          table: hu("BTN", ["Ts", "8s"], "BB", ["Jd", "8c", "5s", "3h", "2d"], 5.5, "BB", ["Check", "Punta 2"]),
          examples: { title: "Condensato contro condensato", items: [
            { cards: ["Ts", "8s"], name: "T8 (BTN)", tag: "Check o puntata piccola", tagColor: MID, board: ["Jd", "8c", "5s", "3h", "2d"], text: "Seconda coppia: batte asso alto e coppie basse. Una puntata da 1/4 può prendere value sottile." }
          ] }
        },
        {
          say: "Esempio di polarizzato contro condensato. BTN contro BB, il BTN ha puntato flop e turn su <b>K♠ 9♠ 4♦ 2♣</b>. Al river arriva il <b>7♠</b>: il colore si chiude. Il BTN ha colori e progetti mancati, il BB ha soprattutto Kx e 9x che hanno chiamato. Qui il BTN usa size grandi, perché il suo range è polarizzato e il BB ha bluff catcher.",
          mood: "wow",
          table: hu("BTN", ["As", "Js"], "BB", ["Ks", "9s", "4d", "2c", "7s"], 40, "BTN", ["Check", "Punta 30", "Punta 60"], null, 70),
          board: { title: "Regole rapide", rules: [
            "Prima di puntare, chiediti: chi è <b>polarizzato</b>?",
            "Polarizzato contro bluff catcher: punta <b>grande</b>.",
            "Tutti condensati: <b>check</b> o size piccole.",
            "Più mani medie hai, più piccole sono le puntate."
          ] }
        }
      ],
      quiz: [
        {
          q: "Board J♦ 8♣ 5♠ 3♥ 2♦, tutto check fino al river. Che tipo di situazione è?",
          options: ["Polarizzato contro condensato", "Condensato contro condensato", "0-1 puro"],
          correct: 1,
          explain: "Nessuno ha mostrato forza: entrambi hanno soprattutto mani medie."
        },
        {
          q: "Polarizzato contro bluff catcher: la size è di solito:",
          options: ["Grande", "Minima", "Sempre check"],
          correct: 0,
          explain: "È la situazione tipo 0-1: le size grandi rendono di più."
        },
        {
          q: "Il colore si chiude al river dopo che il BTN ha puntato flop e turn. Il range del BTN è:",
          options: ["Condensato", "Polarizzato", "Solo bluff"],
          correct: 1,
          explain: "Il BTN ha colori fatti (nuts) e progetti mancati (aria): è un range polarizzato."
        },
        {
          q: "Hai tante mani medie al river. Le tue puntate dovrebbero essere:",
          options: ["Grandi", "Piccole o check", "Sempre all-in"],
          correct: 1,
          explain: "Con mani medie punti piccolo per thin value o fai check verso lo showdown."
        }
      ]
    },

    /* ===================== 65 · RIVER TIPO AKQ, TIPO 0-1 E CASI DUBBI ===================== */
    65: {
      steps: [
        {
          say: "Ora applichi i toy game a mani vere. River <b>tipo 0-1</b>: chi punta ha nuts o aria, chi chiama ha solo bluff catcher. River <b>tipo AKQ</b>: c'è anche una fascia di mani medie (i 'K') che fanno check e chiamano a volte. La differenza conta: nel tipo AKQ le mani medie non puntano mai, perché le chiamerebbe solo chi le batte.",
          board: { title: "Come distinguerli", rules: [
            "<b>0-1</b>: solo nuts e aria, nessuna mano media.",
            "<b>AKQ</b>: ci sono mani medie che vanno allo showdown.",
            "In entrambi: value + bluff, i bluff catcher chiamano a frequenza.",
            "Nel tipo AKQ le mani medie fanno <b>check</b>."
          ] }
        },
        {
          say: "Esempio tipo AKQ. BTN contro BB, board <b>A♣ 9♦ 6♥ 3♠ 2♣</b>. Il BTN ha AK e AQ (value), qualche 9x e 66 (mani medie), e progetti mancati come 87 e T8. Il BTN punta con AK per value, fa check con 9x per lo showdown e bluffa con mani come K♥T♥ senza niente.",
          table: hu("BTN", ["Kh", "Th"], "BB", ["Ac", "9d", "6h", "3s", "2c"], 18, "BTN", ["Check", "Punta 12"]),
          examples: { title: "River A♣ 9♦ 6♥ 3♠ 2♣", items: [
            { cards: ["As", "Kd"], name: "AK", tag: "Value", tagColor: VAL, board: ["Ac", "9d", "6h", "3s", "2c"], text: "Top pair top kicker: la parte alta del range." },
            { cards: ["9s", "8s"], name: "98", tag: "Check", tagColor: MID, board: ["Ac", "9d", "6h", "3s", "2c"], text: "Mano media: puntando ti chiamerebbero solo gli assi." },
            { cards: ["Kh", "Th"], name: "KT", tag: "Bluff", tagColor: BLUFF, board: ["Ac", "9d", "6h", "3s", "2c"], text: "Niente valore di showdown: candidato al bluff." }
          ] }
        },
        {
          say: "E i <b>casi dubbi</b>? Sono quelli in cui hai una mano media che a volte è value e a volte è bluff catcher, a seconda di come gioca l'avversario. Lì il solver usa spesso <b>size piccole</b> o strategie miste. In pratica: se l'avversario chiama troppo, trasforma le mani medie in thin value; se folda troppo, falle diventare check e bluffa di più con l'aria.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Nessuna mano media: tipo <b>0-1</b>, size grandi.",
            "Mani medie presenti: tipo <b>AKQ</b>, le medie fanno check.",
            "Casi dubbi: size <b>piccole</b> o miste.",
            "Avversario che chiama tanto: più thin value."
          ] }
        }
      ],
      quiz: [
        {
          q: "Nel river tipo AKQ, le mani medie di solito:",
          options: ["Puntano grande", "Fanno check", "Bluffano"],
          correct: 1,
          explain: "Puntando con una mano media ti chiamerebbero solo le mani migliori: meglio arrivare allo showdown."
        },
        {
          q: "Board A♣ 9♦ 6♥ 3♠ 2♣. Il BTN con KT senza coppia cosa può fare?",
          examples: { title: "La mano", items: [{ cards: ["Kh", "Th"], name: "KT", board: ["Ac", "9d", "6h", "3s", "2c"], text: "Re alto." }] },
          options: ["Value bet", "Bluff", "Check per value"],
          correct: 1,
          explain: "KT non vince quasi mai allo showdown: se punta è un bluff."
        },
        {
          q: "La differenza tra tipo 0-1 e tipo AKQ è:",
          options: ["Nel tipo AKQ ci sono mani medie", "Nel tipo 0-1 ci sono più carte", "Nessuna"],
          correct: 0,
          explain: "Il tipo 0-1 ha solo nuts e aria; il tipo AKQ ha anche una fascia di mani medie."
        },
        {
          q: "Nei casi dubbi il solver usa spesso:",
          options: ["Size piccole o strategie miste", "Sempre overbet", "Sempre fold"],
          correct: 0,
          explain: "Quando una mano è al confine tra value e bluff catcher, le size piccole e i mix sono la soluzione."
        }
      ]
    },

    /* ===================== 66 · STRATEGIA CON DIFFERENZA DI EQUITY ===================== */
    66: {
      steps: [
        {
          say: "Una regola generale che vale su ogni street: <b>chi ha più equity punta di più</b>. Più grande è la differenza di equity tra i due range, più spesso punti. Se la differenza è piccola, punti meno e fai più check.",
          board: { title: "La regola", rules: [
            "Differenza di equity <b>grande</b>: punta spesso.",
            "Differenza <b>piccola</b>: punta meno, più check.",
            "Svantaggio di equity: check con quasi tutto.",
            "La size dipende anche dal <b>nut advantage</b>."
          ] }
        },
        {
          say: "Esempi con lo stesso preflop: SB fa 3-bet, BTN chiama. Su <b>A♦ K♣ 5♥</b> il SB ha circa il 60% di equity: punta spesso. Su <b>8♥ 7♥ 6♣</b> il BTN ha quasi la stessa equity (circa il 50%) e più scale: il SB punta molto meno e fa check con tanti overpair.",
          table: hu("SB", ["Qs", "Qc"], "BTN", ["Ad", "Kc", "5h"], 22, "SB", ["Check", "Punta 7"]),
          examples: { title: "3BP SB contro BTN", items: [
            { cards: ["Qs", "Qc"], name: "QQ su A♦ K♣ 5♥", tag: "Punta piccolo", tagColor: VAL, board: ["Ad", "Kc", "5h"], text: "Il SB ha grande vantaggio di equity: punta con quasi tutto il range, anche QQ." },
            { cards: ["Qd", "Qh"], name: "QQ su 8♥ 7♥ 6♣", tag: "Check", tagColor: MID, board: ["8h", "7h", "6c"], text: "Differenza di equity piccola e board pericoloso: check è spesso meglio." }
          ] }
        },
        {
          say: "Come lo usi? Prima di ogni decisione stima: 'chi sta meglio su questo board, e di quanto?'. Non serve un numero preciso: basta capire se sei molto avanti, un po' avanti o indietro. Molto avanti: punta piccolo e spesso. Un po' avanti: punta meno. Indietro: check.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Molto avanti: puntate <b>frequenti</b>.",
            "Un po' avanti: puntate <b>selettive</b>.",
            "Indietro: <b>check</b> con quasi tutto.",
            "Stima sempre la differenza prima di puntare."
          ] }
        }
      ],
      quiz: [
        {
          q: "Chi ha più equity di range di solito:",
          options: ["Punta di più", "Fa sempre check", "Folda"],
          correct: 0,
          explain: "Più equity hai rispetto all'avversario, più spesso conviene puntare."
        },
        {
          q: "3BP SB contro BTN su A♦ K♣ 5♥. Il SB punta:",
          options: ["Spesso", "Raramente", "Mai"],
          correct: 0,
          explain: "Il SB ha AA, KK, AK e tante carte alte: grande vantaggio di equity."
        },
        {
          q: "Su 8♥ 7♥ 6♣ il SB con QQ cosa fa spesso?",
          examples: { title: "La mano", items: [{ cards: ["Qd", "Qh"], name: "QQ", board: ["8h", "7h", "6c"], text: "Overpair su board collegato." }] },
          options: ["Overbet", "Check", "Fold"],
          correct: 1,
          explain: "La differenza di equity è piccola e il BTN ha più scale: il check protegge il range."
        },
        {
          q: "Se sei indietro di equity sul board, di solito:",
          options: ["Punti grande", "Fai check con quasi tutto", "Vai all-in"],
          correct: 1,
          explain: "Puntare con un range peggiore ti fa perdere: lascia l'iniziativa e difenditi."
        }
      ]
    },

    /* ===================== 67 · PUNTARE GUARDANDO COME CAMBIA L'EQUITY ===================== */
    67: {
      steps: [
        {
          say: "L'equity non è ferma: ogni carta che arriva la sposta. Questa lezione ti insegna a guardare <b>come cambia</b> l'equity tra flop, turn e river. Se una carta sposta l'equity a tuo favore, puntare (o puntare più grande) diventa giusto. Se la sposta contro di te, rallenta.",
          board: { title: "Cosa guardare", rules: [
            "Carta che <b>aiuta il tuo range</b>: punta di più.",
            "Carta <b>neutra</b> (rag): continua il piano.",
            "Carta che <b>aiuta l'avversario</b>: punta meno o check.",
            "Carta che <b>polarizza</b> i range: size più grande."
          ] }
        },
        {
          say: "Esempio. BTN contro BB, flop <b>9♠ 7♦ 4♣</b>: il BTN ha puntato piccolo, il BB ha chiamato. Turn <b>A♥</b>: il BTN ha molti più assi forti (AK, AQ, AJ), mentre il BB ne ha meno, perché con molti Ax avrebbe fatto 3-bet. L'equity si sposta verso il BTN: seconda puntata, anche più grande.",
          table: hu("BTN", ["Ad", "Qc"], "BB", ["9s", "7d", "4c", "Ah"], 9.5, "BB", ["Check", "Punta 6"]),
          examples: { title: "Turn su 9♠ 7♦ 4♣", items: [
            { cards: ["Ad", "Qc"], name: "Turn A♥", tag: "Punta 2/3", tagColor: VAL, board: ["9s", "7d", "4c", "Ah"], text: "L'asso aiuta il BTN: con AQ punti per value." },
            { cards: ["Ad", "Qc"], name: "Turn 8♥", tag: "Check", tagColor: MID, board: ["9s", "7d", "4c", "8h"], text: "L'8 completa T6 e 65 e dà doppie coppie al BB: con asso alto meglio rallentare." }
          ] }
        },
        {
          say: "Il caso della <b>polarizzazione</b>. A volte una carta non cambia chi è avanti, ma divide i range in 'fortissimi' e 'debolissimi'. Per esempio una carta che chiude un colore: chi ha i colori diventa nuts, chi non li ha resta con poco. Quando i range si polarizzano, chi ha più nuts usa <b>size più grandi</b>.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Prima di puntare al turn chiediti: <b>chi ha migliorato</b>?",
            "Carte alte dopo un flop basso: di solito aiutano chi ha <b>rilanciato preflop</b>.",
            "Carte basse collegate: di solito aiutano chi ha <b>difeso</b>.",
            "Range polarizzati: <b>size più grandi</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "BTN contro BB su 9♠ 7♦ 4♣. Il turn A♥ aiuta di solito:",
          options: ["Il BTN", "Il BB", "Nessuno"],
          correct: 0,
          explain: "Il BTN ha più assi forti; il BB ne ha meno perché molti li avrebbe usati per il 3-bet."
        },
        {
          q: "Il turn 8♥ su 9♠ 7♦ 4♣. Il BTN con AQ senza coppia cosa fa spesso?",
          examples: { title: "La mano", items: [{ cards: ["Ad", "Qc"], name: "AQ", board: ["9s", "7d", "4c", "8h"], text: "Asso alto." }] },
          options: ["Overbet", "Check", "All-in"],
          correct: 1,
          explain: "L'8 aiuta il BB (scale e doppie coppie): con asso alto meglio rallentare."
        },
        {
          q: "Quando una carta polarizza i range, chi ha più nuts usa:",
          options: ["Size più grandi", "Size più piccole", "Solo check"],
          correct: 0,
          explain: "Con range polarizzati le puntate grandi rendono di più."
        },
        {
          q: "Una carta neutra (rag) al turn ti dice di:",
          options: ["Cambiare tutto", "Continuare il piano", "Foldare"],
          correct: 1,
          explain: "Se l'equity non si sposta, la strategia del flop resta valida."
        }
      ]
    },

    /* ===================== 68 · THIN VALUE AL RIVER ===================== */
    68: {
      steps: [
        {
          say: "Il <b>thin value</b> è puntare con una mano media sperando di essere chiamato da mani peggiori. La regola: puntare conviene se, quando ti chiamano, sei avanti <b>più della metà delle volte</b>. Non serve essere avanti contro tutto il range dell'avversario: conta solo il range con cui ti chiama.",
          board: { title: "La regola del thin value", rules: [
            "Punta se batti <b>più del 50%</b> delle mani che ti chiamano.",
            "Size spesso <b>piccola</b> (1/4 - 1/2): così ti chiamano più mani peggiori.",
            "Funziona contro chi <b>chiama troppo</b>.",
            "Contro chi rilancia spesso in bluff è più rischioso."
          ] }
        },
        {
          say: "Esempio. BTN contro BB, board <b>Q♦ 8♣ 5♠ 3♥ 2♣</b>. Tu al BTN hai Q♥9♥: top pair kicker medio. Il BB ha fatto check-call e ora check. Chi ti chiama una puntata da 1/3? QJ, QT e Q7s, ma anche 8x e qualche 5x. Batti più della metà di queste mani: puntata di thin value.",
          table: hu("BTN", ["Qh", "9h"], "BB", ["Qd", "8c", "5s", "3h", "2c"], 16, "BTN", ["Check", "Punta 5", "Punta 12"]),
          examples: { title: "River Q♦ 8♣ 5♠ 3♥ 2♣", items: [
            { cards: ["Qh", "9h"], name: "Q9", tag: "Thin value 1/3", tagColor: VAL, board: ["Qd", "8c", "5s", "3h", "2c"], text: "Ti pagano 8x, 5x e Q con kicker peggiore: batti la maggior parte del range che chiama." },
            { cards: ["8h", "7h"], name: "87", tag: "Check", tagColor: MID, board: ["Qd", "8c", "5s", "3h", "2c"], text: "Seconda coppia: ti chiamerebbero soprattutto le Q. Meglio arrivare allo showdown." }
          ] }
        },
        {
          say: "Il thin value è dove i giocatori deboli perdono più soldi senza accorgersene: fanno check con mani che avrebbero preso una puntata in più. Contro avversari che chiamano tanto, punta ancora più sottile. Contro avversari che foldano tutte le mani medie, fai check: ti chiamerebbero solo le mani migliori.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Domanda chiave: <b>chi mi chiama</b>, e lo batto?",
            "Contro chi chiama tanto: thin value <b>più sottile</b>.",
            "Contro chi folda tanto: <b>check</b> con le mani medie.",
            "Size piccola = più call da mani peggiori."
          ] }
        }
      ],
      quiz: [
        {
          q: "Quando conviene una puntata di thin value?",
          options: ["Quando batti più della metà delle mani che ti chiamano", "Solo con i nuts", "Mai al river"],
          correct: 0,
          explain: "Conta il range che ti chiama: se lo batti più della metà delle volte, la puntata guadagna."
        },
        {
          q: "River Q♦ 8♣ 5♠ 3♥ 2♣. Hai Q9 al BTN e il BB fa check. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Qh", "9h"], name: "Q9", board: ["Qd", "8c", "5s", "3h", "2c"], text: "Top pair kicker medio." }] },
          options: ["Check", "Puntata piccola di value", "Overbet"],
          correct: 1,
          explain: "Ti pagano tante mani peggiori: punta piccolo per thin value."
        },
        {
          q: "Contro un avversario che chiama troppo, il thin value deve essere:",
          options: ["Più sottile", "Più raro", "Mai usato"],
          correct: 0,
          explain: "Se ti paga con mani peggiori, puoi puntare per value anche con mani più deboli."
        },
        {
          q: "Con 87 su Q♦ 8♣ 5♠ 3♥ 2♣ di solito:",
          examples: { title: "La mano", items: [{ cards: ["8h", "7h"], name: "87", board: ["Qd", "8c", "5s", "3h", "2c"], text: "Seconda coppia." }] },
          options: ["Punti per value", "Fai check", "Vai all-in"],
          correct: 1,
          explain: "Ti chiamerebbero soprattutto le Q: la mano è un bluff catcher, non un value bet."
        }
      ]
    },

    /* ===================== 69 · BLUFF CATCHING E BLUFF CON I BLOCKER ===================== */
    69: {
      steps: [
        {
          say: "Esercizio sui <b>blocker</b>. Le carte che hai in mano tolgono combinazioni all'avversario. Per il <b>bluff catching</b> scegli mani che bloccano il suo value e non bloccano i suoi bluff. Per il <b>bluff</b> scegli mani che bloccano le sue mani di call e non bloccano quelle che foldano.",
          board: { title: "Le due regole", rules: [
            "Bluff catcher migliore: <b>blocca il value</b>, non blocca i bluff.",
            "Bluff migliore: <b>blocca i call</b>, non blocca i fold.",
            "Un blocker conta di più se la mano bloccata è <b>frequente</b> nel suo range.",
            "I blocker decidono i casi al confine, non sostituiscono la forza della mano."
          ] }
        },
        {
          say: "Caso 1, bluff catching. BB contro BTN, river <b>K♠ Q♠ 7♦ 4♣ 2♠</b>: il colore si chiude. Il BTN punta 3/4. Con A♠Q♦ hai seconda coppia e blocchi il colore all'asso, la mano di value più forte: ottimo bluff catcher. Con Q♥J♥ hai la stessa coppia, ma blocchi JT e AJ, cioè proprio i progetti di scala mancati che il BTN usa per bluffare: peggio.",
          table: hu("BB", ["As", "Qd"], "BTN", ["Ks", "Qs", "7d", "4c", "2s"], 24, "BB", ["Fold", "Call 18"]),
          examples: { title: "Quale Qx chiama?", items: [
            { cards: ["As", "Qd"], name: "A♠Q♦", tag: "Call", tagColor: CALL, board: ["Ks", "Qs", "7d", "4c", "2s"], text: "Blocchi il colore all'asso: meno value nel suo range." },
            { cards: ["Qh", "Jh"], name: "Q♥J♥", tag: "Fold più spesso", tagColor: FOLDC, board: ["Ks", "Qs", "7d", "4c", "2s"], text: "Blocchi JT e AJ, cioè i suoi bluff tipici." }
          ] }
        },
        {
          say: "Caso 2, bluff. Ora sei il BTN, stesso board, e hai J♥T♥: progetto di scala mancato. È un ottimo bluff, perché blocchi KJ, KT, QJ e QT, mani che chiamerebbero, e non blocchi le mani deboli del BB, che foldano. 6♥5♥ invece non blocca nulla di utile: bluff peggiore.",
          mood: "wow",
          table: hu("BTN", ["Jh", "Th"], "BB", ["Ks", "Qs", "7d", "4c", "2s"], 24, "BTN", ["Check", "Punta 18"]),
          examples: { title: "Quale bluff scegli?", items: [
            { cards: ["Jh", "Th"], name: "J♥T♥", tag: "Bluff", tagColor: BLUFF, board: ["Ks", "Qs", "7d", "4c", "2s"], text: "Blocchi le sue coppie di K e di Q con kicker J/T: chiama meno." },
            { cards: ["6h", "5h"], name: "6♥5♥", tag: "Check", tagColor: FOLDC, board: ["Ks", "Qs", "7d", "4c", "2s"], text: "Non blocca né i suoi call né i suoi fold: bluff peggiore." }
          ] }
        }
      ],
      quiz: [
        {
          q: "Il bluff catcher migliore è quello che:",
          options: ["Blocca i bluff avversari", "Blocca il value avversario", "Non blocca niente"],
          correct: 1,
          explain: "Se blocchi il suo value, è più probabile che stia bluffando."
        },
        {
          q: "River K♠ Q♠ 7♦ 4♣ 2♠. Quale Qx chiama più volentieri?",
          options: ["A♠Q♦", "Q♥J♥", "Uguale"],
          correct: 0,
          explain: "L'A♠ blocca il colore all'asso; QJ blocca i progetti di scala che il BTN usa per bluffare."
        },
        {
          q: "Il bluff migliore è quello che:",
          options: ["Blocca le mani con cui l'avversario chiama", "Blocca i suoi progetti mancati", "Ha la carta più alta"],
          correct: 0,
          explain: "Togliendo combinazioni di call, l'avversario folda più spesso."
        },
        {
          q: "Stesso board, sei il BTN con JT di cuori. Perché è un buon bluff?",
          examples: { title: "La mano", items: [{ cards: ["Jh", "Th"], name: "JT", board: ["Ks", "Qs", "7d", "4c", "2s"], text: "Scala mancata." }] },
          options: ["Perché fa scala", "Perché blocca KJ, KT, QJ, QT", "Perché ha il colore"],
          correct: 1,
          explain: "Blocchi coppie che chiamerebbero e non blocchi le mani deboli, che foldano."
        }
      ]
    },

    /* ===================== 70 · RISPONDERE A OVERBET E RAISE AL RIVER ===================== */
    70: {
      steps: [
        {
          say: "Le decisioni più costose arrivano al river contro un <b>overbet</b> o un <b>rilancio</b>. Un overbet indica un range <b>polarizzato</b>: nuts o bluff. Contro un overbet di 2 volte il piatto difendi solo il 33%, quindi chiami con i bluff catcher migliori, quelli che bloccano il value.",
          board: { title: "Contro un overbet", rules: [
            "Overbet = range <b>polarizzato</b>.",
            "Overbet 1,5x: MDF <b>40%</b>; overbet 2x: MDF <b>33%</b>.",
            "Chiama con bluff catcher che <b>bloccano il value</b>.",
            "Folda le mani medie che non battono nemmeno i bluff migliori."
          ] }
        },
        {
          say: "Contro un <b>rilancio al river</b> la teoria dice di difendere secondo la MDF, ma nella pratica i rilanci al river sono quasi sempre <b>value</b>, soprattutto ai limiti bassi: pochi giocatori bluffano qui. Quindi, contro un giocatore medio, puoi foldare molte mani forti ma non fortissime.",
          table: hu("BTN", ["Ks", "Jc"], "BB", ["Kd", "8h", "5c", "3s", "9d"], 66, "BTN", ["Fold", "Call 33", "All-in"], null, 57),
          examples: { title: "BTN punta, il BB fa check-raise al river", items: [
            { cards: ["Ks", "Jc"], name: "KJ", tag: "Fold (exploit)", tagColor: FOLDC, board: ["Kd", "8h", "5c", "3s", "9d"], text: "Top pair contro un check-raise al river: il giocatore medio qui ha doppie coppie o meglio." },
            { cards: ["9h", "9c"], name: "99", tag: "Call o rilancio", tagColor: VAL, board: ["Kd", "8h", "5c", "3s", "9d"], text: "Set al river: abbastanza forte da continuare." }
          ] }
        },
        {
          say: "La differenza tra teoria ed exploit è tutta qui. In teoria devi difendere abbastanza da non farti sfruttare. In pratica, se sai che un certo spot è <b>underbluffato</b> (pochi bluff), foldare di più ti fa guadagnare. Contro un giocatore che sai essere aggressivo e capace di bluffare, torna verso la MDF.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Overbet: chiama con i bluff catcher che <b>bloccano il value</b>.",
            "Rilancio al river di un giocatore medio: <b>folda di più</b>.",
            "Contro giocatori aggressivi: difendi vicino alla MDF.",
            "Le mani medie raramente chiamano due puntate grandi."
          ] }
        }
      ],
      quiz: [
        {
          q: "Contro un overbet di 2 volte il piatto difendi circa:",
          options: ["33%", "50%", "67%"],
          correct: 0,
          explain: "MDF = 1 ÷ (1 + 2) = 33%."
        },
        {
          q: "Un rilancio al river da un giocatore medio di solito è:",
          options: ["Quasi sempre value", "Quasi sempre bluff", "50 e 50"],
          correct: 0,
          explain: "I rilanci al river sono underbluffati nella maggior parte dei pool."
        },
        {
          q: "Hai KJ (top pair) e il BB fa check-raise al river. Contro un giocatore medio:",
          examples: { title: "La mano", items: [{ cards: ["Ks", "Jc"], name: "KJ", board: ["Kd", "8h", "5c", "3s", "9d"], text: "Top pair, kicker J." }] },
          options: ["Fold spesso", "All-in", "Call sempre"],
          correct: 0,
          explain: "Una coppia sola contro un check-raise al river è spesso battuta: folda contro chi non bluffa."
        },
        {
          q: "Contro un overbet, quali mani chiamano meglio?",
          options: ["Quelle che bloccano il value", "Quelle che bloccano i bluff", "Le mani più deboli"],
          correct: 0,
          explain: "Bloccando il suo value, aumenti la probabilità che stia bluffando."
        }
      ]
    },

    /* ===================== 71 · STATISTICHE AVVERSARIE ===================== */
    71: {
      steps: [
        {
          say: "Online puoi usare un <b>HUD</b> (statistiche sugli avversari). Le tre più importanti sono <b>VPIP</b>, <b>PFR</b> e <b>3-bet %</b>. Con queste tre ti fai un'idea dell'avversario anche dopo poche mani, e capisci subito come giocargli contro.",
          board: { title: "Le tre statistiche", rules: [
            "<b>VPIP</b>: % di mani in cui mette soldi volontariamente nel piatto.",
            "<b>PFR</b>: % di mani in cui rilancia preflop.",
            "<b>3-bet %</b>: % di volte che fa 3-bet quando può.",
            "Differenza VPIP-PFR grande = <b>chiama troppo</b>."
          ] }
        },
        {
          say: "Alcuni profili tipici. Il <b>regular</b> (circa 24/20, 3-bet 8%): solido, gioca vicino alla teoria. Il <b>fish</b> (circa 45/8, 3-bet 2%): entra con tantissime mani e chiama. Il <b>nit</b> (circa 14/11, 3-bet 3%): gioca pochissime mani, quando rilancia è forte. Il <b>maniac</b> (circa 50/40, 3-bet 15%): rilancia di continuo.",
          examples: { title: "Leggere i numeri", items: [
            { cards: ["7d", "4d"], name: "Fish 45/8", tag: "Chiama troppo", tagColor: CALL, text: "Entra con mani come 74s e chiama i rilanci: punta per value più sottile e bluffa poco." },
            { cards: ["Qc", "Qd"], name: "Nit 14/11", tag: "Range stretto", tagColor: VAL, text: "Quando rilancia ha spesso mani come QQ+: rispetta la sua forza." },
            { cards: ["Th", "8h"], name: "Maniac 50/40", tag: "Aggressivo", tagColor: BLUFF, text: "Rilancia anche con T8s: chiama più largo e lascialo bluffare." }
          ] }
        },
        {
          say: "Attenzione al <b>campione</b>. VPIP e PFR diventano affidabili dopo circa 100-200 mani. Il 3-bet % ha bisogno di molte più mani (500 o più), perché lo spot capita meno spesso. Con poche mani usa i numeri come indizio, non come verità.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "VPIP alto + PFR basso: <b>calling station</b>.",
            "VPIP e PFR bassi: <b>nit</b>.",
            "VPIP e PFR alti e vicini: <b>aggressivo</b>.",
            "Campione piccolo = numeri <b>poco affidabili</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cosa misura il VPIP?",
          options: ["Le mani in cui mette soldi volontariamente", "Le mani che vince", "Le mani in cui folda"],
          correct: 0,
          explain: "Il VPIP conta le mani in cui l'avversario chiama o rilancia preflop di sua volontà."
        },
        {
          q: "Un giocatore 45/8 è di solito:",
          options: ["Un nit", "Un fish che chiama troppo", "Un regular solido"],
          correct: 1,
          explain: "VPIP altissimo e PFR basso: entra con tante mani e soprattutto chiama."
        },
        {
          q: "Dopo quante mani il 3-bet % diventa affidabile?",
          options: ["Circa 20", "Circa 100", "Circa 500 o più"],
          correct: 2,
          explain: "Lo spot del 3-bet capita meno spesso: servono molte mani per un numero stabile."
        },
        {
          q: "Un nit (14/11) rilancia da UTG. Cosa ti aspetti?",
          examples: { title: "Il suo range", items: [{ cards: ["Qc", "Qd"], name: "QQ", text: "Mano tipica del suo range." }] },
          options: ["Un range larghissimo", "Un range stretto e forte", "Solo bluff"],
          correct: 1,
          explain: "Un nit gioca poche mani: quando rilancia, il suo range è forte."
        }
      ]
    },

    /* ===================== 72 · EXPLOIT PER TIPO DI AVVERSARIO ===================== */
    72: {
      steps: [
        {
          say: "L'ultima lezione: come guadagnare di più contro ogni tipo di avversario. La teoria ti protegge, ma i soldi veri arrivano dagli <b>exploit</b>: aggiustamenti che sfruttano gli errori di chi hai davanti. Ecco i quattro profili più comuni.",
          board: { title: "I quattro profili", rules: [
            "<b>Tough-caller</b> (chiama tutto): niente bluff, value sottile e grande.",
            "<b>Over-folder</b> (folda troppo): bluffa di più, C-bet più spesso.",
            "<b>Chi punta molto</b>: fai check e lascialo bluffare, chiama più largo.",
            "<b>Chi punta poco</b>: quando punta, credigli e folda le mani medie."
          ] }
        },
        {
          say: "Esempio contro il <b>tough-caller</b>. Board <b>A♥ 9♣ 6♦ 3♠ 2♥</b>, hai A♣T♦. Contro un giocatore normale punteresti 1/2. Contro chi chiama sempre con qualsiasi asso e anche con il 9, punta <b>3/4 o il piatto</b>: ti paga lo stesso. E il bluff con K♥Q♥ mancato? Con lui non funziona: fai check.",
          table: hu("BTN", ["Ac", "Td"], "BB", ["Ah", "9c", "6d", "3s", "2h"], 20, "BTN", ["Check", "Punta 10", "Punta 20"]),
          examples: { title: "Contro chi chiama tutto", items: [
            { cards: ["Ac", "Td"], name: "AT", tag: "Value grande", tagColor: VAL, board: ["Ah", "9c", "6d", "3s", "2h"], text: "Ti paga con A peggiori e con i 9: punta grande." },
            { cards: ["Kh", "Qh"], name: "KQ", tag: "Niente bluff", tagColor: FOLDC, board: ["Ah", "9c", "6d", "3s", "2h"], text: "Contro chi non folda, il bluff è solo un regalo." }
          ] }
        },
        {
          say: "Gli altri tre. Contro l'<b>over-folder</b>: C-bet con quasi tutto, bluffa i river, e non puntare per thin value, perché ti chiama solo chi ti batte. Contro <b>chi punta molto</b>: fai check con le mani forti e chiama più spesso, il suo range è pieno di bluff. Contro <b>chi punta poco</b>: se punta o rilancia, ha la mano; folda le mani medie senza rimpianti.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Chiama tutto → <b>più value</b>, zero bluff.",
            "Folda tutto → <b>più bluff</b>, meno thin value.",
            "Punta tanto → <b>check e call</b>, lascialo bluffare.",
            "Punta poco → <b>credigli</b> e folda le mani medie."
          ] }
        }
      ],
      quiz: [
        {
          q: "Contro un tough-caller che chiama tutto, cosa fai?",
          options: ["Bluffi di più", "Punti per value più grande e non bluffi", "Fai sempre check"],
          correct: 1,
          explain: "Se ti paga con mani peggiori, la value bet grande rende di più; il bluff invece non funziona."
        },
        {
          q: "Contro un over-folder, quale aggiustamento rende di più?",
          options: ["Più bluff e più C-bet", "Più thin value", "Più call"],
          correct: 0,
          explain: "Se folda troppo, ogni bluff guadagna. Il thin value invece lo chiamano solo le mani migliori."
        },
        {
          q: "Contro chi punta molto, con una mano forte conviene spesso:",
          options: ["Puntare subito grande", "Fare check e lasciarlo puntare", "Foldare"],
          correct: 1,
          explain: "Lo lasci bluffare: metterà più soldi lui di quanti ne metteresti tu puntando."
        },
        {
          q: "Un avversario passivo, che punta poco, rilancia al river. Hai una coppia media. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["9h", "9c"], name: "99", text: "Coppia media al river." }] },
          options: ["Call sempre", "Fold", "All-in"],
          correct: 1,
          explain: "Chi punta poco, quando rilancia ha quasi sempre la mano: credigli."
        }
      ]
    }
  });
})();
