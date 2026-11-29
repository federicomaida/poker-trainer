/* Componenti grafici riutilizzabili: icone, mascotte, lavagna, tavolo 6-max, matrice 13x13 */
(function () {
  var C = {};

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  C.esc = esc;

  /* ---------- Icone ---------- */
  C.icon = {
    teoria:
      '<svg viewBox="0 0 24 24" class="ico"><path d="M9 21h6v-1.5H9V21zm3-19a7 7 0 0 0-4 12.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26A7 7 0 0 0 12 2z" fill="currentColor"/></svg>',
    esercizio:
      '<svg viewBox="0 0 24 24" class="ico"><path d="M7 4h7a5 5 0 0 1 5 5v4a4 4 0 0 1-4 4H8a3 3 0 0 1-3-3V8.5A1.5 1.5 0 0 1 6.5 7H7V4zm1 15h8v2H8z" fill="currentColor"/><path d="M5 10.5h3v3H5" fill="none" stroke="#0b1226" stroke-width="1.4"/></svg>',
    check:
      '<svg viewBox="0 0 24 24" class="ico"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" fill="currentColor"/></svg>',
    left: '<svg viewBox="0 0 24 24" class="ico"><path d="M15.4 7.4 14 6l-6 6 6 6 1.4-1.4L10.8 12z" fill="currentColor"/></svg>',
    right: '<svg viewBox="0 0 24 24" class="ico"><path d="M8.6 16.6 10 18l6-6-6-6-1.4 1.4 4.6 4.6z" fill="currentColor"/></svg>',
    home: '<svg viewBox="0 0 24 24" class="ico"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" fill="currentColor"/></svg>'
  };

  /* ---------- Mascotte: "Asso", la carta animata disegnata da Federico ---------- */
  C.mascot = function (mood) {
    return '<img class="mascot' + (mood === "wow" ? " wow" : "") + '" src="img/mascotte.png" alt="Asso, la mascotte">';
  };

  /* ---------- Lavagna verde con regole in riquadri ---------- */
  C.chalkboard = function (b) {
    var rules = (b.rules || []).map(function (r) {
      return '<div class="chalk-rule">' + r + "</div>";
    }).join("");
    return (
      '<div class="chalkboard">' +
      (b.title ? '<div class="chalk-title">' + b.title + "</div>" : "") +
      '<div class="chalk-rules">' + rules + "</div>" +
      "</div>"
    );
  };

  /* ---------- Carte ---------- */
  var SUITS = { s: ["♠", "black"], h: ["♥", "red"], d: ["♦", "blue"], c: ["♣", "green"] };
  C.card = function (code, small) {
    if (code === "??") return '<div class="card back' + (small ? " sm" : "") + '"></div>';
    var r = code[0] === "T" ? "10" : code[0];
    var s = SUITS[code[1]];
    return '<div class="card ' + s[1] + (small ? " sm" : "") + '"><span class="r">' + r + '</span><span class="s">' + s[0] + "</span></div>";
  };

  /* ---------- Box esempio con carte ----------
     ex = { title, items:[{ cards:[..], name, tag, tagColor, board:[..], text }] } */
  C.examples = function (ex) {
    var items = (ex.items || []).map(function (it) {
      var cards = (it.cards || []).map(function (c) { return C.card(c); }).join("");
      var board = it.board ? '<div class="ex-board"><small>Board</small><div class="ex-cards">' + it.board.map(function (c) { return C.card(c, true); }).join("") + "</div></div>" : "";
      return '<div class="ex-item"><div class="ex-hand"><div class="ex-cards">' + cards + "</div>" +
        (it.name ? '<div class="ex-name">' + it.name + "</div>" : "") +
        (it.tag ? '<span class="ex-tag" style="background:' + (it.tagColor || "#6d4cf2") + '">' + it.tag + "</span>" : "") +
        "</div>" + board + '<div class="ex-text">' + it.text + "</div></div>";
    }).join("");
    return '<div class="examples"><div class="ex-title">🃏 ' + (ex.title || "Esempio") + "</div>" + items + "</div>";
  };

  /* ---------- Tavolo 6-max realistico ----------
     opts = {
       seats: { UTG:{stack, cards:[..], bet, folded, hero}, ... },
       pot, board:[...], button:"BTN", toAct:"HJ",
       actions:["Fold","Call 2","Raise 6"], rake:"Rake 5% (max 3bb)",
       highlight:["BTN"]
     } */
  var ORDER = ["UTG", "HJ", "CO", "BTN", "SB", "BB"];
  // posizioni dei posti attorno all'ovale (percentuali), hero in basso
  var SPOTS = [
    { x: 14, y: 30 }, { x: 50, y: 6 }, { x: 86, y: 30 },
    { x: 86, y: 72 }, { x: 50, y: 92 }, { x: 14, y: 72 }
  ];
  C.table = function (o) {
    o = o || {};
    var seats = o.seats || {};
    var heroPos = null;
    ORDER.forEach(function (p) { if (seats[p] && seats[p].hero) heroPos = p; });
    // ruota in modo che l'hero sia in basso (indice 4)
    var shift = heroPos ? (ORDER.indexOf(heroPos) - 4 + 6) % 6 : 0;
    var html = '<div class="table-wrap"><div class="felt">';
    html += '<div class="felt-logo">ALLENATORE</div>';
    ORDER.forEach(function (p, i) {
      var s = seats[p] || {};
      var spot = SPOTS[(i - shift + 6) % 6];
      var cls = "seat";
      if (s.folded) cls += " folded";
      if (o.toAct === p) cls += " acting";
      if (s.hero) cls += " hero";
      if ((o.highlight || []).indexOf(p) >= 0) cls += " hl";
      var cards = "";
      if (s.cards) cards = '<div class="seat-cards">' + s.cards.map(function (c) { return C.card(c, true); }).join("") + "</div>";
      else if (!s.folded && !s.empty) cards = '<div class="seat-cards">' + C.card("??", true) + C.card("??", true) + "</div>";
      html += '<div class="' + cls + '" style="left:' + spot.x + "%;top:" + spot.y + '%">' +
        cards +
        '<div class="seat-box"><div class="seat-pos">' + p + (s.hero ? " (Tu)" : "") + "</div>" +
        '<div class="seat-stack">' + (s.stack != null ? s.stack + " bb" : "100 bb") + "</div></div>" +
        (o.button === p ? '<div class="dealer">D</div>' : "") +
        (s.bet ? '<div class="seat-bet">' + s.bet + " bb</div>" : "") +
        "</div>";
    });
    html += '<div class="center">';
    if (o.pot != null) html += '<div class="pot">Piatto: ' + o.pot + " bb</div>";
    if (o.board && o.board.length) html += '<div class="board">' + o.board.map(function (c) { return C.card(c); }).join("") + "</div>";
    html += "</div></div>";
    if (o.toAct) {
      html += '<div class="action-bar"><div class="to-act"><span class="pulse"></span>' + o.toAct + " deve agire</div>";
      if (o.actions) html += '<div class="act-btns">' + o.actions.map(function (a, k) {
        var c = /fold/i.test(a) ? "fold" : /call|check/i.test(a) ? "call" : "raise";
        return '<span class="act ' + c + '">' + esc(a) + "</span>";
      }).join("") + "</div>";
      html += "</div>";
    }
    if (o.rake) html += '<div class="rake">' + esc(o.rake) + "</div>";
    html += "</div>";
    return html;
  };

  /* ---------- Matrice 13x13 a 9 livelli di forza ---------- */
  var RANKS = "AKQJT98765432".split("");
  C.TIERS = [
    { name: "Viola", color: "#8e44ec", text: "#fff" },
    { name: "Rosso", color: "#e5383b", text: "#fff" },
    { name: "Arancione", color: "#f77f00", text: "#fff" },
    { name: "Giallo", color: "#f6d32d", text: "#222" },
    { name: "Verde scuro", color: "#1f7a3a", text: "#fff" },
    { name: "Verde chiaro", color: "#7ed957", text: "#173" },
    { name: "Azzurro", color: "#4cc9f0", text: "#0b2a3a" },
    { name: "Bianco", color: "#f4f4f4", text: "#333" },
    { name: "Grigio", color: "#6b7280", text: "#e5e7eb" }
  ];
  // Assegnazione indicativa delle 169 mani ai 9 livelli (esempio didattico)
  var T = [
    "AA KK QQ JJ AKs",
    "TT AKo AQs AJs KQs",
    "99 88 AQo ATs KJs QJs KTs",
    "77 66 AJo KQo A5s A4s QTs JTs T9s",
    "55 44 ATo KJo A9s A8s K9s Q9s J9s 98s",
    "33 22 A7s A6s A3s A2s QJo KTo 87s 76s T8s",
    "A9o JTo QTo K8s K7s Q8s J8s 97s 86s 65s 54s",
    "A8o A7o A6o A5o A4o A3o A2o K9o Q9o J9o T9o K6s K5s K4s K3s K2s Q7s Q6s Q5s 96s 75s 64s 53s T7s"
  ];
  var tierOf = {};
  T.forEach(function (row, i) { row.split(" ").forEach(function (h) { tierOf[h] = i; }); });
  C.handName = function (r, c) {
    var a = RANKS[r], b = RANKS[c];
    if (r === c) return a + b;
    return r < c ? a + b + "s" : b + a + "o";
  };
  C.tierOf = function (h) { return tierOf[h] != null ? tierOf[h] : 8; };

  /* Espande una notazione di range in una lista di mani.
     Esempi: "QQ+", "99-77", "AK", "AKs", "ATs+", "A5s-A2s", "KQo" */
  var IDX = {}; RANKS.forEach(function (r, i) { IDX[r] = i; });
  C.expand = function (str) {
    var out = [];
    function add(h) { if (out.indexOf(h) < 0) out.push(h); }
    function combo(a, b, so) {
      if (a === b) return add(a + b);
      if (!so || so === "s") add(a + b + "s");
      if (!so || so === "o") add(a + b + "o");
    }
    str.split(",").map(function (t) { return t.trim(); }).filter(Boolean).forEach(function (t) {
      var m;
      if ((m = t.match(/^([AKQJT2-9])\1\+$/))) { for (var i = IDX[m[1]]; i >= 0; i--) add(RANKS[i] + RANKS[i]); return; }
      if ((m = t.match(/^([AKQJT2-9])\1-([AKQJT2-9])\2$/))) { for (var j = IDX[m[1]]; j <= IDX[m[2]]; j++) add(RANKS[j] + RANKS[j]); return; }
      if ((m = t.match(/^([AKQJT2-9])([AKQJT2-9])(s|o)?\+$/))) { for (var k = IDX[m[2]]; k > IDX[m[1]]; k--) combo(m[1], RANKS[k], m[3]); return; }
      if ((m = t.match(/^([AKQJT2-9])([AKQJT2-9])(s|o)?-\1([AKQJT2-9])\3?$/))) { for (var x = IDX[m[2]]; x <= IDX[m[4]]; x++) combo(m[1], RANKS[x], m[3]); return; }
      if ((m = t.match(/^([AKQJT2-9])([AKQJT2-9])(s|o)?$/))) { combo(m[1], m[2], m[3]); return; }
    });
    return out;
  };

  /* opts: { maxTier: n (mostra a colori solo fino a quel livello), onlyTier: n, legend: true, clickable: true } */
  C.matrix = function (o) {
    o = o || {};
    if (o.groups) o.groups.forEach(function (g) { g._set = C.expand(g.hands); });
    var html = '<div class="matrix-wrap">' + (o.title ? '<div class="matrix-title">' + o.title + "</div>" : "") + '<div class="matrix">';
    for (var r = 0; r < 13; r++) {
      for (var c = 0; c < 13; c++) {
        var h = C.handName(r, c), t = C.tierOf(h);
        var on = true;
        if (o.maxTier != null && t > o.maxTier) on = false;
        if (o.onlyTier != null && t !== o.onlyTier) on = false;
        var tier = C.TIERS[t];
        var style = on ? "background:" + tier.color + ";color:" + tier.text : "";
        if (o.groups) {
          on = false; style = "";
          for (var g = 0; g < o.groups.length; g++) {
            if (o.groups[g]._set.indexOf(h) >= 0) { on = true; style = "background:" + o.groups[g].color + ";color:" + (o.groups[g].text || "#fff"); break; }
          }
        }
        html += '<div class="cell' + (on ? "" : " off") + (o.clickable ? " click" : "") + '" data-hand="' + h + '" data-tier="' + t + '" style="' + style + '">' + h + "</div>";
      }
    }
    html += "</div>";
    if (o.groups) {
      html += '<div class="legend">' + o.groups.map(function (g) {
        var n = g._set.reduce(function (a, h) { return a + (h.length === 2 ? 6 : h[2] === "s" ? 4 : 12); }, 0);
        return '<span class="lg"><i style="background:' + g.color + '"></i>' + g.label + " (" + (n / 13.26).toFixed(1).replace(".", ",") + "%)</span>";
      }).join("") + "</div>";
    } else if (o.legend !== false) {
      html += '<div class="legend">' + C.TIERS.map(function (t, i) {
        return '<span class="lg"><i style="background:' + t.color + '"></i>' + (i + 1) + ". " + t.name + "</span>";
      }).join("") + "</div>";
    }
    html += "</div>";
    return html;
  };

  window.UI = C;
})();
