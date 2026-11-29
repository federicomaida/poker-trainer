/* Livello 5 · Concetti avanzati: lezioni 46-61 */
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
    /* ===================== 46 · SPR ===================== */
    46: {
      steps: [
        {
          say: "Lo <b>SPR</b> (stack-to-pot ratio) è lo stack effettivo diviso il piatto <b>all'inizio del flop</b>. È il numero che ti dice quanto sei già legato al piatto. Calcolarlo richiede due secondi e cambia completamente il modo in cui giochi la stessa mano.",
          board: { title: "Come si calcola", rules: [
            "SPR = stack effettivo ÷ piatto al flop.",
            "SRP (BTN contro BB, 100bb): piatto 5,5, stack 97,5 → SPR circa <b>18</b>.",
            "3BP (100bb): piatto circa 20, stack circa 90 → SPR circa <b>4,5</b>.",
            "4BP (100bb): piatto circa 45, stack circa 77 → SPR circa <b>1,7</b>."
          ] }
        },
        {
          say: "Con <b>SPR basso</b> (sotto 3) bastano una o due puntate per mettere tutto dentro: una top pair buona è già una mano con cui vai all-in. Con <b>SPR alto</b> (sopra 10) per giocare tutto lo stack ti servono mani molto più forti, perché chi mette 100bb al river di solito ha almeno due coppie. Guarda la stessa mano in due piatti diversi.",
          table: hu("BTN", ["As", "Kd"], "BB", ["Kh", "8c", "3d"], 45, "BB", ["Check", "Punta 10"], null, 77),
          examples: { title: "A♠ K♦ su K♥ 8♣ 3♦", items: [
            { cards: ["As", "Kd"], name: "4BP, SPR 1,7", tag: "Stack-off", tagColor: VAL, board: ["Kh", "8c", "3d"], text: "Top pair top kicker con il piatto già enorme: punti piccolo e, se ti rilanciano, vai all-in senza pensarci." },
            { cards: ["As", "Kd"], name: "SRP, SPR 18", tag: "Controlla", tagColor: MID, board: ["Kh", "8c", "3d"], text: "Stessa mano, ma 97bb dietro. Punti per value, però se il BB fa check-raise e poi rilancia ancora al turn, spesso hai davanti un set o due coppie." }
          ] }
        },
        {
          say: "Lo SPR ti aiuta anche <b>prima del flop</b>. Se sai che in un 4BP lo SPR sarà intorno a 1,5, le mani come i piccoli suited connectors perdono valore, perché non hai spazio per farle fruttare. Al contrario, nei piatti con SPR alto le mani che fanno colore o scala nascosti guadagnano tanto.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "SPR <b>sotto 3</b>: top pair buona = mano da all-in.",
            "SPR <b>3-6</b>: top pair è forte, ma attento ai rilanci multipli.",
            "SPR <b>sopra 10</b>: per tutto lo stack servono due coppie o meglio.",
            "SPR basso premia le <b>coppie alte</b>; SPR alto premia le mani <b>speculative</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Piatto al flop 20bb, stack effettivo 90bb. Quanto vale lo SPR?",
          options: ["Circa 2", "Circa 4,5", "Circa 9"],
          correct: 1,
          explain: "90 ÷ 20 = 4,5. È lo SPR tipico di un piatto 3-bet con 100bb."
        },
        {
          q: "In un 4BP con SPR 1,5 hai top pair top kicker e l'avversario rilancia all-in. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["As", "Kd"], name: "AK", board: ["Kh", "8c", "3d"], text: "Top pair top kicker, SPR 1,5." }] },
          options: ["Fold, potrebbe avere un set", "Call", "Dipende dal suo look"],
          correct: 1,
          explain: "Con SPR così basso il piatto è già enorme: il prezzo che ricevi è ottimo e il suo range di all-in contiene tante mani peggiori (AQ, QQ, JJ, progetti)."
        },
        {
          q: "Con SPR molto alto (sopra 10), una top pair è:",
          options: ["Sempre una mano da all-in", "Una mano buona ma non per 100bb", "Una mano da foldare"],
          correct: 1,
          explain: "Con tanti soldi dietro, chi arriva a mettere tutto di solito batte una coppia sola. Punta per value, ma non giocarti lo stack con leggerezza."
        },
        {
          q: "Quali mani guadagnano valore nei piatti con SPR alto?",
          options: ["Le coppie alte come QQ", "Le mani speculative come 76s e 44", "Nessuna differenza"],
          correct: 1,
          explain: "Con tanti soldi dietro, quando chiudi scala, colore o set nascosto puoi vincere uno stack intero. Con SPR basso questo spazio non c'è."
        }
      ]
    },

    /* ===================== 47 · RANGE ADVANTAGE VS NUT ADVANTAGE ===================== */
    47: {
      steps: [
        {
          say: "Due concetti che sembrano uguali ma non lo sono. Il <b>range advantage</b> è avere più equity in media con tutto il range. Il <b>nut advantage</b> è avere più mani fortissime (set, scale, colori, top two pair). Puoi avere uno senza l'altro, e la tua puntata cambia di conseguenza.",
          board: { title: "Le definizioni", rules: [
            "<b>Range advantage</b>: la tua equity media è più alta di quella dell'avversario.",
            "<b>Nut advantage</b>: hai più combinazioni delle mani più forti possibili.",
            "Range advantage → puntate <b>piccole e frequenti</b>.",
            "Nut advantage → puntate <b>grandi</b> (anche overbet), meno frequenti."
          ] }
        },
        {
          say: "Prendi BTN contro BB. Su <b>K♥ 7♦ 2♣</b> il BTN ha entrambi i vantaggi: più Kx forti, più coppie alte, KK e AK, mentre il BB ha poche mani fortissime. Su <b>7♠ 6♠ 5♦</b> le cose si ribaltano: il BTN ha più overpair e quindi equity simile, ma il BB ha molte più scale (98, 84s, 43s) e doppie coppie (76s, 65s). Il BB ha il nut advantage.",
          examples: { title: "Stesso preflop, board diversi", items: [
            { cards: ["Ah", "Kc"], name: "Su K♥ 7♦ 2♣", tag: "Punta piccolo spesso", tagColor: VAL, board: ["Kh", "7d", "2c"], text: "Il BTN ha range e nut advantage: punta 1/3 con quasi tutto il range." },
            { cards: ["9c", "8c"], name: "Su 7♠ 6♠ 5♦", tag: "Nut advantage del BB", tagColor: CALL, board: ["7s", "6s", "5d"], text: "Il BB ha scala chiusa. Qui è il BB che può fare check-raise grande, perché ha più mani fortissime." }
          ] }
        },
        {
          say: "Come lo usi in pratica? Chiediti sempre: <b>chi ha più mani fortissime su questo board?</b> Se sei tu, puoi permetterti puntate grandi perché l'avversario non può rilanciarti spesso. Se hai solo più equity media, punta piccolo: fai pagare tutte le mani deboli dell'avversario senza rischiare troppo contro le sue mani forti.",
          mood: "wow",
          table: hu("SB", ["Ad", "Ac"], "BTN", ["As", "Kh", "4d"], 20, "SB", ["Check", "Punta 5", "Punta 15"]),
          examples: { title: "3BP: SB contro BTN su A♠ K♥ 4♦", items: [
            { cards: ["Ad", "Ac"], name: "AA (set)", tag: "Punta", tagColor: VAL, board: ["As", "Kh", "4d"], text: "Chi ha fatto 3-bet ha più AA, KK, AK: range e nut advantage. Puoi puntare spesso, anche con mani deboli del tuo range." }
          ] }
        }
      ],
      quiz: [
        {
          q: "Il nut advantage significa:",
          options: ["Avere più equity media", "Avere più mani fortissime", "Essere in posizione"],
          correct: 1,
          explain: "Nut advantage = più combinazioni delle mani più forti (set, scale, colori). Il range advantage riguarda l'equity media."
        },
        {
          q: "BTN contro BB su 7♠ 6♠ 5♦. Chi ha il nut advantage?",
          options: ["Il BTN", "Il BB", "Nessuno"],
          correct: 1,
          explain: "Il BB difende tanti suited connectors e piccole coppie: ha più scale e doppie coppie."
        },
        {
          q: "Hai range advantage ma non nut advantage. Quale size scegli di solito?",
          options: ["Piccola e frequente", "Overbet", "Sempre check"],
          correct: 0,
          explain: "Punti piccolo per sfruttare la tua equity media senza esporti troppo contro le poche mani forti dell'avversario."
        },
        {
          q: "Su K♥ 7♦ 2♣ il BTN contro il BB:",
          options: ["Ha entrambi i vantaggi", "Ha solo nut advantage", "È svantaggiato"],
          correct: 0,
          explain: "Il BTN ha più Kx forti, più coppie alte e più KK/AK. Il board secco aiuta poco il BB."
        }
      ]
    },

    /* ===================== 48 · STRATEGIE PURE E MISTE ===================== */
    48: {
      steps: [
        {
          say: "Una <b>strategia pura</b> è quando una mano fa <b>sempre</b> la stessa cosa in un certo spot (per esempio punta sempre). Una <b>strategia mista</b> è quando la stessa mano a volte punta e a volte fa check. I solver mescolano quando le due azioni hanno <b>quasi lo stesso EV</b>: per loro è indifferente quale scegliere.",
          board: { title: "Pura contro mista", rules: [
            "<b>Pura</b>: un'azione è chiaramente migliore delle altre.",
            "<b>Mista</b>: due azioni hanno EV quasi uguale.",
            "Mescolare serve a non essere <b>prevedibile</b>.",
            "Le mani miste perdono pochissimo se le giochi sempre in un modo."
          ] }
        },
        {
          say: "Esempio. BTN contro BB su K♥ 7♦ 2♣: con KQ punti sempre, è pura. Con 6♠5♠ (niente coppia, niente progetto) il solver a volte punta e a volte fa check: entrambe le scelte rendono quasi uguale. Con 7♠6♠ invece spesso fa check, perché la coppia media ha valore di showdown.",
          table: hu("BTN", ["6s", "5s"], "BB", ["Kh", "7d", "2c"], 5.5, "BTN", ["Check", "Punta 2"]),
          examples: { title: "BTN su K♥ 7♦ 2♣", items: [
            { cards: ["Kc", "Qd"], name: "KQ", tag: "Pura: punta", tagColor: VAL, board: ["Kh", "7d", "2c"], text: "Top pair forte: puntare rende chiaramente di più." },
            { cards: ["6s", "5s"], name: "65s", tag: "Mista", tagColor: MID, board: ["Kh", "7d", "2c"], text: "Bluff o check rendono quasi uguale: il solver alterna." },
            { cards: ["7s", "6s"], name: "76s", tag: "Spesso check", tagColor: CALL, board: ["Kh", "7d", "2c"], text: "Coppia media: con il check arrivi spesso allo showdown." }
          ] }
        },
        {
          say: "Al tavolo non devi copiare le percentuali precise. Due modi semplici: usa un <b>randomizzatore</b> (per esempio i secondi dell'orologio: da 0 a 29 punti, da 30 a 59 check), oppure <b>semplifica</b>: scegli un'azione per ogni mano mista e tieni il range bilanciato nel complesso. Perdi pochissimo EV e giochi più veloce.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Mano chiaramente forte o chiaramente debole: azione <b>pura</b>.",
            "Mano al confine: <b>mista</b>, scegli con un randomizzatore.",
            "Semplificare costa poco se il range resta equilibrato.",
            "Contro giocatori deboli, l'<b>exploit</b> conta più del mix."
          ] }
        }
      ],
      quiz: [
        {
          q: "Perché un solver gioca una mano in modo misto?",
          options: ["Perché le due azioni hanno EV quasi uguale", "Per divertimento", "Perché la mano è la più forte"],
          correct: 0,
          explain: "Quando due azioni rendono quasi uguale, il solver le mescola per restare imprevedibile."
        },
        {
          q: "BTN contro BB su K♥ 7♦ 2♣. KQ di solito:",
          options: ["Punta sempre", "Fa check sempre", "Mescola 50/50"],
          correct: 0,
          explain: "Top pair buon kicker su board secco: puntare è chiaramente meglio, strategia pura."
        },
        {
          q: "Un modo pratico per mescolare al tavolo è:",
          options: ["Seguire l'istinto", "Usare i secondi dell'orologio", "Puntare sempre"],
          correct: 1,
          explain: "Il randomizzatore toglie l'emozione dalla scelta e ti rende davvero imprevedibile."
        },
        {
          q: "Se giochi sempre in un modo una mano mista, quanto perdi?",
          options: ["Moltissimo", "Pochissimo", "Niente mai"],
          correct: 1,
          explain: "Le due azioni hanno EV simile: scegliere sempre la stessa costa poco, purché il range resti equilibrato."
        }
      ]
    },

    /* ===================== 49 · RANGE DI 3-BET E 4-BET POLARIZZATI ===================== */
    49: {
      steps: [
        {
          say: "Un range <b>polarizzato</b> è fatto di mani molto forti (value) e di mani deboli usate come bluff, senza le mani medie, che vanno nel call. Lo usi soprattutto quando hai l'opzione di chiamare, per esempio al BTN contro un open di UTG.",
          matrix: { title: "BTN contro open di UTG (esempio semplificato)", groups: [
            { hands: "QQ+, AKs, AKo", color: VAL, label: "3-bet value" },
            { hands: "A5s-A4s, K9s, 76s, 65s", color: BLUFF, label: "3-bet bluff" },
            { hands: "JJ-66, AQs-ATs, KQs, KJs, QJs, JTs, T9s, 98s, AQo", color: CALL, label: "Call" }
          ] }
        },
        {
          say: "Perché proprio A5s e A4s come bluff? Per due motivi. Primo, i <b>blocker</b>: avere un asso riduce le combinazioni di AA e AK dell'avversario, quindi folda più spesso. Secondo, la <b>giocabilità</b>: se ti chiama, puoi fare scala bassa o colore all'asso. Le mani medie come AQo o JJ invece vanno nel call, perché contro un 4-bet sarebbero costrette al fold.",
          examples: { title: "Perché queste mani", items: [
            { cards: ["Ah", "5h"], name: "A5s", tag: "Bluff ideale", tagColor: BLUFF, text: "Blocca AA e AK, fa scala e colore all'asso. Se ti 4-betta, folda senza rimpianti." },
            { cards: ["Jd", "Jc"], name: "JJ", tag: "Call", tagColor: CALL, text: "Troppo forte per foldare a un 4-bet, troppo debole per andare all-in: meglio chiamare." },
            { cards: ["Kd", "Ks"], name: "KK", tag: "Value", tagColor: VAL, text: "Vuoi mettere soldi nel piatto e sei felice di andare all-in." }
          ] }
        },
        {
          say: "Lo stesso vale per il <b>4-bet</b>: value con KK+ (spesso anche AK) e pochi bluff con l'asso, come A5s, che bloccano AA e AK. Attenzione: contro giocatori che chiamano tanto e non foldano mai, togli i bluff e usa un range <b>lineare</b> (solo le mani migliori, anche AQ e TT) perché ti pagano con mani peggiori.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Hai l'opzione di chiamare: 3-bet <b>polarizzato</b>.",
            "Bluff migliori: <b>Axs bassi</b> (blocker + giocabilità).",
            "Le mani medie (JJ, AQ) vanno nel <b>call</b>.",
            "Contro chi non folda mai: range <b>lineare</b>, niente bluff."
          ] }
        }
      ],
      quiz: [
        {
          q: "Un range di 3-bet polarizzato contiene:",
          options: ["Solo mani medie", "Mani forti e bluff, senza le medie", "Tutte le mani suited"],
          correct: 1,
          explain: "Polarizzato vuol dire due estremi: value forte e bluff. Le mani medie vanno nel call."
        },
        {
          q: "Perché A5s è un buon bluff da 3-bet?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "5h"], name: "A5s", text: "Asso piccolo suited." }] },
          options: ["Perché è la mano più forte", "Per i blocker su AA/AK e la giocabilità", "Perché fa sempre coppia"],
          correct: 1,
          explain: "L'asso riduce le combinazioni di AA e AK dell'avversario, e la mano può fare scala o colore se viene chiamata."
        },
        {
          q: "Dove metti JJ al BTN contro un open di UTG nel range polarizzato?",
          options: ["Nel 3-bet value", "Nel call", "Nel fold"],
          correct: 1,
          explain: "JJ contro un range stretto non ama un 4-bet: chiamare la tiene nel piatto senza ritrovarti in difficoltà."
        },
        {
          q: "Contro un avversario che chiama sempre i 3-bet, quale range usi?",
          options: ["Polarizzato con tanti bluff", "Lineare, solo mani forti", "Nessun 3-bet"],
          correct: 1,
          explain: "Se non folda mai, i bluff non funzionano. Rilancia per value con un range più largo di mani buone."
        }
      ]
    },

    /* ===================== 50 · COLD 4-BET E RISPONDERE A UN 4-BET ===================== */
    50: {
      steps: [
        {
          say: "Un <b>cold 4-bet</b> è quando fai 4-bet senza aver messo soldi prima nel piatto: per esempio UTG apre, il CO fa 3-bet e tu, al BTN, rilanci ancora. Hai davanti due range forti, quindi il tuo range deve essere <b>molto stretto</b>: QQ+, AK e pochissimi bluff come A5s.",
          board: { title: "Il cold 4-bet", rules: [
            "Range: <b>QQ+, AK</b> e qualche Axs bassa come bluff.",
            "Size in posizione: circa <b>2,2-2,5 volte</b> il 3-bet.",
            "Size fuori posizione: circa <b>2,5-3 volte</b> il 3-bet.",
            "JJ, TT, AQ di solito <b>foldano</b>: due range forti davanti."
          ] }
        },
        {
          say: "Ora il caso più comune: hai fatto 3-bet e ricevi un <b>4-bet</b>. Esempio: il BTN apre a 2,5, tu dal SB fai 3-bet a 11, il BTN fa 4-bet a 24. Per chiamare paghi 13 per un piatto finale di circa 49: ti serve circa il <b>27% di equity</b>. Con SPR così basso, però, devi decidere subito se vuoi andare fino in fondo.",
          table: hu("SB", ["Qh", "Qc"], "BTN", null, 36, "SB", ["Fold", "Call 13", "All-in"], null, 76),
          examples: { title: "SB contro 4-bet del BTN", items: [
            { cards: ["Kh", "Kc"], name: "KK", tag: "5-bet all-in", tagColor: VAL, text: "Sei felice di mettere tutto: domina quasi tutto il suo range." },
            { cards: ["Qh", "Qc"], name: "QQ", tag: "Call o all-in", tagColor: CALL, text: "Contro un BTN aggressivo vai all-in; contro uno stretto chiami e decidi al flop." },
            { cards: ["Ad", "5d"], name: "A5s", tag: "Fold", tagColor: FOLDC, text: "Era un bluff: il tuo piano è fallito, folda senza aggiungere soldi." }
          ] }
        },
        {
          say: "La regola d'oro: prima di fare 3-bet sai già cosa farai contro un 4-bet. Le mani di value forte vanno all-in, le mani medie forti (QQ, JJ, AK a volte) chiamano, i bluff foldano. Se una mano non ha un piano contro il 4-bet, forse non era una buona mano da 3-bet.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Contro 4-bet: <b>KK+</b> (e spesso AK) vanno all-in.",
            "<b>QQ, JJ, AK</b>: call o all-in in base all'avversario.",
            "I bluff da 3-bet (A5s, K9s) <b>foldano</b>.",
            "Decidi il piano <b>prima</b> di fare 3-bet."
          ] }
        }
      ],
      quiz: [
        {
          q: "UTG apre, CO fa 3-bet. Tu al BTN hai JJ. Cosa fai di solito?",
          options: ["Cold 4-bet", "Fold o call raro", "All-in"],
          correct: 1,
          explain: "Hai davanti due range forti. JJ contro QQ+, AK spesso è dominata: il cold 4-bet si fa con QQ+ e AK."
        },
        {
          q: "Hai fatto 3-bet con A5s e ricevi un 4-bet. Cosa fai?",
          options: ["Fold", "Call", "5-bet all-in sempre"],
          correct: 0,
          explain: "A5s era il tuo bluff: contro un 4-bet il piano è foldare."
        },
        {
          q: "Devi chiamare 13 per un piatto finale di 49. Quanta equity ti serve?",
          options: ["Circa 13%", "Circa 27%", "Circa 50%"],
          correct: 1,
          explain: "13 ÷ 49 = circa 26,5%. È la quota minima per chiamare, senza considerare le street successive."
        },
        {
          q: "Con KK contro un 4-bet a 100bb di solito:",
          examples: { title: "La mano", items: [{ cards: ["Kh", "Kc"], name: "KK", text: "Seconda mano migliore preflop." }] },
          options: ["Folda", "Va all-in", "Chiama e folda al flop"],
          correct: 1,
          explain: "KK domina quasi tutto il range di 4-bet. Mettere tutto è la scelta più redditizia."
        }
      ]
    },

    /* ===================== 51 · C-BET NEI 4BP ===================== */
    51: {
      steps: [
        {
          say: "Nei piatti <b>4-bet</b> lo SPR è circa 1,5-2. Questo cambia tutto: una puntata piccola al flop basta a preparare l'all-in al turn. Per questo chi ha fatto 4-bet punta <b>spesso</b> e con size <b>piccole</b>, intorno a 1/4 del piatto.",
          board: { title: "Perché piccolo", rules: [
            "Piatto circa 45, stack circa 77: SPR circa <b>1,7</b>.",
            "Puntata da <b>10</b> (circa 1/4): resta un all-in da circa 67 su un piatto di 65.",
            "La puntata piccola fa pagare le mani deboli e ti tiene pronto al jam.",
            "Puntare grande non serve: il piatto è già gigante."
          ] }
        },
        {
          say: "Esempio. Hai fatto 4-bet dal BTN e il SB ha chiamato. Flop <b>K♥ 7♠ 2♦</b>. Con AA punti 10 e se il SB va all-in chiami subito. Con AK fai lo stesso: top pair top kicker è una mano da stack-off con SPR così basso. Anche AQ senza coppia punta piccolo: ha due overcard e fa foldare le coppie basse.",
          table: hu("BTN", ["Ah", "Ac"], "SB", ["Kh", "7s", "2d"], 45, "BTN", ["Check", "Punta 10", "All-in 77"], null, 77),
          examples: { title: "4BP su K♥ 7♠ 2♦", items: [
            { cards: ["Ah", "Ac"], name: "AA", tag: "Punta 1/4", tagColor: VAL, board: ["Kh", "7s", "2d"], text: "Punti piccolo e sei pronto a mettere tutto." },
            { cards: ["As", "Qd"], name: "AQ", tag: "Punta 1/4", tagColor: BLUFF, board: ["Kh", "7s", "2d"], text: "Due overcard al 7: la puntata piccola fa foldare coppie come TT e 99." },
            { cards: ["Jd", "Jc"], name: "JJ", tag: "Check", tagColor: MID, board: ["Kh", "7s", "2d"], text: "Il K è brutto per te: un check per arrivare allo showdown è spesso meglio." }
          ] }
        },
        {
          say: "Quando non punti in un 4BP? Su board che aiutano il range di chi ha chiamato (per esempio 9-8-7 con due cuori), dove il chiamante ha più coppie medie e progetti. Lì fai più check e punti solo con le mani forti e con quelle che hanno tanta equity.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "4BP: C-bet <b>frequente</b>, size circa <b>1/4</b>.",
            "Top pair buona o overpair: <b>stack-off</b>.",
            "Overcard come AQ/AK: punta piccolo, hai ancora equity.",
            "Board bassi e collegati: <b>più check</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Nei 4BP la size di C-bet tipica è:",
          options: ["1/4 del piatto", "Piatto intero", "Overbet"],
          correct: 0,
          explain: "Con SPR circa 1,7 una puntata piccola basta a preparare l'all-in al turn."
        },
        {
          q: "4BP, flop K♥ 7♠ 2♦. Hai AK e il SB va all-in dopo la tua C-bet. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Ad", "Kc"], name: "AK", board: ["Kh", "7s", "2d"], text: "Top pair top kicker." }] },
          options: ["Fold", "Call", "Dipende"],
          correct: 1,
          explain: "Con SPR basso top pair top kicker è una mano da stack-off. Il suo range di jam contiene molte mani peggiori."
        },
        {
          q: "Su quale board fai più check in un 4BP?",
          options: ["A♠ K♦ 3♣", "9♥ 8♥ 7♣", "K♥ 7♠ 2♦"],
          correct: 1,
          explain: "Board basso e collegato con due cuori: aiuta di più il range di chi ha chiamato."
        },
        {
          q: "Perché nei 4BP non serve puntare grande?",
          options: ["Perché il piatto è già enorme rispetto agli stack", "Perché non conviene mai puntare", "Perché l'avversario folda sempre"],
          correct: 0,
          explain: "Lo SPR è basso: anche una puntata piccola ti porta all-in in una o due street."
        }
      ]
    },

    /* ===================== 52 · STAB CONTRO CHI HA FATTO 3-BET ===================== */
    52: {
      steps: [
        {
          say: "Uno <b>stab</b> è una puntata che fai quando l'avversario, che avrebbe dovuto puntare, ti mostra debolezza con un check. Il caso tipico: hai aperto dal BTN, il SB ha fatto 3-bet e tu hai chiamato in posizione. Al flop il SB fa check. Il suo range di check è più debole, perché con le mani forti avrebbe puntato spesso.",
          board: { title: "Quando attaccare il check", rules: [
            "Il 3-bettor fa C-bet spesso: quando fa check, il suo range è <b>più debole</b>.",
            "Board <b>bassi e collegati</b> (8-7-5, 6-5-4): aiutano chi ha chiamato.",
            "Size: <b>1/3 - 1/2</b> del piatto.",
            "Punta con mani di value, progetti e mani che non vogliono vedere una carta gratis."
          ] }
        },
        {
          say: "Esempio. 3BP, SB contro BTN, flop <b>7♦ 6♣ 2♥</b>. Il SB fa check. Tu al BTN hai 9♠8♠: progetto di scala aperto. Puntare è ottimo: puoi far foldare AK e AQ, che hanno ancora equity contro di te, e se ti chiamano hai 8 out. Con A♥T♣ invece hai solo asso alto: meglio fare check e vedere il turn gratis.",
          table: hu("BTN", ["9s", "8s"], "SB", ["7d", "6c", "2h"], 22, "BTN", ["Check", "Punta 8"]),
          examples: { title: "3BP, il SB fa check su 7♦ 6♣ 2♥", items: [
            { cards: ["9s", "8s"], name: "98s", tag: "Stab", tagColor: BLUFF, board: ["7d", "6c", "2h"], text: "Progetto aperto: fold equity contro AK/AQ ed equity se chiamato." },
            { cards: ["7s", "7c"], name: "77", tag: "Stab per value", tagColor: VAL, board: ["7d", "6c", "2h"], text: "Set: punta e fai pagare le overpair che hanno fatto check." },
            { cards: ["Ah", "Tc"], name: "ATo", tag: "Check", tagColor: MID, board: ["7d", "6c", "2h"], text: "Asso alto con poco: meglio vedere il turn gratis." }
          ] }
        },
        {
          say: "Attenzione: su board come <b>A-K-x</b> il check del 3-bettor non è debole come sembra. Il suo range lì è fortissimo, e a volte fa check con AA o AK proprio per indurti a puntare. Su questi board fai stab con meno frequenza e solo con mani che vogliono davvero mettere soldi.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Check del 3-bettor su board <b>bassi</b>: attacca spesso.",
            "Su board <b>A-K alti</b>: stab meno, il suo check è protetto.",
            "Mani migliori per lo stab: <b>progetti</b> e value medio-forte.",
            "Size <b>1/3 - 1/2</b>: piccolo, ma abbastanza per fare danni."
          ] }
        }
      ],
      quiz: [
        {
          q: "Su quale board lo stab contro il check del 3-bettor funziona meglio?",
          options: ["A♠ K♦ 4♣", "7♦ 6♣ 2♥", "A♥ A♦ K♣"],
          correct: 1,
          explain: "I board bassi e collegati aiutano chi ha chiamato, e il check del 3-bettor lì è spesso debole."
        },
        {
          q: "3BP, il SB fa check su 7♦ 6♣ 2♥. Tu hai 98s. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["9s", "8s"], name: "98s", board: ["7d", "6c", "2h"], text: "Progetto di scala aperto." }] },
          options: ["Check", "Punta 1/3 - 1/2", "All-in"],
          correct: 1,
          explain: "Hai fold equity contro le overcard e tanta equity se ti chiamano: perfetto per lo stab."
        },
        {
          q: "Quale size usi di solito per lo stab?",
          options: ["1/3 - 1/2 del piatto", "Overbet 2x", "Il minimo possibile"],
          correct: 0,
          explain: "Una size media fa foldare le mani deboli senza rischiare troppo."
        },
        {
          q: "Perché su A♠ K♦ 4♣ fai meno stab dopo il check del 3-bettor?",
          options: ["Perché il suo range lì è fortissimo anche nel check", "Perché non si punta mai su board alti", "Perché sei fuori posizione"],
          correct: 0,
          explain: "Su board alti il 3-bettor ha tanti AA, KK, AK e può fare check anche con quelli."
        }
      ]
    },

    /* ===================== 53 · CHECK-RAISE AL TURN ===================== */
    53: {
      steps: [
        {
          say: "Il <b>check-raise al turn</b> è uno dei colpi più forti del poker. Di solito arriva dopo un check-call al flop: chiami, arriva una carta buona per il tuo range, l'avversario punta e tu rilanci. Il piatto è già grande, quindi il rilancio mette molta pressione.",
          board: { title: "Quando funziona", rules: [
            "La carta del turn <b>aiuta il tuo range</b> più di quello avversario.",
            "Value: <b>scale, set, doppie coppie</b>.",
            "Bluff: <b>progetti forti</b> (colore + scala, nut flush draw).",
            "Rapporto circa <b>2 value : 1 bluff</b>, perché i bluff hanno ancora equity."
          ] }
        },
        {
          say: "Esempio. BB contro BTN, flop <b>T♠ 8♠ 4♦</b>: hai fatto check-call. Turn <b>7♣</b>. Questa carta completa J9 e 96, mani che il BB difende spesso, mentre il BTN ne ha meno. Il BTN punta 2/3. Con J♥9♥ hai la scala massima: check-raise per value. Con A♠5♠ hai nut flush draw più gutshot al 6: ottimo bluff con tanta equity.",
          table: hu("BB", ["Jh", "9h"], "BTN", ["Ts", "8s", "4d", "7c"], 14, "BB", ["Fold", "Call 9", "Rilancia 30"]),
          examples: { title: "BB su T♠ 8♠ 4♦ 7♣ contro puntata del BTN", items: [
            { cards: ["Jh", "9h"], name: "J9", tag: "Check-raise value", tagColor: VAL, board: ["Ts", "8s", "4d", "7c"], text: "Scala massima: rilancia per costruire il piatto." },
            { cards: ["As", "5s"], name: "A5s", tag: "Check-raise bluff", tagColor: BLUFF, board: ["Ts", "8s", "4d", "7c"], text: "Nut flush draw + gutshot al 6: anche se chiamato hai circa 15 out." },
            { cards: ["Th", "9c"], name: "T9", tag: "Call", tagColor: CALL, board: ["Ts", "8s", "4d", "7c"], text: "Top pair con progetto: troppo buona per foldare, non abbastanza per rilanciare." }
          ] }
        },
        {
          say: "Il check-raise al turn non si fa su ogni carta. Se il turn aiuta il BTN (per esempio un A o un K), il suo range migliora e il tuo rilancio diventa meno credibile. Scegli le carte che cambiano davvero l'equilibrio a tuo favore, e tieni i bluff solo con mani che possono ancora migliorare.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Turn che <b>completa i tuoi progetti</b>: momento giusto per il check-raise.",
            "Turn A o K contro il BTN: <b>meno</b> check-raise.",
            "Bluff con <b>equity</b>, non con aria pura.",
            "Size circa <b>3 volte</b> la puntata avversaria."
          ] }
        }
      ],
      quiz: [
        {
          q: "Quale carta del turn è buona per il check-raise del BB dopo T♠ 8♠ 4♦?",
          options: ["A♥", "7♣", "K♦"],
          correct: 1,
          explain: "Il 7 completa J9 e 96, mani che il BB difende spesso. A e K aiutano di più il BTN."
        },
        {
          q: "Quali bluff scegli per il check-raise al turn?",
          options: ["Mani senza equity", "Progetti forti come nut flush draw + gutshot", "Coppie medie"],
          correct: 1,
          explain: "Al turn i bluff migliori hanno ancora tante out: se ti chiamano puoi comunque vincere."
        },
        {
          q: "Hai T9 su T♠ 8♠ 4♦ 7♣ e il BTN punta. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Th", "9c"], name: "T9", board: ["Ts", "8s", "4d", "7c"], text: "Top pair + progetto di scala." }] },
          options: ["Fold", "Call", "All-in"],
          correct: 1,
          explain: "È una mano forte ma non tra le migliori: chiamare tiene dentro i bluff avversari e ti protegge dalle sue mani forti."
        },
        {
          q: "Il rapporto value/bluff nel check-raise al turn è circa:",
          options: ["2 a 1", "1 a 5", "Solo value"],
          correct: 0,
          explain: "Al turn i bluff hanno ancora equity, quindi puoi usarne di più rispetto al river."
        }
      ]
    },

    /* ===================== 54 · PROBE E DELAYED C-BET NEI 3BP ===================== */
    54: {
      steps: [
        {
          say: "Nei piatti 3-bet ci sono due puntate ritardate. La <b>delayed C-bet</b>: chi ha fatto 3-bet fa check al flop e punta al turn. Il <b>probe</b>: chi ha chiamato, fuori posizione, punta al turn dopo che il 3-bettor ha fatto check dietro al flop. Lo SPR è circa 4,5, quindi ogni puntata pesa tanto.",
          board: { title: "Le due puntate", rules: [
            "<b>Delayed C-bet</b>: il 3-bettor fa check al flop, punta al turn.",
            "<b>Probe</b>: il chiamante OOP punta al turn dopo il check dietro.",
            "Il check dietro del 3-bettor <b>indebolisce</b> il suo range.",
            "La carta del turn decide chi dei due ha il vantaggio."
          ] }
        },
        {
          say: "Scenario: il CO apre, il BTN fa 3-bet e il CO chiama. Flop <b>J♠ 8♦ 6♠</b>: il CO fa check, il BTN fa check dietro. Turn <b>5♣</b>: questa carta aiuta il CO, che ha più 97, 74s, 55 e coppie medie. Il CO con 9♥7♥ ha scala: probe per value.",
          table: hu("CO", ["9h", "7h"], "BTN", ["Js", "8d", "6s", "5c"], 21, "CO", ["Check", "Punta 10"]),
          examples: { title: "Turn 5♣: probe del CO", items: [
            { cards: ["9h", "7h"], name: "97s", tag: "Probe value", tagColor: VAL, board: ["Js", "8d", "6s", "5c"], text: "Scala: punta, il BTN ha tante overpair che non sono andate in C-bet." },
            { cards: ["Ts", "9s"], name: "T9s", tag: "Probe bluff", tagColor: BLUFF, board: ["Js", "8d", "6s", "5c"], text: "Progetto di colore + scala: tanta equity, ottimo semi-bluff." }
          ] }
        },
        {
          say: "Ora cambia il turn: arriva <b>A♥</b>. Questa carta aiuta il BTN, che ha AA, AK, AQ nel range di 3-bet. Se il CO fa check, il BTN con A♦K♣ fa una <b>delayed C-bet</b> per value. In generale: le carte alte aiutano chi ha fatto 3-bet, le carte basse e collegate aiutano chi ha chiamato.",
          mood: "wow",
          table: hu("BTN", ["Ad", "Kc"], "CO", ["Js", "8d", "6s", "Ah"], 21, "BTN", ["Check", "Punta 10"]),
          board: { title: "Regole rapide", rules: [
            "Turn <b>basso e collegato</b>: probe del chiamante.",
            "Turn <b>alto</b> (A, K): delayed C-bet del 3-bettor.",
            "Size tipica: <b>1/2 - 2/3</b> del piatto.",
            "Con SPR 4,5 pianifica già il river prima di puntare."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è un probe?",
          options: ["La puntata del chiamante OOP al turn dopo il check dietro al flop", "Una C-bet al flop", "Un rilancio al river"],
          correct: 0,
          explain: "Il probe è la puntata del chiamante quando il rilanciante preflop ha rinunciato a puntare al flop."
        },
        {
          q: "3BP, flop J♠ 8♦ 6♠ check/check. Quale turn aiuta il chiamante?",
          options: ["A♥", "5♣", "K♦"],
          correct: 1,
          explain: "Il 5 completa 97 e 74s, mani che il chiamante ha più spesso del 3-bettor."
        },
        {
          q: "Turn A♥ dopo check/check al flop. Il CO fa check. Il BTN con AK cosa fa?",
          examples: { title: "La mano", items: [{ cards: ["Ad", "Kc"], name: "AK", board: ["Js", "8d", "6s", "Ah"], text: "Top pair top kicker al turn." }] },
          options: ["Check dietro", "Delayed C-bet", "Fold"],
          correct: 1,
          explain: "L'asso aiuta il range di 3-bet: con top pair top kicker punti per value."
        },
        {
          q: "Le carte alte al turn in un 3BP aiutano di solito:",
          options: ["Chi ha fatto 3-bet", "Chi ha chiamato", "Nessuno"],
          correct: 0,
          explain: "Il range di 3-bet contiene più AA, KK, AK, AQ: le carte alte sono sue."
        }
      ]
    },

    /* ===================== 55 · BLOCK BET DA OOP ===================== */
    55: {
      steps: [
        {
          say: "Una <b>block bet</b> è una puntata piccola (circa 20-30% del piatto) che fai fuori posizione con una mano media. L'obiettivo non è far foldare né costruire il piatto: è <b>decidere tu il prezzo</b>. Se fai check, l'avversario in posizione può puntare grande e metterti in difficoltà.",
          board: { title: "A cosa serve", rules: [
            "Fai pagare poco per arrivare allo showdown.",
            "Prendi value sottile dalle mani peggiori che chiamano.",
            "Eviti che l'avversario punti grande contro di te.",
            "Size: <b>20-30%</b> del piatto, di solito al turn o al river."
          ] }
        },
        {
          say: "Esempio. BB contro BTN, board al river <b>K♦ 9♣ 5♥ 3♠ 2♦</b>. Hai chiamato fino al river con 9♥8♥: seconda coppia. Se fai check, il BTN può puntare 3/4 e non sapresti cosa fare. Con una block bet di 1/4 paghi poco, prendi value da 9x con kicker peggiore e da coppie come 77 e 66, e spesso il BTN si limita a chiamare.",
          table: hu("BB", ["9h", "8h"], "BTN", ["Kd", "9c", "5h", "3s", "2d"], 20, "BB", ["Check", "Punta 5", "Punta 15"]),
          examples: { title: "River K♦ 9♣ 5♥ 3♠ 2♦", items: [
            { cards: ["9h", "8h"], name: "98s", tag: "Block bet 1/4", tagColor: MID, board: ["Kd", "9c", "5h", "3s", "2d"], text: "Seconda coppia: punti poco e controlli il prezzo." },
            { cards: ["Kc", "Jc"], name: "KJ", tag: "Value 2/3", tagColor: VAL, board: ["Kd", "9c", "5h", "3s", "2d"], text: "Top pair buona: qui vuoi una puntata vera, non una block bet." }
          ] }
        },
        {
          say: "Attenzione ai rischi. Contro giocatori <b>aggressivi</b> che rilanciano spesso, la block bet ti espone a rilanci-bluff e perdi il controllo. Contro giocatori <b>passivi</b> funziona benissimo. E non usarla solo con le mani medie: se la tua block bet contiene sempre e solo mani medie, l'avversario lo capisce e rilancia.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Mano media OOP: block bet <b>20-30%</b>.",
            "Contro avversari <b>passivi</b>: ottima.",
            "Contro avversari che <b>rilanciano molto</b>: meglio check-call.",
            "Mischia qualche mano forte nella block bet per non diventare prevedibile."
          ] }
        }
      ],
      quiz: [
        {
          q: "Lo scopo principale della block bet è:",
          options: ["Far foldare le mani migliori", "Controllare il prezzo dello showdown", "Costruire un piatto enorme"],
          correct: 1,
          explain: "Con una mano media OOP punti poco per evitare che l'avversario punti grande."
        },
        {
          q: "Quale size è tipica per una block bet?",
          options: ["20-30% del piatto", "75% del piatto", "Overbet"],
          correct: 0,
          explain: "Una puntata piccola: abbastanza per prendere il controllo, poco per rischiare tanto."
        },
        {
          q: "Contro chi la block bet è più rischiosa?",
          options: ["Contro chi rilancia spesso", "Contro chi chiama tutto", "Contro chi folda tanto"],
          correct: 0,
          explain: "Un avversario aggressivo può rilanciare in bluff e la tua mano media resta senza risposta."
        },
        {
          q: "River K♦ 9♣ 5♥ 3♠ 2♦, sei BB con KJ. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Kc", "Jc"], name: "KJ", board: ["Kd", "9c", "5h", "3s", "2d"], text: "Top pair buon kicker." }] },
          options: ["Block bet 1/4", "Puntata di value più grande", "Check-fold"],
          correct: 1,
          explain: "Top pair buona merita una puntata vera: ti pagano tante mani peggiori."
        }
      ]
    },

    /* ===================== 56 · PROTEZIONE DEL RANGE DI CHECK ===================== */
    56: {
      steps: [
        {
          say: "Se fai check solo con le mani deboli e punti con tutte quelle forti, l'avversario se ne accorge: quando fai check punta sempre, perché sa che non puoi difenderti. <b>Proteggere il range di check</b> significa mettere qualche mano forte anche nel check, così il tuo check non è più un segnale di debolezza.",
          board: { title: "L'idea", rules: [
            "Check solo con mani deboli = l'avversario <b>punta sempre</b>.",
            "Qualche mano forte nel check lo costringe a essere <b>prudente</b>.",
            "Le mani forti nel check possono fare <b>check-raise</b> o <b>check-call</b>.",
            "Serve soprattutto <b>fuori posizione</b>."
          ] }
        },
        {
          say: "Esempio. 3BP, SB contro BTN, flop <b>7♥ 6♥ 5♦</b>. Il board aiuta il BTN, quindi il SB fa check spesso. Se fa check solo con AK e AQ senza niente, il BTN punta sempre. Ma se nel check ci sono anche overpair come A♣A♦ e qualche set come 7♠7♣, la puntata del BTN può incontrare un check-raise doloroso.",
          table: hu("SB", ["Ac", "Ad"], "BTN", ["7h", "6h", "5d"], 22, "SB", ["Check", "Punta 7"]),
          examples: { title: "Mani forti nel check del SB su 7♥ 6♥ 5♦", items: [
            { cards: ["Ac", "Ad"], name: "AA", tag: "Check", tagColor: MID, board: ["7h", "6h", "5d"], text: "Overpair su board pericoloso: il check protegge il range e controlla il piatto." },
            { cards: ["7s", "7c"], name: "77", tag: "Check-raise", tagColor: VAL, board: ["7h", "6h", "5d"], text: "Set: fai check e rilancia quando il BTN punta." },
            { cards: ["Ah", "Kd"], name: "AK con A♥", tag: "Check", tagColor: FOLDC, board: ["7h", "6h", "5d"], text: "Niente coppia, ma progetto di colore backdoor: check e decidi dopo." }
          ] }
        },
        {
          say: "Lo stesso vale su board secchi dove hai un vantaggio enorme: con UTG su <b>J♥ 7♣ 2♦</b> a volte fai check con J♠J♦ o AJ. L'avversario non ha quasi niente, e puntando subito lo faresti solo foldare. Facendo check gli lasci bluffare o migliorare una mano che poi ti paga.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Board che aiutano l'avversario: metti <b>overpair e set</b> nel check.",
            "Board secchi dove domini: a volte <b>slowplay</b> le mani fortissime.",
            "Non serve farlo sempre: basta una <b>parte</b> delle mani forti.",
            "Contro avversari passivi che non bluffano, proteggi meno e punta per value."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cosa succede se fai check solo con mani deboli?",
          options: ["L'avversario punta sempre e ti sfrutta", "Niente, è corretto", "L'avversario folda di più"],
          correct: 0,
          explain: "Un check sempre debole è un invito a puntare: l'avversario vince il piatto con qualsiasi cosa."
        },
        {
          q: "3BP su 7♥ 6♥ 5♦. Il SB con 77 cosa fa spesso?",
          examples: { title: "La mano", items: [{ cards: ["7s", "7c"], name: "77", board: ["7h", "6h", "5d"], text: "Set di 7." }] },
          options: ["Check con l'idea di rilanciare", "Fold", "Check-fold"],
          correct: 0,
          explain: "Il set nel check protegge il range e prepara un check-raise contro la puntata del BTN."
        },
        {
          q: "Proteggere il check serve soprattutto:",
          options: ["In posizione", "Fuori posizione", "Solo preflop"],
          correct: 1,
          explain: "Fuori posizione agisci per primo: il tuo check è visibile e l'avversario può sfruttarlo."
        },
        {
          q: "Contro un avversario passivo che non bluffa mai, conviene:",
          options: ["Proteggere molto il check", "Puntare per value le mani forti", "Fare sempre check"],
          correct: 1,
          explain: "Se non punta quando fai check, lo slowplay non ti porta soldi: punta tu per value."
        }
      ]
    },

    /* ===================== 57 · CALL PRECISI SU BOARD SPECIFICI ===================== */
    57: {
      steps: [
        {
          say: "Esercizio 1. Sei BB contro il BTN in un SRP. Flop <b>A♥ 8♦ 3♣</b>, il BTN punta 1/3. Contro una puntata di 1/3 la tua difesa minima (MDF) è il 75%: devi continuare con tante mani. Chiama con ogni Ax, 8x, 3x, gutshot e mani con backdoor.",
          table: hu("BB", ["5s", "4s"], "BTN", ["Ah", "8d", "3c"], 5.5, "BB", ["Fold", "Call 2", "Rilancia 7"]),
          examples: { title: "BB contro 1/3 su A♥ 8♦ 3♣", items: [
            { cards: ["5s", "4s"], name: "54s", tag: "Call", tagColor: CALL, board: ["Ah", "8d", "3c"], text: "Gutshot al 2 per la scala A-5: equity sufficiente per il prezzo." },
            { cards: ["Td", "9d"], name: "T9s", tag: "Call", tagColor: CALL, board: ["Ah", "8d", "3c"], text: "Backdoor di colore e di scala: contro 1/3 continui." },
            { cards: ["Kc", "Jd"], name: "KJo", tag: "Fold", tagColor: FOLDC, board: ["Ah", "8d", "3c"], text: "Due overcard all'8 ma sotto l'asso e niente backdoor: tra le mani peggiori." }
          ] }
        },
        {
          say: "Esercizio 2. Flop <b>K♥ Q♥ 7♣</b>, il BTN punta 3/4. Contro una puntata grande la MDF scende al 57%: chiami meno. Continua con Kx, Qx, progetti di colore e di scala. Folda le piccole coppie senza progetti.",
          table: hu("BB", ["Jc", "Tc"], "BTN", ["Kh", "Qh", "7c"], 5.5, "BB", ["Fold", "Call 4", "Rilancia 13"]),
          examples: { title: "BB contro 3/4 su K♥ Q♥ 7♣", items: [
            { cards: ["Jc", "Tc"], name: "JT", tag: "Call", tagColor: CALL, board: ["Kh", "Qh", "7c"], text: "Progetto di scala aperto (A o 9): 8 out." },
            { cards: ["Ah", "4h"], name: "A4 di cuori", tag: "Call o rilancio", tagColor: BLUFF, board: ["Kh", "Qh", "7c"], text: "Nut flush draw: continui sempre, a volte anche con check-raise." },
            { cards: ["6s", "6d"], name: "66", tag: "Fold", tagColor: FOLDC, board: ["Kh", "Qh", "7c"], text: "Coppia sotto due carte alte, senza progetti: contro 3/4 non regge." }
          ] }
        },
        {
          say: "Esercizio 3, al river. Board <b>9♦ 7♣ 4♠ K♥ 2♦</b>, il BTN punta il piatto. Ti serve il 33% di equity. Chiama con le mani che <b>battono i bluff</b> e che <b>non bloccano i bluff</b> avversari. A♣9♣ non blocca i suoi progetti mancati (T8, 86, 65): buon call. 9♥8♥ invece blocca T8 e 86, cioè proprio i suoi bluff, e folda più spesso.",
          mood: "wow",
          table: hu("BB", ["Ac", "9c"], "BTN", ["9d", "7c", "4s", "Kh", "2d"], 20, "BB", ["Fold", "Call 20"]),
          board: { title: "Regole dell'esercizio", rules: [
            "Size piccola = <b>MDF alta</b>: chiami tante mani.",
            "Size grande = <b>MDF bassa</b>: chiami solo le mani migliori.",
            "Progetti e backdoor contano al flop.",
            "Al river: scegli i bluff catcher che <b>non bloccano i bluff</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Contro una puntata di 1/3 la MDF è circa:",
          options: ["50%", "75%", "90%"],
          correct: 1,
          explain: "MDF = piatto ÷ (piatto + puntata) = 1 ÷ 1,33 = circa 75%."
        },
        {
          q: "BB contro 3/4 su K♥ Q♥ 7♣. Hai 66. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["6s", "6d"], name: "66", board: ["Kh", "Qh", "7c"], text: "Coppia sotto il board." }] },
          options: ["Call", "Fold", "Rilancia"],
          correct: 1,
          explain: "Contro una size grande chiami meno: 66 senza progetti su un board alto è tra le mani da foldare."
        },
        {
          q: "BB contro 1/3 su A♥ 8♦ 3♣. Hai 54s. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["5s", "4s"], name: "54s", board: ["Ah", "8d", "3c"], text: "Gutshot al 2." }] },
          options: ["Call", "Fold", "All-in"],
          correct: 0,
          explain: "Il prezzo è basso e hai un gutshot per la scala: continui."
        },
        {
          q: "Al river, quale bluff catcher è migliore?",
          options: ["Quello che blocca i bluff avversari", "Quello che non blocca i bluff avversari", "Non conta"],
          correct: 1,
          explain: "Se non blocchi i suoi bluff, è più probabile che stia bluffando quando punta."
        }
      ]
    },

    /* ===================== 58 · CONSIDERA IL TUO RANGE E VALUTA IL CALL ===================== */
    58: {
      steps: [
        {
          say: "Esercizio. Invece di chiederti 'la mia mano è buona?', chiediti '<b>dove sta la mia mano nel mio range?</b>'. Se l'avversario punta 1/2 al river, devi difendere circa il 67% del range con cui sei arrivato lì. Metti in fila le tue mani dalla migliore alla peggiore e chiama con quelle nella parte alta.",
          board: { title: "Il metodo", rules: [
            "1. Elenca le mani con cui arrivi al river in questo modo.",
            "2. Ordinale dalla più forte alla più debole.",
            "3. Calcola la MDF in base alla size avversaria.",
            "4. Chiama con la parte alta, folda la parte bassa."
          ] }
        },
        {
          say: "Esempio (1). BB contro BTN: hai fatto check-call al flop e al turn. River <b>K♠ 8♦ 5♣ 3♥ 2♠</b>, il BTN punta 1/2. Il tuo range: KQ, KJ, KT, K9 (circa il 35%), 8x come 98 e 87 (circa il 30%), 5x (circa il 15%), progetti mancati (circa il 20%). Difendi il 67%: chiami con tutti i Kx e con gli 8x, folda 5x e progetti mancati.",
          table: hu("BB", ["9c", "8c"], "BTN", ["Ks", "8d", "5c", "3h", "2s"], 18, "BB", ["Fold", "Call 9"]),
          examples: { title: "Il tuo range al river", items: [
            { cards: ["Kh", "Td"], name: "KT", tag: "Call", tagColor: CALL, board: ["Ks", "8d", "5c", "3h", "2s"], text: "Top pair: parte alta del range." },
            { cards: ["9c", "8c"], name: "98", tag: "Call", tagColor: CALL, board: ["Ks", "8d", "5c", "3h", "2s"], text: "Seconda coppia: dentro il 67% migliore." },
            { cards: ["6h", "5h"], name: "65", tag: "Fold", tagColor: FOLDC, board: ["Ks", "8d", "5c", "3h", "2s"], text: "Terza coppia: parte bassa del range." }
          ] }
        },
        {
          say: "Esempio (2). Stesso river, ma il BTN fa <b>overbet</b> di 1,5 volte il piatto. La MDF scende al 40%: chiami solo con i Kx migliori e folda tutti gli 8x. La stessa mano, 98, passa da call a fold solo perché la size è cambiata. Questo è il ragionamento sul range.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Pensa alla <b>posizione della mano nel range</b>, non alla mano da sola.",
            "Size 1/2: difendi circa il <b>67%</b>.",
            "Size piatto: difendi circa il <b>50%</b>.",
            "Overbet 1,5x: difendi circa il <b>40%</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Contro una puntata di 1/2 piatto, quanta parte del range difendi?",
          options: ["Circa 33%", "Circa 67%", "Circa 90%"],
          correct: 1,
          explain: "MDF = 1 ÷ 1,5 = circa 67%."
        },
        {
          q: "River K♠ 8♦ 5♣ 3♥ 2♠, il BTN punta 1/2. Hai 98. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["9c", "8c"], name: "98", board: ["Ks", "8d", "5c", "3h", "2s"], text: "Seconda coppia." }] },
          options: ["Call", "Fold", "Rilancia"],
          correct: 0,
          explain: "Con i Kx e gli 8x arrivi al 65% circa del range: 98 sta nella parte che difendi."
        },
        {
          q: "Stesso spot, ma il BTN fa overbet 1,5x. Con 98 cosa fai di solito?",
          options: ["Call", "Fold", "All-in"],
          correct: 1,
          explain: "La MDF scende al 40%: difendi solo i Kx migliori, gli 8x foldano."
        },
        {
          q: "Il primo passo del metodo è:",
          options: ["Guardare solo la tua mano", "Elencare le mani con cui arrivi al river", "Chiamare sempre"],
          correct: 1,
          explain: "Senza sapere quali mani hai in quello spot, non puoi capire dove si trova la tua."
        }
      ]
    },

    /* ===================== 59 · COVERAGE ===================== */
    59: {
      steps: [
        {
          say: "La <b>coverage</b> è avere mani in ogni parte del tuo range per ogni board e per ogni carta che arriva. Se il tuo range ha solo carte alte, sui board bassi sei scoperto e l'avversario può attaccarti. Se hai anche qualche mano bassa, puoi difenderti e rilanciare su qualsiasi struttura.",
          board: { title: "Cosa significa", rules: [
            "Avere mani forti su <b>ogni tipo di board</b>.",
            "Avere mani che migliorano su <b>ogni carta del turn e del river</b>.",
            "Un range senza coverage diventa <b>prevedibile</b>.",
            "Suited connectors e piccole coppie danno coverage sui board bassi."
          ] }
        },
        {
          say: "Esempio. UTG apre un range stretto: poche mani basse. Su <b>6♦ 5♣ 4♥</b> UTG ha soprattutto overpair e AK, e quasi nessuna scala o set. Il BTN, che ha chiamato con 76s, 87s, 66, 55, ha più mani fortissime. Per questo UTG su questo board deve fare check spesso, e il BTN può attaccare.",
          table: hu("BTN", ["8h", "7h"], "UTG", ["6d", "5c", "4h"], 6.5, "UTG", ["Check", "Punta 2"]),
          examples: { title: "Chi ha coverage su 6♦ 5♣ 4♥", items: [
            { cards: ["8h", "7h"], name: "87s (BTN)", tag: "Scala", tagColor: VAL, board: ["6d", "5c", "4h"], text: "Il BTN ha scale chiuse; UTG quasi mai." },
            { cards: ["Kd", "Kc"], name: "KK (UTG)", tag: "Overpair", tagColor: MID, board: ["6d", "5c", "4h"], text: "Mano buona, ma non tra le migliori su questo board." }
          ] }
        },
        {
          say: "La coverage conta anche nelle street dopo. Se al flop fai check con tutte le mani medie e punti con tutte le forti, quando arriva una brutta carta al turn il tuo range di check non ha mani forti. Tieni qualche mano che migliora su ogni carta in ogni linea, così nessun turn ti lascia scoperto.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Difendi qualche <b>mano bassa</b> per non essere scoperto sui board bassi.",
            "In ogni linea (punta/check) tieni mani <b>forti e progetti</b>.",
            "Chi ha più coverage su un board può essere <b>più aggressivo</b>.",
            "Coverage non vuol dire giocare tutto: bastano alcune combinazioni."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cos'è la coverage?",
          options: ["Avere mani in ogni parte del range per ogni board", "Coprire lo stack avversario", "Puntare sempre"],
          correct: 0,
          explain: "Un range con coverage ha mani forti e progetti su qualsiasi struttura di board."
        },
        {
          q: "UTG contro BTN su 6♦ 5♣ 4♥. Chi ha più coverage di mani fortissime?",
          options: ["UTG", "Il BTN", "Uguale"],
          correct: 1,
          explain: "Il BTN chiama con suited connectors e piccole coppie: ha più scale e set."
        },
        {
          q: "Quali mani danno coverage sui board bassi?",
          options: ["AK e AQ", "Suited connectors e piccole coppie", "Solo AA"],
          correct: 1,
          explain: "Le mani basse fanno scale, set e doppie coppie proprio sui board bassi."
        },
        {
          q: "Se il tuo range di check non ha mani forti, cosa succede al turn?",
          options: ["L'avversario può attaccarti senza rischi", "Niente", "Vinci sempre"],
          correct: 0,
          explain: "Senza mani forti nel check, ogni puntata avversaria ti mette in difficoltà."
        }
      ]
    },

    /* ===================== 60 · STRATEGIA MULTIWAY ===================== */
    60: {
      steps: [
        {
          say: "Nei piatti <b>multiway</b> (tre o più giocatori) cambia tutto. Con più avversari è molto più probabile che qualcuno abbia una mano forte. Quindi: punti <b>meno spesso</b>, bluffi <b>molto meno</b> e servono mani più forti per prendere value.",
          board: { title: "Cosa cambia", rules: [
            "C-bet <b>meno frequenti</b>: qualcuno ha spesso colpito.",
            "Bluff <b>rari</b>: devi far foldare tutti.",
            "Top pair kicker debole diventa una mano <b>media</b>.",
            "I progetti verso le <b>nuts</b> valgono di più."
          ] }
        },
        {
          say: "Esempio. Il CO apre, il BTN e il BB chiamano. Flop <b>K♠ 9♠ 4♦</b>. Il BB fa check. Tu al CO: con K♦Q♦ punti per value, top pair buona. Con A♠5♠ (nut flush draw) puoi puntare, la tua equity è alta. Con A♥J♣ senza niente fai check: far foldare due giocatori è difficile.",
          table: hu("CO", ["Kd", "Qd"], "BB", ["Ks", "9s", "4d"], 8, "CO", ["Check", "Punta 3", "Punta 6"], { BTN: { stack: 97 } }),
          examples: { title: "Multiway su K♠ 9♠ 4♦", items: [
            { cards: ["Kd", "Qd"], name: "KQ", tag: "Punta", tagColor: VAL, board: ["Ks", "9s", "4d"], text: "Top pair buon kicker: value contro due avversari." },
            { cards: ["As", "5s"], name: "A5s", tag: "Punta", tagColor: BLUFF, board: ["Ks", "9s", "4d"], text: "Nut flush draw: tanta equity anche se chiamato." },
            { cards: ["Ah", "Jc"], name: "AJ", tag: "Check", tagColor: FOLDC, board: ["Ks", "9s", "4d"], text: "Niente in mano: in multiway il bluff rende poco." }
          ] }
        },
        {
          say: "Un errore comune è usare la MDF in multiway come in heads-up. Con due avversari, ciascuno deve difendere meno, perché anche l'altro difende. Quindi, se qualcuno punta in un piatto a tre, puoi foldare più spesso le mani marginali. Il 'qualcuno deve chiamare' non vale per te da solo.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Più avversari = <b>meno bluff</b>.",
            "Value con mani <b>più forti</b>.",
            "Progetti verso le <b>nuts</b>: buoni semi-bluff.",
            "La MDF si divide tra i giocatori: <b>folda di più</b> le mani marginali."
          ] }
        }
      ],
      quiz: [
        {
          q: "In un piatto multiway i bluff sono:",
          options: ["Più frequenti", "Meno frequenti", "Uguali"],
          correct: 1,
          explain: "Devi far foldare più giocatori, e qualcuno spesso ha una mano: i bluff rendono meno."
        },
        {
          q: "Multiway su K♠ 9♠ 4♦. Hai AJ senza progetti. Cosa fai di solito?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Jc"], name: "AJ", board: ["Ks", "9s", "4d"], text: "Asso alto, niente progetti." }] },
          options: ["Punta grande", "Check", "All-in"],
          correct: 1,
          explain: "Senza equity e con due avversari, il bluff ha poche possibilità."
        },
        {
          q: "In multiway, top pair con kicker debole diventa:",
          options: ["Una mano fortissima", "Una mano media", "Una mano da foldare sempre"],
          correct: 1,
          explain: "Con più giocatori è più probabile che qualcuno abbia una mano migliore."
        },
        {
          q: "Perché in multiway puoi foldare più spesso a una puntata?",
          options: ["Perché anche l'altro giocatore difende", "Perché non conta la MDF", "Perché il piatto è piccolo"],
          correct: 0,
          explain: "La difesa si divide tra i giocatori: tu da solo non devi difendere quanto in heads-up."
        }
      ]
    },

    /* ===================== 61 · STACK PROFONDI E STACK CORTI ===================== */
    61: {
      steps: [
        {
          say: "Tutto quello che hai studiato vale per 100bb. Ma con <b>40bb</b> o con <b>200bb</b> le scelte cambiano molto. Il motivo è lo SPR: con stack corti arrivi all-in presto, con stack profondi hai tanto spazio per giocare e servono mani più forti per mettere tutto.",
          board: { title: "Stack corti (circa 40bb)", rules: [
            "Meno mani speculative: piccole coppie e suited connectors perdono valore.",
            "3-bet spesso <b>all-in</b> o con piano di andare all-in.",
            "Top pair è quasi sempre una mano da <b>stack-off</b>.",
            "Le carte alte (AJ, KQ) guadagnano valore."
          ] }
        },
        {
          say: "Con <b>stack profondi</b> (200bb) succede il contrario. Le mani che possono fare scale, colori e set nascosti diventano preziose, perché quando colpiscono possono vincere uno stack enorme. Una coppia sola invece vale meno: non vuoi giocarti 200bb con top pair.",
          examples: { title: "Stessa mano, stack diversi", items: [
            { cards: ["5d", "5c"], name: "55 a 40bb", tag: "Valore basso", tagColor: FOLDC, text: "Non hai abbastanza soldi dietro per ripagare le volte che non fai set." },
            { cards: ["5d", "5c"], name: "55 a 200bb", tag: "Valore alto", tagColor: CALL, text: "Quando fai set puoi vincere tantissimo: il call per set mining diventa ottimo." },
            { cards: ["Ah", "Jd"], name: "AJo a 40bb", tag: "Buona", tagColor: VAL, text: "Coppie alte e top pair contano di più con stack corti." }
          ] }
        },
        {
          say: "Due regole pratiche. Per chiamare un rilancio con una piccola coppia sperando nel set, ti servono circa <b>15-20 volte</b> il costo del call negli stack effettivi. E con stack profondi fai 3-bet un po' più grande, perché giocherai molte street e vuoi ridurre lo SPR quando hai la posizione contro.",
          mood: "wow",
          board: { title: "Regole rapide", rules: [
            "Stack corti: <b>carte alte</b>, all-in più facili.",
            "Stack profondi: <b>mani speculative</b> e prudenza con una coppia.",
            "Set mining: servono <b>15-20 volte</b> il call negli stack.",
            "Stack profondi: 3-bet e 4-bet <b>più grandi</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Con 40bb, quali mani perdono valore?",
          options: ["AJ e KQ", "Piccole coppie e suited connectors", "AA e KK"],
          correct: 1,
          explain: "Senza soldi dietro, le mani speculative non riescono a ripagare le volte che non colpiscono."
        },
        {
          q: "Con 200bb, top pair è:",
          options: ["Sempre una mano da all-in", "Una mano da giocare con prudenza", "Una mano da foldare"],
          correct: 1,
          explain: "Con stack profondi chi mette tutto ha spesso mani più forti di una coppia sola."
        },
        {
          q: "Per fare set mining con 55, gli stack effettivi devono essere circa:",
          examples: { title: "La mano", items: [{ cards: ["5d", "5c"], name: "55", text: "Piccola coppia." }] },
          options: ["3-5 volte il call", "15-20 volte il call", "Non conta"],
          correct: 1,
          explain: "Fai set circa una volta su otto: ti serve vincere tanto quando succede."
        },
        {
          q: "Con stack profondi i 3-bet diventano:",
          options: ["Più piccoli", "Più grandi", "Uguali"],
          correct: 1,
          explain: "Con tanto spazio dietro vuoi ridurre lo SPR e punire chi chiama in posizione."
        }
      ]
    }
  });
})();
