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
  function isDone(id) { return !!progress[id]; }
  function markDone(id, score) { progress[id] = { done: true, score: score, at: Date.now() }; saveProgress(progress); }
  function totalDone() { return Object.keys(progress).length; }
  function nextId() {
    for (var i = 1; i <= 73; i++) if (!isDone(i)) return i;
    return null;
  }

  /* ---------- Router ---------- */
  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    var m = h.match(/^lezione\/(\d+)/);
    window.scrollTo(0, 0);
    if (m && LESSON_INDEX[+m[1]]) return renderLesson(+m[1]);
    renderMap();
  }
  window.addEventListener("hashchange", route);

  /* ---------- Mappa del percorso ---------- */
  function renderMap() {
    var next = nextId();
    var pct = Math.round((totalDone() / 73) * 100);
    var html = '<header class="topbar"><div class="brand"><span class="logo-chip"></span>Poker Trainer</div>' +
      '<div class="prog"><div class="prog-bar"><i style="width:' + pct + '%"></i></div><span>' + totalDone() + "/73</span></div></header>";
    html += '<main class="map">';
    html += '<section class="hero-card">' + UI.mascot() +
      "<div><h1>Il tuo percorso</h1><p>73 lezioni, dalle basi alla teoria del river. Segui il sentiero dall'alto verso il basso.</p>" +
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
    html += "</main>";
    app.innerHTML = html;
    var r = document.getElementById("reset");
    r.onclick = function () {
      if (r.dataset.armed) { progress = {}; saveProgress(progress); renderMap(); }
      else { r.dataset.armed = "1"; r.textContent = "Clicca di nuovo per confermare"; }
    };
    var cur = document.querySelector(".node.current");
    if (cur && totalDone() > 0) cur.scrollIntoView({ block: "center" });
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
        '<div class="dots">' + dots + "</div></header><main class=\"lesson\">" + inner + "</main>";
    }

    function visual(s) {
      var v = "";
      if (s.board) v += UI.chalkboard(s.board);
      if (s.table) v += UI.table(s.table);
      if (s.matrix) v += UI.matrix(s.matrix);
      return v;
    }

    function drawStep() {
      var s = data.steps[state.step];
      var last = state.step === data.steps.length - 1;
      var nextLabel = last ? (data.quiz.length ? "Esercizio" : "Segna come vista") : "";
      var html = '<div class="stage">' + visual(s) + "</div>" +
        '<div class="talk">' + UI.mascot(s.mood) +
        '<div class="bubble"><p>' + s.say + "</p>" +
        '<div class="nav"><button class="round" id="back" ' + (state.step === 0 ? "disabled" : "") + ' aria-label="Indietro">' + UI.icon.left + "</button>" +
        '<span class="count">' + (state.step + 1) + " / " + data.steps.length + "</span>" +
        (last ? '<button class="btn primary" id="fwd">' + nextLabel + "</button>"
              : '<button class="round go" id="fwd" aria-label="Avanti">' + UI.icon.right + "</button>") +
        "</div></div></div>";
      app.innerHTML = shell(html, data.steps.length + (data.quiz.length ? 1 : 0), state.step);
      document.getElementById("back").onclick = function () { state.step--; drawStep(); };
      document.getElementById("fwd").onclick = function () {
        if (!last) { state.step++; drawStep(); return; }
        if (data.quiz.length) { state.phase = "quiz"; drawQuiz(); }
        else { markDone(id, null); drawEnd(); }
      };
    }

    function drawQuiz() {
      var q = data.quiz[state.q];
      state.answered = false;
      var opts = q.options.map(function (o, i) {
        return '<button class="opt" data-i="' + i + '">' + UI.esc(o) + "</button>";
      }).join("");
      var html = '<div class="quiz"><div class="quiz-head">' + UI.icon.esercizio + " Esercizio · domanda " + (state.q + 1) + " di " + data.quiz.length + "</div>" +
        "<h3>" + q.q + "</h3>" +
        (q.table ? UI.table(q.table) : "") + (q.matrix ? UI.matrix(q.matrix) : "") +
        '<div class="opts">' + opts + "</div>" +
        '<div class="feedback" id="fb"></div></div>';
      app.innerHTML = shell(html, data.steps.length + 1, data.steps.length);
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
          fb.innerHTML = '<div class="talk mini">' + UI.mascot(ok ? "" : "wow") + '<div class="bubble"><p><b>' + (ok ? "Giusto!" : "Non proprio.") + "</b> " + q.explain + "</p>" +
            '<button class="btn primary" id="nextq">' + (state.q < data.quiz.length - 1 ? "Prossima domanda" : "Vedi risultato") + "</button></div></div>";
          document.getElementById("nextq").onclick = function () {
            if (state.q < data.quiz.length - 1) { state.q++; drawQuiz(); }
            else { markDone(id, state.score + "/" + data.quiz.length); drawEnd(); }
          };
          fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
        };
      });
    }

    function drawEnd() {
      var nxt = id < 73 ? id + 1 : null;
      var scoreTxt = data.quiz.length ? "<p class=\"score\">Risposte corrette: <b>" + state.score + " / " + data.quiz.length + "</b></p>" : "";
      var html = '<div class="end">' + UI.mascot("wow") + "<h2>Lezione completata!</h2>" + scoreTxt +
        '<div class="end-btns"><a class="btn" href="#/">Torna alla mappa</a>' +
        (nxt ? '<a class="btn primary" href="#/lezione/' + nxt + '">Lezione ' + nxt + " →</a>" : "") + "</div></div>";
      app.innerHTML = shell(html, 1, 0);
    }

    drawStep();
  }

  route();
})();
