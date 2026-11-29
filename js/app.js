/* App: router a hash, mappa del percorso, lezioni, quiz, progressi in localStorage */
(function () {
  var app = document.getElementById("app");
  var KEY = "pokerTrainer.progress.v1";

  /* ---------- Progressi ---------- */
  function loadProgress() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {}
  }
  var progress = loadProgress();

  /* ---------- Impostazioni ---------- */
  var SKEY = "pokerTrainer.settings.v1";
  var settings = { assoCattivo: true, voce: true };
  try { var st = JSON.parse(localStorage.getItem(SKEY)); if (st) for (var k in st) settings[k] = st[k]; } catch (e) {}
  function saveSettings() { try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) {} }

  /* Battuta di Asso: pesca a caso senza ripetere finché non le ha usate tutte */
  var used = {};
  function assoLine(ok) {
    var mode = settings.assoCattivo ? "cattivo" : "gentile";
    var key = mode + (ok ? "R" : "W");
    var list = ASSO_LINES[mode][ok ? "right" : "wrong"];
    if (!used[key] || used[key].length >= list.length) used[key] = [];
    var free = list.filter(function (_, i) { return used[key].indexOf(i) < 0; });
    var pick = free[Math.floor(Math.random() * free.length)];
    used[key].push(list.indexOf(pick));
    return pick;
  }
  function isDone(id) { return !!progress[id]; }
  function markDone(id, score) { progress[id] = { done: true, score: score, at: Date.now() }; saveProgress(progress); }
  function totalDone() { return Object.keys(progress).length; }
  function nextId() {
    for (var i = 1; i <= TOTAL_LESSONS; i++) if (!isDone(i)) return i;
    return null;
  }

  /* ---------- Router ---------- */
  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    var m = h.match(/^lezione\/(\d+)/);
    window.scrollTo(0, 0);
    if (window.Voice) Voice.stop();
    if (m && LESSON_INDEX[+m[1]]) return renderLesson(+m[1]);
    var t = h.match(/^allenamento\/(\w+)/);
    if (t) return renderTool(t[1]);
    renderMap();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Mappa del percorso ---------- */
  function renderMap() {
    var next = nextId();
    var pct = Math.round((totalDone() / TOTAL_LESSONS) * 100);
    var html = '<header class="topbar"><div class="brand"><span class="logo-chip"></span>Poker Trainer</div>' +
      '<div class="prog"><div class="prog-bar"><i style="width:' + pct + '%"></i></div><span>' + totalDone() + "/" + TOTAL_LESSONS + "</span></div></header>";
    html += '<div class="home">' + sidebar() + '<main class="map">';
    html += '<section class="hero-card">' + UI.mascot() +
      "<div><h1>Il tuo percorso</h1><p>" + TOTAL_LESSONS + " lezioni, dalle basi alla teoria del river. Segui il sentiero dall'alto verso il basso.</p>" +
      (next ? '<a class="btn primary" href="#/lezione/' + next + '">Continua: lezione ' + next + "</a>" : '<span class="btn primary">Percorso completato!</span>') +
      "</div></section>";

    COURSE.forEach(function (ch) {
      var done = ch.lessons.filter(function (l) { return isDone(l[0]); }).length;
      html += '<section class="chapter" id="cap-' + ch.id + '">';
      html += '<div class="chapter-card"><div class="ch-top"><span class="ch-label">' + ch.label + "</span>" +
        (ch.badge ? '<span class="badge ' + ch.badge.toLowerCase() + '">' + ch.badge + "</span>" : "") +
        '</div><h2>' + ch.name + "</h2><p>" + ch.desc + '</p><div class="ch-prog">' + done + " / " + ch.lessons.length + " completate</div></div>";
      html += '<div class="path">';
      ch.lessons.forEach(function (l, i) {
        var id = l[0], type = l[2];
        var offset = Math.round(Math.sin(i * 0.9) * 70);
        var cls = "node " + type + (isDone(id) ? " done" : "") + (id === next ? " current" : "") + (LESSONS[id] ? " full" : "");
        html += '<div class="node-row" style="transform:translateX(' + offset + 'px)">' +
          (id === next ? '<a class="start-bubble" href="#/lezione/' + id + '">INIZIA</a>' : "") +
          '<a class="' + cls + '" href="#/lezione/' + id + '" title="' + UI.esc(l[1]) + '">' +
          (isDone(id) ? UI.icon.check : UI.icon[type]) + '<span class="num">' + id + "</span></a>" +
          '<div class="node-label">' + UI.esc(l[1]) + (LESSONS[id] ? ' <em class="tag">completa</em>' : "") + "</div>" +
          "</div>";
      });
      html += "</div></section>";
    });
    html += '<footer class="foot">I progressi sono salvati solo in questo browser. ' +
      '<button class="link" id="reset">Azzera progressi</button></footer>';
    html += "</main></div>";
    app.innerHTML = html;
    document.getElementById("cattivo").onchange = function () { settings.assoCattivo = this.checked; saveSettings(); };
    document.getElementById("voce").onchange = function () { settings.voce = this.checked; saveSettings(); };
    var r = document.getElementById("reset");
    r.onclick = function () {
      if (r.dataset.armed) { progress = {}; saveProgress(progress); renderMap(); }
      else { r.dataset.armed = "1"; r.textContent = "Clicca di nuovo per confermare"; }
    };
    Array.prototype.forEach.call(document.querySelectorAll(".jump"), function (a) {
      a.onclick = function (e) {
        e.preventDefault();
        document.getElementById("cap-" + a.dataset.cap).scrollIntoView({ behavior: "smooth", block: "start" });
      };
    });
    var cur = document.querySelector(".node.current");
    if (cur && totalDone() > 0) cur.scrollIntoView({ block: "center" });
  }

  /* ---------- Pannello strumenti (a sinistra nella home) ---------- */
  function sidebar() {
    var tools = TOOLS.map(function (t) {
      return '<a class="tool" href="#/allenamento/' + t.id + '">' + UI.icon.esercizio +
        '<div><b>' + t.name + "</b><small>" + t.desc + "</small>" +
        (t.status ? '<em class="tag soon">' + t.status + "</em>" : "") + "</div></a>";
    }).join("");
    var chapters = COURSE.map(function (ch) {
      var done = ch.lessons.filter(function (l) { return isDone(l[0]); }).length;
      return '<a class="jump" href="#cap-' + ch.id + '" data-cap="' + ch.id + '"><span>' + ch.label.replace("LIVELLO ", "") + "</span>" + ch.name + "<small>" + done + "/" + ch.lessons.length + "</small></a>";
    }).join("");
    return '<aside class="side"><div class="side-sec"><div class="side-title">Allenamento</div>' + tools + "</div>" +
      '<div class="side-sec side-levels"><div class="side-title">Livelli</div>' + chapters + "</div>" +
      '<div class="side-sec"><div class="side-title">Impostazioni</div>' +
      '<label class="switch-row"><span><b>Modalità Asso cattivo</b><small>Asso ti insulta pesante quando sbagli. Spegnila per la versione gentile.</small></span>' +
      '<input type="checkbox" id="cattivo"' + (settings.assoCattivo ? " checked" : "") + '><i class="switch"></i></label>' +
      '<label class="switch-row"><span><b>Voce di Asso</b><small>Asso legge ad alta voce le spiegazioni. Tocca Asso per riascoltare.</small></span>' +
      '<input type="checkbox" id="voce"' + (settings.voce ? " checked" : "") + '><i class="switch"></i></label></div></aside>';
  }

  /* ---------- Pagina strumento ---------- */
  function renderTool(id) {
    var t = TOOLS.filter(function (x) { return x.id === id; })[0];
    if (!t) { location.hash = "#/"; return; }
    app.innerHTML = '<header class="topbar lesson-top"><a class="icon-btn" href="#/" aria-label="Torna alla mappa">' + UI.icon.home + "</a>" +
      '<div class="lt-title"><small>STRUMENTO DI ALLENAMENTO</small><b>' + t.name + "</b></div></header>" +
      '<main class="lesson"><div class="stage">' +
      UI.table({ seats: { UTG: { folded: true }, HJ: { folded: true }, CO: { stack: 92 }, BTN: { hero: true, cards: ["Qs", "Js"], stack: 92 }, SB: { folded: true }, BB: { folded: true } },
        button: "BTN", pot: 17.5, board: ["Ts", "9d", "3s"], toAct: "BTN", actions: ["Fold", "Call 6", "Raise 18"], rake: "Rake 5% (max 3 bb)" }) +
      UI.chalkboard({ title: "Come funzionerà", rules: [
        "Giochi mani complete contro avversari simulati.",
        "A fine mano rivedi ogni decisione, street per street.",
        "Per ogni errore vedi <b>cosa hai fatto</b>, <b>la giocata corretta</b> e <b>perché</b>.",
        "Le mani sbagliate tornano negli allenamenti successivi."
      ] }) + "</div>" +
      '<div class="talk">' + UI.mascot() + '<div class="bubble"><p>Questo strumento è in costruzione. Intanto continua con le lezioni: ogni concetto che impari verrà usato qui.</p>' +
      '<a class="btn primary" href="#/">Torna alle lezioni</a></div></div></main>';
  }

  /* ---------- Lezione segnaposto per i contenuti non ancora scritti ---------- */
  function placeholder(info) {
    var lvl = info.chapter.id;
    var visual = lvl <= 2
      ? { matrix: { maxTier: lvl === 1 ? 4 : 5 } }
      : { table: { seats: { UTG: { folded: true }, HJ: { folded: true }, CO: {}, BTN: { hero: true, cards: ["Kc", "Qd"] }, SB: { folded: true }, BB: {} }, button: "BTN", pot: 6, board: lvl >= 4 ? ["Js", "8h", "4d", "2c"] : ["Js", "8h", "4d"], toAct: "BTN", actions: ["Check", "Punta 1/3", "Punta 3/4"], rake: "Rake 5% (max 3 bb)" } };
    var s1 = { say: info.intro };
    for (var k in visual) s1[k] = visual[k];
    return {
      placeholder: true,
      steps: [
        s1,
        { say: "Questa lezione è in preparazione. Intanto puoi segnarla come vista e continuare il percorso.", mood: "wow",
          board: { title: info.title, rules: ["Contenuto completo <b>in arrivo</b>.", "Livello: " + info.chapter.label + " · " + info.chapter.name, "Tipo: " + (info.type === "esercizio" ? "esercizi pratici" : "lezione di teoria")] } }
      ],
      quiz: []
    };
  }

  /* ---------- Vista lezione ---------- */
  function renderLesson(id) {
    var info = LESSON_INDEX[id];
    var data = LESSONS[id] || placeholder(info);
    var state = { step: 0, phase: "steps", q: 0, score: 0, answered: false };

    function shell(inner, stepsTotal, stepNow) {
      var dots = "";
      for (var i = 0; i < stepsTotal; i++) dots += '<i class="' + (i <= stepNow ? "on" : "") + '"></i>';
      return '<header class="topbar lesson-top"><a class="icon-btn" href="#/" aria-label="Torna alla mappa">' + UI.icon.home + "</a>" +
        '<div class="lt-title"><small>' + info.chapter.label + " · Lezione " + id + "</small><b>" + UI.esc(info.title) + "</b></div>" +
        '<div class="dots">' + dots + "</div>" +
        '<button class="icon-btn voice-btn" aria-label="Voce di Asso" title="Voce di Asso">' + (settings.voce ? "🔊" : "🔇") + "</button>" +
        "</header><main class=\"lesson\">" + inner + "</main>";
    }

    function visual(s) {
      var v = "";
      if (s.board) v += UI.chalkboard(s.board);
      if (s.table) v += UI.table(s.table);
      if (s.matrix) v += UI.matrix(s.matrix);
      if (s.examples) v += UI.examples(s.examples);
      return v;
    }

    function drawStep() {
      var s = data.steps[state.step];
      var last = state.step === data.steps.length - 1;
      var nextLabel = last ? (data.quiz.length ? "Esercizio" : "Segna come vista") : "";
      var fwdBtn = last ? '<button class="btn primary fwd">' + nextLabel + "</button>"
                        : '<button class="round go fwd" aria-label="Avanti">' + UI.icon.right + "</button>";
      var nav = '<div class="nav"><button class="round back" ' + (state.step === 0 ? "disabled" : "") + ' aria-label="Indietro">' + UI.icon.left + "</button>" +
        '<span class="count">' + (state.step + 1) + " / " + data.steps.length + "</span>" + fwdBtn + "</div>";
      // prima la spiegazione, poi l'immagine, poi di nuovo i comandi in fondo
      var html = '<div class="talk">' + UI.mascot(s.mood) + '<div class="bubble"><span class="waves" aria-hidden="true"><i></i><i></i><i></i></span><p>' + s.say + "</p>" + nav + "</div></div>" +
        '<div class="stage">' + visual(s) + "</div>" +
        '<div class="bottom-nav">' + nav + "</div>";
      app.innerHTML = shell(html, data.steps.length + (data.quiz.length ? 1 : 0), state.step);
      bindVoice(s.say, document.querySelector(".talk"));
      Array.prototype.forEach.call(document.querySelectorAll(".back"), function (b) {
        b.onclick = function () { state.step--; drawStep(); };
      });
      Array.prototype.forEach.call(document.querySelectorAll(".fwd"), function (b) {
        b.onclick = function () {
          if (!last) { state.step++; drawStep(); return; }
          if (data.quiz.length) { state.phase = "quiz"; drawQuiz(); }
          else { markDone(id, null); drawEnd(); }
        };
      });
    }

    function drawQuiz() {
      var q = data.quiz[state.q];
      state.answered = false;
      var opts = q.options.map(function (o, i) {
        return '<button class="opt" data-i="' + i + '">' + UI.esc(o) + "</button>";
      }).join("");
      var html = '<div class="quiz"><div class="quiz-head">' + UI.icon.esercizio + " Esercizio · domanda " + (state.q + 1) + " di " + data.quiz.length + "</div>" +
        "<h3>" + q.q + "</h3>" +
        (q.table ? UI.table(q.table) : "") + (q.matrix ? UI.matrix(q.matrix) : "") + (q.examples ? UI.examples(q.examples) : "") +
        '<div class="opts">' + opts + "</div>" +
        '<div class="feedback" id="fb"></div></div>';
      app.innerHTML = shell(html, data.steps.length + 1, data.steps.length);
      bindVoice(q.q, null);
      Array.prototype.forEach.call(document.querySelectorAll(".opt"), function (b) {
        b.onclick = function () {
          if (state.answered) return;
          state.answered = true;
          var i = +b.dataset.i, ok = i === q.correct;
          if (ok) state.score++;
          b.classList.add(ok ? "right" : "wrong");
          document.querySelector('.opt[data-i="' + q.correct + '"]').classList.add("right");
          var fb = document.getElementById("fb");
          fb.className = "feedback show " + (ok ? "ok" : "ko");
          fb.innerHTML = '<div class="talk mini">' + UI.mascot(ok ? "" : "wow") + '<div class="bubble"><span class="waves" aria-hidden="true"><i></i><i></i><i></i></span><p><b>' + UI.esc(assoLine(ok)) + "</b> " + q.explain + "</p>" +
            '<button class="btn primary" id="nextq">' + (state.q < data.quiz.length - 1 ? "Prossima domanda" : "Vedi risultato") + "</button></div></div>";
          var line = fb.querySelector(".bubble p").innerHTML;
          bindVoice(line, fb.querySelector(".talk"));
          document.getElementById("nextq").onclick = function () {
            if (state.q < data.quiz.length - 1) { state.q++; drawQuiz(); }
            else { markDone(id, state.score + "/" + data.quiz.length); drawEnd(); }
          };
          fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      });
    }

    function drawEnd() {
      var nxt = id < TOTAL_LESSONS ? id + 1 : null;
      var scoreTxt = data.quiz.length ? "<p class=\"score\">Risposte corrette: <b>" + state.score + " / " + data.quiz.length + "</b></p>" : "";
      var html = '<div class="end">' + UI.mascot("wow") + "<h2>Lezione completata!</h2>" + scoreTxt +
        '<div class="end-btns"><a class="btn" href="#/">Torna alla mappa</a>' +
        (nxt ? '<a class="btn primary" href="#/lezione/' + nxt + '">Lezione ' + nxt + " →</a>" : "") + "</div></div>";
      app.innerHTML = shell(html, 1, 0);
      var endTalk = document.querySelector(".end");
      bindVoice("Lezione completata! " + (data.quiz.length ? "Hai fatto " + state.score + " su " + data.quiz.length + "." : ""), endTalk);
    }

    /* Collega la voce: legge il testo, anima Asso, il pulsante in alto attiva/spegne */
    function bindVoice(text, talkEl) {
      Voice.speak(text, talkEl, settings.voce);
      var vb = document.querySelector(".voice-btn");
      if (vb) vb.onclick = function () {
        settings.voce = !settings.voce; saveSettings();
        vb.textContent = settings.voce ? "🔊" : "🔇";
        if (settings.voce) Voice.speak(text, talkEl, true); else Voice.stop();
      };
      if (talkEl) {
        var m = talkEl.querySelector(".mascot");
        if (m) { m.style.cursor = "pointer"; m.title = "Tocca Asso per riascoltare"; m.onclick = function () { Voice.speak(text, talkEl, settings.voce); }; }
      }
    }

    drawStep();
  }

  /* Animazione quando premi un pulsante: piccolo "schiacciamento" + onda */
  document.addEventListener("pointerdown", function (e) {
    var el = e.target.closest && e.target.closest(".btn, .round, .opt, .node, .tool, .jump, .icon-btn, .start-bubble, .switch-row");
    if (!el || el.disabled) return;
    el.classList.remove("pressed"); void el.offsetWidth; el.classList.add("pressed");
    setTimeout(function () { el.classList.remove("pressed"); }, 300);
    if (el.matches(".node, .start-bubble")) return; // forme con parti esterne: solo lo schiacciamento
    var r = el.getBoundingClientRect();
    var dot = document.createElement("span");
    dot.className = "ripple";
    var size = Math.max(r.width, r.height) * 2;
    dot.style.width = dot.style.height = size + "px";
    dot.style.left = (e.clientX - r.left - size / 2) + "px";
    dot.style.top = (e.clientY - r.top - size / 2) + "px";
    el.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 550);
  });

  route();
})();
