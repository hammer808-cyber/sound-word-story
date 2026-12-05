/* SWS starter icon library — 24 icons redrawn as clean inline SVG line icons.
   Simple black stroke, viewBox 0 0 24 24, same style as the approved
   screenshot (assets/img/icon-library.png). The site CSS sizes the icons
   and sets the stroke; the SVG attributes below keep them usable standalone.
   Redrawn from the screenshot — the red circles on Point, Tap and Circle
   and the yellow circle on Adapt in that screenshot are not part of the
   icons, and their meaning is not confirmed, so they are not reproduced. */

(function () {
  "use strict";

  var ATTRS = 'viewBox="0 0 24 24" fill="none" stroke="#111" stroke-width="2" ' +
    'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"';

  var ICONS = {
    listen: '<svg ' + ATTRS + '><path d="M7 11a5 5 0 1 1 10 0c0 2.5-1.5 3.5-2.5 4.5S13 18 12.5 19"/><path d="M9.5 11a2.5 2.5 0 0 1 5 .5"/><path d="M9 15.5c.8.6 1.6 1 2.5 1.2"/></svg>',
    say: '<svg ' + ATTRS + '><path d="M4 4h16a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H9l-5 4V5a1 1 0 0 1 1-1z"/><path d="M8 9h8M8 12h5"/></svg>',
    look: '<svg ' + ATTRS + '><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="3"/></svg>',
    point: '<svg ' + ATTRS + '><path d="M8 12V6a1.5 1.5 0 0 1 3 0v4"/><path d="M11 10V4a1.5 1.5 0 0 1 3 0v6"/><path d="M14 10.5a1.5 1.5 0 0 1 3 0V14a6 6 0 0 1-6 6h-.8a6 6 0 0 1-4.9-2.5L4 14.6a1.5 1.5 0 0 1 2.3-1.9L8 14.5"/></svg>',
    tap: '<svg ' + ATTRS + '><path d="M12 2v3"/><path d="M6.5 4.5 8 6M17.5 4.5 16 6"/><path d="M10 13V7a1.5 1.5 0 0 1 3 0v6"/><path d="M13 10.5l2.5-1a1.5 1.5 0 0 1 1.9 2.2L15 14.5a5 5 0 0 1-4 2.5H10a5 5 0 0 1-4-2L4.6 12a1.4 1.4 0 0 1 2.2-1.7L8 12"/></svg>',
    read: '<svg ' + ATTRS + '><path d="M12 6C10 4.5 7 4 4 4v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2z"/><path d="M12 6v14"/></svg>',
    write: '<svg ' + ATTRS + '><path d="M17 3l4 4L8 20l-5 1 1-5L17 3z"/><path d="M14 6l4 4"/></svg>',
    build: '<svg ' + ATTRS + '><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="8.5" y="14" width="8" height="7"/></svg>',
    sort: '<svg ' + ATTRS + '><path d="M3 5h18l-7 8v5l-4 2v-7L3 5z"/></svg>',
    match: '<svg ' + ATTRS + '><circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 8.2l7.6 7.6"/></svg>',
    circle: '<svg ' + ATTRS + '><circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/></svg>',
    choose: '<svg ' + ATTRS + '><path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/></svg>',
    repeat: '<svg ' + ATTRS + '><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
    blend: '<svg ' + ATTRS + '><path d="M6 21l3-6M18 21l-3-6"/><path d="M12 15V4"/><path d="M9 7l3-3 3 3"/></svg>',
    segment: '<svg ' + ATTRS + '><path d="M12 21v-8"/><path d="M12 13L7 8M12 13l5-5"/><path d="M7 8L4 5M17 8l3-3"/></svg>',
    retell: '<svg ' + ATTRS + '><path d="M3 4h12a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H9l-5 3V5a1 1 0 0 1 1-1z"/><path d="M21 9h-6a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h3l3 2v-8a1 1 0 0 0-1-1z"/></svg>',
    draw: '<svg ' + ATTRS + '><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="1.5"/><path d="M3 17l5-5 4 4 3-3 6 6"/></svg>',
    check: '<svg ' + ATTRS + '><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 12.5l2.5 2.5L16 9"/></svg>',
    help: '<svg ' + ATTRS + '><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.8 2.1c-.8.5-1.3 1-1.3 1.9"/><path d="M12 17h.01"/></svg>',
    break: '<svg ' + ATTRS + '><circle cx="12" cy="5" r="2"/><path d="M12 8v5"/><path d="M12 13l-4 7M12 13l4 7"/><path d="M7 10.5 12 9l5 1.5"/></svg>',
    plan: '<svg ' + ATTRS + '><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M7 14h.01M11 14h.01M15 14h.01M7 17.5h.01M11 17.5h.01"/></svg>',
    measure: '<svg ' + ATTRS + '><path d="M5 20v-7M12 20V6M19 20v-10"/><path d="M3 20h18"/></svg>',
    library: '<svg ' + ATTRS + '><path d="M6 3h3v18H6z"/><path d="M11 3h3v18h-3z"/><path d="M16 4l4 1-2 17-4-1z"/></svg>',
    adapt: '<svg ' + ATTRS + '><path d="M4 7h9M19 7h1M4 17h3M13 17h7"/><circle cx="16" cy="7" r="2.2"/><circle cx="10" cy="17" r="2.2"/><path d="M4 12h16"/></svg>'
  };

  var ORDER = [
    "listen", "say", "look", "point", "tap", "read", "write", "build",
    "sort", "match", "circle", "choose", "repeat", "blend", "segment", "retell",
    "draw", "check", "help", "break", "plan", "measure", "library", "adapt"
  ];

  var LABELS = {
    listen: "Listen", say: "Say", look: "Look", point: "Point",
    tap: "Tap", read: "Read", write: "Write", build: "Build",
    sort: "Sort", match: "Match", circle: "Circle", choose: "Choose",
    repeat: "Repeat", blend: "Blend", segment: "Segment", retell: "Retell",
    draw: "Draw", check: "Check", help: "Help", break: "Break",
    plan: "Plan", measure: "Measure", library: "Library", adapt: "Adapt"
  };

  /* Fill every [data-icon] placeholder on the page with its icon. */
  function renderIcons(root) {
    var scope = root || document;
    var placeholders = scope.querySelectorAll("[data-icon]");
    placeholders.forEach(function (el) {
      var key = el.getAttribute("data-icon");
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
    return placeholders.length;
  }

  window.SWSIcons = {
    ICONS: ICONS,
    ORDER: ORDER,
    LABELS: LABELS,
    renderIcons: renderIcons
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { renderIcons(); });
  } else {
    renderIcons();
  }
})();
