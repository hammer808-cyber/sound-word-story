/* Sound, Word, Story — homepage interactions.
   Hero word builder + profile switcher. No audio, no tracking. */

(function () {
  "use strict";
  var reduced = window.swsReducedMotion || false;

  /* ---------- Hero word builder: "ring" ---------- */
  var builder = document.getElementById("hero-builder");
  if (builder) {
    var blocks = Array.prototype.slice.call(builder.querySelectorAll(".sound-block"));
    var bridge = builder.querySelector(".blend-bridge");
    var wordChip = builder.querySelector(".target-chip");
    var done = builder.querySelector(".done-check");
    var stepBtns = Array.prototype.slice.call(builder.querySelectorAll("[data-build-step]"));
    var resetBtn = builder.querySelector("[data-build-reset]");
    var timers = [];

    function clearTimers() { timers.forEach(clearTimeout); timers = []; }
    function later(fn, ms) { timers.push(setTimeout(fn, reduced ? 0 : ms)); }

    function setState(step) {
      clearTimers();
      /* Reset everything first. */
      blocks.forEach(function (b) { b.classList.add("is-hidden"); b.classList.remove("is-dim"); });
      if (bridge) bridge.classList.remove("is-done");
      if (wordChip) wordChip.hidden = true;
      if (done) { done.classList.remove("is-done"); done.querySelector(".check-box").textContent = ""; }

      stepBtns.forEach(function (b) {
        var active = b.getAttribute("data-build-step") === step;
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });

      if (step === "sound") {
        blocks.forEach(function (b, i) {
          later(function () { b.classList.remove("is-hidden"); }, 250 * (i + 1));
        });
      }
      if (step === "build") {
        blocks.forEach(function (b) { b.classList.remove("is-hidden"); });
        if (bridge) later(function () { bridge.classList.add("is-done"); }, 150);
      }
      if (step === "read") {
        blocks.forEach(function (b) { b.classList.remove("is-hidden"); });
        if (bridge) bridge.classList.add("is-done");
        if (wordChip) later(function () { wordChip.hidden = false; }, 200);
        if (done) later(function () {
          done.classList.add("is-done");
          done.querySelector(".check-box").textContent = "✓";
        }, 450);
      }
    }

    stepBtns.forEach(function (b) {
      b.addEventListener("click", function () { setState(b.getAttribute("data-build-step")); });
    });
    if (resetBtn) resetBtn.addEventListener("click", function () { setState("none"); });
    setState("none");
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
        text: "Big blocks, big type, and the most room on the page. Built for the youngest learners and anyone meeting a pattern for the first time. Same skill, same words — a younger presentation, not an easier one."
      },
      explore: {
        title: "Explore — Elementary",
        text: "The standard presentation: full legend, clear steps, roomy spacing. The reference presentation used across most of the sample resources on this site."
      },
      connect: {
        title: "Connect — Adolescent",
        text: "Same sounds, same words, same legend — a plainer, more mature frame with less decorative color outside the instructional shapes. Built for older learners who should never be handed babyish materials."
      },
      apply: {
        title: "Apply — Adult",
        text: "Compact and professional. The system stays exactly the same — blue square, pink circle, white bar, yellow target — presented the way an adult learner deserves to see it."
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
