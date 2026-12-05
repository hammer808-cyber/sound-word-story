/* SWS Studio — educator workspace prototype.
   Live preview only. Nothing here is sent anywhere.
   Saved configurations live in this browser only (localStorage). */

(function () {
  "use strict";

  /* ---------- Approved demo data ONLY ----------
     Reference placement: Year 1 → Unit 7 → Step 1 → Cycle A.
     Target patterns: -ang and -ing. No other phonics content. */
  var DATA = {
    ing: {
      label: "-ing",
      target: "ring",
      sounds: "/r/ /i/ /ng/",
      blocks: [
        { t: "r", kind: "square", job: "consonant" },
        { t: "i", kind: "circle", job: "vowel" },
        { t: "ng", kind: "bar", job: "chunk that stays together" }
      ],
      practice: ["sing", "king", "wing"],
      passage: "The king wore a ring. The ring was gold. The bird did sing.",
      passageTargets: ["ring", "king", "sing"],
      questions: [
        "What did the king wear?",
        "What color was the ring?",
        "What did the bird do?"
      ],
      answers: ["A ring.", "Gold.", "It did sing."]
    },
    ang: {
      label: "-ang",
      target: "sang",
      sounds: "/s/ /a/ /ng/",
      blocks: [
        { t: "s", kind: "square", job: "consonant" },
        { t: "a", kind: "circle", job: "vowel" },
        { t: "ng", kind: "bar", job: "chunk that stays together" }
      ],
      practice: ["bang", "rang", "hang"],
      passage: "The bird sang. The bell rang. Bang went the drum.",
      passageTargets: ["sang", "rang", "bang"],
      questions: [
        "What did the bird do?",
        "What did the bell do?",
        "What went bang?"
      ],
      answers: ["It sang.", "It rang.", "The drum."]
    }
  };

  /* Context lines: demonstration samples. Each line uses only the
     selected pattern's target words, plus plain neutral words. */
  var CONTEXT = {
    ing: {
      music: "The bell did ring.",
      sports: "The champ wore a gold ring.",
      animals: "The bird did sing.",
      gaming: "You win the ring.",
      technology: "The phone did ring.",
      art: "The king wore a ring.",
      community: "The ring was gold.",
      adventure: "The king held a ring.",
      routines: "The bell did ring."
    },
    ang: {
      music: "The drum went bang.",
      sports: "The crowd sang.",
      animals: "The bird sang at dawn.",
      gaming: "The bell rang.",
      technology: "The phone rang.",
      art: "The choir sang.",
      community: "The bell rang at dawn.",
      adventure: "The horn went bang.",
      routines: "The phone rang at dawn."
    }
  };

  var INTEREST_LABELS = {
    music: "Music", sports: "Sports", animals: "Animals", gaming: "Gaming",
    technology: "Technology", art: "Art", community: "Community",
    adventure: "Adventure", routines: "Everyday routines", custom: "Custom"
  };

  var PROFILE_LABELS = {
    discover: "Discover — Early years",
    explore: "Explore — Elementary",
    connect: "Connect — Adolescent",
    apply: "Apply — Adult"
  };

  var RESPONSE_INSTRUCTIONS = {
    say: "Tap each sound. Say it out loud.",
    point: "Tap each sound. Point to the block as you say it.",
    write: "Tap each sound. Then write the word on the line."
  };

  var state = {
    pattern: "ing",
    profile: "explore",
    interest: "music",
    custom: "",
    bridge: true,
    practice: true,
    response: "say",
    text: "standard",
    density: "roomy",
    format: "color"
  };

  var activity = [];

  /* ---------- Helpers ---------- */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function blockHTML(b) {
    var cls = b.kind === "bar" ? "bar" : b.kind;
    return '<span class="sound-block ' + cls + '" title="' + esc(b.t) + " — " + esc(b.job) + '">' + esc(b.t) + "</span>";
  }
  function legendHTML() {
    return '<div class="legend-strip" aria-label="Shape legend">' +
      '<span class="legend-item"><span class="shape square" aria-hidden="true"></span> Square = consonant</span>' +
      '<span class="legend-item"><span class="shape circle" aria-hidden="true"></span> Circle = vowel</span>' +
      '<span class="legend-item"><span class="shape bar" aria-hidden="true"></span> Bar = chunk</span>' +
      '<span class="legend-item"><span class="shape swatches" aria-hidden="true"></span> Yellow = target word</span>' +
      "</div>";
  }
  function teacherStripHTML(extra) {
    var d = DATA[state.pattern];
    return '<div class="teacher-strip"><span>Skill: ' + d.label + ' word family</span>' +
      "<span>Pattern: " + d.label + "</span>" +
      "<span>Profile: " + esc(PROFILE_LABELS[state.profile]) + "</span>" +
      "<span>Interest: " + esc(INTEREST_LABELS[state.interest]) + "</span>" +
      (extra ? "<span>" + extra + "</span>" : "") + "</div>";
  }
  function contextLine() {
    if (state.interest === "custom") return state.custom.trim();
    return CONTEXT[state.pattern][state.interest] || "";
  }
  function contextNoteHTML() {
    var line = contextLine();
    if (!line) return "";
    var label = state.interest === "custom" ? "Context note — educator's own words" : "Context — " + esc(INTEREST_LABELS[state.interest]);
    return '<p class="muted"><strong>' + label + ':</strong> ' + esc(line) + "</p>";
  }

  /* ---------- Panel renderers ---------- */
  function renderTapAndRead() {
    var d = DATA[state.pattern];
    var blocks = d.blocks.map(blockHTML).join("");
    var bridge = state.bridge
      ? '<div class="blend-bridge"><div class="bridge-track"><div class="bridge-fill" style="width:100%"></div></div><p class="bridge-label">Blending Bridge — moves left to right</p></div>'
      : "";
    var practice = state.practice
      ? "<p>Practice words, same pattern: <strong>" + d.practice.map(esc).join("</strong> · <strong>") + "</strong></p>"
      : "";
    var writeLine = state.response === "write"
      ? '<p><label class="visually-hidden" for="write-line">Write the word</label><input type="text" id="write-line" placeholder="Write ' + esc(d.target) + ' here" autocomplete="off"></p>'
      : "";
    $("panel-tap").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">' + esc(d.target.charAt(0).toUpperCase() + d.target.slice(1)) + '</p><span class="stage-tag">Sound • Word</span></div>' +
      '<div class="ws-inner">' +
      "<p class=\"ws-instruction\">" + esc(RESPONSE_INSTRUCTIONS[state.response]) + "</p>" +
      bridge +
      '<div class="sound-blocks" role="group" aria-label="Sounds in ' + esc(d.target) + '">' + blocks + "</div>" +
      "<p>Sounds: <strong>" + esc(d.sounds) + "</strong></p>" +
      '<p><span class="target-chip">' + esc(d.target) + "</span></p>" +
      practice + writeLine + contextNoteHTML() +
      '<p class="done-check"><span class="check-box" aria-hidden="true"></span> I can read <strong>&nbsp;' + esc(d.target) + ".</strong></p>" +
      legendHTML() +
      "</div>" + teacherStripHTML("Spacing: " + state.density) +
      '<p class="page-no">Studio preview — demonstration</p></div>';
  }

  function renderWriteSounds() {
    var d = DATA[state.pattern];
    var rows = d.blocks.map(function (b) {
      return '<div class="check-row"><span class="sound-block ' + (b.kind === "bar" ? "bar" : b.kind) + '" aria-hidden="true">' + esc(b.t) + "</span>" +
        '<div><strong>' + esc(b.sounds || b.t) + "</strong> — " + esc(b.job) +
        '<br><label class="visually-hidden" for="w-' + esc(b.t) + '">Write the sound ' + esc(b.t) + '</label>' +
        '<input type="text" id="w-' + esc(b.t) + '" placeholder="Write it here" autocomplete="off" style="max-width:220px;margin-top:6px"></div></div>';
    }).join("");
    $("panel-write").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">Write the Sounds — ' + esc(d.target) + '</p><span class="stage-tag">Sound • Word</span></div>' +
      '<div class="ws-inner">' +
      "<p class=\"ws-instruction\">Hear each sound. Write it in its shape.</p>" + rows +
      '<p class="done-check"><span class="check-box" aria-hidden="true"></span> I wrote every sound.</p>' +
      legendHTML() + "</div>" + teacherStripHTML() +
      '<p class="page-no">Studio preview — demonstration</p></div>';
  }

  function renderWordSort() {
    var d = DATA[state.pattern];
    var words = [d.target].concat(d.practice);
    var chips = words.map(function (w) {
      return '<button type="button" class="btn btn-small sort-chip" data-word="' + esc(w) + '" aria-pressed="false">' + esc(w) + "</button>";
    }).join(" ");
    $("panel-sort").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">Word Sort — ' + esc(d.label) + '</p><span class="stage-tag">Word</span></div>' +
      '<div class="ws-inner">' +
      "<p class=\"ws-instruction\">Sort the words by their first sound.</p>" +
      "<p><strong>First sounds:</strong> " + words.map(function (w) { return "/" + w.charAt(0) + "/"; }).join(" · ") + " — one word starts with each sound. Tap a word to move it to Sorted, tap again to move it back.</p>" +
      '<div class="btn-row" id="sort-unsorted" aria-label="Words to sort">' + chips + "</div>" +
      '<h3>Sorted</h3><div class="btn-row" id="sort-sorted" aria-label="Sorted words"><span class="muted">Nothing sorted yet.</span></div>' +
      '<p class="muted">In the classroom, learners sort physical cards. This preview demonstrates the layout only.</p>' +
      legendHTML() + "</div>" + teacherStripHTML() +
      '<p class="page-no">Studio preview — demonstration</p></div>';
    $("panel-sort").querySelectorAll(".sort-chip").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var sorted = $("sort-sorted");
        var unsorted = $("sort-unsorted");
        var pressed = chip.getAttribute("aria-pressed") === "true";
        chip.setAttribute("aria-pressed", pressed ? "false" : "true");
        if (!pressed) {
          sorted.appendChild(chip);
          if (!sorted.querySelector(".sort-chip")) { /* empty placeholder handled below */ }
          if (sorted.querySelector(".muted")) sorted.querySelector(".muted").remove();
        } else {
          unsorted.appendChild(chip);
          if (!sorted.querySelector(".sort-chip")) {
            sorted.innerHTML = '<span class="muted">Nothing sorted yet.</span>';
          }
        }
      });
    });
  }

  function renderPassage() {
    var d = DATA[state.pattern];
    var text = esc(d.passage);
    d.passageTargets.forEach(function (w) {
      var re = new RegExp("\\b" + w + "\\b", "gi");
      text = text.replace(re, "<mark>" + w + "</mark>");
    });
    $("panel-passage").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">Story — ' + esc(d.target) + ' in a passage</p><span class="stage-tag">Story</span></div>' +
      '<div class="ws-inner">' +
      '<div class="passage-card"><p>' + text + "</p></div>" +
      contextNoteHTML() +
      '<div class="read-circles"><span class="rc"><span class="rc-dot" aria-hidden="true"></span> Read 1</span><span class="rc"><span class="rc-dot" aria-hidden="true"></span> Read 2</span><span class="rc"><span class="rc-dot" aria-hidden="true"></span> Read 3</span></div>' +
      '<p class="done-check"><span class="check-box" aria-hidden="true"></span> I read it smooth.</p>' +
      '<p class="muted">Demonstration sample passage — shorter than a full Story page. Target words keep their yellow highlight on first Story appearance.</p>' +
      "</div>" + teacherStripHTML("Stage: Story") +
      '<p class="page-no">Studio preview — demonstration</p></div>';
  }

  function renderComprehension() {
    var d = DATA[state.pattern];
    var qs = d.questions.map(function (q, i) {
      return '<div class="field"><label for="cq-' + i + '">' + (i + 1) + ". " + esc(q) + '</label>' +
        '<input type="text" id="cq-' + i + '" autocomplete="off" placeholder="Write or say your answer"></div>';
    }).join("");
    $("panel-comp").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">Comprehension — ' + esc(d.target) + '</p><span class="stage-tag">Story</span></div>' +
      '<div class="ws-inner">' +
      '<p class="muted">About the passage: <em>' + esc(d.passage) + "</em></p>" +
      qs +
      '<p class="done-check"><span class="check-box" aria-hidden="true"></span> I can tell what happened.</p>' +
      '<p class="muted">Expected responses are listed on the Teach Card. This page stays a student page — no answers printed here.</p>' +
      "</div>" + teacherStripHTML() +
      '<p class="page-no">Studio preview — demonstration</p></div>';
  }

  function renderTeachCard() {
    var d = DATA[state.pattern];
    var answers = d.questions.map(function (q, i) {
      return "<li><strong>" + esc(q) + "</strong> — " + esc(d.answers[i]) + "</li>";
    }).join("");
    $("panel-teach").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">Teach Card — ' + esc(d.target) + " (" + esc(d.label) + ')</p><span class="stage-tag">Teacher</span></div>' +
      '<div class="ws-inner">' +
      "<p><strong>Pattern:</strong> " + esc(d.label) + " &nbsp;·&nbsp; <strong>Sounds:</strong> " + esc(d.sounds) + "</p>" +
      "<p><strong>Steps:</strong> 1. Sound It — say each sound, point to each block. 2. Build the Word — join the blocks left to right. 3. Read the Word — read the whole word.</p>" +
      "<p><strong>What to watch for:</strong> a stall in Sound means segmentation — stay with the blocks. A stall in Word means blending — go back to Sound It, then build again. Never skip to the whole word.</p>" +
      "<p><strong>Practice words:</strong> " + d.practice.map(esc).join(", ") + ".</p>" +
      contextNoteHTML() +
      "<p><strong>Expected comprehension responses:</strong></p><ul>" + answers + "</ul>" +
      legendHTML() + "</div>" + teacherStripHTML("Teacher-facing") +
      '<p class="page-no">Studio preview — demonstration</p></div>';
  }

  function renderSoundCards() {
    var d = DATA[state.pattern];
    var cards = d.blocks.map(function (b) {
      return '<div class="card card-flat" style="text-align:center;padding:18px"><div style="display:flex;justify-content:center">' + blockHTML(b) + "</div>" +
        "<p style=\"margin:10px 0 0\"><strong>" + esc(b.t) + "</strong><br><span class=\"muted\">" + esc(b.job) + "</span></p></div>";
    }).join("");
    $("panel-cards").innerHTML =
      '<div class="ws-page profile-' + state.profile + '">' +
      '<div class="header-bar"><p class="ws-title">Sound Cards — ' + esc(d.label) + '</p><span class="stage-tag">Teacher</span></div>' +
      '<div class="ws-inner">' +
      "<p class=\"ws-instruction\">Print on card. Cut along the lines.</p>" +
      '<div class="grid-3">' + cards +
      '<div class="card card-yellow" style="text-align:center;padding:18px"><p style="margin:0"><span class="target-chip">' + esc(d.target) + "</span></p>" +
      '<p style="margin:10px 0 0"><strong>Target word</strong></p></div></div>' +
      legendHTML() + "</div>" + teacherStripHTML() +
      '<p class="page-no">Studio preview — demonstration</p></div>';
  }

  /* ---------- Render all ---------- */
  function renderAll() {
    var preview = $("studio-preview");
    if (preview) {
      preview.setAttribute("data-text", state.text);
      preview.setAttribute("data-density", state.density);
      preview.setAttribute("data-color", state.format);
    }
    renderTapAndRead();
    renderWriteSounds();
    renderWordSort();
    renderPassage();
    renderComprehension();
    renderTeachCard();
    renderSoundCards();
    var printLink = $("print-view-link");
    if (printLink) {
      printLink.setAttribute("href", state.pattern === "ing" ? "printable/ring-sound-word.html" : "printable/sang-sound-word.html");
    }
    var summary = $("config-summary");
    if (summary) {
      summary.textContent = "Previewing: " + DATA[state.pattern].label + " · target word “" + DATA[state.pattern].target + "” · " +
        PROFILE_LABELS[state.profile] + " · interest " + INTEREST_LABELS[state.interest] + ".";
    }
  }

  /* ---------- Activity log ---------- */
  function log(msg) {
    activity.unshift(msg);
    if (activity.length > 8) activity.length = 8;
    var list = $("activity-list");
    if (!list) return;
    list.innerHTML = activity.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("");
  }

  /* ---------- Saved configurations (browser-local demo storage) ---------- */
  var STORE_KEY = "swsStudioConfigs";
  function loadStore() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || "[]"); }
    catch (e) { return []; }
  }
  function saveStore(list) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(list)); return true; }
    catch (e) { return false; }
  }
  function renderSaved() {
    var list = loadStore();
    var box = $("saved-list");
    if (!box) return;
    if (!list.length) {
      box.innerHTML = '<p class="muted">No saved configurations yet on this device.</p>';
      return;
    }
    box.innerHTML = list.map(function (c, i) {
      return '<div class="check-row" style="justify-content:space-between"><span><strong>' + esc(c.name) + '</strong><br><span class="muted">' +
        esc(c.summary) + "</span></span><span><button type=\"button\" class=\"btn btn-small\" data-load=\"" + i + "\">Load</button> " +
        '<button type="button" class="btn btn-small" data-delete="' + i + '">Delete</button></span></div>';
    }).join("");
    box.querySelectorAll("[data-load]").forEach(function (b) {
      b.addEventListener("click", function () {
        var c = loadStore()[Number(b.getAttribute("data-load"))];
        if (!c) return;
        applyState(c.state);
        syncControls();
        renderAll();
        log("Loaded saved configuration “" + c.name + "”.");
      });
    });
    box.querySelectorAll("[data-delete]").forEach(function (b) {
      b.addEventListener("click", function () {
        var list = loadStore();
        var name = list[Number(b.getAttribute("data-delete"))].name;
        list.splice(Number(b.getAttribute("data-delete")), 1);
        saveStore(list);
        renderSaved();
        log("Deleted saved configuration “" + name + "”.");
      });
    });
  }
  function applyState(s) {
    ["pattern", "profile", "interest", "custom", "bridge", "practice", "response", "text", "density", "format"].forEach(function (k) {
      if (s[k] !== undefined) state[k] = s[k];
    });
  }

  /* ---------- Wire up controls ---------- */
  function bindRadio(name, key, label) {
    document.querySelectorAll('input[name="' + name + '"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (!input.checked) return;
        state[key] = input.value;
        if (key === "interest") {
          var customWrap = $("custom-interest-wrap");
          if (customWrap) customWrap.hidden = input.value !== "custom";
        }
        renderAll();
        log("Changed " + label + " to “" + input.value + "”.");
      });
    });
  }
  function bindCheck(id, key, label) {
    var el = $(id);
    if (!el) return;
    el.addEventListener("change", function () {
      state[key] = el.checked;
      renderAll();
      log((el.checked ? "Turned on " : "Turned off ") + label + ".");
    });
  }
  function bindSelect(id, key, label) {
    var el = $(id);
    if (!el) return;
    el.addEventListener("change", function () {
      state[key] = el.value;
      renderAll();
      log("Changed " + label + " to “" + el.value + "”.");
    });
  }

  function syncControls() {
    document.querySelectorAll('input[name="pattern"]').forEach(function (i) { i.checked = i.value === state.pattern; });
    document.querySelectorAll('input[name="profile"]').forEach(function (i) { i.checked = i.value === state.profile; });
    document.querySelectorAll('input[name="interest"]').forEach(function (i) { i.checked = i.value === state.interest; });
    document.querySelectorAll('input[name="response"]').forEach(function (i) { i.checked = i.value === state.response; });
    var map = { "cfg-bridge": "bridge", "cfg-practice": "practice" };
    Object.keys(map).forEach(function (id) { var el = $(id); if (el) el.checked = !!state[map[id]]; });
    var sel = { "cfg-text": "text", "cfg-density": "density", "cfg-format": "format" };
    Object.keys(sel).forEach(function (id) { var el = $(id); if (el) el.value = state[sel[id]]; });
    var customWrap = $("custom-interest-wrap");
    if (customWrap) customWrap.hidden = state.interest !== "custom";
    var customInput = $("cfg-custom");
    if (customInput) customInput.value = state.custom || "";
  }

  /* ---------- Init ---------- */
  bindRadio("pattern", "pattern", "target skill");
  bindRadio("profile", "profile", "presentation profile");
  bindRadio("interest", "interest", "learner interest");
  bindRadio("response", "response", "response method");
  bindCheck("cfg-bridge", "bridge", "Blending Bridge");
  bindCheck("cfg-practice", "practice", "practice words");
  bindSelect("cfg-text", "text", "text size");
  bindSelect("cfg-density", "density", "visual density");
  bindSelect("cfg-format", "format", "printing format");

  var customInput = $("cfg-custom");
  if (customInput) {
    customInput.addEventListener("input", function () {
      state.custom = customInput.value;
      renderAll();
    });
  }

  var saveBtn = $("save-config");
  if (saveBtn) {
    saveBtn.addEventListener("click", function () {
      var nameInput = $("config-name");
      var name = (nameInput && nameInput.value.trim()) || ("Configuration " + (loadStore().length + 1));
      var list = loadStore();
      list.push({ name: name, state: JSON.parse(JSON.stringify(state)), summary: DATA[state.pattern].label + " · " + PROFILE_LABELS[state.profile] });
      if (saveStore(list)) {
        renderSaved();
        log("Saved configuration “" + name + "” on this device.");
        if (nameInput) nameInput.value = "";
      } else {
        log("Could not save — browser storage is unavailable.");
      }
    });
  }

  var printBtn = $("print-preview");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  document.addEventListener("sws:tab", function () { renderAll(); });

  syncControls();
  renderSaved();
  renderAll();
  log("Studio opened with the reference placement (Year 1 → Unit 7 → Step 1 → Cycle A, -ing).");
})();
