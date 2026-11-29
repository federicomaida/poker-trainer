/* Livello 1 · Fondamenta: lezioni 2, 5, 6, 7, 8, 9, 10 (la 1, 3 e 4 sono in lessons.js) */
(function () {
  var VAL = "#e5383b", BLUFF = "#4cc9f0", CALL = "#22c55e", MID = "#f6d32d";
  var V = "#8e44ec", R = "#e5383b", O = "#f77f00", G = "#d4a900", VS = "#1f7a3a", VC = "#4fae2f", AZ = "#1b9fc7", GR = "#6b7280";
  var FOLD = { folded: true };

  Object.assign(window.LESSONS, {
    /* ===================== LEZIONE 2 · TIPI DI RANGE ===================== */
    2: {
      steps: [
        {
          say: "Da oggi smetti di pensare alla <b>singola mano</b> dell'avversario. Non sai mai cosa ha di preciso, ma puoi sapere <b>tutte le mani che può avere</b>. Questo insieme si chiama <b>range</b>, e i giocatori forti ragionano sempre così.",
          board: { title: "Che cos'è un range", rules: [
            "Il <b>range</b> è l'insieme di tutte le mani che un giocatore può avere in quel momento.",
            "Lo costruisci guardando le sue <b>azioni</b>: posizione, rilanci, call, check.",
            "Ogni azione <b>toglie</b> alcune mani dal range e ne lascia altre.",
            "Anche tu hai un range: l'avversario ragiona allo stesso modo su di te."
          ] }
        },
        {
          say: "Guarda come si stringe un range. UTG apre: all'inizio può avere molte mani forti e medie. Poi il flop arriva e lui fa check e chiama: le mani fortissime spesso le avrebbe puntate, quindi ora il suo range è cambiato.",
          examples: { title: "Ogni azione toglie mani", items: [
            { cards: ["As", "Ad"], name: "AA", tag: "Esce dal call", tagColor: GR, text: "Se l'avversario <b>chiama</b> un tuo 3-bet invece di rilanciare ancora, AA è quasi sempre fuori dal suo range: con AA avrebbe fatto 4-bet." },
            { cards: ["7c", "2d"], name: "72o", tag: "Esce dall'open", tagColor: GR, text: "Se UTG <b>apre</b>, non ha 72o: nessun giocatore sensato la apre da lì. Già dal primo rilancio puoi togliere tutte le mani grigie." }
          ] }
        },
        {
          say: "Il primo tipo è il range <b>lineare</b>. Contiene le mani migliori, dalla più forte in giù, <b>senza buchi</b>: se c'è una mano, ci sono anche tutte quelle più forti. È il range tipico di un <b>open</b> preflop.",
          matrix: { title: "Range lineare (open da UTG)", groups: [
            { hands: "77+, ATs+, KTs+, QTs+, JTs, AJo+, KQo", color: VAL, label: "Range lineare" }
          ] }
        },
        {
          say: "Il secondo tipo è il range <b>cappato</b> (dall'inglese <i>capped</i>, cioè \"con il tetto\"). Mancano le mani <b>più forti</b>, perché con quelle il giocatore avrebbe fatto un'azione più aggressiva. È il range tipico di chi <b>chiama</b>.",
          matrix: { title: "Range cappato (BB che chiama l'open del BTN, semplificato)", groups: [
            { hands: "99-22, ATs-A6s, AJo-ATo, KJs-K9s, KQo-KJo, QJs-Q9s, JTs-J9s, T9s, 98s, 87s, 76s, 65s", color: CALL, label: "Range di call" }
          ] }
        },
        {
          say: "Nota bene cosa manca nella matrice di prima: <b>AA, KK, QQ e AK</b>. Con quelle mani il BB fa quasi sempre 3-bet. Quindi, quando il BB si limita a chiamare, sai che le mani top sono molto rare nel suo range. È un'informazione che userai per puntare con più coraggio.",
          examples: { title: "Perché il range di call è cappato", items: [
            { cards: ["Kh", "Kc"], name: "KK", tag: "3-bet", tagColor: VAL, text: "Con KK il BB vuole un piatto grande: <b>rilancia</b>. Per questo KK non è nel suo range di call." },
            { cards: ["9s", "8s"], name: "98s", tag: "Call", tagColor: CALL, text: "Con 98s il BB ha una mano giocabile ma non abbastanza forte da rilanciare per value: <b>chiama</b>. Il range di call è fatto di mani così." }
          ] }
        },
        {
          say: "Il terzo tipo è il range <b>polarizzato</b>: contiene solo <b>mani fortissime</b> e <b>bluff</b>, quasi niente in mezzo. Le mani medie vengono giocate in un altro modo, di solito con un call. È tipico dei <b>3-bet</b> e delle puntate grandi al river.",
          matrix: { title: "Range polarizzato (3-bet, esempio)", groups: [
            { hands: "QQ+, AKs, AKo", color: VAL, label: "Value" },
            { hands: "A5s-A3s, K9s, 76s, 65s", color: BLUFF, label: "Bluff" }
          ] }
        },
        {
          say: "Perché si bluffa con A5s e non con una mano media come 99? Perché 99 vince spesso <b>allo showdown</b> anche senza rilanciare: se rilanci, gli avversari foldano le mani peggiori e continuano solo con le migliori. Invece A5s vince poco allo showdown, ma ha <b>blocker</b> e può fare colore o scala.",
          examples: { title: "Chi va dove in un range polarizzato", items: [
            { cards: ["Ah", "Kd"], name: "AKo", tag: "Value", tagColor: VAL, text: "Mano fortissima: vuoi farti pagare da mani peggiori. Va nel 3-bet <b>per value</b>." },
            { cards: ["9c", "9d"], name: "99", tag: "Call", tagColor: CALL, text: "Mano media: se rilanci, AA-TT ti battono e le mani peggiori foldano. Meglio <b>chiamare</b> e tenerla fuori dal range polarizzato." },
            { cards: ["As", "5s"], name: "A5s", tag: "Bluff", tagColor: BLUFF, text: "L'asso <b>blocca</b> AA e AK dell'avversario. Se ti chiamano, puoi ancora fare colore al nut o scala A-5." }
          ] }
        },
        {
          say: "Riassumi i tre tipi con una regola semplice: guarda <b>cosa manca</b> nel range. Se manca la parte bassa è lineare, se manca la parte alta è cappato, se manca la parte media è polarizzato.",
          board: { title: "I tre tipi a confronto", rules: [
            "<b>Lineare</b>: dalle mani migliori in giù, senza buchi. Manca la parte bassa.",
            "<b>Cappato</b>: mancano le mani top. Tipico di chi chiama o fa check.",
            "<b>Polarizzato</b>: mani fortissime + bluff, mancano le medie. Tipico dei rilanci grandi.",
            "Chi ha un range cappato <b>non può avere i nuts</b>: puoi metterlo sotto pressione."
          ] }
        },
        {
          say: "Come lo usi al tavolo? Contro un range <b>polarizzato</b> le tue mani medie diventano <b>bluff catcher</b>: battono solo i bluff. Contro un range <b>cappato</b> puoi puntare grande, perché l'avversario raramente ha mani che ti battono. Guarda questo esempio.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { hero: true, cards: ["Ah", "Kh"], stack: 85 }, SB: FOLD, BB: { stack: 85 } },
            button: "BTN", pot: 30, board: ["Kd", "8s", "4c", "2h"], toAct: "BTN", actions: ["Check", "Punta 10", "Punta 25"], rake: "Rake 5% (max 3 bb)"
          },
          examples: { title: "Pressione su un range cappato", items: [
            { cards: ["Ah", "Kh"], name: "Tu: AKs", board: ["Kd", "8s", "4c", "2h"], text: "Il BB ha chiamato preflop e al flop, quindi il suo range è <b>cappato</b>: raramente ha set o doppie coppie, molto spesso ha un re peggiore o un 8. Punta <b>grande</b>: le sue mani medie ti pagano." }
          ] }
        },
        {
          say: "Ultimo consiglio: anche il <b>tuo</b> range viene letto. Se fai check solo con mani deboli, il tuo range di check diventa cappato e un avversario attento ti attacca sempre. Lo approfondirai nella lezione 56, ma inizia da subito a chiederti: <b>che range sto mostrando?</b>",
          mood: "wow",
          board: { title: "Domande da farti in ogni mano", rules: [
            "Con le sue azioni, quali mani <b>non</b> può avere l'avversario?",
            "Il suo range è <b>lineare, cappato o polarizzato</b>?",
            "Il mio range cosa sembra? Posso avere io le mani forti?",
            "La mia mano, contro quel range, è <b>value, bluff catcher o bluff</b>?"
          ] }
        }
      ],
      quiz: [
        {
          q: "Il BB si limita a chiamare l'open del BTN. Che tipo di range ha di solito?",
          options: ["Lineare", "Cappato", "Polarizzato"],
          correct: 1,
          explain: "Con AA, KK, QQ e AK il BB fa 3-bet. Il suo range di call non contiene le mani top: è cappato."
        },
        {
          q: "Un range con QQ+, AK e qualche A5s, A4s come bluff, senza mani medie, è:",
          options: ["Lineare", "Cappato", "Polarizzato"],
          correct: 2,
          explain: "Mani fortissime più bluff, niente in mezzo: è un range polarizzato."
        },
        {
          q: "Il BTN ti fa 3-bet. Con quale mano fai di solito un call invece di un 4-bet?",
          examples: { title: "Le mani", items: [
            { cards: ["As", "Ad"], name: "AA", text: "Coppia d'assi." },
            { cards: ["9c", "9d"], name: "99", text: "Coppia di nove." },
            { cards: ["7c", "2d"], name: "72o", text: "Sette e due." }
          ] },
          options: ["AA", "99", "72o"],
          correct: 1,
          explain: "99 è una mano media: troppo forte per foldare, ma con un 4-bet faresti foldare solo le mani peggiori. AA va in 4-bet, 72o si folda."
        },
        {
          q: "Perché A5s è un buon bluff in un 3-bet polarizzato?",
          examples: { title: "La mano", items: [{ cards: ["As", "5s"], name: "A5s", text: "Asso e cinque di picche." }] },
          options: ["Perché vince spesso allo showdown", "Perché blocca AA/AK e può fare colore o scala", "Perché è una mano premium"],
          correct: 1,
          explain: "L'asso riduce le combo di AA e AK dell'avversario, e se ti chiamano hai ancora colore al nut e la scala A-5."
        },
        {
          q: "L'avversario ha un range cappato al turn. Cosa puoi fare più spesso?",
          options: ["Puntare grande con le mani forti", "Fare check con tutto", "Foldare le mani medie"],
          correct: 0,
          explain: "Un range cappato raramente contiene i nuts: puoi puntare grande per value e mettere sotto pressione le sue mani medie."
        }
      ]
    },

    /* ===================== LEZIONE 5 · RANGE DI OPEN ===================== */
    5: {
      steps: [
        {
          say: "Nella lezione 1 hai visto che da UTG giochi pochi colori e dal bottone molti. Adesso trasformi quell'idea in un <b>range di open</b> preciso per ogni posizione. \"Open\" significa essere <b>il primo a rilanciare</b> quando tutti prima di te hanno foldato.",
          board: { title: "Le regole dell'open", rules: [
            "Se nessuno è entrato nel piatto, entri solo <b>rilanciando</b>, mai chiamando il big blind (limp).",
            "Size standard: <b>2,5 bb</b> da UTG, HJ, CO e BTN. Dallo SB <b>3 bb</b>.",
            "Più giocatori restano dopo di te, <b>più stretto</b> apri.",
            "Più sei vicino al bottone, <b>più largo</b> apri."
          ] }
        },
        {
          say: "Perché non entri mai chiamando (limp)? Perché rilanciando hai <b>due modi di vincere</b>: tutti foldano e prendi i bui subito, oppure vai al flop con l'iniziativa. Con il limp rinunci a entrambi e inviti tutti a entrare a poco prezzo.",
          examples: { title: "Rilancio contro limp", items: [
            { cards: ["Qh", "Ts"], name: "Tu: QTo dal CO, rilancio", tag: "Open", tagColor: VS, text: "Spesso BTN e bui foldano: vinci 1,5 bb senza vedere il flop. Se il BB chiama, giochi con <b>posizione e iniziativa</b>." },
            { cards: ["Qh", "Ts"], name: "Tu: QTo dal CO, limp", tag: "Errore", tagColor: R, text: "Il BTN può rilanciare e ti costringe a foldare, oppure entrano in tre o quattro e QTo diventa una mano difficile da giocare." }
          ] }
        },
        {
          say: "Da <b>UTG</b> hai cinque giocatori dopo di te: apri circa il <b>16%</b> delle mani, cioè fino al <b>verde scuro</b>. Sono mani che reggono anche quando qualcuno ti rilancia o ti chiama in posizione.",
          matrix: { title: "Open da UTG (~16%)", maxTier: 4 }
        },
        {
          say: "Dall'<b>HJ</b> restano quattro giocatori: aggiungi il <b>verde chiaro</b> e arrivi a circa il <b>21%</b>. Entrano le coppie piccole 33-22, gli assi suited piccoli e le suited collegate come 87s e 76s.",
          matrix: { title: "Open da HJ (~21%)", maxTier: 5 }
        },
        {
          say: "Dal <b>CO</b> restano tre giocatori: aggiungi l'<b>azzurro</b>, circa il <b>26%</b>. Ora apri anche A9o, QTo, JTo e suited come K8s, 65s e 54s. Qui inizi a rubare spesso i bui.",
          matrix: { title: "Open da CO (~26%)", maxTier: 6 }
        },
        {
          say: "Dal <b>BTN</b> restano solo i bui e avrai la posizione per tutta la mano: apri circa il <b>40%</b>, fino al <b>bianco</b>. Lo stesso range, rilanciando a 3 bb, va bene anche dallo <b>SB</b> quando tutti foldano fino a te.",
          mood: "wow",
          matrix: { title: "Open da BTN e SB (~40%)", maxTier: 7 }
        },
        {
          say: "Fai i conti del furto dal bottone. Rilanci 2,5 bb per vincere i bui, che valgono 1,5 bb. Rischi 2,5 per vincere 1,5: ti basta che i bui foldino il <b>62,5%</b> delle volte per guadagnare subito, anche con carte pessime. E quando ti chiamano non hai perso tutto: giochi in posizione.",
          board: { title: "La matematica del furto", rules: [
            "Rischi <b>2,5 bb</b> per vincere <b>1,5 bb</b>.",
            "Fold necessari: 2,5 ÷ (2,5 + 1,5) = <b>62,5%</b>.",
            "Contro bui che difendono poco, anche mani deboli diventano profittevoli.",
            "Contro bui aggressivi che fanno 3-bet spesso, stringi il range."
          ] }
        },
        {
          say: "Guarda la stessa mano in tre posizioni diverse. Il valore di una mano <b>non è fisso</b>: dipende da quanti avversari restano e da chi avrà la posizione dopo il flop.",
          examples: { title: "Stessa mano, scelte diverse", items: [
            { cards: ["Ah", "9d"], name: "A9o", tag: "Azzurro", tagColor: AZ, text: "<b>UTG: fold.</b> Se ti chiamano o rilanciano, sei spesso dominato da AT-AK. <b>CO e BTN: open.</b> Con meno avversari, l'asso è spesso la carta più alta." },
            { cards: ["6s", "5s"], name: "65s", tag: "Azzurro", tagColor: AZ, text: "<b>UTG e HJ: fold.</b> Vince poco quando non colpisce. <b>CO e BTN: open.</b> In posizione realizzi la sua equity e vinci piatti grandi con scale e colori." },
            { cards: ["Kd", "9c"], name: "K9o", tag: "Bianco", tagColor: "#9ca3af", text: "<b>Solo dal BTN (o SB).</b> È una mano di furto: guadagna soprattutto perché i bui foldano." }
          ] }
        },
        {
          say: "Attenzione agli <b>aggiustamenti</b>. I range che hai visto sono una base per tavoli normali. Se gli avversari dopo di te sono molto aggressivi, apri meno; se sono passivi e foldano troppo, apri di più. Il ragionamento conta più dei numeri a memoria.",
          board: { title: "Quando cambiare il range", rules: [
            "BB che <b>folda troppo</b> → apri più largo dal BTN e dallo SB.",
            "Giocatori dopo di te che fanno <b>3-bet spesso</b> → stringi e togli le mani marginali.",
            "Giocatore <b>debole</b> nei bui → apri di più per giocare contro di lui in posizione.",
            "Stack corti (meno di 40 bb) → togli le suited speculative, tieni le carte alte."
          ] }
        },
        {
          say: "Errori classici da evitare: aprire mani bianche da UTG perché \"sono suited\", fare limp con le coppie piccole, usare size diverse in base alla mano (un avversario attento se ne accorge). Usa <b>sempre la stessa size</b> da una posizione, con tutto il range.",
          board: { title: "Errori da evitare", rules: [
            "Aprire K5s o J8s da UTG: sono mani da posizioni avanzate.",
            "Fare limp invece di rilanciare.",
            "Rilanciare più grande con AA e più piccolo con le mani deboli: ti leggono subito.",
            "Dimenticare il BTN: è la posizione dove devi aprire di più."
          ] }
        }
      ],
      quiz: [
        {
          q: "Tutti foldano fino a te in UTG. Hai A9o. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "9d"], name: "A9o da UTG", text: "Cinque giocatori parlano dopo di te." }] },
          options: ["Open a 2,5 bb", "Limp", "Fold"],
          correct: 2,
          explain: "A9o è azzurro: da UTG apri fino al verde scuro. Con cinque avversari dopo di te sei spesso dominato. Fold."
        },
        {
          q: "Stessa mano, A9o, ma sei al BTN e tutti hanno foldato. Cosa fai?",
          options: ["Open a 2,5 bb", "Limp", "Fold"],
          correct: 0,
          explain: "Dal BTN apri circa il 40%, fino al bianco. A9o è un open facile: restano solo i bui e avrai la posizione."
        },
        {
          q: "Rilanci 2,5 bb dal BTN per rubare i bui (1,5 bb). Quanto spesso devono foldare per guadagnare subito?",
          options: ["Il 37,5%", "Il 50%", "Il 62,5%"],
          correct: 2,
          explain: "Rischi 2,5 per vincerne 1,5: 2,5 ÷ (2,5 + 1,5) = 62,5%."
        },
        {
          q: "Hai 22 in UTG. Dove si trova nel tuo range?",
          examples: { title: "La mano", items: [{ cards: ["2c", "2d"], name: "22", text: "La coppia più bassa." }] },
          options: ["È un open da UTG", "Si apre dall'HJ in poi", "Non si apre mai"],
          correct: 1,
          explain: "22 è verde chiaro: entra nel range dall'HJ in poi. Da UTG, con cinque avversari dopo, è un fold."
        },
        {
          q: "Qual è la size di open standard dallo SB?",
          options: ["2 bb", "2,5 bb", "3 bb"],
          correct: 2,
          explain: "Dallo SB rilanci un po' più grande, 3 bb, perché giocherai fuori posizione contro il BB: così il BB ha un prezzo meno buono per chiamare."
        }
      ]
    },

    /* ===================== LEZIONE 6 · DIFESA DAL BB ===================== */
    6: {
      steps: [
        {
          say: "Dal <b>big blind</b> sei in una situazione speciale: hai già messo 1 bb nel piatto, quindi per vedere il flop paghi meno di tutti. Questo sconto ti permette di difendere <b>molte più mani</b> di quante ne apriresti. Ma attenzione: sarai fuori posizione per tutta la mano.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { stack: 97.5, bet: 2.5 }, SB: FOLD, BB: { hero: true, cards: ["Ts", "8s"], stack: 99, bet: 1 } },
            button: "BTN", pot: 4, toAct: "BB", actions: ["Fold", "Call 1,5", "Raise 11"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Fai il conto. Il BTN rilancia a 2,5 bb, lo SB folda. Nel piatto ci sono 2,5 + 0,5 + 1 = 4 bb. Tu devi aggiungere solo 1,5 bb, e il piatto finale sarà di 5,5 bb. Usa la formula delle pot odds che conosci già.",
          board: { title: "Le pot odds del BB", rules: [
            "Piatto prima del tuo call: <b>4 bb</b>.",
            "Paghi <b>1,5 bb</b> → piatto finale <b>5,5 bb</b>.",
            "Equity richiesta: 1,5 ÷ 5,5 = <b>27%</b>.",
            "Contro un range largo del BTN, tantissime mani hanno più del 27%."
          ] }
        },
        {
          say: "Allora difendi tutto quello che ha il 27%? No. Fuori posizione <b>non realizzi tutta la tua equity</b>: spesso dovrai foldare prima di vedere il river. Per questo servono mani che giochino bene dopo il flop: suited, collegate, carte alte. Le offsuit scollegate e basse vanno quasi sempre buttate.",
          examples: { title: "Equity grezza e equity realizzata", items: [
            { cards: ["Ts", "8s"], name: "T8s", tag: "Difendi", tagColor: CALL, text: "Fa scale, colori e coppie con buoni kicker. Quando colpisce il flop può continuare con fiducia: <b>realizza bene</b> la sua equity." },
            { cards: ["Jc", "3d"], name: "J3o", tag: "Fold", tagColor: GR, text: "Sulla carta ha circa il 35% contro il range del BTN, ma quando fa coppia di 3 o di J con kicker 3 perde soldi. <b>Realizza male</b>: fold." }
          ] }
        },
        {
          say: "Ecco un range di difesa dal BB contro un open del BTN a 2,5 bb. Rosso e azzurro sono i <b>3-bet</b> (value e bluff), verde sono i <b>call</b>. In tutto difendi quasi il 40% delle mani! Non spaventarti: lo sconto e il range largo del BTN lo giustificano.",
          matrix: { title: "BB contro open del BTN (semplificato)", groups: [
            { hands: "TT+, AJs+, KQs, AQo+", color: VAL, label: "3-bet value" },
            { hands: "A5s-A2s, K9s, Q9s, J9s, T8s, 65s, 54s", color: BLUFF, label: "3-bet bluff" },
            { hands: "99-22, ATs-A6s, KJs-K2s, QJs-Q5s, JTs-J7s, T9s, T7s, 98s-96s, 87s-85s, 76s-75s, 64s, 53s, 43s, AJo-A7o, KQo-K9o, QJo-Q9o, JTo-J9o, T9o, 98o", color: CALL, label: "Call" }
          ] }
        },
        {
          say: "Il range cambia molto in base a <b>chi apre</b>. Contro un open da <b>UTG</b>, che ha un range forte e stretto, difendi molto meno: le tue mani marginali sono spesso dominate. Contro il BTN, che apre di tutto, difendi tantissimo.",
          examples: { title: "Stessa mano, avversario diverso", items: [
            { cards: ["Kd", "9c"], name: "K9o contro BTN", tag: "Call", tagColor: CALL, text: "Il BTN apre anche K5s, Q8o, J9o: il tuo K9o è spesso avanti. <b>Difendi</b>." },
            { cards: ["Kd", "9c"], name: "K9o contro UTG", tag: "Fold", tagColor: GR, text: "UTG apre KJ, KQ, AK: quando fai coppia di re sei spesso dominato. <b>Fold</b>." }
          ] }
        },
        {
          say: "Anche la <b>size</b> dell'open conta. Più l'avversario rilancia grande, peggiore è il tuo prezzo e meno mani puoi difendere. Contro un min-raise a 2 bb difendi quasi tutto quello che ha un minimo di giocabilità.",
          board: { title: "Size dell'open ed equity richiesta", rules: [
            "Open a <b>2 bb</b>: paghi 1 per un piatto di 4,5 → <b>22%</b>",
            "Open a <b>2,5 bb</b>: paghi 1,5 per 5,5 → <b>27%</b>",
            "Open a <b>3 bb</b>: paghi 2 per 6,5 → <b>31%</b>",
            "Open a <b>4 bb</b>: paghi 3 per 8,5 → <b>35%</b>"
          ] }
        },
        {
          say: "Quando fai <b>3-bet</b> invece di chiamare? Con le mani molto forti, per farti pagare, e con alcuni <b>bluff</b> scelti bene: mani con un asso (blocker) o suited collegate che giocano male in un piatto chiamato. Le mani medie come 77 o KJo invece le chiami, perché con un rilancio faresti foldare solo le mani peggiori.",
          examples: { title: "Call o 3-bet?", items: [
            { cards: ["Ah", "Qh"], name: "AQs", tag: "3-bet value", tagColor: VAL, text: "Domina gran parte del range del BTN. Rilancia per costruire un piatto grande." },
            { cards: ["7c", "7d"], name: "77", tag: "Call", tagColor: CALL, text: "Buona mano, ma se rilanci ti pagano solo le coppie più alte. Chiama e cerca il set o un flop basso." },
            { cards: ["As", "4s"], name: "A4s", tag: "3-bet bluff", tagColor: BLUFF, text: "Blocca AA e AK. Spesso il BTN folda; se chiama hai ancora colore al nut e scala." }
          ] }
        },
        {
          say: "Una volta al flop, ricorda la tua situazione: sei <b>fuori posizione e senza iniziativa</b>, la più difficile. Non devi vincere ogni piatto: punta a giocare bene le mani che colpiscono e a lasciare senza rimpianti quelle che mancano completamente.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { stack: 97.5 }, SB: FOLD, BB: { hero: true, cards: ["Ts", "8s"], stack: 97.5 } },
            button: "BTN", pot: 5.5, board: ["9s", "7d", "2s"], toAct: "BB", actions: ["Check", "Punta 2", "Punta 4"], rake: "Rake 5% (max 3 bb)"
          },
          examples: { title: "Un flop perfetto per la difesa", items: [
            { cards: ["Ts", "8s"], name: "Tu: T8s", board: ["9s", "7d", "2s"], text: "Scala aperta + progetto di colore: circa <b>15 outs</b>. Questa è la mano per cui hai difeso: puoi giocarla in modo aggressivo." }
          ] }
        },
        {
          say: "Gli errori tipici in BB sono due, opposti. Il primo è foldare troppo, regalando i bui a ogni furto. Il secondo è difendere qualsiasi cosa e poi andare avanti al flop con mani che non hanno colpito niente. Trova l'equilibrio: difendi largo, ma <b>lascia le mani</b> che mancano il flop.",
          mood: "wow",
          board: { title: "Regole del BB", rules: [
            "Contro BTN e SB difendi <b>largo</b>; contro UTG <b>stretto</b>.",
            "Preferisci <b>suited e collegate</b> alle offsuit scollegate.",
            "Fai 3-bet con mani forti e bluff con <b>blocker</b>, chiama con le medie.",
            "Al flop non innamorarti: senza coppia e senza progetto, spesso si folda."
          ] }
        }
      ],
      quiz: [
        {
          q: "BTN apre a 2,5 bb, SB folda. Quanta equity ti serve per chiamare dal BB?",
          options: ["Circa 17%", "Circa 27%", "Circa 40%"],
          correct: 1,
          explain: "Paghi 1,5 bb per un piatto finale di 5,5 bb: 1,5 ÷ 5,5 = 27%."
        },
        {
          q: "BTN apre, tu sei nel BB. Quale mano difendi?",
          examples: { title: "Le mani", items: [
            { cards: ["Ts", "8s"], name: "T8s", text: "Dieci e otto di picche." },
            { cards: ["Jc", "3d"], name: "J3o", text: "Jack e tre di semi diversi." }
          ] },
          options: ["T8s", "J3o", "Entrambe"],
          correct: 0,
          explain: "T8s realizza bene la sua equity con scale e colori. J3o fuori posizione perde soldi anche quando fa coppia."
        },
        {
          q: "UTG apre a 2,5 bb, tutti foldano. Hai K9o nel BB. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Kd", "9c"], name: "K9o", text: "Contro un open da UTG." }] },
          options: ["Call", "3-bet", "Fold"],
          correct: 2,
          explain: "Il range di UTG è forte: KJ, KQ, AK ti dominano. Contro UTG K9o è un fold."
        },
        {
          q: "BTN apre, tu hai 77 nel BB. Qual è la giocata standard?",
          options: ["Fold", "Call", "3-bet"],
          correct: 1,
          explain: "77 è una mano media: con un 3-bet ti pagano solo le coppie più alte. Si chiama per vedere il flop."
        },
        {
          q: "L'avversario apre a 4 bb invece di 2,5. Cosa cambia per la tua difesa dal BB?",
          options: ["Difendi più mani", "Difendi meno mani", "Non cambia niente"],
          correct: 1,
          explain: "Con un open a 4 bb paghi 3 per un piatto di 8,5: ti serve il 35% invece del 27%. Prezzo peggiore, quindi difendi meno."
        }
      ]
    },

    /* ===================== LEZIONE 7 · BOARD DRY E WET ===================== */
    7: {
      steps: [
        {
          say: "Al flop la prima cosa da fare non è guardare le tue carte: è guardare il <b>board</b> e chiederti <b>a quale range fa bene</b>. Lo stesso flop può essere ottimo per chi ha rilanciato preflop e terribile per chi ha chiamato, o il contrario.",
          board: { title: "Due domande al flop", rules: [
            "Il board è <b>asciutto (dry)</b> o <b>bagnato (wet)</b>?",
            "Colpisce di più il range di chi ha <b>rilanciato</b> o di chi ha <b>chiamato</b>?",
            "Solo dopo: cosa ha fatto la <b>mia mano</b>?"
          ] }
        },
        {
          say: "Un board <b>dry</b> (asciutto) ha poche possibilità di scala e colore: le carte sono lontane tra loro e di semi diversi. Su questi board la mano migliore al flop resta spesso la migliore fino al river.",
          examples: { title: "Board dry", items: [
            { cards: ["Kd", "7c", "2h"], name: "K♦ 7♣ 2♥", tag: "Dry", tagColor: "#9ca3af", text: "Tre semi diversi, nessuna scala vicina. Chi ha un re è avanti e resterà avanti quasi sempre." },
            { cards: ["Ah", "8s", "3d"], name: "A♥ 8♠ 3♦", tag: "Dry", tagColor: "#9ca3af", text: "Solo pochi progetti di scala bassa (con 4-5, 5-6...). La mano che conta è l'asso." }
          ] }
        },
        {
          say: "Un board <b>wet</b> (bagnato) ha carte vicine e/o dello stesso seme: tante mani hanno un progetto di scala o colore. Qui la situazione può cambiare a ogni carta, e chi è avanti deve proteggere la sua mano.",
          examples: { title: "Board wet", items: [
            { cards: ["Jh", "Th", "9c"], name: "J♥ T♥ 9♣", tag: "Molto wet", tagColor: BLUFF, text: "Scale già fatte (KQ, Q8, 87), progetti di scala ovunque, progetto di colore a cuori. Anche un set qui è vulnerabile." },
            { cards: ["8s", "7s", "5d"], name: "8♠ 7♠ 5♦", tag: "Wet", tagColor: BLUFF, text: "Scale con 64, 96; progetti con 96, 64, 65, 9T; colore a picche. Tantissime mani hanno qualcosa." }
          ] }
        },
        {
          say: "Ora la domanda chiave: <b>chi è favorito?</b> Regola generale: le carte <b>alte</b> (A, K, Q) favoriscono chi ha <b>rilanciato preflop</b>, perché ha più coppie alte e più AK, AQ, KQ. Le carte <b>basse e collegate</b> favoriscono chi ha <b>chiamato</b>, soprattutto il BB, che ha molte suited basse.",
          board: { title: "Chi è favorito", rules: [
            "Board <b>alti e dry</b> (A-K-x, K-8-3): favorito chi ha <b>rilanciato</b>.",
            "Board <b>bassi e collegati</b> (7-6-5, 8-6-4): spesso favorito chi ha <b>chiamato</b>.",
            "Board <b>accoppiati</b> (K-K-4, 7-7-2): di solito chi ha rilanciato.",
            "Board <b>monocolore</b> (tre carte dello stesso seme): equilibrati, si gioca con cautela."
          ] }
        },
        {
          say: "Esempio 1: il BTN rilancia, il BB chiama, flop <b>K♠ 7♦ 2♣</b>. Il BTN ha nel suo range KK, AK, KQ, KJ e tutte le coppie alte. Il BB ha pochi re forti, perché AK e KK li avrebbe rilanciati. Questo board è <b>ottimo per il BTN</b>, che può puntare piccolo molto spesso.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { hero: true, cards: ["Qh", "Jh"], stack: 97.5 }, SB: FOLD, BB: { stack: 97.5 } },
            button: "BTN", pot: 5.5, board: ["Ks", "7d", "2c"], toAct: "BB", actions: ["Check", "Punta 2"], rake: "Rake 5% (max 3 bb)"
          },
          examples: { title: "Perché il BTN punta anche senza coppia", items: [
            { cards: ["Qh", "Jh"], name: "BTN: QJs", board: ["Ks", "7d", "2c"], text: "Non hai niente, ma il BB sa che hai tanti re. Una puntata piccola (1/3 del piatto) lo fa foldare spesso, e un A, un T o una Q possono migliorarti." }
          ] }
        },
        {
          say: "Esempio 2: stesso preflop, flop <b>7♥ 6♥ 5♣</b>. Ora il BB ha tante mani che colpiscono: 98s, 43s, 64s, 65s, 76s, 55, 66, 77. Il BTN ha più coppie alte (AA, KK), che però qui sono vulnerabili. Questo board è <b>buono per il BB</b>, e il BTN deve puntare molto meno.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { cards: ["Ad", "Ac"], stack: 97.5 }, SB: FOLD, BB: { hero: true, cards: ["4s", "3s"], stack: 97.5 } },
            button: "BTN", pot: 5.5, board: ["7h", "6h", "5c"], toAct: "BB", actions: ["Check", "Punta 2", "Punta 4"], rake: "Rake 5% (max 3 bb)"
          },
          examples: { title: "Il BB colpisce forte", items: [
            { cards: ["4s", "3s"], name: "BB: 43s", board: ["7h", "6h", "5c"], text: "Hai già una <b>scala</b> (3-4-5-6-7). Il BTN non ha 43s nel suo range di open, mentre tu la difendi dal BB. Qui sei tu ad avere le mani forti." },
            { cards: ["Ad", "Ac"], name: "BTN: AA", board: ["7h", "6h", "5c"], text: "Coppia d'assi, ma ogni cuori, ogni 4, 8 o 9 può farti perdere. Su questo board AA è forte ma <b>vulnerabile</b>." }
          ] }
        },
        {
          say: "Questo vantaggio ha un nome: <b>range advantage</b> (chi ha più equity in media) e <b>nut advantage</b> (chi ha più mani fortissime). Li studierai a fondo nella lezione 47. Per ora ricorda: chi ha il vantaggio può <b>puntare più spesso</b>, chi è svantaggiato deve <b>giocare con più cautela</b>.",
          board: { title: "Cosa fare in pratica", rules: [
            "Sei avvantaggiato su un board dry → <b>puntate piccole e frequenti</b>.",
            "Sei avvantaggiato su un board wet → <b>puntate più grandi</b> con le mani forti, per proteggerle.",
            "Sei svantaggiato → fai più <b>check</b> e scegli con cura cosa puntare.",
            "Più il board è wet, più le carte del turn possono <b>cambiare tutto</b>."
          ] }
        },
        {
          say: "Ultima idea, importantissima: su un board wet non devi solo guardare chi è avanti ora, ma <b>quali carte future</b> aiutano chi. Una mano forte su un board bagnato vuole far pagare subito i progetti, perché domani potrebbe non essere più la migliore.",
          mood: "wow",
          examples: { title: "Proteggere la mano", items: [
            { cards: ["Js", "Jd"], name: "Tu: JJ (set)", board: ["Jh", "Th", "9c"], text: "Hai un set, ma KQ e Q8 hanno già scala e molti hanno progetti. <b>Punta grande</b>: far vedere carte gratis ai progetti è un regalo." },
            { cards: ["Js", "Jd"], name: "Tu: JJ (set)", board: ["Jh", "7c", "2d"], text: "Stesso set su board dry: nessuno ti minaccia. Puoi puntare piccolo o anche fare check per lasciar bluffare l'avversario." }
          ] }
        }
      ],
      quiz: [
        {
          q: "Il board K♦ 7♣ 2♥ è:",
          examples: { title: "Il flop", items: [{ cards: ["Kd", "7c", "2h"], name: "Flop", text: "Re, sette, due di semi diversi." }] },
          options: ["Dry", "Wet", "Monocolore"],
          correct: 0,
          explain: "Tre semi diversi e carte lontane: pochissimi progetti. È un classico board dry."
        },
        {
          q: "BTN rilancia, BB chiama. Flop A♠ K♦ 4♣. Chi è favorito?",
          options: ["Il BTN, che ha rilanciato", "Il BB, che ha chiamato", "Nessuno"],
          correct: 0,
          explain: "Le carte alte favoriscono chi ha rilanciato: il BTN ha AA, KK, AK, AQ, KQ. Il BB avrebbe rilanciato molte di queste mani."
        },
        {
          q: "BTN rilancia, BB chiama. Flop 7♥ 6♥ 5♣. Chi ha più mani fortissime?",
          options: ["Il BTN", "Il BB", "Uguale"],
          correct: 1,
          explain: "Il BB difende tante suited basse e connesse (98s, 43s, 64s, 65s) e coppie piccole: colpisce molto di più questo board."
        },
        {
          q: "Hai un set di jack su J♥ T♥ 9♣. Come giochi di solito?",
          examples: { title: "La mano", items: [{ cards: ["Js", "Jd"], name: "Tu: JJ", board: ["Jh", "Th", "9c"], text: "Set su board molto wet." }] },
          options: ["Check per nascondere la mano", "Puntata grande per far pagare i progetti", "Fold, ci sono troppe scale"],
          correct: 1,
          explain: "Su un board così bagnato il set è forte ma vulnerabile: punta grande per far pagare progetti di scala e colore."
        },
        {
          q: "Su un board dry dove hai il vantaggio di range, che puntata usi più spesso?",
          options: ["Piccola e frequente", "Overbet sempre", "Nessuna, sempre check"],
          correct: 0,
          explain: "Sui board dry favorevoli puoi puntare spesso con una size piccola (circa 1/3): l'avversario ha poche mani per difendersi."
        }
      ]
    },

    /* ===================== LEZIONE 8 · IMPLIED ODDS ===================== */
    8: {
      steps: [
        {
          say: "Nella lezione 4 hai visto che con le pot odds a volte il call è un fold. Ma c'è un dettaglio: se chiudi il progetto, spesso vinci <b>altre fiches</b> nelle street successive. Queste vincite future si chiamano <b>implied odds</b>, e possono trasformare un fold in un call profittevole.",
          board: { title: "Pot odds contro implied odds", rules: [
            "<b>Pot odds</b>: guardi solo il piatto di adesso.",
            "<b>Implied odds</b>: aggiungi quello che puoi vincere <b>dopo</b>, se chiudi.",
            "Contano solo se l'avversario <b>paga davvero</b> quando arrivi.",
            "Servono <b>stack profondi</b>: senza fiches dietro non c'è niente da vincere."
          ] }
        },
        {
          say: "Riprendi la mano della lezione 4. Turn, piatto 20 bb, il BB punta 10 bb, hai progetto di colore con il 19,6%. Con le sole pot odds ti serviva il 25%: fold. Ora chiediti: <b>quante fiches in più</b> devo vincere al river, quando chiudo, per rendere il call profittevole?",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: FOLD, BTN: { hero: true, cards: ["Ah", "5h"], stack: 85 }, SB: FOLD, BB: { stack: 75, bet: 10 } },
            button: "BTN", pot: 20, board: ["Kh", "9h", "4c", "Jd"], toAct: "BTN", actions: ["Fold", "Call 10", "Raise 30"], rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Ecco il calcolo passo per passo. Il trucco: con il 19,6% di equity, il piatto <b>totale</b> che puoi vincere deve valere almeno call ÷ equity. Togli quello che c'è già, e trovi quanto devi vincere in più al river.",
          board: { title: "Quanto devi vincere dopo", rules: [
            "Piatto totale necessario: 10 ÷ 0,196 = <b>51 bb</b>",
            "Già nel piatto dopo il tuo call: 20 + 10 + 10 = <b>40 bb</b>",
            "Ti mancano: 51 − 40 = <b>11 bb</b> da vincere al river",
            "Se quando chiudi il colore l'avversario ti paga almeno 11 bb, il call è <b>profittevole</b>."
          ] }
        },
        {
          say: "Le implied odds sono <b>ottime</b> quando il tuo progetto è nascosto e l'avversario ha una mano forte che non vuole lasciare. Sono <b>scarse</b> quando il progetto è evidente, quando gli stack sono corti, o quando l'avversario è prudente.",
          examples: { title: "Implied odds buone e cattive", items: [
            { cards: ["6c", "5c"], name: "Buone", board: ["Kd", "8s", "7h"], text: "Ti serve un 4 o un 9 per la scala. Se arriva un 4, il board sembra innocuo e l'avversario con KQ o AK <b>continua a pagare</b>." },
            { cards: ["Ah", "5h"], name: "Cattive", board: ["Kh", "9h", "4c", "Jd"], text: "Se arriva la terza cuori al river, anche l'avversario vede il colore possibile. Con un re spesso <b>smette di pagare</b>." }
          ] }
        },
        {
          say: "L'esempio più famoso di implied odds è il <b>set mining</b>: chiamare preflop con una coppia piccola sperando di fare tris. Fai set al flop circa 1 volta su 8,5. Per guadagnare, quando lo fai, devi vincere circa <b>15-20 volte</b> quello che hai pagato per vedere il flop.",
          examples: { title: "Set mining", items: [
            { cards: ["3c", "3d"], name: "33 contro open a 2,5 bb", tag: "Call ok", tagColor: CALL, text: "Paghi 2,5 bb. Se l'avversario ha 100 bb e una mano forte come AA o AK, quando fai set puoi vincere ben più di 40 bb. Le implied odds ci sono." },
            { cards: ["3c", "3d"], name: "33 contro 3-bet a 10 bb", tag: "Fold", tagColor: GR, text: "Paghi 10 bb: dovresti vincere 150-200 bb quando fai set, cioè più dello stack di tutti. Le implied odds <b>non bastano</b>." }
          ] }
        },
        {
          say: "C'è anche il rovescio della medaglia: le <b>reverse implied odds</b>. Succede quando chiudi il tuo progetto ma perdi lo stesso, contro un progetto più alto o una mano migliore. In quei casi non vinci fiches extra: <b>le perdi</b>.",
          examples: { title: "Reverse implied odds", items: [
            { cards: ["6h", "5h"], name: "Colore basso", board: ["Kh", "9h", "2c"], text: "Se arriva un cuori fai colore, ma chi ha A♥ o Q♥ ne fa uno più alto. Quando vi scontrate, perdi un piatto <b>enorme</b>." },
            { cards: ["Kd", "Jc"], name: "Kicker dominato", board: ["Ks", "7d", "2c"], text: "Hai coppia di re, ma contro AK o KQ il tuo kicker J perde. Più l'avversario punta, più è probabile che tu sia dominato." }
          ] }
        },
        {
          say: "Prima di chiamare un progetto \"per le implied\", fai questo controllo veloce. Se rispondi <b>no</b> a più di una domanda, probabilmente il call è un errore.",
          board: { title: "Checklist implied odds", rules: [
            "Gli stack sono <b>abbastanza profondi</b> per vincere ancora molto?",
            "Il mio progetto è <b>nascosto</b> o lo vedono tutti?",
            "Se chiudo, ho la <b>mano migliore</b> (nut) o posso perdere contro qualcosa di più alto?",
            "L'avversario è uno che <b>paga</b> o uno che folda appena il board si fa pericoloso?",
            "Sono <b>in posizione</b>? In posizione è più facile farsi pagare."
          ] }
        },
        {
          say: "Ricorda: le implied odds sono la scusa preferita dei giocatori perdenti per chiamare troppo. Usale solo quando hai fatto i conti e l'avversario ha davvero qualcosa da darti. <b>Il pesce chiama sperando, lo squalo chiama calcolando.</b>",
          mood: "wow",
          board: { title: "In sintesi", rules: [
            "Implied odds = fiches che vinci <b>dopo</b> aver chiuso.",
            "Formula: devi vincere ancora <b>call ÷ equity − piatto finale</b>.",
            "Set mining: paga al massimo circa <b>1/15-1/20</b> dello stack effettivo.",
            "Attenzione alle <b>reverse implied odds</b>: colori bassi e kicker deboli."
          ] }
        }
      ],
      quiz: [
        {
          q: "Turn, piatto 20 bb, puntata 10 bb, hai il 20% di equity. Quanto devi vincere in più al river per andare in pari?",
          options: ["Circa 5 bb", "Circa 10 bb", "Circa 25 bb"],
          correct: 1,
          explain: "Piatto totale necessario 10 ÷ 0,20 = 50 bb. Dopo il call il piatto è 40 bb. Ti mancano 10 bb."
        },
        {
          q: "Quale progetto ha implied odds migliori?",
          examples: { title: "Le due mani", items: [
            { cards: ["6c", "5c"], name: "Scala nascosta", board: ["Kd", "8s", "7h"], text: "Ti serve un 4 o un 9." },
            { cards: ["6h", "5h"], name: "Colore basso", board: ["Kh", "9h", "2c"], text: "Ti serve un cuori." }
          ] },
          options: ["La scala nascosta con 65", "Il colore basso con 6♥5♥", "Sono uguali"],
          correct: 0,
          explain: "La scala con 65 su K-8-7 è nascosta e spesso è la mano migliore. Il colore basso soffre di reverse implied odds: perde contro colori più alti."
        },
        {
          q: "Hai 44 e l'avversario fa un 3-bet a 12 bb, con 100 bb di stack. Set mining?",
          examples: { title: "La mano", items: [{ cards: ["4c", "4d"], name: "44", text: "Contro un 3-bet a 12 bb." }] },
          options: ["Sì, call", "No, fold"],
          correct: 1,
          explain: "Dovresti vincere 180-240 bb quando fai set: più dello stack. Le implied odds non bastano, fold."
        },
        {
          q: "Cosa sono le reverse implied odds?",
          options: ["Fiches che vinci quando chiudi", "Fiches che perdi quando chiudi ma l'avversario ha di meglio", "Le pot odds al river"],
          correct: 1,
          explain: "Succede quando chiudi un progetto non al nut o hai un kicker dominato: invece di vincere fiches extra, le perdi."
        },
        {
          q: "Quale situazione riduce le implied odds?",
          options: ["Stack molto profondi", "Avversario che paga sempre", "Stack corti (20 bb)"],
          correct: 2,
          explain: "Con stack corti non ci sono fiches da vincere dopo: le implied odds quasi spariscono."
        }
      ]
    },

    /* ===================== LEZIONE 9 · GTO ED EXPLOIT ===================== */
    9: {
      steps: [
        {
          say: "Sentirai parlare di <b>GTO</b> ed <b>exploit</b> ovunque. Sono due modi di scegliere la tua strategia, e ti serve capire bene la differenza, perché tutto il corso li usa entrambi. Inizia con un gioco che conosci: <b>carta, forbice, sasso</b>.",
          board: { title: "Carta, forbice, sasso", rules: [
            "Se giochi <b>a caso un terzo ciascuno</b>, nessuno può batterti nel lungo periodo.",
            "È la strategia di <b>equilibrio</b>: non puoi essere sfruttato.",
            "Ma se l'avversario gioca <b>sasso il 50%</b> delle volte, conviene giocare più carta.",
            "Questo è uno <b>sfruttamento</b>: guadagni di più, ma diventi prevedibile."
          ] }
        },
        {
          say: "<b>GTO</b> significa <i>Game Theory Optimal</i>: è la strategia di equilibrio del poker. Se la giochi, un avversario non può guadagnare cambiando la sua strategia contro di te. Non vuol dire vincere ogni mano: vuol dire <b>non poter essere sfruttato</b>.",
          board: { title: "Cosa significa GTO", rules: [
            "È una strategia <b>bilanciata</b>: value e bluff nelle giuste proporzioni.",
            "Spesso le mani giocano <b>a frequenza</b>: per esempio puntano il 60% e fanno check il 40%.",
            "Si calcola con programmi chiamati <b>solver</b>.",
            "Contro un giocatore perfetto è la scelta migliore; contro errori umani si può fare di più."
          ] }
        },
        {
          say: "<b>Exploit</b> significa sfruttare: ti allontani dall'equilibrio per guadagnare di più contro gli <b>errori specifici</b> di un avversario. Se folda troppo, bluffi di più; se non bluffa mai, foldi le mani medie. Guadagni di più, ma se lui se ne accorge può sfruttare te.",
          examples: { title: "Un exploit concreto", items: [
            { cards: ["6c", "5c"], name: "Contro chi folda troppo", board: ["Kd", "7s", "2h"], text: "L'avversario folda il 70% delle volte alla C-bet. Anche senza niente, una puntata piccola guadagna: <b>bluffa più spesso</b> di quanto farebbe la strategia GTO." },
            { cards: ["6c", "5c"], name: "Contro chi non folda mai", board: ["Kd", "7s", "2h"], text: "Se invece paga sempre, questo bluff perde soldi. Con mani senza equity <b>fai check</b> e punta solo per value." }
          ] }
        },
        {
          say: "Guarda un altro esempio, al river. Il GTO ti dice di chiamare con alcune mani medie, perché l'avversario bilanciato ha anche dei bluff. Ma se l'avversario <b>non bluffa mai</b> in quella situazione, il call perde sempre: lo sfrutti con un fold.",
          table: {
            seats: { UTG: FOLD, HJ: FOLD, CO: { stack: 60, bet: 25 }, BTN: FOLD, SB: FOLD, BB: { hero: true, cards: ["Qd", "Jd"], stack: 60 } },
            button: "BTN", pot: 30, board: ["Qs", "8h", "4c", "2d", "Kc"], toAct: "BB", actions: ["Fold", "Call 25", "Raise 60"], rake: "Rake 5% (max 3 bb)"
          },
          examples: { title: "Bluff catcher al river", items: [
            { cards: ["Qd", "Jd"], name: "Tu: QJ", board: ["Qs", "8h", "4c", "2d", "Kc"], text: "Contro un giocatore bilanciato, una coppia di donne è un <b>call</b> a volte. Contro un giocatore prudente che al river punta grande solo con mani forti, è un <b>fold</b> facile." }
          ] }
        },
        {
          say: "Allora quale scegli? Usa il GTO come <b>base</b> e gli exploit come <b>aggiustamenti</b>. Contro avversari che non conosci o molto forti, resta vicino all'equilibrio. Contro avversari con errori chiari e ripetuti, sfruttali.",
          board: { title: "Quando usare cosa", rules: [
            "<b>Avversario sconosciuto</b> → resta vicino al GTO.",
            "<b>Avversario forte</b> → GTO, per non farti sfruttare.",
            "<b>Avversario debole con errori evidenti</b> → exploit.",
            "Hai <b>poche informazioni</b>? Non inventare letture: torna alla base."
          ] }
        },
        {
          say: "Una parola che sentirai spesso con il GTO è <b>bilanciamento</b>. Se punti grande solo con mani fortissime, l'avversario folda sempre e non ti paga. Se punti grande solo con bluff, ti chiama sempre. Mescolando value e bluff nelle giuste proporzioni, l'avversario <b>non sa mai cosa fare</b>.",
          examples: { title: "Range bilanciato al river", items: [
            { cards: ["Ah", "Ad"], name: "Value: AA", board: ["As", "9c", "5d", "3h", "Kc"], text: "Set d'assi: vuoi essere pagato. Punti per value." },
            { cards: ["7h", "6h"], name: "Bluff: 76", board: ["As", "9c", "5d", "3h", "Kc"], text: "Progetto di scala mancato: non vince mai allo showdown. Se lo metti nel range di puntata con la giusta frequenza, rende credibili anche i tuoi AA." }
          ] }
        },
        {
          say: "Errore tipico di chi inizia: credere di vedere exploit ovunque dopo due mani. Un avversario che ha bluffato una volta non è un \"bluffatore\". Servono <b>molte mani</b> o una <b>tendenza chiara</b> per allontanarsi dall'equilibrio. Nella lezione 71 imparerai a leggere le statistiche per farlo con criterio.",
          mood: "wow",
          board: { title: "In sintesi", rules: [
            "<b>GTO</b>: strategia di equilibrio, non sfruttabile.",
            "<b>Exploit</b>: cambi strategia per guadagnare sugli errori dell'avversario.",
            "Exploit = più guadagno ma più rischio di essere sfruttato.",
            "Base GTO + aggiustamenti quando hai <b>prove</b>."
          ] }
        }
      ],
      quiz: [
        {
          q: "Cosa significa che una strategia è GTO?",
          options: ["Vince ogni mano", "Non può essere sfruttata dall'avversario", "Bluffa il più possibile"],
          correct: 1,
          explain: "Una strategia GTO è di equilibrio: l'avversario non può guadagnare cambiando la sua strategia contro di te."
        },
        {
          q: "L'avversario folda il 75% delle volte alla tua C-bet. Qual è l'exploit?",
          options: ["Bluffare più spesso", "Non puntare mai", "Puntare solo con i nuts"],
          correct: 0,
          explain: "Se folda troppo, ogni bluff guadagna: punta più spesso, anche con mani senza valore."
        },
        {
          q: "L'avversario al river punta grande solo con mani fortissime. Hai una coppia media. Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["Qd", "Jd"], name: "Tu: QJ", board: ["Qs", "8h", "4c", "2d", "Kc"], text: "Coppia di donne contro una puntata grande." }] },
          options: ["Call, è GTO", "Fold, lo sfrutti", "Raise all-in"],
          correct: 1,
          explain: "Se non bluffa mai, la tua coppia batte solo bluff che non esistono. L'exploit è foldare."
        },
        {
          q: "Contro un avversario sconosciuto, che strategia usi?",
          options: ["Exploit aggressivo", "Resti vicino al GTO", "Bluffi ogni mano"],
          correct: 1,
          explain: "Senza informazioni non hai errori da sfruttare: resta vicino all'equilibrio finché non scopri le sue tendenze."
        },
        {
          q: "Perché si mettono bluff in un range di puntata grande al river?",
          options: ["Per divertimento", "Per rendere credibili anche le mani di value", "Perché i bluff vincono sempre"],
          correct: 1,
          explain: "Se punti grande solo con value, l'avversario folda sempre. I bluff bilanciano il range e fanno pagare le tue mani forti."
        }
      ]
    },

    /* ===================== LEZIONE 10 · TILT E BANKROLL ===================== */
    10: {
      steps: [
        {
          say: "Puoi conoscere tutta la teoria del mondo, ma se gestisci male i soldi o la testa, perdi lo stesso. In questa lezione impari le tre regole che tengono in vita un giocatore: <b>bankroll</b>, <b>varianza</b> e <b>controllo del tilt</b>.",
          board: { title: "Di cosa parliamo", rules: [
            "<b>Bankroll</b>: i soldi che dedichi solo al poker.",
            "<b>Varianza</b>: la fortuna nel breve periodo.",
            "<b>Tilt</b>: quando le emozioni prendono il controllo delle tue decisioni.",
            "<b>Pensiero corretto</b>: giudicare le decisioni, non i risultati."
          ] }
        },
        {
          say: "Prima di tutto la <b>varianza</b>. Anche quando prendi la decisione perfetta, puoi perdere. Guarda questo esempio: metti tutte le fiches preflop con AA contro KK. Sei favorito all'82%, quindi è la giocata giusta. Ma quasi <b>1 volta su 5</b> perderai comunque.",
          examples: { title: "Giusto non vuol dire vincere", items: [
            { cards: ["As", "Ah"], name: "Tu: AA", tag: "82%", tagColor: CALL, text: "All-in preflop è la scelta corretta. Nel lungo periodo questa situazione ti fa guadagnare tantissimo." },
            { cards: ["Kd", "Kc"], name: "Avversario: KK", tag: "18%", tagColor: R, board: ["Kh", "8c", "3d", "Ts", "2h"], text: "Ecco il 18%: arriva un re e perdi. <b>Non hai sbagliato niente</b>. Se dopo questa mano cambi gioco per rabbia, il vero errore lo fai adesso." }
          ] }
        },
        {
          say: "Quindi impara a separare <b>decisione</b> e <b>risultato</b>. Una mano persa può essere giocata benissimo, una mano vinta può essere giocata malissimo. Chi giudica solo i risultati impara le lezioni sbagliate.",
          examples: { title: "Decisione e risultato", items: [
            { cards: ["Ah", "5h"], name: "Call corretto, perso", board: ["Kh", "9h", "4c", "Jd", "2s"], text: "Avevi le pot odds giuste e il colore non è arrivato. <b>Decisione buona</b>, risultato cattivo. Rifallo uguale la prossima volta." },
            { cards: ["9c", "4d"], name: "Call sbagliato, vinto", board: ["Ks", "9h", "3d", "Qc", "9s"], text: "Hai chiamato con niente e al river hai fatto tris. <b>Decisione cattiva</b>, risultato buono. Non farti ingannare: hai solo avuto fortuna." }
          ] }
        },
        {
          say: "Ora il <b>bankroll</b>. Siccome la varianza esiste, devi avere abbastanza soldi da sopportare le serie negative senza fallire. Nel cash game la regola classica è avere almeno <b>30-50 buy-in</b> del livello a cui giochi. Un buy-in è lo stack completo, di solito 100 bb.",
          board: { title: "Regole di bankroll (cash game)", rules: [
            "Minimo <b>30 buy-in</b>, meglio <b>50</b> se sei all'inizio.",
            "Esempio: NL10 (bui 0,05/0,10 €, buy-in 10 €) → bankroll da <b>300-500 €</b>.",
            "Se scendi sotto i <b>25 buy-in</b> → scendi di livello senza vergogna.",
            "Sali di livello solo quando hai i buy-in necessari anche per quello."
          ] }
        },
        {
          say: "Perché così tanti buy-in? Perché anche un giocatore vincente può perdere per <b>settimane</b>. Una serie negativa di 15-20 buy-in è normale anche per chi è più bravo dei suoi avversari. Con un bankroll piccolo, una serie del genere ti elimina prima che la tua bravura possa emergere.",
          board: { title: "La varianza in numeri", rules: [
            "Un buon giocatore guadagna circa <b>5 bb ogni 100 mani</b>.",
            "Ma in 100 mani i risultati oscillano anche di <b>±100 bb</b>.",
            "Servono <b>decine di migliaia di mani</b> per capire se vinci davvero.",
            "Il bankroll ti tiene al tavolo mentre la statistica fa il suo lavoro."
          ] }
        },
        {
          say: "Infine il <b>tilt</b>: giocare peggio a causa delle emozioni. Non è solo rabbia dopo una bad beat. Esistono diversi tipi di tilt, e riconoscere il tuo è il primo passo per controllarlo.",
          board: { title: "I tipi di tilt", rules: [
            "<b>Tilt da ingiustizia</b>: \"Non è possibile, ancora un river!\"",
            "<b>Tilt da perdita</b>: vuoi recuperare subito i soldi persi.",
            "<b>Tilt da vincita</b>: ti senti invincibile e giochi mani che non dovresti.",
            "<b>Tilt da stanchezza</b>: dopo ore di gioco le decisioni peggiorano senza che te ne accorga."
          ] }
        },
        {
          say: "Come capisci di essere in tilt? Guarda le tue azioni, non i tuoi pensieri. Se inizi a giocare mani che normalmente butti, alzi i livelli per recuperare o non riesci a smettere, sei in tilt. In quel momento la decisione migliore è una sola: <b>alzati dal tavolo</b>.",
          examples: { title: "Segnali di tilt", items: [
            { cards: ["Qh", "6c"], name: "Q6o da UTG", tag: "Tilt", tagColor: R, text: "Dopo due bad beat apri Q6o da UTG \"perché tanto oggi va così\". È una mano grigia: stai giocando con la rabbia, non con la testa." },
            { cards: ["Ts", "8s"], name: "T8s dal BTN", tag: "Normale", tagColor: CALL, text: "Questa è un'apertura standard. Se continui a fare scelte così anche dopo una perdita, sei sotto controllo." }
          ] }
        },
        {
          say: "Ecco le regole pratiche che usano i professionisti. Scrivile da qualche parte e rispettale anche quando non ne hai voglia: soprattutto quando non ne hai voglia.",
          mood: "wow",
          board: { title: "Le tue regole", rules: [
            "<b>Stop-loss</b>: se perdi 3 buy-in in una sessione, smetti.",
            "Gioca solo se sei <b>riposato e lucido</b>. Niente poker da ubriaco o arrabbiato.",
            "Dopo una bad beat fai <b>una pausa di 5 minuti</b>.",
            "A fine sessione rivedi le mani <b>importanti</b>, non quelle in cui sei stato sfortunato.",
            "Il poker è un gioco: <b>non giocare mai soldi che ti servono</b> per vivere."
          ] }
        }
      ],
      quiz: [
        {
          q: "Vai all-in preflop con AA contro KK e perdi. Hai sbagliato?",
          examples: { title: "La mano", items: [{ cards: ["As", "Ah"], name: "Tu: AA", board: ["Kh", "8c", "3d", "Ts", "2h"], text: "Contro KK, è uscito un re." }] },
          options: ["Sì, dovevi foldare", "No, era la decisione giusta", "Sì, dovevi solo chiamare"],
          correct: 1,
          explain: "Con AA contro KK sei favorito all'82%. Perdere il 18% delle volte è varianza, non errore."
        },
        {
          q: "Giochi a NL10 (buy-in 10 €). Che bankroll minimo ti serve?",
          options: ["50 €", "100 €", "300 €"],
          correct: 2,
          explain: "La regola è almeno 30 buy-in: 30 × 10 € = 300 €. Meglio ancora 500 € se sei agli inizi."
        },
        {
          q: "Dopo tre bad beat di fila inizi ad aprire Q6o da UTG. Cosa sta succedendo?",
          options: ["Stai giocando aggressivo", "Sei in tilt", "Stai sfruttando il tavolo"],
          correct: 1,
          explain: "Giocare mani che normalmente butti dopo delle perdite è il segnale classico del tilt. Fai una pausa."
        },
        {
          q: "Il tuo bankroll scende sotto i 25 buy-in del tuo livello. Cosa fai?",
          options: ["Salgo di livello per recuperare", "Scendo di livello", "Gioco più ore"],
          correct: 1,
          explain: "Sotto i 25 buy-in il rischio di andare in rovina cresce troppo: scendi di livello e ricostruisci."
        },
        {
          q: "Hai chiamato senza le odds giuste e hai vinto al river. Come la giudichi?",
          options: ["Ottima giocata, ha funzionato", "Decisione sbagliata, risultato fortunato", "Non conta niente"],
          correct: 1,
          explain: "Giudica la decisione, non il risultato: senza odds il call perde nel lungo periodo, anche se stavolta è andata bene."
        }
      ]
    }
  });
})();
