/* Lezioni scritte per intero. Le altre usano il modello "in arrivo" generato in app.js.
   Ogni step: { say, mood?, board?, table?, matrix?, examples? }
   examples = { title, items:[{ cards, name, tag, tagColor, board?, text }] }
   Ogni domanda del quiz: { q, table?, matrix?, examples?, options:[], correct, explain } */
(function () {
  var V = "#8e44ec", R = "#e5383b", O = "#f77f00", G = "#d4a900", VS = "#1f7a3a", VC = "#4fae2f", AZ = "#1b9fc7", B = "#9ca3af", GR = "#6b7280";

  window.LESSONS = {
    /* =====================================================================
       LEZIONE 1 · RANGE PREFLOP A COLORI
       ===================================================================== */
    1: {
      steps: [
        {
          say: "Ciao! Sono <b>Asso</b> e ti accompagno in tutto il percorso. Partiamo dalla decisione che prendi più spesso: <b>quali mani giocare prima del flop</b>. La prendi in ogni singola mano, quindi anche un piccolo errore qui, ripetuto centinaia di volte, ti costa moltissimo.",
          examples: { title: "Due mani a confronto", items: [
            { cards: ["Ah", "Kh"], name: "AKs", tag: "Fortissima", tagColor: V, text: "Due carte alte dello stesso seme. Può fare <b>coppia alta</b> con il kicker migliore, <b>colore</b> e <b>scala</b> (T-J-Q-K-A). Ha tanti modi di vincere." },
            { cards: ["7c", "2d"], name: "72o", tag: "Debolissima", tagColor: GR, text: "Carte basse, staccate e di semi diversi. Non possono stare nella stessa scala, non fanno colore insieme e anche quando fai coppia spesso qualcuno ha una coppia più alta." }
          ] }
        },
        {
          say: "Prima di tutto: quante mani esistono? Se guardi solo i <b>valori</b> e se le carte sono dello stesso seme o no, le mani diverse sono <b>169</b>. Ma ogni mano si può formare in più modi con i semi, e questi modi si chiamano <b>combinazioni</b> (o combo).",
          board: { title: "169 mani, 1326 combinazioni", rules: [
            "<b>13 coppie</b> (AA … 22): ognuna ha <b>6 combo</b>.",
            "<b>78 suited</b> (stesso seme, es. AKs): ognuna ha <b>4 combo</b>.",
            "<b>78 offsuit</b> (semi diversi, es. AKo): ognuna ha <b>12 combo</b>.",
            "Totale: 78 + 312 + 936 = <b>1326 combinazioni</b>."
          ] }
        },
        {
          say: "Vediamo le combo con le carte vere, perché questo concetto tornerà in tutte le lezioni avanzate. Nota bene: una mano offsuit è <b>3 volte più frequente</b> della stessa mano suited. Quando un avversario ha \"AK\", è molto più probabile che sia AKo.",
          examples: { title: "Contare le combinazioni", items: [
            { cards: ["As", "Ah"], name: "AA: 6 combo", tag: "Coppia", tagColor: V, text: "A♠A♥, A♠A♦, A♠A♣, A♥A♦, A♥A♣, A♦A♣. Quattro assi presi a due a due danno <b>6 coppie possibili</b>." },
            { cards: ["Ks", "Qs"], name: "KQs: 4 combo", tag: "Suited", tagColor: R, text: "K♠Q♠, K♥Q♥, K♦Q♦, K♣Q♣. Una combo per ogni seme: <b>4</b>." },
            { cards: ["Kd", "Qc"], name: "KQo: 12 combo", tag: "Offsuit", tagColor: G, text: "4 re × 4 donne = 16 modi, meno i 4 suited = <b>12</b>. Ecco perché le offsuit sono tante." }
          ] }
        },
        {
          say: "Per avere tutte le 169 mani sotto gli occhi usiamo una griglia 13×13, chiamata <b>matrice</b>. Imparare a leggerla è fondamentale: la userai in ogni lezione, per i range di apertura, di difesa, di 3-bet e così via.",
          board: { title: "Come si legge la matrice", rules: [
            "Le righe e le colonne vanno da <b>A</b> (in alto/sinistra) a <b>2</b>.",
            "<b>Diagonale</b>: le coppie (AA, KK, QQ…).",
            "<b>Sopra</b> la diagonale: le <b>suited</b>. AKs è nella riga A, colonna K.",
            "<b>Sotto</b> la diagonale: le <b>offsuit</b>. AKo è nella riga K, colonna A.",
            "Più vai in alto a sinistra, più le mani sono forti."
          ] }
        },
        {
          say: "Ecco la matrice completa. Ogni mano ha un colore che indica la sua <b>forza preflop</b> su 9 livelli: dal <b>viola</b> (le migliori in assoluto) al <b>grigio</b> (da buttare quasi sempre). Prenditi un momento per osservarla: noti che il colore \"scende\" a gradini dall'angolo in alto a sinistra?",
          matrix: {}
        },
        {
          say: "Perché una suited vale più della stessa mano offsuit? Perché ha un modo in più per vincere: il <b>colore</b>. Una mano suited fa colore entro il river circa <b>1 volta su 16</b> e, soprattutto, trova spesso un <b>progetto di colore</b> al flop, che ti permette di continuare nella mano. In media la suited ha circa il <b>2-3% di equity in più</b>.",
          examples: { title: "Stesse carte, semi diversi", items: [
            { cards: ["Kh", "Jh"], name: "KJs", tag: "Arancione", tagColor: O, board: ["Ah", "8h", "3c"], text: "Su questo flop non hai coppia, ma hai <b>progetto di colore</b>: 9 cuori nel mazzo ti danno il colore, e un K o un J possono darti coppia. Puoi continuare nella mano con fiducia." },
            { cards: ["Kh", "Jc"], name: "KJo", tag: "Verde scuro", tagColor: VS, board: ["Ah", "8h", "3c"], text: "Stesso flop, ma senza colore hai solo <b>re alto</b>: nessun progetto e una coppia di re perderebbe comunque contro un asso. Spesso devi lasciare la mano. La differenza di colore riflette proprio questo." }
          ] }
        },
        {
          say: "Il secondo fattore è quanto le carte sono <b>collegate</b>. Due carte vicine possono formare molte scale diverse, due carte lontane nessuna. Le mani collegate vincono piatti grandi quando colpiscono board pericolosi, e sono difficili da leggere per l'avversario.",
          examples: { title: "Collegate contro staccate", items: [
            { cards: ["9s", "8s"], name: "98s", tag: "Verde scuro", tagColor: VS, board: ["7d", "6c", "Ks"], text: "Hai una <b>scala bilaterale</b>: vinci con un 5 o un T. 98 può fare scala in 4 modi diversi (5-9, 6-T, 7-J, 8-Q)." },
            { cards: ["9s", "3s"], name: "93s", tag: "Grigio", tagColor: GR, text: "Tra 9 e 3 ci sono 5 carte: <b>non possono mai stare nella stessa scala</b>. Anche se è suited, resta una mano grigia." }
          ] }
        },
        {
          say: "Terzo fattore, molto importante: il <b>kicker</b> e la <b>dominazione</b>. Quando due mani condividono una carta, vince chi ha l'altra carta più alta. Una mano è <b>dominata</b> quando è quasi sempre dietro a una mano simile ma migliore. È il motivo per cui gli assi deboli offsuit sono solo bianchi.",
          examples: { title: "Dominazione in azione", items: [
            { cards: ["Ad", "Kc"], name: "AKo", tag: "Rosso", tagColor: R, board: ["As", "7h", "2d"], text: "Coppia d'assi con il <b>kicker migliore</b> possibile. Contro AJ vinci quasi sempre." },
            { cards: ["Ah", "Jd"], name: "AJo", tag: "Giallo", tagColor: G, board: ["As", "7h", "2d"], text: "Anche tu hai coppia d'assi, ma il tuo kicker è più basso. Preflop AJo contro AKo ha solo il <b>26% circa</b>: sei dominato. Più è basso il kicker, più spesso perdi piatti grossi." }
          ] }
        },
        {
          say: "E le coppie piccole? Raramente vincono senza migliorare, ma quando fanno <b>tris (set)</b> vincono piatti enormi, perché il tris è nascosto e l'avversario non ci crede. Al flop fai set circa <b>1 volta su 8,5</b> (11,8%). Per questo le coppie basse sono ottime quando il piatto può diventare grande, meno quando devi pagare tanto preflop.",
          examples: { title: "Il valore nascosto delle coppie basse", items: [
            { cards: ["4c", "4d"], name: "44", tag: "Verde scuro", tagColor: VS, board: ["Kh", "9s", "4h"], text: "Hai <b>set di 4</b>. Un avversario con KQ o AK pensa di essere avanti e mette tante fiches. Questa è la mano che rende profittevoli le coppie piccole." },
            { cards: ["4c", "4d"], name: "44", tag: "Verde scuro", tagColor: VS, board: ["Kh", "9s", "7c"], text: "Il caso più comune (7 volte su 8): non hai migliorato e ci sono carte più alte della tua coppia. Spesso devi rinunciare." }
          ] }
        },
        {
          say: "Ora i livelli uno per uno. I primi tre colori sono le mani <b>premium</b>: le giochi da ogni posizione e spesso vuoi rilanciare e rilanciare ancora. Insieme sono solo il 7% delle mani: ti capitano raramente, quindi sfruttale bene.",
          board: { title: "Livelli 1-3: le premium", rules: [
            "<b style='color:#c39bff'>1 Viola</b>: AA, KK, QQ, JJ, AKs (2,1% delle mani).",
            "<b style='color:#ff6b6e'>2 Rosso</b>: TT, AKo, AQs, AJs, KQs.",
            "<b style='color:#ffa94d'>3 Arancione</b>: 99, 88, AQo, ATs, KJs, KTs, QJs.",
            "Con queste mani <b>rilanci</b> quasi sempre: vuoi un piatto grande."
          ] },
          matrix: { maxTier: 2 }
        },
        {
          say: "I livelli centrali sono mani <b>buone ma non dominanti</b>. Si giocano bene, soprattutto dalle posizioni avanzate, ma richiedono attenzione dopo il flop. Qui trovi le coppie medie, gli assi suited piccoli (che possono fare colore al nut e scala A-5) e le suited collegate alte.",
          board: { title: "Livelli 4-6: le mani giocabili", rules: [
            "<b style='color:#f6d32d'>4 Giallo</b>: 77, 66, AJo, KQo, A5s, A4s, QTs, JTs, T9s.",
            "<b style='color:#3fbf68'>5 Verde scuro</b>: 55, 44, ATo, KJo, A9s, A8s, K9s, Q9s, J9s, 98s.",
            "<b style='color:#9ff07a'>6 Verde chiaro</b>: 33, 22, A7s, A6s, A3s, A2s, QJo, KTo, 87s, 76s, T8s.",
            "Dalla prima posizione ne giochi poche, dal bottone quasi tutte."
          ] },
          examples: { title: "Perché A5s sta più in alto di A9o?", items: [
            { cards: ["As", "5s"], name: "A5s", tag: "Giallo", tagColor: G, text: "Può fare il <b>colore massimo</b> (nut flush) e la <b>scala A-2-3-4-5</b>. Inoltre l'asso <b>blocca</b> AA e AK dell'avversario: concetto che userai nei 3-bet." },
            { cards: ["Ah", "9c"], name: "A9o", tag: "Azzurro", tagColor: AZ, text: "In uno scontro diretto all-in A9o è avanti su A5s, ma nel gioco reale è peggio: quando fa coppia d'assi è spesso dominata da AT, AJ, AQ, AK. Niente colore, poche scale: <b>vince piatti piccoli e perde piatti grandi</b>." }
          ] }
        },
        {
          say: "Gli ultimi tre colori sono mani <b>marginali</b>. L'azzurro e il bianco si giocano solo da posizioni avanzate, quando restano pochi avversari da superare, o dai bui con lo sconto. Il grigio, cioè il 60% delle mani, va buttato quasi sempre.",
          board: { title: "Livelli 7-9: le marginali", rules: [
            "<b style='color:#4cc9f0'>7 Azzurro</b>: A9o, JTo, QTo, K8s, K7s, Q8s, J8s, 97s, 86s, 65s, 54s.",
            "<b>8 Bianco</b>: assi offsuit deboli (A8o-A2o), K9o, Q9o, J9o, T9o, K6s-K2s, Q7s-Q5s…",
            "<b style='color:#9ca3af'>9 Grigio</b>: tutto il resto (circa il 60% delle mani).",
            "Regola pratica: nel dubbio, una mano grigia si folda."
          ] }
        },
        {
          say: "Ecco come si usano i colori in pratica. Più giocatori devono ancora parlare dopo di te, più è probabile che qualcuno abbia una mano forte, quindi apri meno colori. Da <b>UTG</b> apri circa fino al <b>verde scuro</b> (16% delle mani). Questa è la matrice con quei livelli.",
          matrix: { maxTier: 4 }
        },
        {
          say: "Dal <b>bottone</b>, invece, devi superare solo i due bui e avrai la posizione per tutta la mano: puoi aprire fino al <b>bianco</b>, circa il 40% delle mani. Guarda quanta differenza! Le percentuali esatte per ogni posizione le vedremo nella lezione 5: per ora ricorda il principio.",
          mood: "wow",
          matrix: { maxTier: 7 }
        },
        {
          say: "Prima dell'esercizio, gli errori più comuni dei principianti. Riconoscerli ti fa risparmiare subito molte fiches.",
          board: { title: "Errori da evitare", rules: [
            "Giocare <b>qualsiasi asso</b>: A3o, A7o da prima posizione sono mani bianche, spesso dominate.",
            "Sopravvalutare le <b>suited deboli</b>: K4s o J5s restano mani marginali.",
            "Giocare le <b>offsuit figurate</b> (QJo, KTo) da UTG: perdono contro le mani che continuano.",
            "Dimenticare la <b>posizione</b>: la stessa mano può essere un open dal BTN e un fold da UTG."
          ] }
        }
      ],
      quiz: [
        {
          q: "A che livello di colore si trova AKs?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Kh"], name: "AKs", text: "Asso e re dello stesso seme." }] },
          options: ["Viola", "Arancione", "Verde scuro"],
          correct: 0,
          explain: "AKs è nel livello più forte, insieme ad AA, KK, QQ e JJ. Fa coppia alta con il miglior kicker, colore e scala al nut."
        },
        {
          q: "Nella matrice, dove si trovano le mani offsuit?",
          options: ["Sulla diagonale", "Sopra la diagonale", "Sotto la diagonale"],
          correct: 2,
          explain: "Diagonale = coppie, sopra = suited, sotto = offsuit. AKo è nella riga K, colonna A."
        },
        {
          q: "Quante combinazioni ha una mano offsuit come KQo?",
          options: ["4", "6", "12"],
          correct: 2,
          explain: "4 re × 4 donne = 16, meno le 4 combo suited = 12. Le coppie ne hanno 6, le suited 4."
        },
        {
          q: "Board A♠ 7♥ 2♦. Tu hai AJo, l'avversario AKo. Come si chiama la tua situazione?",
          examples: { title: "La mano", items: [{ cards: ["Ah", "Jd"], name: "Tu: AJo", board: ["As", "7h", "2d"], text: "Contro A♦K♣." }] },
          options: ["Sei avanti: hai coppia d'assi", "Sei dominato: stesso asso, kicker più basso", "È un pareggio"],
          correct: 1,
          explain: "Avete entrambi coppia d'assi, ma decide il kicker: K batte J. Ecco perché gli assi con kicker debole sono pericolosi."
        },
        {
          q: "Quale mano sta più in alto nella matrice (cioè si gioca meglio)?",
          examples: { title: "Le due mani", items: [
            { cards: ["As", "5s"], name: "A5s", text: "Asso e cinque di picche." },
            { cards: ["Ah", "9c"], name: "A9o", text: "Asso e nove di semi diversi." }
          ] },
          options: ["A5s", "A9o", "Sono uguali"],
          correct: 0,
          explain: "A5s è gialla, A9o azzurra. Attenzione: all-in uno contro l'altra A9o è favorita, ma nelle mani reali A5s rende di più perché fa colore al nut e la scala A-5, e perde meno piatti grandi."
        },
        {
          q: "Guarda la matrice: di che colore è 72o?",
          matrix: {},
          options: ["Bianco", "Azzurro", "Grigio"],
          correct: 2,
          explain: "72o è considerata la mano più debole del poker: grigio, da foldare quasi sempre."
        }
      ]
    },

    /* =====================================================================
       LEZIONE 3 · POSIZIONE E INIZIATIVA
       ===================================================================== */
    3: {
      steps: [
        {
          say: "In questa lezione scopri due vantaggi che i giocatori forti sfruttano in ogni mano: la <b>posizione</b> e l'<b>iniziativa</b>. Prima conosciamo il tavolo. Al tavolo 6-max ci sono sei posti e ognuno ha un nome che dipende da dove si trova il <b>bottone del dealer</b> (la D bianca).",
          table: {
            seats: { UTG: {}, HJ: {}, CO: {}, BTN: { hero: true, cards: ["Ah", "Qh"] }, SB: { bet: 0.5 }, BB: { bet: 1 } },
            button: "BTN", pot: 1.5, rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Ecco cosa significa ogni nome. Il bottone si sposta di un posto a ogni mano, quindi a turno occuperai tutte le posizioni. I due bui sono obbligati a mettere le fiches prima di vedere le carte: <b>SB</b> mette mezzo big blind, <b>BB</b> un big blind intero.",
          board: { title: "Le sei posizioni", rules: [
            "<b>UTG</b> (Under The Gun): il primo a parlare preflop, \"sotto tiro\".",
            "<b>HJ</b> (Hijack) e <b>CO</b> (Cutoff): le posizioni centrali.",
            "<b>BTN</b> (Bottone): la posizione migliore del tavolo.",
            "<b>SB</b> e <b>BB</b> (Small e Big Blind): pagano i bui, ma postflop parlano per primi."
          ] }
        },
        {
          say: "Preflop si parla in senso orario partendo da <b>UTG</b>. I bui, che hanno già messo le fiches, parlano per ultimi. Più sei vicino a UTG, più giocatori parlano dopo di te e possono avere una mano migliore della tua.",
          board: { title: "Ordine preflop", rules: [
            "<b>UTG</b> › HJ › CO › BTN › SB › <b>BB</b>",
            "UTG ha 5 avversari che parlano dopo di lui.",
            "BTN ne ha solo 2 (i bui).",
            "Il BB chiude sempre l'azione preflop."
          ] }
        },
        {
          say: "Facciamo due conti per capire perché UTG deve giocare stretto. La probabilità che un singolo giocatore abbia una mano molto forte (TT o meglio, oppure AK) è circa il <b>3,5%</b>. Sembra poco, ma più avversari restano, più cresce la probabilità che <b>almeno uno</b> ce l'abbia.",
          examples: { title: "Stessa mano, posizione diversa", items: [
            { cards: ["Kc", "Td"], name: "KTo da UTG", tag: "Fold", tagColor: R, text: "Restano 5 avversari: circa <b>16%</b> di probabilità che qualcuno abbia TT+ o AK. E anche quando ti pagano, giocherai il resto della mano fuori posizione. KTo qui perde soldi." },
            { cards: ["Kc", "Td"], name: "KTo dal BTN", tag: "Rilancio", tagColor: VS, text: "Restano solo i bui: circa <b>7%</b>. Spesso foldano e vinci subito 1,5 bb, e se pagano avrai la posizione su di loro. Qui KTo è un rilancio profittevole." }
          ] }
        },
        {
          say: "Dal flop in poi l'ordine <b>cambia</b>: parla per primo il giocatore più vicino alla sinistra del bottone, cioè lo SB se è ancora in gioco. Il <b>BTN parla sempre per ultimo</b>. Questo è il punto chiave: la posizione conta soprattutto nelle tre street dopo il flop, dove si giocano i piatti più grandi.",
          board: { title: "Ordine postflop (flop, turn, river)", rules: [
            "<b>SB</b> › BB › UTG › HJ › CO › <b>BTN</b>",
            "Chi parla <b>dopo</b> l'avversario è <b>in posizione (IP)</b>.",
            "Chi parla <b>prima</b> è <b>fuori posizione (OOP)</b>.",
            "La posizione si valuta tra i giocatori rimasti nella mano."
          ] }
        },
        {
          say: "Guardiamo una mano reale. Hai rilanciato dal BTN con A♥Q♥ e il BB ha chiamato. Al flop K♦ 7♥ 2♣ il BB deve decidere <b>per primo</b>, senza sapere cosa farai tu. Tu invece deciderai dopo aver visto la sua azione.",
          table: {
            seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Ah", "Qh"], stack: 97.5 }, SB: { folded: true }, BB: { stack: 97.5 } },
            button: "BTN", pot: 5.5, board: ["Kd", "7h", "2c"], toAct: "BB", actions: ["Check", "Punta 2", "Punta 4"],
            rake: "Rake 5% (max 3 bb)", highlight: ["BTN"]
          }
        },
        {
          say: "Vantaggio numero 1 della posizione: <b>l'informazione</b>. Ogni azione dell'avversario ti dice qualcosa sulla sua mano prima che tu debba scegliere. Nella mano di prima, vediamo come cambia la tua decisione in base a cosa fa il BB.",
          examples: { title: "Decidi dopo aver visto l'avversario", items: [
            { cards: ["Ah", "Qh"], name: "Se BB fa check", board: ["Kd", "7h", "2c"], text: "Il check spesso indica una mano senza un re. Puoi <b>puntare piccolo</b> per farlo foldare, oppure fare check anche tu e vedere il turn <b>gratis</b>: un A o una Q ti danno coppia." },
            { cards: ["Ah", "Qh"], name: "Se BB punta", board: ["Kd", "7h", "2c"], text: "Una puntata da chi parla per primo indica spesso un re o un 7. Con solo asso alto puoi <b>foldare</b> spendendo zero, senza aver investito altro." }
          ] }
        },
        {
          say: "Vantaggio numero 2: <b>il controllo del piatto</b>. Chi è in posizione decide se l'ultima azione di ogni street sarà una puntata o un check. Con una mano media puoi tenere il piatto piccolo, con una mano forte puoi farlo crescere.",
          examples: { title: "Mano media: in posizione e fuori posizione", items: [
            { cards: ["Kh", "Jd"], name: "IP (BTN)", board: ["Ks", "8c", "4d", "Qh"], text: "Hai coppia di re con kicker J, mano buona ma non fortissima. Il BB fa check al turn: fai <b>check anche tu</b> e il piatto resta piccolo. Arrivi al river spendendo poco." },
            { cards: ["Kh", "Jd"], name: "OOP (BB)", board: ["Ks", "8c", "4d", "Qh"], text: "Stessa mano, ma parli per primo. Se fai check l'avversario può puntare grosso; se punti tu, rischi un rilancio da KQ o da una doppia coppia. Ogni scelta è più difficile." }
          ] }
        },
        {
          say: "Vantaggio numero 3: <b>realizzare l'equity</b>. L'equity è la percentuale di volte che vinci se vedi tutte le carte. Chi è fuori posizione spesso deve foldare prima di vedere le carte che lo farebbero vincere; chi è in posizione può vedere carte gratis. Così la stessa mano, in posizione, vince più spesso.",
          examples: { title: "Lo stesso progetto, due destini", items: [
            { cards: ["6c", "5c"], name: "IP", board: ["8d", "7s", "Kh"], text: "Hai una scala bilaterale (ti serve un 9 o un 4). L'avversario fa check: fai check dietro e vedi il turn <b>gratis</b>. Hai realizzato tutta la tua equity." },
            { cards: ["6c", "5c"], name: "OOP", board: ["8d", "7s", "Kh"], text: "Fai check e l'avversario punta forte. Ora devi pagare caro per vedere il turn, e lo stesso problema si ripeterà al river. Spesso sei costretto a foldare." }
          ] }
        },
        {
          say: "Ora il secondo vantaggio: l'<b>iniziativa</b>. Ce l'ha il giocatore che ha fatto l'<b>ultimo rilancio preflop</b>. Chi ha solo chiamato non ce l'ha. Perché conta? Chi rilancia preflop ha di solito il <b>range più forte</b>, perché chi chiama con le mani migliori avrebbe rilanciato a sua volta.",
          board: { title: "Chi ha l'iniziativa?", rules: [
            "CO rilancia, BB chiama → iniziativa al <b>CO</b>.",
            "CO rilancia, BTN fa 3-bet, CO chiama → iniziativa al <b>BTN</b>.",
            "Chi ha l'iniziativa può <b>puntare per primo</b> il colpo (C-bet).",
            "Molti flop favoriscono chi ha rilanciato."
          ] }
        },
        {
          say: "Vediamo l'iniziativa in un esempio. Il CO rilancia, il BB chiama. Al flop arriva A♠ K♦ 5♣. Il CO può avere tutte le mani forti: AA, KK, AK, AQ. Il BB quasi mai, perché con AA, KK e AK avrebbe fatto 3-bet. Questo flop <b>favorisce chi ha l'iniziativa</b>, e il CO può puntare spesso.",
          table: {
            seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { hero: true, cards: ["Qs", "Jh"], stack: 97.5 }, BTN: { folded: true }, SB: { folded: true }, BB: { stack: 97.5 } },
            button: "BTN", pot: 5.5, board: ["As", "Kd", "5c"], toAct: "BB", actions: ["Check", "Punta 2"], rake: "Rake 5% (max 3 bb)"
          },
          examples: { title: "Perché qui il CO punta anche senza coppia", items: [
            { cards: ["Qs", "Jh"], name: "CO: QJo", board: ["As", "Kd", "5c"], text: "Non hai niente, ma il BB sa che tu hai molti assi e re nel tuo range. Una puntata piccola lo fa foldare spesso, e se arriva un T fai <b>scala</b>." }
          ] }
        },
        {
          say: "Mettendo insieme posizione e iniziativa ottieni quattro situazioni, dalla migliore alla peggiore. La regola pratica: cerca di essere spesso nella prima situazione ed evita, quando puoi, l'ultima.",
          mood: "wow",
          board: { title: "Le quattro situazioni", rules: [
            "1. <b>In posizione + iniziativa</b> (es. BTN rilancia, BB chiama): la migliore.",
            "2. <b>Fuori posizione + iniziativa</b> (es. CO rilancia, BTN chiama).",
            "3. <b>In posizione senza iniziativa</b> (es. BTN chiama il rilancio del CO).",
            "4. <b>Fuori posizione senza iniziativa</b> (es. SB chiama il rilancio di HJ): la più difficile."
          ] }
        },
        {
          say: "Cosa cambia nel tuo gioco da subito? Tre regole semplici che tutti i giocatori forti seguono. Nelle prossime lezioni le trasformeremo in range precisi.",
          board: { title: "Regole pratiche", rules: [
            "<b>Apri più mani</b> man mano che ti avvicini al bottone.",
            "Fuori posizione preferisci <b>rilanciare o foldare</b> piuttosto che chiamare.",
            "Con mani medie <b>in posizione</b> sfrutta i check per vedere carte gratis.",
            "Il BB può difendere tante mani perché ha lo <b>sconto</b>: lo vedremo nella lezione 6."
          ] },
          examples: { title: "Esempio della regola 2", items: [
            { cards: ["Ac", "Jd"], name: "SB contro BTN", tag: "3-bet", tagColor: VS, text: "Il BTN rilancia e tu sei nello SB con AJo. Se chiami giocherai tutta la mano <b>fuori posizione e senza iniziativa</b>. Meglio un <b>3-bet</b>: prendi l'iniziativa e spesso vinci subito." }
          ] }
        }
      ],
      quiz: [
        {
          q: "Preflop, chi parla per primo?",
          options: ["SB", "UTG", "BTN"],
          correct: 1,
          explain: "Preflop parla per primo UTG, perché i bui hanno già messo le fiches. Postflop invece parla per primo lo SB."
        },
        {
          q: "Al flop sono rimasti SB e BTN. Chi parla per primo?",
          options: ["SB", "BTN"],
          correct: 0,
          explain: "Postflop parla per primo chi è più vicino alla sinistra del bottone. Il BTN parla sempre per ultimo: è in posizione su tutti."
        },
        {
          q: "In questa mano chi è in posizione al flop?",
          table: {
            seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { stack: 94 }, BTN: { folded: true }, SB: { folded: true }, BB: { hero: true, cards: ["9s", "8s"], stack: 94 } },
            button: "BTN", pot: 12.5, board: ["Td", "6s", "3h"], toAct: "BB", actions: ["Check", "Punta 4", "Punta 8"]
          },
          options: ["BB (tu)", "CO", "Nessuno"],
          correct: 1,
          explain: "Postflop il BB parla prima del CO: il CO è in posizione, tu sei fuori posizione. Dovrai decidere senza sapere cosa farà lui."
        },
        {
          q: "CO rilancia, BTN fa 3-bet, CO chiama. Chi ha l'iniziativa?",
          options: ["CO", "BTN", "BB"],
          correct: 1,
          explain: "L'iniziativa è di chi ha fatto l'ultimo rilancio preflop: il BTN con il 3-bet. In più il BTN è anche in posizione: situazione ideale per lui."
        },
        {
          q: "CO rilancia, BB chiama. Flop A♠ K♦ 5♣. Chi è favorito da questo board?",
          examples: { title: "Il flop", items: [{ cards: ["As", "Kd", "5c"], name: "Flop", text: "Asso, re e una carta bassa di semi diversi." }] },
          options: ["Il CO, che ha rilanciato", "Il BB, che ha chiamato", "Nessuno dei due"],
          correct: 0,
          explain: "Il CO ha nel suo range AA, KK e AK, che il BB avrebbe rilanciato preflop. Le carte alte favoriscono chi ha l'iniziativa."
        },
        {
          q: "Tu hai KTo. Da quale posizione è un rilancio profittevole?",
          examples: { title: "La mano", items: [{ cards: ["Kc", "Td"], name: "KTo", text: "Re e dieci di semi diversi." }] },
          options: ["Da UTG", "Dal BTN", "Da entrambe"],
          correct: 1,
          explain: "Dal BTN restano solo due avversari e avrai la posizione. Da UTG restano cinque avversari e giocheresti fuori posizione: è un fold."
        }
      ]
    },

    /* =====================================================================
       LEZIONE 4 · POT ODDS ED EQUITY
       ===================================================================== */
    4: {
      steps: [
        {
          say: "Questa è la matematica più importante del poker, e ti prometto che bastano una divisione e due moltiplicazioni. L'idea di base è semplice: ogni volta che chiami una puntata, stai facendo una <b>scommessa</b>. Una scommessa è buona se <b>quanto puoi vincere</b> ripaga abbastanza <b>quanto spesso perdi</b>.",
          board: { title: "Un gioco per capire", rules: [
            "Lanciamo una moneta: se esce testa vinci 3 €, se esce croce perdi 1 €.",
            "Perdi metà delle volte, ma quando vinci prendi il triplo.",
            "Su 100 lanci: +150 € − 50 € = <b>+100 €</b>. Ti conviene giocare!",
            "Il poker funziona così: confronti il <b>prezzo</b> con la <b>probabilità</b>."
          ] }
        },
        {
          say: "Due parole che userai sempre. L'<b>equity</b> è la percentuale di volte che la tua mano vince se si vedono tutte le carte. Le <b>pot odds</b> sono il prezzo che paghi rispetto al piatto che puoi vincere. Se la tua equity è maggiore dell'equity richiesta dalle pot odds, il call guadagna nel lungo periodo.",
          examples: { title: "Esempi di equity", items: [
            { cards: ["Ah", "Kh"], name: "AKs contro QQ", text: "Preflop, all-in: AKs vince circa il <b>46%</b> delle volte, QQ il <b>54%</b>. Quasi un lancio di moneta." },
            { cards: ["Jh", "Th"], name: "Progetto di colore", board: ["Ah", "8h", "3c"], text: "Contro un avversario con un asso, se vedi turn e river vinci circa il <b>35%</b> delle volte: ogni cuori ti dà il colore." }
          ] }
        },
        {
          say: "Ora le pot odds, con un esempio passo per passo. Il piatto è di 10 bb e l'avversario punta 5 bb. Nel piatto ora ci sono 15 bb, e tu devi mettere 5 bb per provare a vincerli. Se chiami, il piatto finale sarà di 20 bb.",
          board: { title: "Passo per passo", rules: [
            "1. Piatto prima della puntata: <b>10 bb</b>.",
            "2. L'avversario punta <b>5 bb</b> → nel piatto ci sono 15 bb.",
            "3. Tu chiami <b>5 bb</b> → il piatto finale è 20 bb.",
            "4. Paghi 5 su 20: la tua parte è <b>5 ÷ 20 = 25%</b>.",
            "Ti serve vincere almeno <b>1 volta su 4</b> per andare in pari."
          ] }
        },
        {
          say: "Ecco la formula generale che hai appena usato. Dividi quanto devi chiamare per il piatto finale, cioè il piatto più la puntata più il tuo call. Il risultato è l'<b>equity minima</b> che ti serve.",
          board: { title: "La formula", rules: [
            "Equity richiesta = <b>call ÷ (piatto + puntata + call)</b>",
            "Piatto 10, puntata 5: 5 ÷ 20 = <b>25%</b>",
            "Piatto 12, puntata 4: 4 ÷ 20 = <b>20%</b>",
            "Piatto 9, puntata 9: 9 ÷ 27 = <b>33%</b>"
          ] }
        },
        {
          say: "Le size delle puntate sono quasi sempre le stesse, quindi ti conviene imparare a memoria questa tabellina. Al tavolo non avrai tempo per i conti: guardi la size e sai già quanta equity ti serve. Nota che <b>più grande è la puntata, più equity ti serve</b>.",
          board: { title: "Tabellina rapida", rules: [
            "Puntata da <b>1/3</b> del piatto → ti serve il <b>20%</b>",
            "Puntata da <b>1/2</b> del piatto → ti serve il <b>25%</b>",
            "Puntata da <b>2/3</b> del piatto → ti serve il <b>28,5%</b>",
            "Puntata <b>pari al piatto</b> → ti serve il <b>33%</b>",
            "Puntata da <b>2 volte</b> il piatto → ti serve il <b>40%</b>"
          ] }
        },
        {
          say: "Come calcoli la tua equity al tavolo? Contando gli <b>outs</b>: le carte ancora nel mazzo che ti fanno passare in vantaggio. Ecco i tre progetti più comuni, con le carte vere. Impara questi tre numeri: <b>9, 8 e 4</b>.",
          examples: { title: "Contare gli outs", items: [
            { cards: ["Jh", "Th"], name: "Progetto colore", tag: "9 outs", tagColor: R, board: ["Ah", "8h", "3c"], text: "Ci sono 13 cuori nel mazzo, 4 li vedi già (2 tue e 2 sul board): ne restano <b>9</b>." },
            { cards: ["9s", "8d"], name: "Scala bilaterale", tag: "8 outs", tagColor: O, board: ["7c", "6h", "2s"], text: "Ti serve un <b>5</b> o un <b>T</b>: 4 + 4 = <b>8 outs</b>. Si chiama bilaterale perché si chiude da due lati." },
            { cards: ["9s", "8d"], name: "Gutshot (scala interna)", tag: "4 outs", tagColor: G, board: ["Jc", "7h", "2s"], text: "Ti serve solo un <b>T</b> per fare 7-8-9-T-J: <b>4 outs</b>." }
          ] }
        },
        {
          say: "Attenzione agli <b>outs sporchi</b>: carte che sembrano aiutarti ma in realtà fanno vincere l'avversario, o non ti mettono davanti. Contali con onestà, altrimenti sovrastimi la tua equity e chiami troppo.",
          examples: { title: "Outs puliti e outs sporchi", items: [
            { cards: ["Kh", "Qd"], name: "Overcard", board: ["As", "7c", "2d"], text: "Pensi: \"un K o una Q mi danno coppia, 6 outs\". Ma se l'avversario ha un asso, la tua coppia di re perde comunque: quegli outs valgono <b>zero</b>." },
            { cards: ["Jh", "Th"], name: "Colore su board accoppiato", board: ["8h", "8c", "3h", "Kd"], text: "Hai 9 outs per il colore, ma se l'avversario ha già un tris di 8, il 3♥ o un K♥ potrebbero dargli <b>full</b>. Alcuni outs non sono sicuri." }
          ] }
        },
        {
          say: "Ora trasformiamo gli outs in percentuale con la <b>regola del 2 e del 4</b>. Al turn (manca una carta) moltiplichi gli outs per 2. Al flop, se vedrai sia turn che river senza altre puntate (per esempio sei all-in), moltiplichi per 4. Se al flop affronti una puntata e al turn ce ne sarà un'altra, usa il ×2: ti stai pagando una carta sola.",
          board: { title: "Regola del 2 e del 4", rules: [
            "<b>Turn → river</b> (1 carta): outs × <b>2</b>",
            "<b>Flop → river</b> (2 carte, se sei all-in): outs × <b>4</b>",
            "9 outs: ~18% / ~36% (valori esatti: 19,6% e 35%)",
            "8 outs: ~16% / ~32% · 4 outs: ~8% / ~16%"
          ] }
        },
        {
          say: "Mettiamo tutto insieme. Sei al turn con A♥5♥ e progetto di colore. Il piatto è di 20 bb e il BB punta 10 bb. Prova a fare i conti da solo prima di andare avanti: quanta equity ti serve e quanta ne hai?",
          table: {
            seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Ah", "5h"], stack: 85 }, SB: { folded: true }, BB: { stack: 75, bet: 10 } },
            button: "BTN", pot: 20, board: ["Kh", "9h", "4c", "Jd"], toAct: "BTN", actions: ["Fold", "Call 10", "Raise 30"],
            rake: "Rake 5% (max 3 bb)"
          }
        },
        {
          say: "Ecco la soluzione. Ti serve il 25% ma hai circa il 19,6%: con le sole pot odds è un <b>fold</b>. Per capire bene perché, calcoliamo quanto guadagni o perdi in media se chiami: si chiama <b>valore atteso (EV)</b>.",
          board: { title: "Soluzione: fold", rules: [
            "Equity richiesta: 10 ÷ (20 + 10 + 10) = <b>25%</b>",
            "Equity: 9 outs su 46 carte = <b>19,6%</b> (regola del 2: ~18%)",
            "EV del call: 19,6% × 30 bb − 80,4% × 10 bb = 5,9 − 8,0 = <b>−2,1 bb</b>",
            "Ogni volta che chiami qui perdi in media <b>2,1 bb</b>."
          ] }
        },
        {
          say: "Cambiamo solo la size: stesso piatto di 20 bb, stessa mano, ma il BB punta <b>5 bb</b> invece di 10. Ora il prezzo è molto più basso e il call diventa profittevole. Vedi come la stessa mano può essere un fold o un call solo in base al prezzo?",
          mood: "wow",
          table: {
            seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Ah", "5h"], stack: 85 }, SB: { folded: true }, BB: { stack: 80, bet: 5 } },
            button: "BTN", pot: 20, board: ["Kh", "9h", "4c", "Jd"], toAct: "BTN", actions: ["Fold", "Call 5", "Raise 18"],
            rake: "Rake 5% (max 3 bb)"
          },
          board: { title: "Soluzione: call", rules: [
            "Equity richiesta: 5 ÷ (20 + 5 + 5) = <b>16,7%</b>",
            "Equity: <b>19,6%</b> → è maggiore, quindi <b>call</b>",
            "EV: 19,6% × 25 bb − 80,4% × 5 bb = 4,9 − 4,0 = <b>+0,9 bb</b>"
          ] }
        },
        {
          say: "Ultima cosa: le pot odds sono il punto di partenza, non tutta la storia. Ci sono fattori che rendono un call migliore o peggiore di quello che dicono i numeri. Li approfondiremo nelle prossime lezioni.",
          board: { title: "Cosa i numeri non dicono (ancora)", rules: [
            "<b>Implied odds</b>: se chiudi il colore puoi vincere altre fiches al river (lezione 8).",
            "<b>Reverse implied odds</b>: a volte chiudi il progetto e perdi lo stesso, contro un progetto più alto.",
            "<b>Rake</b>: la sala trattiene una parte del piatto, quindi ti serve un po' più di equity (lezione 18).",
            "<b>Posizione</b>: fuori posizione realizzi meno equity (lezione 3)."
          ] }
        }
      ],
      quiz: [
        {
          q: "Il piatto è 30 bb e l'avversario punta 15 bb. Quanta equity ti serve per chiamare?",
          options: ["15%", "25%", "50%"],
          correct: 1,
          explain: "15 ÷ (30 + 15 + 15) = 15 ÷ 60 = 25%. Una puntata da metà piatto chiede sempre il 25%."
        },
        {
          q: "Quanti outs hai per fare colore o scala?",
          examples: { title: "La mano", items: [{ cards: ["Jh", "Th"], name: "Tu: J♥T♥", board: ["9h", "8c", "2h"], text: "Due cuori sul board e una scala aperta 8-9-T-J." }] },
          options: ["9", "15", "17"],
          correct: 1,
          explain: "9 cuori per il colore + 8 carte per la scala (4 Q e 4 sette). Ma Q♥ e 7♥ sono già contate nel colore: 9 + 6 = 15 outs. Non contare due volte la stessa carta!"
        },
        {
          q: "Al flop hai una scala bilaterale (8 outs) e sei all-in. Quanta equity hai circa?",
          examples: { title: "La mano", items: [{ cards: ["9s", "8d"], name: "Tu: 9♠8♦", board: ["7c", "6h", "2s"], text: "Ti serve un 5 o un T." }] },
          options: ["~16%", "~32%", "~50%"],
          correct: 1,
          explain: "All-in al flop vedi due carte: 8 outs × 4 = circa 32% (valore esatto 31,5%)."
        },
        {
          q: "Turn: piatto 24 bb, il BB punta 6 bb. Hai progetto di colore (9 outs). Cosa fai?",
          table: {
            seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { folded: true }, BTN: { hero: true, cards: ["Js", "Ts"], stack: 80 }, SB: { folded: true }, BB: { stack: 70, bet: 6 } },
            button: "BTN", pot: 24, board: ["As", "7s", "3d", "2c"], toAct: "BTN", actions: ["Fold", "Call 6", "Raise 20"]
          },
          options: ["Fold", "Call"],
          correct: 1,
          explain: "Serve 6 ÷ (24 + 6 + 6) = 16,7%. Hai circa il 19,6%: il call è profittevole."
        },
        {
          q: "Turn: piatto 20 bb, l'avversario punta 10 bb. Hai solo un gutshot (4 outs). Cosa fai?",
          examples: { title: "La mano", items: [{ cards: ["9s", "8d"], name: "Tu: 9♠8♦", board: ["Jc", "7h", "2s", "Kd"], text: "Ti serve solo un T." }] },
          options: ["Fold", "Call"],
          correct: 0,
          explain: "Ti serve il 25%, ma con 4 outs al turn hai circa l'8%. Chiamare qui perde molte fiches: fold."
        },
        {
          q: "Hai K♥Q♦ su A♠ 7♣ 2♦ e l'avversario ha un asso. Quanti outs puliti hai?",
          examples: { title: "La mano", items: [{ cards: ["Kh", "Qd"], name: "Tu: K♥Q♦", board: ["As", "7c", "2d"], text: "L'avversario ha coppia d'assi." }] },
          options: ["6", "3", "0 (quasi nessuno)"],
          correct: 2,
          explain: "Un K o una Q ti danno coppia, ma la coppia d'assi resta più alta. Ti servirebbero due carte (es. K e Q) per vincere: quegli outs sono sporchi."
        }
      ]
    }
  };
})();
