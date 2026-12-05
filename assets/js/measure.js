/* SWS Measure — working calculators (demonstration).
   Pure client-side. Nothing is saved or sent anywhere.
   All data shown is sample data. */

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

  /* ---------- Reading accuracy ---------- */
  var accForm = document.getElementById("accuracy-form");
  if (accForm) {
    accForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var attempted = readInt(document.getElementById("acc-attempted"));
      var errors = readInt(document.getElementById("acc-errors"));
      var errEl = document.getElementById("acc-error");
      var resEl = document.getElementById("acc-result");
      resEl.hidden = true;

      if (attempted === null || attempted < 1) {
        showError(errEl, "Enter the words attempted as a whole number of 1 or more.");
        return;
      }
      if (errors === null || errors < 0) {
        showError(errEl, "Enter the errors as a whole number of 0 or more.");
        return;
      }
      if (errors > attempted) {
        showError(errEl, "Errors cannot be more than the words attempted.");
        return;
      }
      clearError(errEl);

      var accuracy = ((attempted - errors) / attempted) * 100;
      var band;
      if (accuracy >= 95) band = "Independent";
      else if (accuracy >= 90) band = "Instructional";
      else band = "Frustration";
      showResult(resEl,
        "Reading accuracy: <span class=\"big-number\">" + accuracy.toFixed(1) + "%</span>" +
        "<span class=\"verdict\">Descriptive band: " + band + "</span>" +
        "<br>Commonly used descriptive bands, shown for demonstration — SWS has not validated cut scores.");
    });
  }

  /* ---------- Correct words per minute ---------- */
  var cwpmForm = document.getElementById("cwpm-form");
  if (cwpmForm) {
    cwpmForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var correct = readInt(document.getElementById("cwpm-correct"));
      var seconds = readInt(document.getElementById("cwpm-seconds"));
      var errEl = document.getElementById("cwpm-error");
      var resEl = document.getElementById("cwpm-result");
      resEl.hidden = true;

      if (correct === null || correct < 0) {
        showError(errEl, "Enter the words read correctly as a whole number of 0 or more.");
        return;
      }
      if (seconds === null || seconds < 1) {
        showError(errEl, "Enter the seconds taken as a whole number of 1 or more.");
        return;
      }
      clearError(errEl);

      var cwpm = (correct / seconds) * 60;
      showResult(resEl,
        "Correct words per minute: <span class=\"big-number\">" + cwpm.toFixed(1) + " CWPM</span>" +
        "<span class=\"verdict\">" + correct + " words read correctly in " + seconds + " seconds.</span>");
    });
  }

  /* ---------- Sentence dictation rubric ---------- */
  var dictForm = document.getElementById("dictation-form");
  if (dictForm) {
    dictForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var selects = dictForm.querySelectorAll(".rubric-score");
      var total = 0;
      selects.forEach(function (s) { total += Number(s.value); });
      var resEl = document.getElementById("dictation-result");
      var reading;
      if (total === 10) reading = "10 = all criteria met in this sample.";
      else if (total >= 8) reading = "8–9 = most criteria met in this sample; check which criterion was missed.";
      else if (total >= 5) reading = "5–7 = several criteria need more teaching before moving on.";
      else reading = "Below 5 = re-teach with the Sound & Word page before trying the sentence again.";
      showResult(resEl,
        "Dictation total: <span class=\"big-number\">" + total + " / 10</span>" +
        "<span class=\"verdict\">" + reading + "</span>" +
        "<br>Sample rubric for demonstration.");
    });
  }

  /* ---------- Comprehension ---------- */
  var compForm = document.getElementById("comprehension-form");
  if (compForm) {
    compForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var own = readInt(document.getElementById("comp-own"));
      var supported = readInt(document.getElementById("comp-supported"));
      var total = readInt(document.getElementById("comp-total"));
      var errEl = document.getElementById("comp-error");
      var resEl = document.getElementById("comp-result");
      resEl.hidden = true;

      if (total === null || total < 1) {
        showError(errEl, "Enter the total questions as a whole number of 1 or more.");
        return;
      }
      if (own === null || own < 0) {
        showError(errEl, "Enter the questions answered correctly on your own as a whole number of 0 or more.");
        return;
      }
      if (supported === null || supported < 0) {
        showError(errEl, "Enter the questions answered correctly with support as a whole number of 0 or more.");
        return;
      }
      if (own > total) {
        showError(errEl, "Questions answered correctly on your own cannot be more than the total questions.");
        return;
      }
      if (supported > total) {
        showError(errEl, "Questions answered correctly with support cannot be more than the total questions.");
        return;
      }
      clearError(errEl);

      var ownPct = (own / total) * 100;
      var supPct = (supported / total) * 100;
      var gap = supPct - ownPct;
      var gapText;
      if (gap > 0) {
        gapText = "The gap between them is " + gap.toFixed(1) + " percentage points — support made that much more possible, which informs instructional support decisions.";
      } else if (gap === 0) {
        gapText = "There is no gap between them in this sample — support did not change the result, which informs instructional support decisions.";
      } else {
        gapText = "The supported result is lower than the independent result in this sample — check the entries, then consider what support was given; the gap informs instructional support decisions.";
      }
      showResult(resEl,
        "Independent: <span class=\"big-number\">" + ownPct.toFixed(1) + "%</span>" +
        "With support: <span class=\"big-number\">" + supPct.toFixed(1) + "%</span>" +
        "<span class=\"verdict\">" + gapText + "</span>");
    });
  }
})();
