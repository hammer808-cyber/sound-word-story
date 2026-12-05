/* Sound, Word, Story — Learning System pathway diagram.
   One detail panel, one open node at a time. Buttons are natively
   keyboard-operable; ArrowUp/ArrowDown move between nodes. */

(function () {
  "use strict";

  var DATA = {
    pathway: {
      title: "Instructional Pathway",
      body: "The full sequence of learning in Sound, Word, Story — from the first sounds a learner hears to reading connected text with confidence. The pathway sets the order skills are taught in, so every new step builds on what the learner already knows. A learner is placed somewhere along it by learning need and prerequisite knowledge, never by chronological age."
    },
    unit: {
      title: "Unit",
      body: "A group of related steps that teach one pattern family together. A unit gathers the steps for a small set of patterns — for example, the -ang and -ing patterns — and keeps them together until the learner can use them reliably. Units are the level at which a teacher plans a run of teaching over several weeks."
    },
    step: {
      title: "Step",
      body: "One teachable piece of a unit, such as introducing the -ing pattern. A step is small enough to teach, practise, and check in a few sessions, and clear enough that the teacher can tell whether the learner has got it. Steps are taught in order inside a unit, because each one assumes the last."
    },
    cycle: {
      title: "Learning Cycle",
      body: "The repeated teaching loop inside a step: teach, practise, check, and respond. Each cycle revisits the same pattern with fresh words, so the learning is built up rather than taught once and left behind. A step usually takes more than one cycle, and the teacher decides when the learner is ready to move on."
    },
    session: {
      title: "Session",
      body: "One teaching sitting — one lesson. Five sessions make up one learning cycle: explicit teaching first, then guided practice, then independent performance, and finally reading the pattern in a Story passage with a review. The session is where the teacher and learner actually meet the pattern, with blocks, words, and print."
    },
    activity: {
      title: "Activity",
      body: "A single task inside a session, such as tapping each sound in a word, building a word from its blocks, or reading a short list of pattern words. Activities are short and have one clear job, so the learner always knows what they are being asked to do — and the teacher can see exactly where it goes well and where it stalls."
    },
    evidence: {
      title: "Assessment Evidence",
      body: "What the teacher sees and records while the learner works: which words were read correctly, where blending broke down, and what the learner managed on their own. Evidence is gathered during ordinary teaching, not only in separate tests, so it shows what the learner can do in real reading, not just what they can do on a test day."
    },
    response: {
      title: "Instructional Response",
      body: "What the teacher does next, based on the evidence: move on to the next step, give more practice at the same step, or reteach with a different presentation. The response is the point of gathering evidence — assessment that does not change what happens next is just paperwork. Every cycle ends with a decision, and the decision is recorded."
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
