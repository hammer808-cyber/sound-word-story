/* Sound, Word, Story — Learning System pathway diagram.
   Design and Scopes v5 hierarchy, 8 levels:
   Scope → Unit → Step → Cycle → Week → Session → Slot →
   Measure / Decision.
   One detail panel, one open node at a time. Buttons are natively
   keyboard-operable; ArrowUp/ArrowDown move between nodes. */

(function () {
  "use strict";

  var DATA = {
    scope: {
      title: "Scope",
      body: "The year-long sequence of learning — what is taught, in what order, over the whole year. Year 1 runs Units 1–14 over 36 weeks, from letters and sounds to multisyllabic words, plus a benchmark week. The Pre-Reader year runs 36 weeks too: a 4-week readiness block, then Fundations Level K Units 1–5, with Heggerty phonemic awareness alongside. A scope sets the order; it never sets the pace — the Friday rule decides when a learner moves on."
    },
    unit: {
      title: "Unit",
      body: "A group of related steps that teach one pattern family together. For example, Year 1 Unit 7 covers glued ng / nk — ang, ing, ong, ung, ank, ink, onk, unk — over 3 weeks (weeks 15–17). A unit is the level at which a teacher plans a run of teaching over several weeks."
    },
    step: {
      title: "Step",
      body: "One phonics pattern or pattern pair — for example, -ang / -ing, Step 1 of Unit 7. A step is small enough to teach, practise, and check, and clear enough that the teacher can tell whether the learner has got it. Steps are taught in order inside a unit, because each one assumes the last."
    },
    cycle: {
      title: "Cycle",
      body: "Four weeks on one step: A Introduce, B Consolidate, C Independence, D Review & assess. Support fades inside the cycle; the content does not change. In Cycle A the sound boxes are printed and the word bank comes with examples; in Cycle B the boxes fade to the first sound given and the bank loses its examples; in Cycle C there is no word bank at all, and the cold list and cold passage are the advancement decision; in Cycle D the new step takes the teach slots and this step moves into mixed review."
    },
    week: {
      title: "Week",
      body: "One teaching week of one step — five sessions of 20–25 minutes each, plus a 5-minute take-home. The sessions are numbered, not named, so the week survives a no-school day: a missed session is the next session, not a lost day. The slot order is fixed; only the content swaps. New content appears only in Session 1."
    },
    session: {
      title: "Session",
      body: "One teaching sitting, numbered 1–5 within the week. Session 1 (25 min) teaches the new pattern; Session 2 (25 min) reads and writes sentences, Trick Words, and sort; Session 3 (20 min) encodes in context and dictates; Session 4 (20 min) pairs fluency with comprehension and vocabulary; Session 5 (25 min) is the Friday measure, then a brain break. No new teaching happens in Session 5."
    },
    slot: {
      title: "Slot",
      body: "One activity type in the weekly template, numbered 0–12. Slot 0 is the warm-up — never skipped, 2 minutes, cumulative deck of every pattern taught so far. Slots 1–3 teach, tap and read, and write the sounds; slots 4–6 read and write sentences, Trick Words, and sort; slots 7–8 encode and dictate; slots 9–10 pair fluency with comprehension; slot 11 is the Friday measure; slot 12 is the brain break, after the work. A slot has one job, and its rule never changes — only its content swaps."
    },
    measure: {
      title: "Measure / Decision",
      body: "What the teacher records, and what happens next. The daily quick check (1 minute, after the teach slots), the weekly Friday measure (cold words /10, dictation /8, sentence rubric /5, cold passage Trials 1 and 2, comprehension /2, Trick Words read and spelled /3), the mastery map (one row per pattern), and the decision log (one line per week: advance, re-teach pattern, or repeat). Gate G3 decides in Cycle Week C: cold words 9–10/10, dictation 7–8/8, cold passage accuracy 90% or better with 1 or fewer prompts, comprehension 2/2. Data decides; the calendar does not."
    }
  };

  var panel = document.getElementById("path-detail");
  if (!panel) return;

  var nodes = Array.prototype.slice.call(
    document.querySelectorAll(".path-node")
  );
  if (!nodes.length) return;

  var panelTitle = panel.querySelector("[data-path-title]");
  var panelBody = panel.querySelector("[data-path-body]");

  function closeAll(except) {
    nodes.forEach(function (node) {
      if (node !== except) node.setAttribute("aria-expanded", "false");
    });
  }

  function select(node) {
    var key = node.getAttribute("data-path");
    var entry = DATA[key];
    if (!entry) return;

    var wasOpen = node.getAttribute("aria-expanded") === "true";
    closeAll(node);

    if (wasOpen) {
      node.setAttribute("aria-expanded", "false");
      if (panelTitle) panelTitle.textContent = "Select a level";
      if (panelBody) {
        panelBody.textContent =
          "Choose any level in the pathway above to read what it is and what it does.";
      }
      return;
    }

    node.setAttribute("aria-expanded", "true");
    if (panelTitle) panelTitle.textContent = entry.title;
    if (panelBody) panelBody.textContent = entry.body;
  }

  nodes.forEach(function (node, i) {
    node.addEventListener("click", function () { select(node); });
    node.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowDown") next = nodes[(i + 1) % nodes.length];
      if (e.key === "ArrowUp") next = nodes[(i - 1 + nodes.length) % nodes.length];
      if (e.key === "Home") next = nodes[0];
      if (e.key === "End") next = nodes[nodes.length - 1];
      if (next) { e.preventDefault(); next.focus(); }
    });
  });
})();
