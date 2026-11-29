/* Voce di Asso: legge i testi con la sintesi vocale del browser (italiano)
   e anima la mascotte mentre parla. Se la voce è spenta o non disponibile,
   Asso si anima comunque per un tempo proporzionale al testo. */
(function () {
  var synth = window.speechSynthesis || null;
  var voice = null;
  var timer = null;
  var current = null;

  function pickVoice() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^it/i.test(v.lang); });
    // preferisci voci maschili/naturali se esistono, altrimenti la prima italiana
    voice = vs.filter(function (v) { return /luca|diego|cosimo|male|google/i.test(v.name); })[0] || vs[0] || null;
  }
  if (synth) { pickVoice(); synth.onvoiceschanged = pickVoice; }

  var RANK = { A: "asso", K: "re", Q: "donna", J: "jack", T: "dieci" };
  var SUIT = { "♠": "picche", "♥": "cuori", "♦": "quadri", "♣": "fiori" };
  function rank(r) { return RANK[r] || r; }
  var PAIR = { A: "d'assi", K: "di re", Q: "di donne", J: "di jack", T: "di dieci" };

  /* Trasforma il testo della lezione in una frase leggibile ad alta voce */
  function toSpeech(html) {
    var d = document.createElement("div");
    d.innerHTML = html;
    var t = d.textContent || "";
    t = t.replace(/(10|[AKQJT2-9])([♠♥♦♣])/g, function (_, r, s) { return " " + rank(r) + " di " + SUIT[s] + " "; });
    t = t.replace(/\b([AKQJT2-9])([AKQJT2-9])(s|o)?\b/g, function (m, a, b, so, off, all) {
      var after = all.slice(off + m.length, off + m.length + 4);
      // solo numeri (es. "24 bb", "44%") non sono mani
      if (!so && !/[AKQJT]/.test(a + b) && (a !== b || /^\s*(bb|%|€)/.test(after))) return m;
      if (a === b && !so) return "coppia " + (PAIR[a] || "di " + a);
      return rank(a) + " " + rank(b) + (so === "s" ? " suited" : so === "o" ? " offsuit" : "");
    });
    t = t.replace(/(\S)\+(?=[\s,.)]|$)/g, "$1 o meglio");
    var W = [
      [/\bbb\b/g, "big blind"], [/\bBTN\b/g, "bottone"], [/\bUTG\b/g, "u ti gi"], [/\bHJ\b/g, "hijack"],
      [/\bCO\b/g, "cutoff"], [/\bSB\b/g, "small blind"], [/\bBB\b/g, "big blind"], [/\bOOP\b/g, "fuori posizione"],
      [/\bIP\b/g, "in posizione"], [/\bEV\b/g, "valore atteso"], [/\bSRP\b/g, "piatto single raised"],
      [/\b3BP\b/g, "piatto tre bet"], [/\b4BP\b/g, "piatto quattro bet"], [/\bSPR\b/g, "esse pi erre"],
      [/\bMDF\b/g, "emme di effe"], [/\bGTO\b/g, "gi ti o"], [/(\d)-bet/g, "$1 bet"],
      [/×/g, " per "], [/÷/g, " diviso "], [/→|›/g, ", "], [/≥/g, " maggiore o uguale a "], [/</g, " minore di "],
      [/~/g, "circa "], [/1\/3/g, "un terzo"], [/1\/2/g, "metà"], [/2\/3/g, "due terzi"], [/€/g, " euro"]
    ];
    W.forEach(function (w) { t = t.replace(w[0], w[1]); });
    return t.replace(/\s+/g, " ").trim();
  }

  function setTalking(el, on) {
    if (!el) return;
    el.classList.toggle("speaking", on);
  }

  function stop() {
    if (synth) synth.cancel();
    clearTimeout(timer);
    setTalking(current, false);
    current = null;
  }

  /* html: testo da leggere; el: il blocco .talk da animare; enabled: voce attiva */
  function speak(html, el, enabled) {
    stop();
    current = el;
    var text = toSpeech(html);
    setTalking(el, true);
    var fellBack = false;
    var fallback = function () {
      if (fellBack || current !== el) return;
      fellBack = true;
      setTalking(el, true);
      clearTimeout(timer);
      timer = setTimeout(function () { setTalking(el, false); }, Math.min(9000, 900 + text.length * 45));
    };
    if (!enabled || !synth) return fallback();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "it-IT";
    if (voice) u.voice = voice;
    u.rate = 1.02;
    u.pitch = 1.05;
    u.onend = function () { if (current === el && !fellBack) setTalking(el, false); };
    u.onerror = function (e) { if (e.error !== "interrupted" && e.error !== "canceled") fallback(); };
    synth.speak(u);
    // se la voce non parte (nessuna voce italiana o browser bloccato) Asso si anima lo stesso
    timer = setTimeout(function () { if (!synth.speaking) fallback(); }, 1200);
  }

  window.Voice = { speak: speak, stop: stop, available: !!synth, toSpeech: toSpeech };
})();
