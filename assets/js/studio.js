/* SWS Studio — live preview of the reference week (SWS-Y1-U07-ST1-CY-A).
   All content is the sample week's content, verified against the source
   file. Nothing is generated, and no answer ever appears on a student page.
   No tracking. Saved configurations are browser-local only. */

(function () {
  "use strict";
  var reduced = window.swsReducedMotion || false;

  /* ---------- Sample-week data (from sws-sample-week-y1-u07-st1-cy-a.txt) ---------- */
  var DATA = {
    warmup: {
      1: ["sh", "ch", "th", "ck", "am", "an"],
      2: ["a", "i", "s", "t", "p", "n"],
      3: ["b", "d", "g", "r", "l", "h"],
      4: ["c", "k", "f", "w", "j", "v"]
    },
    teach: {
      ang: { chunk: "ang", onset: "b", word: "bang", line: "-ang says /ang/. Ang is a chunk — it stays together.", build: "Say it with me: b — ang — bang." },
      ing: { chunk: "ing", onset: "s", word: "sing", line: "-ing says /ing/.", build: "Say it with me: s — ing — sing." }
    },
    /* Tap and Read — 10 words: 6 target + 4 review. Blocks as printed. */
    tapRead: [
      { n: 1, blocks: [["sq", "b"], ["bar", "ang"]] },
      { n: 2, blocks: [["sq", "s"], ["bar", "ang"]] },
      { n: 3, blocks: [["sq", "h"], ["bar", "ang"]] },
      { n: 4, blocks: [["sq", "r"], ["bar", "ing"]] },
      { n: 5, blocks: [["sq", "s"], ["bar", "ing"]] },
      { n: 6, blocks: [["sq", "k"], ["bar", "ing"]] },
      { n: 7, blocks: [["sq", "r"], ["ci", "a"], ["sq", "n"]] },
      { n: 8, blocks: [["sq", "h"], ["ci", "a"], ["sq", "d"]] },
      { n: 9, blocks: [["sq", "t"], ["ci", "a"], ["sq", "p"]] },
      { n: 10, blocks: [["sq", "D"], ["bar", "an"]] }
    ],
    tapWords: ["bang", "sang", "hang", "ring", "sing", "king", "ran", "had", "tap", "Dan"],
    readTwice: ["The king can sing.", "Dan sang and sang.", "Hang the ring on the wall."],
    trick: [
      { parts: [["sq", "s"], ["tri", "ai"], ["sq", "d"]], sentence: "Dan said he can sing." },
      { parts: [["sq", "th"], ["tri", "ey"]], sentence: "They can sing." },
      { parts: [["sq", "w"], ["tri", "a"], ["sq", "s"]], sentence: "Dan was a king." }
    ],
    sortBank: ["bang", "sang", "hang", "rang", "ring", "sing", "king", "wing", "ran", "had", "tap", "map"],
    sortCols: [
      { name: "-ang", words: ["bang", "sang", "hang", "rang"], example: "bang" },
      { name: "-ing", words: ["ring", "sing", "king", "wing"], example: "sing" },
      { name: "no welded sound", words: ["ran", "had", "tap", "map"], example: "ran" }
    ],
    encode: [
      { stem: "The king can", onset: "s" },
      { stem: "Dan will", onset: "h" },
      { stem: "The bell will", onset: "r" },
      { stem: "The drum will", onset: "b" },
      { stem: "The gang will", onset: "s" },
      { stem: "The dog has a big", onset: "f" },
      { stem: "The bird has a", onset: "w" },
      { stem: "The bell", onset: "r" }
    ],
    encodeAnswers: ["sing", "hang", "ring", "bang", "sang", "fang", "wing", "rang"],
    dictation: ["bang", "sang", "hang", "ring", "sing", "king", "map", "had"],
    dictationSentence: "The king can sing.",
    fluency: [
      "Dan can sing. The king can sing.",
      "Dan sang and sang. The king sang and sang.",
      "Ring, ring! The king has a ring.",
      "Dan has a ring. The ring is big.",
      "Hang the ring on the wall.",
      "Dan and the king sang and sang. Sing, sing, sing!"
    ],
    coldWords: ["bang", "sang", "hang", "rang", "ring", "sing", "king", "wing", "map", "tap"],
    repair: ["dan can sing", "the king sang and sang", "hang the ring on the wall"],
    coldPassage: "The king has a big ring. The ring is big. Dan sang and sang. The king sang and sang. Hang the ring on the wall. The ring is big. Dan and the king can sing.",
    fridayComp: ["Who has a big ring?", "What did Dan and the king do?"],
    compQuestions: ["Who can sing?", "What does the king have?"],
    breakSteps: [
      "Stand up — or sit tall.",
      "Jump 5 times — or clap 5 times.",
      "Clap for -ang words: bang, sang, hang.",
      "Stomp or tap for -ing words: ring, sing, king.",
      "Sit down. Ready to read."
    ]
  };

  var INTERESTS = {
    music: "Music", sports: "Sports", animals: "Animals", gaming: "Gaming",
    technology: "Technology", art: "Art", community: "Community",
    adventure: "Adventure", routines: "Everyday routines", custom: "Custom"
  };

  /* Response method changes how the learner answers a sound task.
     Reading tasks keep the sample week's instruction; the method is
     recorded in the teacher note. */
  var RESPONSE_SOUND = {
    say: "Say each sound. Point to each block.",
    point: "Point to each sound. Point to each block.",
    write: "Write each sound.",
    aac: "Show each sound.",
    scribe: "Tell your teacher each sound."
  };
  var RESPONSE_LABEL = { say: "Say it", point: "Point to it", write: "Write it", aac: "AAC", scribe: "Teacher scribes" };

  /* ---------- HTML helpers ---------- */
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function block(kind, text) {
    if (kind === "tri") {
      return '<span class="sound-block tri" aria-hidden="true"><svg viewBox="0 0 76 56" preserveAspectRatio="none"><polygon points="38,3 73,53 3,53" fill="#FFD93D" stroke="#111111" stroke-width="2.5"/></svg><span class="tri-letter">' + esc(text) + "</span></span>";
    }
    return '<span class="sound-block ' + kind + '" aria-hidden="true">' + esc(text) + "</span>";
  }
  function tileArc() {
    return '<svg class="tile-bridge" viewBox="0 0 220 30" aria-hidden="true"><path d="M8 24 Q110 0 212 24"/><polygon class="bridge-head" points="212,24 201,27 204,15"/></svg>';
  }
  function bridgeArc() {
    return '<div class="blend-bridge is-done" aria-hidden="true"><svg class="bridge-arc" viewBox="0 0 460 46" role="presentation"><path class="bridge-path" pathLength="100" d="M12 40 Q230 0 440 36"/><polygon class="bridge-head" points="440,36 423,40 425,26"/></svg><p class="bridge-label">Blending Bridge — moves left to right</p></div>';
  }
  function legend() {
    return '<div class="legend-strip" aria-label="Shape legend">' +
      '<span class="legend-item"><span class="shape square" aria-hidden="true"></span> Consonant</span>' +
      '<span class="legend-item"><span class="shape circle" aria-hidden="true"></span> Vowel</span>' +
      '<span class="legend-item"><span class="shape triangle" aria-hidden="true"></span> Tricky part</span>' +
      '<span class="legend-item"><span class="shape bar" aria-hidden="true"></span> Chunk</span></div>';
  }
  function strip(code, slot) {
    return '<div class="teacher-strip"><span>' + esc(code) + "</span><span>" + esc(slot) + "</span><span>Spacing: Roomy</span></div>";
  }
  function doneCheck(text) {
    return '<p class="done-check"><span class="check-box" aria-hidden="true"></span> ' + esc(text) + "</p>";
  }
  function wsPage(profile, title, stage, inner, stripHtml) {
    return '<div class="ws-page profile-' + profile + '"><div class="header-bar"><p class="ws-title">' + esc(title) + '</p><span class="stage-tag">' + esc(stage) + '</span></div><div class="ws-inner">' + inner + "</div>" + stripHtml + "</div>";
  }
  function teacherNote(html) {
    return '<div class="teacher-note"><strong>Teacher page — not for students.</strong> ' + html + "</div>";
  }
  function readCircles(n) {
    var out = '<div class="read-circles" aria-label="Repeated reading">';
    for (var i = 1; i <= n; i++) {
      out += '<span class="rc"><span class="rc-dot" aria-hidden="true"></span> Read ' + i + "</span>";
    }
    return out + "</div>";
  }

  /* ---------- Renderers: one per slot (0–12) ---------- */
  var RENDER = {
    warmup: function (cfg) {
      var sessions = cfg.session === "all" ? ["1", "2", "3", "4"] : [cfg.session];
      var inner = "";
      sessions.forEach(function (s) {
        if (!DATA.warmup[s]) return;
        inner += '<p class="ws-instruction">' + esc(RESPONSE_SOUND[cfg.response]) + "</p>" +
          "<p>Session " + s + " warm-up deck — sounds that stay together. Two minutes. Never skip.</p>" +
          '<div class="sound-blocks" role="group" aria-label="Warm-up deck, session ' + s + '">' +
          DATA.warmup[s].map(function (c) { return block("bar", c); }).join("") + "</div>";
      });
      if (!inner) inner = "<p>No warm-up in Session 5 — Friday Measure first, then the brain break.</p>";
      var page = wsPage(cfg.profile, "Warm-up", "Sound", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE" + (cfg.session === "all" ? "1" : cfg.session) + "-SL00", "Warm-up, 2 minutes"));
      return page + teacherNote("Warm-up deck changes every session — it is cumulative, not repeated. " +
        "Session 1: sh, ch, th, ck, am, an. Session 2: a, i, s, t, p, n. Session 3: b, d, g, r, l, h. Session 4: c, k, f, w, j, v. " +
        "Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    teach: function (cfg) {
      var inner = '<p class="ws-instruction">' + esc(RESPONSE_SOUND[cfg.response]) + "</p>";
      ["ang", "ing"].forEach(function (key) {
        var t = DATA.teach[key];
        inner += "<p>" + block("bar", t.chunk) + " <strong>" + esc(t.line) + "</strong></p>" +
          bridgeArc() +
          '<div class="sound-blocks" role="group" aria-label="Sounds in ' + t.word + '">' +
          block("sq", t.onset) + block("bar", t.chunk) + "</div>" +
          "<p>" + esc(t.build) + "</p>" +
          '<p><span class="target-chip">' + t.word + "</span></p>";
      });
      inner += "<p>Then build two more with the child: <strong>hang</strong> (h — ang) and <strong>ring</strong> (r — ing).</p>" +
        doneCheck("I can say -ang and -ing, and read bang and sing.") + legend();
      if (cfg.interest) {
        inner += '<p class="muted">Learner interests (educator\u2019s choice): <strong>' + esc(INTERESTS[cfg.interest] || cfg.interest) + "</strong>" +
          (cfg.custom ? " — " + esc(cfg.custom) : "") +
          ". Interests are a context note only — the words and sentences on this resource are the sample week\u2019s.</p>";
      }
      var page = wsPage(cfg.profile, "Teach — -ang and -ing", "Sound • Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE1-SL01", "Teach Card, -ang / -ing"));
      return page + teacherNote("Teach script — say it exactly, or say it in your own words, keeping the sounds right: " +
        "\u201C-ang says /ang/. Ang is a chunk — it stays together. Bang. Say it with me: b — ang — bang.\u201D " +
        "\u201C-ing says /ing/. Sing. Say it with me: s — ing — sing.\u201D Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    tap: function (cfg) {
      var tiles = DATA.tapRead.map(function (t) {
        return '<div class="word-tile"><span class="tile-no">' + t.n + ".</span>" + tileArc() +
          '<div class="tile-blocks">' + t.blocks.map(function (b) { return block(b[0], b[1]); }).join("") + "</div></div>";
      }).join("");
      var inner = '<p class="ws-instruction">Tap each part. Follow the bridge. Read the word.</p>' +
        '<div class="tile-grid" role="group" aria-label="Tap and Read — ten words">' + tiles + "</div>" +
        "<p>Say each sound, one block at a time. Then read the whole word.</p>" +
        legend() + doneCheck("I can tap each sound and read the word.");
      var page = wsPage(cfg.profile, "Tap and Read", "Sound • Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE1-SL02", "Tap and Read, 10 words on word tiles"));
      return page + teacherNote("Target words (6): bang, sang, hang, ring, sing, king. Review words (4): ran, had, tap, Dan. " +
        "Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    write: function (cfg) {
      var tiles = DATA.tapRead.map(function (t, i) {
        var word = DATA.tapWords[i];
        var boxes;
        if (t.blocks.length === 2 && t.blocks[1][0] === "bar") {
          boxes = '<span class="sound-block" aria-hidden="true"></span><span class="sound-block bar" aria-hidden="true"></span>';
        } else {
          boxes = t.blocks.map(function () { return '<span class="sound-block" aria-hidden="true"></span>'; }).join("");
        }
        return '<div class="word-tile"><span class="tile-no">' + t.n + '.</span><p class="tile-word">' + esc(word) + '</p><div class="tile-blocks">' + boxes + "</div></div>";
      }).join("");
      var inner = '<p class="ws-instruction">Read the word on the tile. Write each sound in its box.</p>' +
        "<p>Guided — the word is printed above. Do not score this page as spelling.</p>" +
        '<div class="tile-grid" role="group" aria-label="Write the Sounds — ten words">' + tiles + "</div>" +
        legend() + doneCheck("I can write each sound in its box.");
      var page = wsPage(cfg.profile, "Write the Sounds", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE1-SL03", "Write the Sounds, 10 words"));
      return page + teacherNote("Write the Sounds is guided — the word is printed. Never score it as spelling. " +
        "Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    readtwice: function (cfg) {
      var rows = DATA.readTwice.map(function (s) {
        return "<p><strong>" + esc(s) + "</strong></p>" + readCircles(2) + "<p>Write it once: ________________________________________</p>";
      }).join("");
      var inner = '<p class="ws-instruction">Read it twice. Write it once.</p>' + rows +
        doneCheck("I can read each sentence twice and write it once.");
      var page = wsPage(cfg.profile, "Read It Twice, Write It Once", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE2-SL04", "Read It Twice, Write It Once, 3 sentences"));
      return page + teacherNote("Sentences are built only from taught patterns and known words. " +
        "Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    trick: function (cfg) {
      var rows = DATA.trick.map(function (t) {
        return '<div class="sound-blocks" role="group" aria-label="Trick word blocks">' +
          t.parts.map(function (p) { return block(p[0], p[1]); }).join("") + "</div>" +
          "<p>" + esc(t.sentence) + "</p>";
      }).join("");
      var inner = '<p class="ws-instruction">Say it. Spell it. Read it in a sentence.</p>' + rows +
        "<p>Some words do not say what they look like. Learn them by heart.</p>" +
        legend() + doneCheck("I can say, spell and read said, they, and was.");
      var page = wsPage(cfg.profile, "Trick Words", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE2-SL05", "Trick Words: said, they, was"));
      return page + teacherNote("Trick Words are cumulative and reviewed every week. Cycle A: 3 words. " +
        "Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    sort: function (cfg) {
      var bank = '<div class="sort-bank" role="group" aria-label="Word bank">' +
        DATA.sortBank.map(function (w) { return '<span class="bank-tile">' + esc(w) + "</span>"; }).join("") + "</div>";
      var cols = DATA.sortCols.map(function (c) {
        return '<div class="sort-col"><h4>' + esc(c.name) + '</h4><p class="sort-word example">' + esc(c.example) + " (example)</p></div>";
      }).join("");
      var inner = '<p class="ws-instruction">Sort the words. One word goes in each box.</p>' +
        "<p>Word bank:</p>" + bank +
        '<div class="sort-cols">' + cols + "</div>" +
        "<p>Four words in each column. The bank has 12 words — no word is left over.</p>" +
        doneCheck("I can sort -ang, -ing, and no welded sound.");
      var page = wsPage(cfg.profile, "Word Sort", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE2-SL06", "Sort, rung 1 (bank + examples)"));
      return page + teacherNote("Answers — -ang: bang, sang, hang, rang. -ing: ring, sing, king, wing. " +
        "No welded sound: ran, had, tap, map. Sort is one rung only; the rung matches the cycle position. " +
        "Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    encode: function (cfg) {
      var tiles = DATA.encode.map(function (e, i) {
        return '<div class="encode-tile"><p class="encode-stem">' + (i + 1) + ". " + esc(e.stem) + "</p>" +
          '<div class="encode-answer">' + block("sq", e.onset) +
          '<span class="sound-block bar" aria-hidden="true"></span><span class="encode-hint">Write the chunk.</span></div></div>';
      }).join("");
      var inner = '<p class="ws-instruction">Finish the word in the sentence.</p>' +
        '<div class="encode-grid">' + tiles + "</div>" +
        legend() + doneCheck("I can finish the word so the sentence makes sense.");
      var page = wsPage(cfg.profile, "Finish the Word", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE3-SL07", "Encoding in context, 8"));
      return page + teacherNote("Answers (teacher page only): 1 sing, 2 hang, 3 ring, 4 bang, 5 sang, 6 fang, 7 wing, 8 rang. " +
        "Each item has exactly one defensible completion. Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    dictation: function (cfg) {
      var boxes = "";
      for (var i = 1; i <= 8; i++) {
        boxes += "<p><strong>" + i + ".</strong> ________________________________________</p>";
      }
      var inner = '<p class="ws-instruction">Listen. Your teacher will say each word two times. Write it.</p>' + boxes +
        "<p><strong>Sentence:</strong></p><p>________________________________________</p>" +
        doneCheck("I can write the words I hear.");
      var page = wsPage(cfg.profile, "Dictation", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE3-SL08", "Dictation, 8 words + 1 sentence"));
      return page + teacherNote("Word list (teacher page only): bang, sang, hang, ring, sing, king, map, had. " +
        "Sentence: \u201CThe king can sing.\u201D Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    fluency: function (cfg) {
      var sentences = DATA.fluency.map(function (s, i) {
        return "<p><strong>" + (i + 1) + ". " + esc(s) + "</strong></p>" + readCircles(3);
      }).join("");
      var sPage = wsPage(cfg.profile, "Fluency Sentences", "Story",
        '<p class="ws-instruction">Read each sentence three times. Smooth, not fast.</p>' + sentences +
        "<p>Words correct: ______ / 47</p>" + doneCheck("I can read each sentence three times."),
        strip("SWS-Y1-U07-ST1-CY-A-SE4-SL09", "Fluency sentences, 47 words"));
      var passage = "<p>" + DATA.fluency.map(esc).join(" ") + "</p>";
      var pPage = wsPage(cfg.profile, "Dan and the King", "Story",
        '<p class="ws-instruction">Read the whole passage. Colour one circle each time you read it.</p>' +
        '<div class="passage-card">' + passage + "</div><p>47 words</p>" + readCircles(3) +
        doneCheck("I read it smooth. I fixed a mistake myself. I can tell what happened."),
        strip("SWS-Y1-U07-ST1-CY-A-SE4-SL09", "Fluency passage, 47 words"));
      return sPage + pPage + teacherNote("The sentences page holds every line in the passage, line for line — the passage adds no new sentence. " +
        "Every word is decodable from taught patterns or a known function word. Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    comp: function (cfg) {
      var boxes = ["First", "Next", "Last"].map(function (label) {
        return "<p><strong>" + label + "</strong></p><p>________________________________________</p><p>________________________________________</p>";
      }).join("");
      var qs = DATA.compQuestions.map(function (q, i) {
        return "<p>" + (i + 1) + ". " + esc(q) + "</p>";
      }).join("");
      var inner = '<p class="ws-instruction">Tell what happened, in order. Then answer out loud.</p>' +
        "<p>Write it or draw it in each box.</p>" + boxes +
        "<p>Questions — ask out loud:</p>" + qs +
        "<p><strong>New word: sang</strong><br>Sang is the past of sing. Dan sang means Dan sang before, in the past. Say it: sang. Use it: Dan sang and sang.</p>" +
        doneCheck("I can tell what happened, in order.");
      var page = wsPage(cfg.profile, "Tell the Story", "Story", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE4-SL10", "Comprehension + vocabulary: sang"));
      return page + teacherNote("Comprehension answers (teacher page only): 1 Dan and the king. 2 A big ring. " +
        "Ask after the timed read, never during it. Response method recorded: " + esc(RESPONSE_LABEL[cfg.response]) + ".");
    },

    friday: function (cfg) {
      var words = DATA.coldWords.map(function (w, i) {
        return "<p><strong>" + (i + 1) + ". " + esc(w) + "</strong> &nbsp; Got it ☐ &nbsp; Help ☐</p>";
      }).join("");
      var repair = DATA.repair.map(function (s, i) {
        return "<p>" + (i + 1) + ". " + esc(s) + "</p><p>________________________________________</p>";
      }).join("");
      var wPage = wsPage(cfg.profile, "Friday Measure — Words", "Word",
        '<p class="ws-instruction">Cold words. Your teacher will read each word first. Then you read it.</p>' + words +
        "<p>Cold words: ______ / 10</p>" +
        "<p><strong>Fix the Sentence</strong> — each sentence has 2 mistakes. Find them. Write it again.</p>" + repair +
        doneCheck("I read the cold words and fixed the sentences."),
        strip("SWS-Y1-U07-ST1-CY-A-SE5-SL11", "Friday Measure, cold words + sentence repair"));
      var pPage = wsPage(cfg.profile, "Friday Measure — Passage", "Story",
        '<p class="ws-instruction">Read this passage. It is new. Your teacher will time one minute.</p>' +
        '<div class="passage-card"><p>' + esc(DATA.coldPassage) + "</p></div>" +
        "<p>Words correct: ______ / 35 &nbsp; Errors: ______ &nbsp; Time: ______ seconds</p>" +
        "<p>WCPM: ______ &nbsp; Accuracy: ______ % &nbsp; Prompts: ______</p>" +
        "<p>Comprehension — ask out loud:</p>" +
        DATA.fridayComp.map(function (q, i) { return "<p>" + (i + 1) + ". " + esc(q) + "</p>"; }).join("") +
        "<p>Comprehension: ______ / 2</p>" +
        doneCheck("I read the cold passage and answered the questions."),
        strip("SWS-Y1-U07-ST1-CY-A-SE5-SL11", "Friday Measure, cold passage, 35 words"));
      return wPage + pPage + teacherNote("Friday is cold: nothing on the Friday Measure was practised that week. " +
        "Sentence repair answers: \u201CDan can sing.\u201D \u201CThe king sang and sang.\u201D \u201CHang the ring on the wall.\u201D — each fix is a capital plus a full stop. " +
        "Friday cold passage answers: 1 The king. 2 They sang. Gate G3 (Cycle C): cold words 9–10/10, dictation 7–8/8, cold passage accuracy 90% or better, prompts 1 or fewer, comprehension 2/2.");
    },

    break: function (cfg) {
      var steps = DATA.breakSteps.map(function (s, i) {
        return "<p>" + (i + 1) + ". " + esc(s) + "</p>";
      }).join("");
      var inner = '<p class="ws-instruction">The work is done. Three minutes, then you are finished.</p>' + steps +
        doneCheck("I moved, I played, and I am done.");
      var page = wsPage(cfg.profile, "Shake It Out", "Word", inner,
        strip("SWS-Y1-U07-ST1-CY-A-SE5-SL12", "Brain Break, after the work"));
      return page + teacherNote("A break is 2–5 minutes, after the work, never before it and never as a reward that can be taken away. " +
        "Every break offers a seated option — stretch, clap, or tap — so a child who cannot stand, jump, or stomp still takes the break.");
    }
  };

  var PRINT_VIEW = {
    warmup: "teach-card.html", teach: "teach-card.html", tap: "tap-and-read.html",
    write: "write-the-sounds.html", readtwice: "read-it-twice.html", trick: "trick-words.html",
    sort: "sort.html", encode: "encoding.html", dictation: "dictation.html",
    fluency: "fluency-passage.html", comp: "comprehension.html",
    friday: "friday-words.html", break: "brain-break.html"
  };
  var TAB_ORDER = ["warmup", "teach", "tap", "write", "readtwice", "trick", "sort", "encode", "dictation", "fluency", "comp", "friday", "break"];
  var TAB_LABELS = {
    warmup: "Warm-up", teach: "Teach Card", tap: "Tap and Read", write: "Write the Sounds",
    readtwice: "Read It Twice", trick: "Trick Words", sort: "Word Sort", encode: "Encoding",
    dictation: "Dictation", fluency: "Fluency Pair", comp: "Comprehension",
    friday: "Friday Measure", break: "Brain Break"
  };

  /* ---------- State ---------- */
  var DEFAULTS = {
    session: "all", profile: "explore", interest: "music", custom: "",
    bridge: true, text: "standard", density: "roomy", response: "say", format: "color"
  };
  var cfg = {};
  Object.keys(DEFAULTS).forEach(function (k) { cfg[k] = DEFAULTS[k]; });
  var activeTab = "teach";
  var activity = [];

  var preview = document.getElementById("studio-preview");
  var summary = document.getElementById("config-summary");
  var printLink = document.getElementById("print-view-link");

  function $(id) { return document.getElementById(id); }
  function radioVal(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : null;
  }

  function readConfig() {
    cfg.session = $("cfg-session").value;
    cfg.profile = radioVal("profile") || "explore";
    cfg.interest = radioVal("interest") || "music";
    cfg.custom = $("cfg-custom").value;
    cfg.bridge = $("cfg-bridge").checked;
    cfg.text = $("cfg-text").value;
    cfg.density = $("cfg-density").value;
    cfg.response = radioVal("response") || "say";
    cfg.format = $("cfg-format").value;
  }

  function renderAll() {
    TAB_ORDER.forEach(function (key) {
      var panel = $("panel-" + key);
      if (panel) panel.innerHTML = RENDER[key](cfg);
    });
    preview.setAttribute("data-text", cfg.text);
    preview.setAttribute("data-density", cfg.density);
    preview.setAttribute("data-color", cfg.format);
    preview.classList.toggle("no-bridge", !cfg.bridge);
    var sessionLabel = cfg.session === "all" ? "All sessions" : "Session " + cfg.session;
    summary.textContent = "Year 1 · Unit 7 · Step 1 · Cycle A · " + sessionLabel +
      " · " + cfg.profile.charAt(0).toUpperCase() + cfg.profile.slice(1) + " profile" +
      " · Interests: " + (INTERESTS[cfg.interest] || cfg.interest) +
      " · " + cfg.text + " text · " + cfg.density + " · " + RESPONSE_LABEL[cfg.response] +
      " · " + cfg.format;
    if (printLink) printLink.setAttribute("href", "printable/" + PRINT_VIEW[activeTab]);
    var customWrap = $("custom-interest-wrap");
    if (customWrap) customWrap.hidden = cfg.interest !== "custom";
    applySessionFilter();
  }

  /* ---------- Tabs + session filter ---------- */
  function visibleTabs() {
    return TAB_ORDER.filter(function (key) {
      var tab = $("tab-" + key);
      if (!tab) return false;
      var sessions = (tab.getAttribute("data-sessions") || "").split(" ");
      return cfg.session === "all" || sessions.indexOf(cfg.session) !== -1;
    });
  }
  function applySessionFilter() {
    TAB_ORDER.forEach(function (key) {
      var tab = $("tab-" + key);
      if (tab) tab.hidden = visibleTabs().indexOf(key) === -1;
    });
    if (visibleTabs().indexOf(activeTab) === -1) {
      selectTab(visibleTabs()[0] || "teach");
    }
  }
  function selectTab(key) {
    activeTab = key;
    TAB_ORDER.forEach(function (k) {
      var tab = $("tab-" + k);
      var panel = $("panel-" + k);
      var on = k === key;
      if (tab) { tab.setAttribute("aria-selected", on ? "true" : "false"); tab.tabIndex = on ? 0 : -1; }
      if (panel) panel.hidden = !on;
    });
    if (printLink) printLink.setAttribute("href", "printable/" + PRINT_VIEW[key]);
    logActivity("Viewed " + TAB_LABELS[key] + " preview");
  }

  TAB_ORDER.forEach(function (key) {
    var tab = $("tab-" + key);
    if (!tab) return;
    tab.addEventListener("click", function () { selectTab(key); });
    tab.addEventListener("keydown", function (e) {
      var vis = visibleTabs();
      var i = vis.indexOf(key);
      var next = null;
      if (e.key === "ArrowRight") next = vis[(i + 1) % vis.length];
      if (e.key === "ArrowLeft") next = vis[(i - 1 + vis.length) % vis.length];
      if (e.key === "Home") next = vis[0];
      if (e.key === "End") next = vis[vis.length - 1];
      if (next) { e.preventDefault(); selectTab(next); var t = $("tab-" + next); if (t) t.focus(); }
    });
  });

  /* ---------- Config wiring ---------- */
  var inputs = document.querySelectorAll(".config-panel input, .config-panel select");
  inputs.forEach(function (el) {
    el.addEventListener("change", function () {
      readConfig();
      renderAll();
      logActivity("Configuration changed");
    });
    if (el.tagName === "INPUT" && el.type === "text") {
      el.addEventListener("input", function () { readConfig(); renderAll(); });
    }
  });

  var printBtn = $("print-preview");
  if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

  /* ---------- Saved configurations (browser-local demo storage) ---------- */
  var STORE_KEY = "sws-studio-configs-v1";
  var savedList = $("saved-list");
  function loadSaved() {
    try { return JSON.parse(window.localStorage.getItem(STORE_KEY) || "[]"); } catch (e) { return []; }
  }
  function storeSaved(list) {
    try { window.localStorage.setItem(STORE_KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
  }
  function renderSaved() {
    if (!savedList) return;
    var list = loadSaved();
    if (!list.length) { savedList.innerHTML = "<p class=\"hint\">No saved configurations yet.</p>"; return; }
    savedList.innerHTML = list.map(function (item, i) {
      return '<p><strong>' + esc(item.name) + "</strong><br><span class=\"hint\">" + esc(item.summary) + "</span><br>" +
        '<button type="button" class="btn btn-small" data-load="' + i + '">Load</button> ' +
        '<button type="button" class="btn btn-small" data-delete="' + i + '">Delete</button></p>';
    }).join("");
    savedList.querySelectorAll("[data-load]").forEach(function (b) {
      b.addEventListener("click", function () {
        var item = loadSaved()[Number(b.getAttribute("data-load"))];
        if (!item) return;
        applyConfig(item.config);
        logActivity("Loaded saved configuration: " + item.name);
      });
    });
    savedList.querySelectorAll("[data-delete]").forEach(function (b) {
      b.addEventListener("click", function () {
        var list = loadSaved();
        list.splice(Number(b.getAttribute("data-delete")), 1);
        storeSaved(list);
        renderSaved();
      });
    });
  }
  function applyConfig(saved) {
    Object.keys(DEFAULTS).forEach(function (k) { if (saved[k] !== undefined) cfg[k] = saved[k]; });
    $("cfg-session").value = cfg.session;
    document.querySelectorAll('input[name="profile"]').forEach(function (r) { r.checked = r.value === cfg.profile; });
    document.querySelectorAll('input[name="interest"]').forEach(function (r) { r.checked = r.value === cfg.interest; });
    $("cfg-custom").value = cfg.custom;
    $("cfg-bridge").checked = cfg.bridge;
    $("cfg-text").value = cfg.text;
    $("cfg-density").value = cfg.density;
    document.querySelectorAll('input[name="response"]').forEach(function (r) { r.checked = r.value === cfg.response; });
    $("cfg-format").value = cfg.format;
    renderAll();
  }
  var saveBtn = $("save-config");
  if (saveBtn) saveBtn.addEventListener("click", function () {
    readConfig();
    var name = ($("config-name").value || "").trim() || "Untitled configuration";
    var list = loadSaved();
    list.push({ name: name, config: JSON.parse(JSON.stringify(cfg)), summary: summary.textContent, savedAt: new Date().toISOString() });
    storeSaved(list);
    $("config-name").value = "";
    renderSaved();
    logActivity("Saved configuration: " + name);
  });

  /* ---------- Activity log (session only) ---------- */
  var activityList = $("activity-list");
  function logActivity(text) {
    activity.push(text);
    if (activity.length > 8) activity.shift();
    if (!activityList) return;
    activityList.innerHTML = activity.slice().reverse().map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
  }

  /* ---------- Init ---------- */
  readConfig();
  renderAll();
  selectTab("teach");
  renderSaved();
  logActivity("Studio opened — reference placement Year 1, Unit 7, Step 1, Cycle A");
})();
