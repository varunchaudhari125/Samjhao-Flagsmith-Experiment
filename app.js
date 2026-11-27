(function () {
  var cfg = window.SAMJHAO_CONFIG, concepts = window.CONCEPTS;
  var $ = function (id) { return document.getElementById(id); };
  var screens = ["start", "concept", "quiz", "done"];
  function show(name) { screens.forEach(function (s) { $("screen-" + s).classList.toggle("hidden", s !== name); }); }

  // Stable anonymous identity: Flagsmith needs the same ID for the flag and the events.
  function userId() {
    var id = null;
    try { id = localStorage.getItem("samjhao_uid"); } catch (e) {}
    if (!id) {
      id = "u_" + Math.random().toString(36).slice(2) + Date.now().toString(36);
      try { localStorage.setItem("samjhao_uid", id); } catch (e) {}
    }
    return id;
  }

  var variant = null, index = 0, score = 0;

  function renderConcept() {
    var c = concepts[index];
    $("progress").textContent = "Concept " + (index + 1) + " of " + concepts.length;
    $("c-title").textContent = c.title;
    $("c-text").textContent = c[variant];
    show("concept");
  }

  function renderQuiz() {
    var c = concepts[index];
    $("q-progress").textContent = "Question " + (index + 1) + " of " + concepts.length;
    $("q-text").textContent = c.question;
    $("feedback").textContent = "";
    $("btn-next").classList.add("hidden");
    var box = $("options"); box.innerHTML = "";
    c.options.forEach(function (text, i) {
      var b = document.createElement("button");
      b.className = "opt"; b.textContent = text;
      b.onclick = function () { answer(i, b); };
      box.appendChild(b);
    });
    show("quiz");
  }

  function answer(i, btn) {
    var c = concepts[index];
    var all = document.querySelectorAll(".opt");
    all.forEach(function (o) { o.disabled = true; });
    if (i === c.answer) {
      score++;
      btn.classList.add("right");
      $("feedback").textContent = "Correct!";
      // The ONE success event of the experiment.
      flagsmith.trackEvent(cfg.eventName, { value: 1 });
    } else {
      btn.classList.add("wrong");
      all[c.answer].classList.add("right");
      $("feedback").textContent = "Not quite. The right answer is highlighted.";
    }
    $("btn-next").textContent = index === concepts.length - 1 ? "Finish" : "Next";
    $("btn-next").classList.remove("hidden");
  }

  $("btn-quiz").onclick = renderQuiz;
  $("btn-next").onclick = function () {
    index++;
    if (index < concepts.length) { renderConcept(); }
    else {
      $("score").textContent = score;
      show("done");
      flagsmith.flushEvents().catch(function () {});
    }
  };
  $("btn-start").onclick = function () { index = 0; score = 0; renderConcept(); };

  window.addEventListener("pagehide", function () { try { flagsmith.flushEvents(); } catch (e) {} });

  // Start-up: init Flagsmith, identify, and read the experiment flag (this records the exposure).
  function ready(v) {
    variant = v;
    var b = $("btn-start"); b.disabled = false; b.textContent = "Start";
  }
  if (!cfg.environmentID || cfg.environmentID.indexOf("PASTE_") === 0) {
    $("load-note").textContent = "Setup needed: add your Flagsmith key in config.js. (Preview mode: English.)";
    ready("english");
    return;
  }
  flagsmith.init({ environmentID: cfg.environmentID, enableEvents: true })
    .then(function () { return flagsmith.identify(userId()); })
    .then(function () {
      var flag = flagsmith.getExperimentFlag(cfg.flagName);
      var v = flag && flag.value;
      if (v !== "english" && v !== "hinglish") { v = "english"; } // safe fallback, e.g. flag off
      ready(v);
    })
    .catch(function () {
      $("load-note").textContent = "Could not reach the experiment service. Showing the default version.";
      ready("english");
    });
})();
