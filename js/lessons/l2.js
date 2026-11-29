/* Livello 2 · Preflop intermedio: lezioni 11-18 */
(function () {
  var VAL = "#e5383b", BLUFF = "#4cc9f0", CALL = "#22c55e", FOLDC = "#6b7280";
  var FOLD = { folded: true };

  Object.assign(window.LESSONS, {
    /* ===================== 11 · 3-BET E COLD CALL ===================== */
    11: {
      steps: [
        {
          say: "Qualcuno apre prima di te e tu non sei nei bui. Hai tre scelte: <b>fold</b>, <b>call</b> (si chiama <b>cold call</b>, perché entri nel piatto \"a freddo\" senza aver messo fiches) oppure <b>3-bet</b>, cioè rilanciare il rilancio. In questa lezione impari quando usare ognuna.",
          table: {
            seats: { UTG: FOLD, HJ: { stack: 97.5, bet: 2.5 }, CO: { hero: true, cards: ["Ah", "Qd"] }, BTN: {}, SB: { bet: 0.5 }, BB: { bet: 1 } },
            button: "BTN", pot: 4, toAct: "CO", actions: ["Fold", "Call 2,5", "3-bet 7,5"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Regola base del 6-max: <b>se non sei al bottone, il cold call è raro</b>. Se chiami dal CO, il BTN e i bui possono ancora rilanciare (squeeze) e ti costringono a foldare. E anche se nessuno rilancia, spesso giochi in un piatto a tre fuori posizione. Per questo da HJ, CO e SB si gioca quasi sempre <b>3-bet o fold</b>.",
          board: { title: "Perché evitare il cold call (non dal BTN)", rules: [
            "Chi parla dopo di te può fare <b>squeeze</b> e farti perdere la puntata.",
            "Rischi piatti <b>multiway</b> con una mano media.",
            "Con il 3-bet prendi l'<b>iniziativa</b> e spesso vinci subito.",
            "Il 3-bet <b>isola</b> l'avversario: giochi testa a testa."
          ] }
        },
        {
          say: "Come scegli la size del 3-bet? Più grande quando sei <b>fuori posizione</b>, perché giocare il flop OOP costa caro e vuoi chiudere più mani subito. In posizione basta un po' meno.",
          board: { title: "Size del 3-bet", rules: [
            "<b>In posizione</b>: circa <b>3 volte</b> l'open (contro 2,5 bb → 7,5 bb).",
            "<b>Fuori posizione</b> (SB, BB): circa <b>4 volte</b> l'open (contro 2,5 bb → 10-11 bb).",
            "Contro un open più grande, aumenta in proporzione.",
            "Usa la <b>stessa size</b> con value e bluff, così non ti leggono."
          ] }
        },
        {
          say: "Il range di 3-bet dipende da <b>chi apre</b>. Contro un open da UTG (range forte e stretto) fai 3-bet <b>polarizzato</b>: mani fortissime e qualche bluff con blocker. Contro un open dal CO o dal BTN (range largo) puoi fare 3-bet più <b>lineare</b>: anche mani buone come AJo, KQo e ATs diventano value, perché sono avanti a gran parte del suo range.",
          matrix: { title: "CO contro open da HJ: 3-bet o fold (esempio)", groups: [
            { hands: "TT+, AQs+, AKo, AQo, KQs", color: VAL, label: "3-bet value" },
            { hands: "99-88, AJs-ATs, KJs, QJs, AJo, KQo", color: "#f77f00", label: "3-bet lineare" },
            { hands: "A5s-A4s, KTs, 76s, 65s", color: BLUFF, label: "3-bet bluff" }
          ] }
        },
        {
          say: "Guarda come cambia la stessa mano contro avversari diversi. Il motivo è sempre lo stesso: <b>contro quale range</b> stai giocando.",
          examples: { title: "AJo dal CO", items: [
            { cards: ["Ah", "Jd"], name: "Contro open da UTG", tag: "Fold", tagColor: FOLDC, text: "UTG ha AQ, AK, KK, QQ: con AJo sei spesso <b>dominato</b>. Un 3-bet fa foldare le mani peggiori e ti chiamano quelle migliori. Fold." },
            { cards: ["Ah", "Jd"], name: "Contro open da HJ largo", tag: "3-bet", tagColor: "#f77f00", text: "L'HJ apre anche KTs, QJs, A9s, 77: AJo è avanti a buona parte del suo range. <b>3-bet per value</b>, lineare." }
          ] }
        },
        {
          say: "E le mani speculative come 98s o 55? Dal CO o dall'HJ contro un open, non hanno abbastanza valore per un 3-bet di value e soffrono il cold call. Nella maggior parte dei casi <b>foldale</b>. Le giocherai soprattutto dal BTN, nella prossima lezione.",
          examples: { title: "Mani speculative fuori dal BTN", items: [
            { cards: ["9s", "8s"], name: "98s dal CO contro UTG", tag: "Fold", tagColor: FOLDC, text: "Chiamando rischi uno squeeze dal BTN o dai bui, e UTG ha un range forte. Fold senza rimpianti." },
            { cards: ["5c", "5d"], name: "55 dall'HJ contro UTG", tag: "Fold", tagColor: FOLDC, text: "Il set mining richiede implied odds e un piatto testa a testa: con 4 giocatori dopo di te non è garantito. Spesso fold." }
          ] }
        },
        {
          say: "Riassumi così: da HJ, CO e SB pensa <b>\"3-bet o fold\"</b>. Il call lo usi quasi solo dal BTN e dal BB, dove sei in posizione o hai lo sconto. È uno degli aggiustamenti più semplici che separano un principiante da un giocatore solido.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "HJ, CO, SB → <b>3-bet o fold</b>.",
            "BTN → puoi anche <b>chiamare</b> (lezione 12).",
            "Contro range stretti → 3-bet <b>polarizzato</b>.",
            "Contro range larghi → 3-bet <b>lineare</b>, con più mani di value."
          ] }
        }
      ],
      quiz: [
        {
          q: "Sei al CO, l'HJ apre. Hai 98s. Qual è la scelta più comune?",
          examples: { title: "La mano", items: [{ cards: ["9s", "8s"], name: "98s dal CO", text: "BTN e bui parlano dopo di te." }] },
          options: ["Cold call", "3-bet", "Fold"],
          correct: 2,
          explain: "Dal CO si gioca 3-bet o fold. 98s non è abbastanza forte per un 3-bet di value e il cold call rischia lo squeeze: fold."
        },
        {
          q: "Fai 3-bet dal BB contro un open a 2,5 bb. Che size usi?",
          options: ["Circa 6 bb", "Circa 7,5 bb", "Circa 10-11 bb"],
          correct: 2,
          explain: "Fuori posizione si rilancia circa 4 volte l'open: 10-11 bb."
        },
        {
          q: "Contro un open da UTG, il tuo range di 3-bet è di solito:",
          options: ["Lineare", "Polarizzato", "Cappato"],
          correct: 1,
          explain: "UTG ha un range forte: rilanci con le mani fortissime e qualche bluff con blocker, e foldi le mani medie che sarebbero dominate."
        },
        {
          q: "L'HJ apre molto largo. Hai AJo al CO. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Jd"], name: "AJo", text: "Contro un HJ che apre il 25% delle mani." }] },
          options: ["Fold", "3-bet per value", "Cold call"],
          correct: 1,
          explain: "Contro un range largo AJo è avanti a molte mani: è un 3-bet lineare per value."
        },
        {
          q: "Perché usi la stessa size di 3-bet con value e bluff?",
          options: ["Per non farti leggere", "Perché lo dice il regolamento", "Per perdere meno"],
          correct: 0,
          explain: "Se la size cambia in base alla mano, un avversario attento capisce cosa hai. Size uguale = range nascosto."
        }
      ]
    },

    /* ===================== 12 · COLD CALL DA BTN E SB ===================== */
    12: {
      steps: [
        {
          say: "Il <b>bottone</b> è l'unico posto dove il cold call diventa una scelta normale. Perché? Perché dopo di te ci sono solo i due bui, e per tutta la mano sarai <b>in posizione</b> sull'avversario. Due problemi del cold call (squeeze e posizione) si riducono molto.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: { stack: 97.5, bet: 2.5 }, BTN: { hero: true, cards: ["7h", "6h"] }, SB: { bet: 0.5 }, BB: { bet: 1 } },
            button: "BTN", pot: 4, toAct: "BTN", actions: ["Fold", "Call 2,5", "3-bet 7,5"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Quali mani chiami dal BTN? Quelle che giocano bene <b>dopo il flop</b> e in posizione, ma non sono abbastanza forti per un 3-bet di value: coppie medie e piccole, suited collegate, suited figurate. Le mani fortissime le rilanci, le offsuit deboli le foldi.",
          matrix: { title: "BTN contro open del CO (esempio)", groups: [
            { hands: "QQ+, AKs, AKo, AQs", color: VAL, label: "3-bet value" },
            { hands: "A5s-A4s, K9s, Q9s", color: BLUFF, label: "3-bet bluff" },
            { hands: "JJ-22, AJs-A6s, KQs-KTs, QJs-QTs, JTs-J9s, T9s-T8s, 98s, 87s, 76s, 65s, AQo-AJo, KQo", color: CALL, label: "Call" }
          ] }
        },
        {
          say: "Perché chiamare 76s e non rilanciarla? Perché in posizione la realizzi benissimo: vedi il flop, e quando colpisci una scala o un colore vinci piatti grandi. Con un 3-bet, se l'avversario ti rilancia ancora devi foldarla e perdi tutto il suo potenziale.",
          examples: { title: "Mani da cold call al BTN", items: [
            { cards: ["7h", "6h"], name: "76s", tag: "Call", tagColor: CALL, board: ["8c", "5h", "2h"], text: "Scala aperta e progetto di colore. In posizione puoi scegliere se puntare forte o vedere il turn gratis." },
            { cards: ["5c", "5d"], name: "55", tag: "Call", tagColor: CALL, board: ["Kh", "9s", "5s"], text: "Hai fatto set. L'avversario con KQ o AK ti paga tantissimo. Ecco le implied odds del cold call." }
          ] }
        },
        {
          say: "Lo <b>small blind</b> è l'opposto: dopo di te c'è ancora il BB, che può fare squeeze, e per tutta la mano sarai <b>fuori posizione</b>. Dallo SB quindi si gioca quasi sempre <b>3-bet o fold</b>, con una size grande (circa 4 volte l'open).",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { stack: 97.5, bet: 2.5 }, SB: { hero: true, cards: ["Kh", "Jd"], bet: 0.5 }, BB: { bet: 1 } },
            button: "BTN", pot: 4, toAct: "SB", actions: ["Fold", "Call 2", "3-bet 11"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Confronta la stessa mano nelle due posizioni. KJo contro un open del BTN: dallo SB la rilanci, perché è avanti al range largo del BTN e chiamando giocheresti OOP con il BB ancora da parlare. Al BTN contro un open dal CO invece è un call o un fold, a seconda di quanto è largo il CO.",
          examples: { title: "Stessa mano, scelte diverse", items: [
            { cards: ["Kh", "Jd"], name: "SB contro BTN", tag: "3-bet", tagColor: VAL, text: "Il BTN apre il 40%: KJo è avanti a molte mani. <b>3-bet a 11 bb</b>, prendi l'iniziativa e spesso vinci subito." },
            { cards: ["6s", "6d"], name: "66 dallo SB contro CO", tag: "Fold o 3-bet", tagColor: FOLDC, text: "Chiamando, il BB può fare squeeze e giochi OOP. Molti la foldano; contro aperture larghe si può rilanciare." }
          ] }
        },
        {
          say: "Al BTN, attenzione a <b>chi apre</b>. Contro un open da UTG il tuo range di call si stringe molto: tieni coppie, suited figurate e qualche suited collegata, e folda le mani che sarebbero dominate come KJo o QJo.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "<b>BTN</b>: cold call con coppie, suited collegate e suited figurate.",
            "<b>BTN</b>: 3-bet con le mani top e qualche bluff con blocker.",
            "<b>SB</b>: 3-bet o fold, size circa 4 volte l'open.",
            "Più l'open è da prima posizione, più stringi tutti i range."
          ] }
        }
      ],
      quiz: [
        {
          q: "Il CO apre, tu sei al BTN con 76s. Qual è la giocata standard?",
          examples: { title: "La mano", items: [{ cards: ["7h", "6h"], name: "76s", text: "Al BTN contro open del CO." }] },
          options: ["Fold", "Call", "4-bet"],
          correct: 1,
          explain: "Dal BTN sei in posizione e restano solo i bui: 76s è una mano ideale per il cold call."
        },
        {
          q: "Il BTN apre, tu sei nello SB con KJo. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Kh", "Jd"], name: "KJo", text: "Nello SB contro open del BTN." }] },
          options: ["Call", "3-bet", "Fold"],
          correct: 1,
          explain: "Dallo SB si gioca 3-bet o fold. KJo è avanti al range largo del BTN: 3-bet."
        },
        {
          q: "Perché il cold call dallo SB è rischioso?",
          options: ["Perché il BB può fare squeeze e giocherai fuori posizione", "Perché costa troppo", "Perché lo SB non può mai chiamare"],
          correct: 0,
          explain: "Dopo di te c'è il BB che può rilanciare, e postflop sarai fuori posizione: due svantaggi insieme."
        },
        {
          q: "Al BTN hai 55 contro un open del CO. Perché chiamare è interessante?",
          options: ["Per le implied odds quando fai set", "Perché 55 è una premium", "Per bluffare al flop"],
          correct: 0,
          explain: "In posizione, quando fai set contro le coppie alte o AK del CO puoi vincere un piatto grande."
        },
        {
          q: "UTG apre, sei al BTN con QJo. Cosa fai di solito?",
          options: ["Call", "3-bet", "Fold"],
          correct: 2,
          explain: "Contro il range forte di UTG, QJo è spesso dominata da AQ, KQ, AJ. Fold."
        }
      ]
    },

    /* ===================== 13 · RISPONDERE AL 3-BET ===================== */
    13: {
      steps: [
        {
          say: "Hai aperto e qualcuno ti fa <b>3-bet</b>. È una delle situazioni dove i principianti perdono più soldi: o foldano troppo, o chiamano con mani che non possono giocare. Ti do un <b>sistema a 4 livelli</b> semplice da usare.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: { hero: true, cards: ["Tc", "Td"], stack: 97.5, bet: 2.5 }, BTN: { stack: 92.5, bet: 7.5 }, SB: FOLD, BB: FOLD },
            button: "BTN", pot: 11.5, toAct: "CO", actions: ["Fold", "Call 5", "4-bet 18"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Prima i numeri. Hai aperto a 2,5 bb dal CO, il BTN rilancia a 7,5 bb, i bui foldano. Nel piatto ci sono 7,5 + 2,5 + 1,5 = 11,5 bb. Per chiamare paghi 5 bb, il piatto finale sarà 16,5 bb: ti serve circa il <b>30%</b> di equity. Sembra poco, ma sarai fuori posizione con un range peggiore.",
          board: { title: "Le pot odds contro il 3-bet", rules: [
            "Call di 5 bb per un piatto finale di 16,5 bb → <b>30%</b>.",
            "Fuori posizione realizzi <b>meno equity</b> di quella che hai.",
            "Non serve difendere tutto: <b>folda circa metà</b> del tuo range di open.",
            "Il problema è scegliere <b>quale</b> metà."
          ] }
        },
        {
          say: "Ecco il sistema. Dividi le mani in quattro gruppi: <b>4-bet per value</b>, <b>call</b>, <b>4-bet bluff</b> e <b>fold</b>. Ogni mano del tuo range di open finisce in uno di questi.",
          matrix: { title: "CO risponde al 3-bet del BTN (esempio)", groups: [
            { hands: "QQ+, AKs, AKo", color: VAL, label: "4-bet value" },
            { hands: "A5s-A4s", color: BLUFF, label: "4-bet bluff" },
            { hands: "JJ-77, AQs-ATs, KQs-KJs, QJs, JTs, T9s, 98s, AQo", color: CALL, label: "Call" }
          ] }
        },
        {
          say: "Livello 1, <b>4-bet per value</b>: le mani che vogliono mettere tutte le fiches nel piatto. Livello 2, <b>call</b>: mani buone che giocano bene il flop ma non vogliono andare all-in preflop. Ecco gli esempi.",
          examples: { title: "Value e call", items: [
            { cards: ["Kh", "Kc"], name: "KK", tag: "4-bet value", tagColor: VAL, text: "Batte quasi tutto il range di 3-bet. Rilancia a circa 2,2-2,5 volte il 3-bet (17-20 bb) e sei felice se va all-in." },
            { cards: ["Tc", "Td"], name: "TT", tag: "Call", tagColor: CALL, text: "Avanti ai bluff, dietro a QQ+ e quasi pari contro AK. Con un 4-bet ti chiamano solo le mani migliori: meglio <b>chiamare</b> e giocare il flop." },
            { cards: ["9s", "8s"], name: "98s", tag: "Call", tagColor: CALL, text: "Gioca bene dopo il flop e non è dominata. Ha senso chiamare, soprattutto se sei in posizione." }
          ] }
        },
        {
          say: "Livello 3, <b>4-bet bluff</b>: poche mani con un asso, perché <b>bloccano</b> AA e AK dell'avversario e lo fanno foldare più spesso. Livello 4, <b>fold</b>: tutte le mani offsuit marginali, che contro un 3-bet sono spesso dominate.",
          examples: { title: "Bluff e fold", items: [
            { cards: ["As", "5s"], name: "A5s", tag: "4-bet bluff", tagColor: BLUFF, text: "Con un asso in mano, l'avversario ha meno combo di AA e AK. Se folda vinci 11,5 bb; se va all-in puoi foldare senza troppi rimpianti." },
            { cards: ["Kd", "Jc"], name: "KJo", tag: "Fold", tagColor: FOLDC, text: "Contro un 3-bet, KJo è dominata da AK, KQ e coppie alte. Non è abbastanza forte per chiamare fuori posizione: fold." }
          ] }
        },
        {
          say: "La posizione cambia molto le cose. Se hai aperto dal BTN e il 3-bet arriva dai bui, sarai <b>in posizione</b>: puoi chiamare con più mani, perché realizzi meglio la loro equity. Se invece hai aperto da UTG e il 3-bet arriva dal BTN, sei OOP: stringi il range di call.",
          board: { title: "Aggiustamenti", rules: [
            "<b>In posizione</b> contro il 3-bet → chiami di più.",
            "<b>Fuori posizione</b> → chiami meno, più 4-bet o fold.",
            "3-bet <b>piccolo</b> → difendi di più. 3-bet <b>grande</b> → difendi meno.",
            "Avversario che fa 3-bet <b>solo con premium</b> → folda anche mani buone come TT e AQ."
          ] }
        },
        {
          say: "Ultimo consiglio: quando decidi in anticipo dove va ogni mano, al tavolo non devi pensare sotto pressione. I giocatori forti hanno un piano per ogni coppia di posizioni. Con il sistema a livelli ce l'hai anche tu.",
          mood: "wow",
          board: { title: "Sistema a livelli", rules: [
            "1. <b>4-bet value</b>: QQ+, AK.",
            "2. <b>Call</b>: coppie medie, suited figurate, suited collegate, AQo.",
            "3. <b>4-bet bluff</b>: A5s, A4s (blocker).",
            "4. <b>Fold</b>: offsuit marginali e mani dominate."
          ] }
        }
      ],
      quiz: [
        {
          q: "Hai aperto dal CO a 2,5 bb, il BTN fa 3-bet a 7,5 bb. Quanta equity ti serve per chiamare?",
          options: ["Circa 20%", "Circa 30%", "Circa 45%"],
          correct: 1,
          explain: "Paghi 5 bb per un piatto finale di 16,5 bb: 5 ÷ 16,5 = 30%."
        },
        {
          q: "Hai KK e ricevi un 3-bet. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Kh", "Kc"], name: "KK", text: "Contro un 3-bet." }] },
          options: ["Fold", "Call", "4-bet per value"],
          correct: 2,
          explain: "KK batte quasi tutto il range di 3-bet: rilancia per value."
        },
        {
          q: "Quale mano è un buon 4-bet bluff?",
          examples: { title: "Le mani", items: [
            { cards: ["As", "5s"], name: "A5s", text: "Asso e cinque di picche." },
            { cards: ["Kd", "Jc"], name: "KJo", text: "Re e jack." },
            { cards: ["7c", "7d"], name: "77", text: "Coppia di sette." }
          ] },
          options: ["A5s", "KJo", "77"],
          correct: 0,
          explain: "A5s blocca AA e AK e ha ancora equity se ti chiamano. KJo si folda, 77 si chiama."
        },
        {
          q: "Hai TT contro un 3-bet. Perché spesso è meglio chiamare che fare 4-bet?",
          options: ["Perché con il 4-bet ti chiamano solo mani migliori", "Perché TT è debole", "Perché il 4-bet è vietato"],
          correct: 0,
          explain: "Con un 4-bet foldano i bluff e restano QQ+ e AK. Chiamando tieni dentro i bluff e giochi il flop."
        },
        {
          q: "Hai aperto dal BTN e il BB ti fa 3-bet. Rispetto a quando apri da UTG:",
          options: ["Chiami di più, perché sei in posizione", "Chiami di meno", "È uguale"],
          correct: 0,
          explain: "In posizione realizzi meglio l'equity: puoi difendere più mani con il call."
        }
      ]
    },

    /* ===================== 14 · 3-BET DAL BB ===================== */
    14: {
      steps: [
        {
          say: "Nella lezione 6 hai imparato a difendere il BB chiamando. Ora vedi l'altra metà: il <b>3-bet dal BB</b>. Rilanciare dal BB ha un vantaggio enorme: trasformi una situazione difficile (OOP senza iniziativa) in una migliore (OOP <b>con</b> iniziativa), e spesso vinci subito.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { stack: 97.5, bet: 2.5 }, SB: FOLD, BB: { hero: true, cards: ["Ah", "Qs"], stack: 99, bet: 1 } },
            button: "BTN", pot: 4, toAct: "BB", actions: ["Fold", "Call 1,5", "3-bet 11"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Size: dal BB sei fuori posizione, quindi rilanci grande, circa <b>4-4,5 volte</b> l'open. Contro un open a 2,5 bb rilanci a 10-11 bb. Contro un min-raise a 2 bb, circa 9 bb.",
          board: { title: "La size dal BB", rules: [
            "Open 2 bb → 3-bet a circa <b>9 bb</b>.",
            "Open 2,5 bb → 3-bet a circa <b>11 bb</b>.",
            "Open 3 bb → 3-bet a circa <b>13 bb</b>.",
            "Più grande che in posizione: giochi tutta la mano OOP."
          ] }
        },
        {
          say: "Contro un open del <b>BTN</b> (range largo) fai 3-bet circa il 10-12% delle volte. Il range è un po' lineare per il value e polarizzato per i bluff: mani forti, poi bluff scelti tra assi suited piccoli e suited che giocano male chiamate.",
          matrix: { title: "BB: 3-bet contro open del BTN", groups: [
            { hands: "TT+, AJs+, KQs, AQo+", color: VAL, label: "Value" },
            { hands: "A5s-A2s, K9s, Q9s, J9s, T8s, 65s, 54s", color: BLUFF, label: "Bluff" }
          ] }
        },
        {
          say: "Contro un open da <b>UTG</b> invece il 3-bet si stringe tantissimo, circa il 4-5%: QQ+, AK e pochi bluff come A5s. Le mani come AJs o KQs contro UTG le chiami o le foldi, perché in un 3-bet ti chiamerebbero solo mani migliori.",
          examples: { title: "Stessa mano, avversario diverso", items: [
            { cards: ["Ah", "Js"], name: "AJs contro BTN", tag: "3-bet value", tagColor: VAL, text: "Il BTN apre K8s, QTo, A7o: AJs domina molte di queste mani. Rilancia." },
            { cards: ["Ah", "Js"], name: "AJs contro UTG", tag: "Call", tagColor: CALL, text: "UTG ha AQ, AK, coppie alte. Se rilanci, ti pagano soprattutto mani migliori. Meglio chiamare." }
          ] }
        },
        {
          say: "Perché i bluff migliori dal BB sono mani come A4s o K9s, e non 72o? Per due motivi: i <b>blocker</b> (un asso o un re riducono le mani forti dell'avversario) e la <b>giocabilità</b> se ti chiamano (puoi ancora fare colore, scala o coppia alta).",
          examples: { title: "Scegliere i bluff", items: [
            { cards: ["As", "4s"], name: "A4s", tag: "Ottimo bluff", tagColor: BLUFF, text: "Blocca AA, AK, AQ. Se ti chiamano hai colore al nut e scala A-5. Se ti fanno 4-bet, la folda senza problemi." },
            { cards: ["7c", "2d"], name: "72o", tag: "Pessimo bluff", tagColor: FOLDC, text: "Non blocca niente e quando ti chiamano non hai equity. Contro un avversario che continua spesso, perde soldi." }
          ] }
        },
        {
          say: "Dopo il 3-bet, se il BTN chiama, giochi un <b>piatto 3-bet</b> fuori posizione, ma con l'iniziativa e un range più forte. Su molti flop con carte alte potrai fare C-bet spesso. Lo vedrai nelle lezioni 32 e 33.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Size: <b>circa 4 volte</b> l'open.",
            "Contro BTN e SB: 3-bet <b>10-12%</b>, più lineare.",
            "Contro UTG e HJ: 3-bet <b>stretto e polarizzato</b>.",
            "Bluff con <b>blocker</b> e giocabilità: A5s-A2s, suited collegate."
          ] }
        }
      ],
      quiz: [
        {
          q: "Il BTN apre a 2,5 bb. Che size usi per il 3-bet dal BB?",
          options: ["6 bb", "7,5 bb", "11 bb"],
          correct: 2,
          explain: "Fuori posizione rilanci circa 4-4,5 volte l'open: 10-11 bb."
        },
        {
          q: "UTG apre, hai AJs nel BB. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Js"], name: "AJs", text: "Contro open da UTG." }] },
          options: ["3-bet per value", "Call", "Fold sempre"],
          correct: 1,
          explain: "Contro UTG, in un 3-bet ti pagano soprattutto AQ, AK e coppie alte. AJs si gioca meglio chiamando."
        },
        {
          q: "Quale mano è un bluff migliore per il 3-bet dal BB?",
          options: ["A4s", "72o", "J3o"],
          correct: 0,
          explain: "A4s blocca le mani forti dell'avversario e ha equity se chiamato. Le altre non hanno né blocker né giocabilità."
        },
        {
          q: "Contro un open del BTN, circa quanto spesso fai 3-bet dal BB?",
          options: ["2-3%", "10-12%", "30%"],
          correct: 1,
          explain: "Contro il range largo del BTN il BB può rilanciare circa il 10-12%, tra value e bluff."
        },
        {
          q: "Cosa ottieni facendo 3-bet invece di chiamare dal BB?",
          options: ["La posizione", "L'iniziativa e la possibilità di vincere subito", "Uno sconto sul piatto"],
          correct: 1,
          explain: "Resti fuori posizione, ma prendi l'iniziativa e il BTN folda spesso: vinci il piatto senza vedere il flop."
        }
      ]
    },

    /* ===================== 15 · ISOLATION E LIMPER ===================== */
    15: {
      steps: [
        {
          say: "Un <b>limper</b> è chi entra nel piatto chiamando solo il big blind invece di rilanciare. Nei tavoli bassi lo fanno spesso i giocatori più deboli. Il modo migliore per punirli è l'<b>isolation raise</b>: rilanci per giocare testa a testa contro di loro, in posizione e con l'iniziativa.",
          table: {
            seats: { UTG: { stack: 99, bet: 1 }, HJ: FOLD, CO: FOLD, BTN: { hero: true, cards: ["Ah", "Jd"] }, SB: { bet: 0.5 }, BB: { bet: 1 } },
            button: "BTN", pot: 2.5, toAct: "BTN", actions: ["Fold", "Call 1", "Raise 4"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Quanto rilanci? Parti da 3 bb e aggiungi <b>1 bb per ogni limper</b>. Se sei fuori posizione (dai bui) aggiungi ancora 1 bb. Una size troppo piccola invita tutti a chiamare, e perdi l'obiettivo: isolare.",
          board: { title: "Size dell'isolation", rules: [
            "1 limper, in posizione → <b>4 bb</b>.",
            "2 limper, in posizione → <b>5 bb</b>.",
            "1 limper, dai bui → <b>5 bb</b>.",
            "Contro limper che chiamano sempre → anche <b>più grande</b>."
          ] }
        },
        {
          say: "Con quali mani isoli? Il range di un limper è debole ma <b>cappato</b> in basso: contiene tante mani medie (K9, QT, coppie piccole, A7o). Quindi il tuo range di isolation deve essere <b>lineare</b>: mani che battono quelle mani medie, cioè carte alte e coppie.",
          examples: { title: "Isolare o no?", items: [
            { cards: ["Ah", "Jd"], name: "AJo al BTN", tag: "Iso 4 bb", tagColor: VAL, text: "Domina A9, A7, KJ, QJ del limper. Rilancia, giocherai in posizione con la mano migliore." },
            { cards: ["Kd", "Tc"], name: "KTo al CO", tag: "Iso 4 bb", tagColor: VAL, text: "Contro un limper debole KTo è avanti. Rilancia per giocare contro di lui e non contro tutto il tavolo." }
          ] }
        },
        {
          say: "Le mani speculative (coppie piccole, suited collegate) cambiano gioco: quando ci sono <b>più limper</b>, puoi entrare anche tu limpando (<b>overlimp</b>). Il piatto sarà multiway e queste mani vincono tanto quando colpiscono.",
          examples: { title: "Overlimp con mani speculative", items: [
            { cards: ["5c", "5d"], name: "55 dopo 2 limper", tag: "Overlimp", tagColor: CALL, text: "Paghi 1 bb, il piatto è già grande e i limper pagano tanto quando fai set. Ottime implied odds." },
            { cards: ["7s", "6s"], name: "76s dopo 2 limper", tag: "Overlimp", tagColor: CALL, text: "Colpisci scale e colori. In un piatto multiway economico è perfetta. Un iso a 5 bb ti metterebbe contro tre avversari." }
          ] }
        },
        {
          say: "Attenzione al <b>limp-raise</b>: se un limper, dopo il tuo isolation, rilancia ancora, quasi sempre ha una mano fortissima (spesso AA o KK nascosti). Non andare in all-in con AJ o KQ contro questa linea: <b>rispetta</b> il rilancio.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Size: <b>3 bb + 1 per limper</b>, +1 se OOP.",
            "Range di iso <b>lineare</b>: coppie e carte alte.",
            "Con mani speculative e più limper: <b>overlimp</b>.",
            "Limp-raise = mano <b>molto forte</b> nella maggior parte dei casi."
          ] }
        }
      ],
      quiz: [
        {
          q: "UTG fa limp, tu sei al BTN con AJo. Quanto rilanci?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Jd"], name: "AJo", text: "Un limper prima di te." }] },
          options: ["2 bb", "4 bb", "10 bb"],
          correct: 1,
          explain: "3 bb + 1 bb per il limper = 4 bb, in posizione."
        },
        {
          q: "Due limper prima di te, hai 55 al CO. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["5c", "5d"], name: "55", text: "Due limper prima." }] },
          options: ["Isolation raise", "Overlimp", "Fold"],
          correct: 1,
          explain: "Con più limper il piatto è multiway: 55 punta al set e l'overlimp è economico con buone implied odds."
        },
        {
          q: "Il range di isolation contro un limper debole deve essere:",
          options: ["Lineare", "Polarizzato", "Solo bluff"],
          correct: 0,
          explain: "Il limper ha tante mani medie: per batterle serve un range lineare di carte alte e coppie."
        },
        {
          q: "Fai isolation e il limper rilancia ancora (limp-raise). Cosa indica di solito?",
          options: ["Un bluff", "Una mano molto forte", "Una mano media"],
          correct: 1,
          explain: "Il limp-raise è spesso una trappola con AA o KK. Rispettalo."
        },
        {
          q: "Sei nel BB e c'è un limper. Che size usi per isolare?",
          options: ["3 bb", "4 bb", "5 bb"],
          correct: 2,
          explain: "3 bb + 1 per il limper + 1 perché sei fuori posizione = 5 bb."
        }
      ]
    },

    /* ===================== 16 · BLIND VS BLIND ===================== */
    16: {
      steps: [
        {
          say: "Tutti foldano fino allo <b>small blind</b>: restate solo tu e il BB. È la situazione <b>blind vs blind</b>, una delle più comuni e più combattute. I range sono larghissimi da entrambe le parti, perché c'è un solo avversario e i bui sono già nel piatto.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: FOLD, SB: { hero: true, cards: ["Kh", "7c"], bet: 0.5 }, BB: { bet: 1 } },
            button: "BTN", pot: 1.5, toAct: "SB", actions: ["Fold", "Call 0,5", "Raise 3"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Il problema dello SB è che sarà <b>fuori posizione</b> per tutta la mano. Per questo rilancia un po' più grande, <b>3 bb</b>, e apre circa il <b>40-45%</b> delle mani: tutte quelle che hanno abbastanza carte alte o giocabilità.",
          examples: { title: "Mani da open dallo SB", items: [
            { cards: ["Kh", "7c"], name: "K7o", tag: "Open 3 bb", tagColor: VAL, text: "Contro un solo avversario, un re è spesso la carta più alta. Il BB folda una parte delle volte e vinci 1,5 bb subito." },
            { cards: ["Qs", "5s"], name: "Q5s", tag: "Open 3 bb", tagColor: VAL, text: "Suited con una figura: abbastanza giocabile da aprire contro un solo avversario." },
            { cards: ["9c", "3d"], name: "93o", tag: "Fold", tagColor: FOLDC, text: "Nessuna carta alta e nessuna giocabilità: anche contro un solo avversario perde soldi." }
          ] }
        },
        {
          say: "Ora mettiti nei panni del <b>BB</b>. Lo SB rilancia a 3 bb: tu devi aggiungere 2 bb per un piatto finale di 6 bb, quindi ti serve il <b>33%</b>. In più sarai <b>in posizione</b> per tutta la mano! Per questo il BB contro lo SB difende tantissimo e fa 3-bet spesso.",
          board: { title: "Il BB contro lo SB", rules: [
            "Call di 2 bb per un piatto di 6 bb → <b>33%</b> di equity richiesta.",
            "Sei <b>in posizione</b>: realizzi molta equity.",
            "Difendi circa il <b>55-60%</b> delle mani tra call e 3-bet.",
            "3-bet in posizione: circa <b>3 volte</b> (9 bb)."
          ] }
        },
        {
          say: "Il 3-bet del BB contro lo SB è più <b>lineare</b> del solito, perché lo SB apre largo: mani come A9o, KJo e coppie medie sono già value. E i bluff possono essere suited figurate o assi suited.",
          examples: { title: "Il BB difende", items: [
            { cards: ["Ad", "9h"], name: "A9o", tag: "3-bet", tagColor: VAL, text: "Contro il 45% dello SB, A9o è ben sopra la media. Rilancia per value." },
            { cards: ["Qd", "6d"], name: "Q6s", tag: "Call", tagColor: CALL, text: "In posizione, suited con una figura: chiama e gioca il flop." },
            { cards: ["8c", "3d"], name: "83o", tag: "Fold", tagColor: FOLDC, text: "Anche con lo sconto e la posizione, è troppo debole." }
          ] }
        },
        {
          say: "Dopo il flop, ricorda chi ha cosa. Lo SB ha l'iniziativa ma è OOP; il BB ha la posizione. Su board alti lo SB può fare C-bet piccola spesso; su board bassi e collegati il BB colpisce di più ed è pronto ad attaccare.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "SB: open circa <b>40-45%</b> a <b>3 bb</b>.",
            "BB: difende circa <b>55-60%</b>, molti 3-bet.",
            "3-bet del BB più <b>lineare</b>: anche A9o, KJo, 77.",
            "Contro un SB che apre troppo poco, <b>ruba</b> di più tu dal BB."
          ] }
        }
      ],
      quiz: [
        {
          q: "Tutti foldano fino a te nello SB. Hai K7o. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Kh", "7c"], name: "K7o", text: "Solo il BB dopo di te." }] },
          options: ["Fold", "Open a 3 bb", "All-in"],
          correct: 1,
          explain: "Contro un solo avversario il range dello SB è largo: K7o è un open standard."
        },
        {
          q: "Lo SB rilancia a 3 bb. Quanta equity ti serve per chiamare dal BB?",
          options: ["Circa 25%", "Circa 33%", "Circa 50%"],
          correct: 1,
          explain: "Paghi 2 bb per un piatto finale di 6 bb: 2 ÷ 6 = 33%."
        },
        {
          q: "Hai A9o nel BB contro un open dello SB. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Ad", "9h"], name: "A9o", text: "BB contro SB." }] },
          options: ["Fold", "Call", "3-bet per value"],
          correct: 2,
          explain: "Contro il range largo dello SB, A9o è value: 3-bet lineare."
        },
        {
          q: "Perché il BB difende così tanto contro lo SB?",
          options: ["Perché è in posizione e ha un buon prezzo", "Perché lo SB bluffa sempre", "Per regolamento"],
          correct: 0,
          explain: "Il BB paga poco, è in posizione per tutta la mano e affronta un range largo: può difendere molto."
        },
        {
          q: "Che size usa di solito lo SB per aprire?",
          options: ["2 bb", "3 bb", "5 bb"],
          correct: 1,
          explain: "Lo SB rilancia a 3 bb, un po' più grande, perché giocherà fuori posizione."
        }
      ]
    },

    /* ===================== 17 · SQUEEZE ===================== */
    17: {
      steps: [
        {
          say: "Lo <b>squeeze</b> è un 3-bet fatto quando c'è già un open <b>e almeno un call</b>. Il nome viene dall'idea di \"spremere\" il giocatore che ha chiamato, che si trova in mezzo tra l'opener e te. È una delle giocate preflop più redditizie.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: { stack: 97.5, bet: 2.5 }, BTN: { stack: 97.5, bet: 2.5 }, SB: FOLD, BB: { hero: true, cards: ["As", "5s"], stack: 99, bet: 1 } },
            button: "BTN", pot: 6.5, toAct: "BB", actions: ["Fold", "Call 1,5", "Squeeze 14"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Perché funziona così bene? Per tre motivi. Il piatto contiene già più <b>fiches morte</b>. Il giocatore che ha chiamato ha un range <b>cappato</b>: con le mani migliori avrebbe fatto 3-bet. E l'opener deve preoccuparsi di te <b>e</b> del caller dietro di lui, quindi folda di più.",
          board: { title: "Perché lo squeeze guadagna", rules: [
            "Più <b>fiches nel piatto</b> da vincere subito.",
            "Il caller ha un range <b>cappato</b>: raramente ha QQ+ o AK.",
            "L'opener è <b>schiacciato</b> tra te e il caller.",
            "Con due avversari che foldano, vinci spesso senza flop."
          ] }
        },
        {
          say: "La size dello squeeze è più grande di un 3-bet normale: parti dalla size del 3-bet e aggiungi <b>un open per ogni caller</b>. Dal BB, contro open a 2,5 bb e un caller: circa 11 + 2,5 = <b>13-14 bb</b>.",
          board: { title: "Size dello squeeze", rules: [
            "<b>In posizione</b>: 3 volte l'open + 1 open per caller.",
            "<b>Fuori posizione</b>: 4 volte l'open + 1 open per caller.",
            "Esempio OOP, 1 caller: 10 + 2,5 = <b>~13 bb</b>.",
            "Size piccole lasciano entrare tutti con buone odds."
          ] }
        },
        {
          say: "Il range di squeeze è <b>polarizzato</b>: mani fortissime e bluff con blocker. Le mani medie (77, AJo, KQs) preferiscono chiamare, soprattutto dal BB dove chiudi l'azione e non rischi altri rilanci.",
          matrix: { title: "Squeeze dal BB: CO apre, BTN chiama (esempio)", groups: [
            { hands: "QQ+, AKs, AKo, AQs", color: VAL, label: "Value" },
            { hands: "A5s-A3s, KTs, QTs, 65s", color: BLUFF, label: "Bluff" }
          ] }
        },
        {
          say: "Guarda la differenza tra squeeze e call con mani diverse, nella stessa situazione.",
          examples: { title: "Squeeze o call dal BB?", items: [
            { cards: ["As", "5s"], name: "A5s", tag: "Squeeze", tagColor: BLUFF, text: "Blocca AA e AK. Spesso entrambi foldano e vinci 6,5 bb. Se ti chiamano, hai colore al nut e scala." },
            { cards: ["Qh", "Qd"], name: "QQ", tag: "Squeeze", tagColor: VAL, text: "Mano fortissima: vuoi un piatto grande contro un solo avversario, non un piatto a tre." },
            { cards: ["7c", "7d"], name: "77", tag: "Call", tagColor: CALL, text: "Chiudi l'azione, paghi solo 1,5 bb e il piatto è già multiway: cerchi il set con ottime implied odds." }
          ] }
        },
        {
          say: "Quando <b>non</b> fare squeeze? Quando l'opener è da UTG con un range molto forte, quando il caller è un giocatore che non folda mai preflop, o quando gli stack sono corti. In questi casi i bluff perdono valore: squeeze solo per value.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Squeeze = 3-bet dopo <b>open + call</b>.",
            "Size: 3-bet normale <b>+ 1 open per caller</b>.",
            "Range <b>polarizzato</b>: value + bluff con blocker.",
            "Mani medie: spesso <b>call</b>, soprattutto dal BB."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è uno squeeze?",
          options: ["Un 3-bet dopo un open e almeno un call", "Un call con mani deboli", "Un limp dal BB"],
          correct: 0,
          explain: "Lo squeeze è un 3-bet fatto quando qualcuno ha aperto e almeno un altro ha chiamato."
        },
        {
          q: "CO apre a 2,5 bb, BTN chiama. Che size usi per lo squeeze dal BB?",
          options: ["Circa 7 bb", "Circa 10 bb", "Circa 13-14 bb"],
          correct: 2,
          explain: "3-bet OOP (circa 10-11 bb) + 2,5 bb per il caller: circa 13-14 bb."
        },
        {
          q: "Perché il caller è un buon bersaglio dello squeeze?",
          options: ["Perché ha un range cappato", "Perché ha sempre AA", "Perché è in posizione"],
          correct: 0,
          explain: "Chi chiama un open raramente ha QQ+ o AK: il suo range è cappato e folda spesso allo squeeze."
        },
        {
          q: "Nel BB, CO apre e BTN chiama. Hai 77. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["7c", "7d"], name: "77", text: "Chiudi l'azione dal BB." }] },
          options: ["Squeeze", "Call", "Fold"],
          correct: 1,
          explain: "Chiudi l'azione e paghi poco: 77 cerca il set in un piatto multiway. Call."
        },
        {
          q: "Quale mano è un buon squeeze bluff?",
          options: ["A4s", "K3o", "J5o"],
          correct: 0,
          explain: "A4s blocca le mani forti e ha equity se chiamato. Le offsuit deboli non hanno né blocker utili né giocabilità."
        }
      ]
    },

    /* ===================== 18 · IL RAKE ===================== */
    18: {
      steps: [
        {
          say: "Il <b>rake</b> è la commissione che la sala trattiene da ogni piatto. Nei livelli bassi è di solito il <b>5%</b> del piatto, con un tetto massimo (per esempio 3 bb). Sembra poco, ma lo paghi in quasi tutte le mani: alla fine di un mese può valere più dei tuoi guadagni.",
          board: { title: "Come funziona il rake", rules: [
            "La sala trattiene circa il <b>5%</b> del piatto finale.",
            "C'è un <b>tetto massimo</b> (cap), per esempio 3 bb.",
            "Spesso vale la regola <b>no flop, no drop</b>: se la mano finisce preflop, niente rake.",
            "Pesa di più ai <b>livelli bassi</b>, dove i piatti sono piccoli in bb."
          ] }
        },
        {
          say: "Come cambia la matematica? Il rake riduce quello che vinci, quindi ti serve <b>più equity</b> per chiamare. Riprendi un esempio: piatto 20 bb, puntata 5 bb. Senza rake ti serviva il 16,7%. Con il 5% di rake...",
          board: { title: "Pot odds con il rake", rules: [
            "Piatto finale: 20 + 5 + 5 = <b>30 bb</b>.",
            "Rake: 5% di 30 = <b>1,5 bb</b> → vinci 28,5 bb.",
            "Equity richiesta: 5 ÷ 28,5 = <b>17,5%</b> (invece di 16,7%).",
            "Sembra poco, ma in migliaia di mani fa la differenza."
          ] }
        },
        {
          say: "Il rake colpisce soprattutto i <b>piatti piccoli giocati fino al flop</b>: i call preflop, i limp, la difesa marginale dal BB. Invece favorisce chi vince i piatti <b>prima del flop</b>, perché lì non si paga. Quindi la strategia diventa più <b>aggressiva e più selettiva</b>.",
          examples: { title: "Stesse mani, rake alto", items: [
            { cards: ["Jc", "5d"], name: "J5o nel BB contro BTN", tag: "Fold", tagColor: FOLDC, text: "Senza rake era una difesa al limite. Con il rake, il piccolo vantaggio sparisce: diventa un fold." },
            { cards: ["As", "4s"], name: "A4s nello SB contro BTN", tag: "3-bet", tagColor: VAL, text: "Con il rake il call dallo SB peggiora ancora. Il 3-bet invece vince spesso preflop, dove non si paga rake." }
          ] }
        },
        {
          say: "Ecco gli aggiustamenti concreti che fai quando il rake è alto (tipico dei micro limiti online e dei tavoli live).",
          board: { title: "Aggiustamenti per il rake", rules: [
            "<b>Difendi meno</b> dal BB, soprattutto le offsuit deboli.",
            "Meno <b>cold call</b>, più <b>3-bet o fold</b>.",
            "Niente <b>limp</b>: entra rilanciando.",
            "Apri un po' più <b>stretto</b> dalle prime posizioni."
          ] }
        },
        {
          say: "Un consiglio pratico: quando scegli dove giocare, guarda il rake. Una sala con rake più basso o con il <b>rakeback</b> (una parte del rake restituita) può trasformare un giocatore in pari in un giocatore vincente. È uno degli \"exploit\" più semplici: farlo prima ancora di sederti.",
          mood: "wow",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { stack: 97.5, bet: 2.5 }, SB: FOLD, BB: { hero: true, cards: ["Jc", "5d"], stack: 99, bet: 1 } },
            button: "BTN", pot: 4, toAct: "BB", actions: ["Fold", "Call 1,5", "3-bet 11"], rake: "Rake 5% (max 3 bb)"
          }
        }
      ],
      quiz: [
        {
          q: "Piatto finale 40 bb, rake 5%. Quanto trattiene la sala?",
          options: ["0,5 bb", "2 bb", "5 bb"],
          correct: 1,
          explain: "5% di 40 bb = 2 bb (sotto il tetto di 3 bb)."
        },
        {
          q: "Cosa significa \"no flop, no drop\"?",
          options: ["Se la mano finisce preflop non si paga rake", "Il rake si paga solo al river", "Si paga sempre il doppio"],
          correct: 0,
          explain: "Molte sale non prendono rake se la mano finisce prima del flop."
        },
        {
          q: "Con rake alto, come cambia la difesa dal BB?",
          options: ["Difendi di più", "Difendi di meno, soprattutto le offsuit deboli", "Non cambia"],
          correct: 1,
          explain: "Il rake toglie valore ai piatti piccoli giocati al flop: le difese marginali diventano fold."
        },
        {
          q: "Perché il rake favorisce il 3-bet rispetto al call?",
          examples: { title: "La mano", items: [{ cards: ["As", "4s"], name: "A4s nello SB", text: "Contro open del BTN." }] },
          options: ["Perché il 3-bet vince spesso preflop senza pagare rake", "Perché il 3-bet costa meno", "Non lo favorisce"],
          correct: 0,
          explain: "Con il 3-bet vinci molti piatti preflop, dove spesso non si paga rake. Il call porta invece la mano al flop."
        },
        {
          q: "Con rake alto, cosa eviti di fare?",
          options: ["Rilanciare", "Fare limp", "Foldare mani deboli"],
          correct: 1,
          explain: "Il limp porta a piatti piccoli e multiway che pagano molto rake in proporzione: entra rilanciando."
        }
      ]
    }
  });
})();
