/* Sound, Word, Story — Presentation Profiles page.
   Profiles change PRESENTATION only, never difficulty or reading level.
   No frameworks. No tracking. Nothing here sends data anywhere. */

(function () {
  "use strict";

  var preview = document.getElementById("profile-preview");
  var about = document.getElementById("profile-about");
  var switcherButtons = Array.prototype.slice.call(
    document.querySelectorAll(".profile-switcher button[data-profile]")
  );

  /* One honest paragraph per profile: visual maturity, recommended
     contexts, illustration treatment. No claims about outcomes. */
  var PROFILES = {
    discover: {
      label: "Discover",
      about: "Discover is the roomiest, largest presentation, for early-years learners. Type and sound blocks are at their largest, spacing is at the Roomy setting, and the page carries the fullest decorative framing, so the youngest readers get the most air around every sound and the clearest possible start point on the page.",
      text: "large",
      density: "roomy",
      spacing: "Roomy"
    },
    explore: {
      label: "Explore",
      about: "Explore is the standard presentation, for elementary classrooms. Type and spacing sit at the Standard setting — still generous, with the full shape legend and the same three steps — and illustration treatment stays friendly and plain, so the page works for a whole class without crowding or decoration getting in the way of the sounds.",
      text: "standard",
      density: "standard",
      spacing: "Standard"
    },
    connect: {
      label: "Connect",
      about: "Connect is the standard-size presentation with plainer, more mature framing, for adolescent learners. Type and spacing stay at the Standard setting, but decorative color outside the instructional shapes is kept to a minimum and illustration treatment is restrained, so the page reads as a straightforward working page rather than a young child's worksheet. The sounds, shapes, and steps are unchanged.",
      text: "standard",
      density: "standard",
      spacing: "Standard"
    },
    apply: {
      label: "Apply",
      about: "Apply is the compact, professional presentation, for adult learners. Spacing is at the Compact setting and framing is minimal and plain, with decorative shapes kept out of the way, so the page fits a busy adult session and reads as a practical tool. The same sounds, the same shapes, and the same three steps are all still there — only the presentation is tighter.",
      text: "standard",
      density: "compact",
      spacing: "Compact"
    }
  };

  var RESPONSE_LINES = {
    say: "Say the word: ring.",
    point: "Point to the word: ring.",
    write: "Write the word: ring."
  };

  var currentProfile = "discover";

  function applyPresentation(page, profileKey) {
    var profile = PROFILES[profileKey];
    if (!page || !profile) return;
    page.classList.remove(
      "profile-discover", "profile-explore", "profile-connect", "profile-apply"
    );
    page.classList.add("profile-" + profileKey);
    page.setAttribute("data-text", profile.text);
    page.setAttribute("data-density", profile.density);
    var spacing = page.querySelector(".js-spacing");
    if (spacing) spacing.textContent = "Spacing: " + profile.spacing;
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
    /* Keep the accessibility radio controls in step with the profile's
       own text-size and density defaults. */
    syncRadio("text-size", PROFILES[profileKey].text);
    syncRadio("density", PROFILES[profileKey].density);
    renderCompare();
  }

  function syncRadio(name, value) {
    var input = document.querySelector(
      'input[name="' + name + '"][value="' + value + '"]'
    );
    if (input) input.checked = true;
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

  onRadio("text-size", function (value) {
    if (preview) preview.setAttribute("data-text", value);
    renderCompare();
  });
  onRadio("density", function (value) {
    if (preview) preview.setAttribute("data-density", value);
    renderCompare();
  });
  onRadio("color", function (value) {
    if (preview) preview.setAttribute("data-color", value);
    renderCompare();
  });
  onRadio("response", function (value) {
    var line = RESPONSE_LINES[value] || RESPONSE_LINES.say;
    document.querySelectorAll(".js-step3-instruction").forEach(function (el) {
      el.textContent = line;
    });
  });

  /* ---------- Compare two profiles ---------- */

  var compareToggle = document.getElementById("compare-toggle");
  var compareArea = document.getElementById("compare-area");
  var compareA = document.getElementById("compare-a");
  var compareB = document.getElementById("compare-b");
  var comparePreviewA = document.getElementById("compare-preview-a");
  var comparePreviewB = document.getElementById("compare-preview-b");
  var compareHeadingA = document.getElementById("compare-a-heading");
  var compareHeadingB = document.getElementById("compare-b-heading");

  function renderCompare() {
    if (!compareArea || compareArea.hidden) return;
    if (!preview || !comparePreviewA || !comparePreviewB) return;
    /* Mirror the live preview's content (same ring skill, same response
       line), then give each copy its own profile presentation. */
    comparePreviewA.innerHTML = preview.innerHTML;
    comparePreviewB.innerHTML = preview.innerHTML;
    applyPresentation(comparePreviewA, compareA.value);
    applyPresentation(comparePreviewB, compareB.value);
    /* Compare copies inherit the live preview's color setting. */
    comparePreviewA.setAttribute("data-color", preview.getAttribute("data-color") || "full");
    comparePreviewB.setAttribute("data-color", preview.getAttribute("data-color") || "full");
    if (compareHeadingA) compareHeadingA.textContent = PROFILES[compareA.value].label;
    if (compareHeadingB) compareHeadingB.textContent = PROFILES[compareB.value].label;
  }

  if (compareToggle && compareArea) {
    compareToggle.addEventListener("click", function () {
      var show = compareArea.hidden;
      compareArea.hidden = !show;
      compareToggle.setAttribute("aria-pressed", show ? "true" : "false");
      compareToggle.setAttribute("aria-expanded", show ? "true" : "false");
      compareToggle.textContent = show ? "Hide comparison" : "Compare two profiles";
      if (show) renderCompare();
    });
  }

  if (compareA) compareA.addEventListener("change", renderCompare);
  if (compareB) compareB.addEventListener("change", renderCompare);
})();
