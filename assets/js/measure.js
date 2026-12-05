/* SWS Measure — Friday Measure and Gate G3 calculators (demonstration).
   Pure client-side. Nothing is saved or sent anywhere.
   All data shown is sample data. No student names.
   Rules: Design and Scopes v5, Section 5; sample week SWS-Y1-U07-ST1-CY-A.
   Gate G3 (Cycle C): cold words 9-10/10, dictation 7-8/8, cold passage
   accuracy 90% or better (Year 1), prompts 1 or fewer, comprehension 2/2.
   7-8/10 cold words: re-teach only the missed pattern.
   0-6/10 cold words: repeat the cycle with smaller sets.
   Only cold evidence moves a student - a practised score never does. */

(function () {
  "use strict";

  function showError(el, message) {
    el.textContent = message;
    el.hidden = false;
  }

  function clearError(el) {
    el.textContent = "";
    el.hidden = true;
  }

  function showResult(el, html) {
    el.innerHTML = html;
    el.hidden = false;
  }

  function readInt(input) {
    var raw = input.value.trim();
    if (raw === "") return null;
    var n = Number(raw);
    if (!Number.isFinite(n) || !Number.isInteger(n)) return null;
    return n;
  }

  /* ---------- Pure rules (also exposed for testing) ---------- */
  function coldVerdict(n) {
    if (n >= 9) return "Advance — Gate G3 cold-words criterion met (9–10/10).";
    if (n >= 7) return "Re-teach only the missed pattern — 7–8/10 does not advance.";
    return "Repeat the cycle with smaller sets — 0–6/10 does not advance.";
  }

  function passageCalc(correct, errors, seconds) {
    var total = correct + errors;
    var wcpm = (correct / seconds) * 60;
    var accuracy = total > 0 ? (correct / total) * 100 : 0;
    return { wcpm: wcpm, accuracy: accuracy, total: total };
  }

  function passageVerdict(accuracy, prompts) {
    var accOk = accuracy >= 90;
    var promptsOk = prompts <= 1;
    if (accOk && promptsOk) return "Meets the gate — cold passage accuracy 90% or better and prompts 1 or fewer.";
    var missing = [];
    if (!accOk) missing.push("accuracy is below 90%");
    if (!promptsOk) missing.push("prompts are more than 1");
    return "Does not meet the gate — " + missing.join(" and ") + ".";
  }

  function dictationVerdict(n) {
    if (n >= 7) return "Meets the gate — dictation 7–8/8.";
    return "Does not meet the gate — dictation is below 7/8.";
  }

  function compVerdict(n) {
    if (n === 2) return "Meets the gate — comprehension 2/2.";
    return "Does not meet the gate — comprehension is below 2/2.";
  }

  var REPAIR_ANSWERS = [
    "Dan can sing.",
    "The king sang and sang.",
    "Hang the ring on the wall."
  ];

  /* Exposed for automated checks; the page itself uses the forms below. */
  window.SWSMeasure = {
    coldVerdict: coldVerdict,
    passageCalc: passageCalc,
    passageVerdict: passageVerdict,
    dictationVerdict: dictationVerdict,
    compVerdict: compVerdict,
    repairAnswers: REPAIR_ANSWERS
  };

  /* ---------- (a) Friday Measure — cold words ---------- */
  var coldForm = document.getElementById("cold-form");
  if (coldForm) {
    coldForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = readInt(document.getElementById("cold-words"));
      var errEl = document.getElementById("cold-error");
      var resEl = document.getElementById("cold-result");
      resEl.hidden = true;
      if (n === null || n < 0 || n > 10) {
        showError(errEl, "Enter the cold words correct as a whole number from 0 to 10.");
        return;
      }
      clearError(errEl);
      showResult(resEl,
        "Cold words: <span class=\"big-number\">" + n + " / 10</span>" +
        "<span class=\"verdict\">" + coldVerdict(n) + "</span>" +
        "<br>Gate G3 (Cycle C). Only cold evidence moves a student — a practised score never does.");
    });
  }

  /* ---------- (b) Cold passage — 35 words ---------- */
  var passageForm = document.getElementById("passage-form");
  if (passageForm) {
    passageForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var correct = readInt(document.getElementById("passage-correct"));
      var errors = readInt(document.getElementById("passage-errors"));
      var seconds = readInt(document.getElementById("passage-seconds"));
      var prompts = readInt(document.getElementById("passage-prompts"));
      var errEl = document.getElementById("passage-error");
      var resEl = document.getElementById("passage-result");
      resEl.hidden = true;

      if (correct === null || correct < 0 || correct > 35) {
        showError(errEl, "Enter the words correct as a whole number from 0 to 35.");
        return;
      }
      if (errors === null || errors < 0) {
        showError(errEl, "Enter the errors as a whole number of 0 or more.");
        return;
      }
      if (correct + errors > 35) {
        showError(errEl, "Words correct plus errors cannot be more than the 35 words in the cold passage.");
        return;
      }
      if (correct + errors === 0) {
        showError(errEl, "Enter at least one word correct or one error — a passage with no words read has no accuracy.");
        return;
      }
      if (seconds === null || seconds < 1) {
        showError(errEl, "Enter the time in seconds as a whole number of 1 or more.");
        return;
      }
      if (prompts === null || prompts < 0) {
        showError(errEl, "Enter the prompts as a whole number of 0 or more.");
        return;
      }
      clearError(errEl);

      var r = passageCalc(correct, errors, seconds);
      showResult(resEl,
        "WCPM: <span class=\"big-number\">" + r.wcpm.toFixed(1) + " WCPM</span>" +
        "Accuracy: <span class=\"big-number\">" + r.accuracy.toFixed(1) + "%</span>" +
        "<span class=\"verdict\">" + passageVerdict(r.accuracy, prompts) + "</span>" +
        "<br>" + correct + " correct, " + errors + " errors, " + seconds + " seconds, " + prompts + " prompt(s). " +
        "WCPM = correct ÷ seconds × 60. Accuracy = correct ÷ (correct + errors) × 100.");
    });
  }

  /* ---------- (c) Dictation ---------- */
  var dictForm = document.getElementById("dictation-form");
  if (dictForm) {
    dictForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = readInt(document.getElementById("dictation-correct"));
      var errEl = document.getElementById("dictation-error");
      var resEl = document.getElementById("dictation-result");
      resEl.hidden = true;
      if (n === null || n < 0 || n > 8) {
        showError(errEl, "Enter the dictation words correct as a whole number from 0 to 8.");
        return;
      }
      clearError(errEl);
      showResult(resEl,
        "Dictation: <span class=\"big-number\">" + n + " / 8</span>" +
        "<span class=\"verdict\">" + dictationVerdict(n) + "</span>" +
        "<br>Gate G3 (Cycle C): dictation 7–8/8.");
    });
  }

  /* ---------- (d) Comprehension ---------- */
  var compForm = document.getElementById("comprehension-form");
  if (compForm) {
    compForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = readInt(document.getElementById("comp-correct"));
      var errEl = document.getElementById("comp-error");
      var resEl = document.getElementById("comp-result");
      resEl.hidden = true;
      if (n === null || n < 0 || n > 2) {
        showError(errEl, "Enter the comprehension questions correct as a whole number from 0 to 2.");
        return;
      }
      clearError(errEl);
      showResult(resEl,
        "Comprehension: <span class=\"big-number\">" + n + " / 2</span>" +
        "<span class=\"verdict\">" + compVerdict(n) + "</span>" +
        "<br>Gate G3 (Cycle C): comprehension 2/2. In the sample week the cold-passage questions are “Who has a big ring?” and “What did Dan and the king do?”");
    });
  }

  /* ---------- (e) Sentence repair check ---------- */
  var repairForm = document.getElementById("repair-form");
  if (repairForm) {
    repairForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var errEl = document.getElementById("repair-error");
      var resEl = document.getElementById("repair-result");
      resEl.hidden = true;
      var score = 0;
      var unanswered = [];
      for (var i = 1; i <= 3; i++) {
        var picked = repairForm.querySelector('input[name="repair-' + i + '"]:checked');
        if (!picked) { unanswered.push(i); continue; }
        if (picked.value === "correct") score++;
      }
      if (unanswered.length) {
        showError(errEl, "Choose the fixed sentence for item " + unanswered.join(", ") + " before checking.");
        return;
      }
      clearError(errEl);
      var verdict = score === 3
        ? "All three fixed — each fix is a capital plus a full stop."
        : score + " of 3 fixed — each fix is a capital plus a full stop. Check the answers below.";
      showResult(resEl,
        "Sentence repair: <span class=\"big-number\">" + score + " / 3</span>" +
        "<span class=\"verdict\">" + verdict + "</span>" +
        "<br>Answers: 1. “Dan can sing.” 2. “The king sang and sang.” 3. “Hang the ring on the wall.”");
    });
  }
})();
