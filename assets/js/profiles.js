/* Sound, Word, Story — Presentation Profiles page.
   Profiles change PRESENTATION only, never placement, mastery,
   difficulty, or reading level. The preview is the Tap and Read page
   from Sample Week Y1-U07-ST1-CY-A: the same ten words in every
   profile. Accessibility choices (text size, density, color, response
   method) are independent of the profile and of each other.
   No frameworks. No tracking. Nothing here sends data anywhere. */

(function () {
  "use strict";

  var preview = document.getElementById("profile-preview");
  var about = document.getElementById("profile-about");
  var switcherButtons = Array.prototype.slice.call(
    document.querySelectorAll(".profile-switcher button[data-profile]")
  );

  /* Per-profile "About this presentation" text, from Presentation
     Standards v1.0 section 02. Profile names are PROPOSED, not final. */
  var PROFILES = {
    discover: {
      label: "Discover",
      about: "Discover — Early years. Warm header, explicit action cue, generous whitespace. Context: play and familiar experiences — bang, ring, sing as sounds in play and music."
    },
    explore: {
      label: "Explore",
      about: "Explore — Elementary. Structured editorial header and clear numbered activities. Context: exploration and everyday discoveries — hang, ring, sing as a classroom exploration or performance."
    },
    connect: {
      label: "Connect",
      about: "Connect — Adolescent. Neutral-led editorial layout with a strong black heading. Context: music, hobbies and contemporary interests — sing, ring, bang as music rehearsal and sound effects."
    },
    apply: {
      label: "Apply",
      about: "Apply — Adult. Quiet professional framing, direct instructions, no childish imagery. Context: everyday life and individual interests — hang, ring, sing as daily routines and personal interests."
    }
  };

  /* Response method swaps the instruction line only. The words, the
     tiles, and the bridge never change. */
  var RESPONSE_LINES = {
    speech: "Tap each part. Follow the bridge. Read the word.",
    pointing: "Tap each part. Follow the bridge. Point to each word as you read it.",
    aac: "Tap each part. Follow the bridge. Say the word with your AAC.",
    manipulation: "Tap each part. Follow the bridge. Build the word with your tiles.",
    writing: "Tap each part. Follow the bridge. Write the word.",
    scribing: "Tap each part. Follow the bridge. Tell your teacher the word to write down."
  };

  var PROFILE_CLASSES = [
    "profile-discover", "profile-explore", "profile-connect", "profile-apply"
  ];

  var currentProfile = "discover";
  var currentResponse = "speech";

  function applyPresentation(page, profileKey) {
    if (!page || !PROFILES[profileKey]) return;
    PROFILE_CLASSES.forEach(function (cls) { page.classList.remove(cls); });
    page.classList.add("profile-" + profileKey);
  }

  function setProfile(profileKey) {
    if (!PROFILES[profileKey]) return;
    currentProfile = profileKey;
    switcherButtons.forEach(function (button) {
      var selected = button.getAttribute("data-profile") === profileKey;
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    if (about) about.textContent = PROFILES[profileKey].about;
    applyPresentation(preview, profileKey);
    /* Accessibility controls are independent: switching profile does
       not reset text size, density, color, or response method. */
    renderCompare();
  }

  switcherButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setProfile(button.getAttribute("data-profile"));
    });
  });

  /* ---------- Accessibility controls (act on the live preview) ---------- */

  function onRadio(name, handler) {
    document.querySelectorAll('input[name="' + name + '"]').forEach(function (input) {
      input.addEventListener("change", function () {
        if (input.checked) handler(input.value);
      });
    });
  }

  function syncSpacing(density) {
    /* The teacher strip names the spacing the preview is showing. */
    var label = density === "reduced" ? "Spacing: Reduced" : "Spacing: Roomy";
    document.querySelectorAll(".js-spacing").forEach(function (el) {
      el.textContent = label;
    });
  }

  function setInstruction(line) {
    document.querySelectorAll(".js-step3-instruction").forEach(function (el) {
      el.textContent = line;
    });
  }

  onRadio("text-size", function (value) {
    if (preview) preview.setAttribute("data-text", value);
    renderCompare();
  });
  onRadio("density", function (value) {
    if (preview) preview.setAttribute("data-density", value);
    syncSpacing(value);
    renderCompare();
  });
  onRadio("color", function (value) {
    if (preview) preview.setAttribute("data-color", value);
    renderCompare();
  });
  onRadio("response", function (value) {
    currentResponse = value;
    setInstruction(RESPONSE_LINES[value] || RESPONSE_LINES.speech);
  });

  /* ---------- Compare two profiles ---------- */

  var compareA = document.getElementById("compare-a");
  var compareB = document.getElementById("compare-b");
  var comparePreviewA = document.getElementById("compare-preview-a");
  var comparePreviewB = document.getElementById("compare-preview-b");
  var compareHeadingA = document.getElementById("compare-a-heading");
  var compareHeadingB = document.getElementById("compare-b-heading");

  function renderCompare() {
    if (!preview || !comparePreviewA || !comparePreviewB) return;
    /* Mirror the live preview's content (same ten words, same
       instruction line), then give each copy its own profile
       presentation and the same accessibility settings. */
    comparePreviewA.innerHTML = preview.innerHTML;
    comparePreviewB.innerHTML = preview.innerHTML;
    applyPresentation(comparePreviewA, compareA.value);
    applyPresentation(comparePreviewB, compareB.value);
    ["data-text", "data-density", "data-color"].forEach(function (attr) {
      var value = preview.getAttribute(attr);
      if (value) {
        comparePreviewA.setAttribute(attr, value);
        comparePreviewB.setAttribute(attr, value);
      }
    });
    if (compareHeadingA) compareHeadingA.textContent = PROFILES[compareA.value].label;
    if (compareHeadingB) compareHeadingB.textContent = PROFILES[compareB.value].label;
  }

  if (compareA) compareA.addEventListener("change", renderCompare);
  if (compareB) compareB.addEventListener("change", renderCompare);

  /* Initial render: Discover vs Apply, matching the live preview. */
  setInstruction(RESPONSE_LINES[currentResponse]);
  renderCompare();
})();
