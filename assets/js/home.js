/* Sound, Word, Story — homepage interactions.
   Hero Teach Card (two patterns, three steps) + profile switcher.
   No audio, no tracking. */

(function () {
  "use strict";
  var reduced = window.swsReducedMotion || false;

  /* ---------- Hero Teach Card: -ang (bang) / -ing (sing) ---------- */
  var builder = document.getElementById("hero-builder");
  if (builder) {
    var patternBtns = Array.prototype.slice.call(builder.querySelectorAll("[data-pattern]"));
    var panels = Array.prototype.slice.call(builder.querySelectorAll("[data-pattern-panel]"));
    var stepBtns = Array.prototype.slice.call(builder.querySelectorAll("[data-build-step]"));
    var resetBtn = builder.querySelector("[data-build-reset]");
    var timers = [];
    var pattern = "ang";
    var step = "none";

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function later(fn, ms) { timers.push(setTimeout(fn, reduced ? 0 : ms)); }

    function panel() {
      return builder.querySelector('[data-pattern-panel="' + pattern + '"]');
    }

    function render() {
      clearTimers();
      panels.forEach(function (p) { p.hidden = p.getAttribute("data-pattern-panel") !== pattern; });
      patternBtns.forEach(function (b) {
        var active = b.getAttribute("data-pattern") === pattern;
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      stepBtns.forEach(function (b) {
        var active = b.getAttribute("data-build-step") === step;
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      var p = panel();
      if (!p) return;
      var sound = p.querySelector(".teach-sound");
      var build = p.querySelector(".teach-build");
      var read = p.querySelector(".teach-read");
      var bridge = p.querySelector(".blend-bridge");
      var done = p.querySelector(".done-check");
      [sound, build, read].forEach(function (el) { if (el) el.hidden = true; });
      if (bridge) bridge.classList.remove("is-done");
      if (done) { done.classList.remove("is-done"); done.querySelector(".check-box").textContent = ""; }

      if (step === "sound" && sound) sound.hidden = false;
      if (step === "build") {
        if (sound) sound.hidden = false;
        if (build) build.hidden = false;
        if (bridge) later(function () { bridge.classList.add("is-done"); }, 150);
      }
      if (step === "read") {
        if (sound) sound.hidden = false;
        if (build) build.hidden = false;
        if (bridge) bridge.classList.add("is-done");
        if (read) later(function () { read.hidden = false; }, 200);
        if (done) later(function () {
          done.classList.add("is-done");
          done.querySelector(".check-box").textContent = "✓";
        }, 450);
      }
    }

    patternBtns.forEach(function (b) {
      b.addEventListener("click", function () { pattern = b.getAttribute("data-pattern"); render(); });
    });
    stepBtns.forEach(function (b) {
      b.addEventListener("click", function () { step = b.getAttribute("data-build-step"); render(); });
    });
    if (resetBtn) resetBtn.addEventListener("click", function () { step = "none"; render(); });
    render();
  }

  /* ---------- Homepage profile switcher ---------- */
  var switcher = document.getElementById("home-profiles");
  if (switcher) {
    var preview = document.getElementById("home-profile-preview");
    var desc = document.getElementById("home-profile-desc");
    var buttons = Array.prototype.slice.call(switcher.querySelectorAll("[data-profile]"));
    var copy = {
      discover: {
        title: "Discover — Early years",
        text: "Warm header, explicit action cue, generous whitespace. Context: play and familiar experiences — bang, ring, sing: sounds in play and music. Same ten words, same teaching — a younger presentation, not an easier one."
      },
      explore: {
        title: "Explore — Elementary",
        text: "Structured editorial header and clear numbered activities. Context: exploration and everyday discoveries — hang, ring, sing: a classroom exploration or performance. The reference presentation used across most of the sample resources on this site."
      },
      connect: {
        title: "Connect — Adolescent",
        text: "Neutral-led editorial layout with a strong black heading. Context: music, hobbies and contemporary interests — sing, ring, bang: music rehearsal and sound effects. Same sounds, same words, same legend — a plainer, more mature frame."
      },
      apply: {
        title: "Apply — Adult",
        text: "Quiet professional framing, direct instructions, no childish imagery. Context: everyday life and individual interests — hang, ring, sing: daily routines and personal interests. The system stays exactly the same, presented the way an adult learner deserves to see it."
      }
    };

    function showProfile(key) {
      buttons.forEach(function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-profile") === key ? "true" : "false");
      });
      if (preview) {
        preview.classList.remove("profile-discover", "profile-explore", "profile-connect", "profile-apply");
        preview.classList.add("profile-" + key);
      }
      if (desc && copy[key]) {
        desc.innerHTML = "<h3>" + copy[key].title + "</h3><p>" + copy[key].text + "</p>";
      }
    }

    buttons.forEach(function (b) {
      b.addEventListener("click", function () { showProfile(b.getAttribute("data-profile")); });
    });
    showProfile("explore");
  }
})();
