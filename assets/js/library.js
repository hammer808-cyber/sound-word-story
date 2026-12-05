/* Sound, Word, Story — sample library filtering.
   Client-side only. No frameworks. No tracking.
   Nothing here sends data anywhere. */

(function () {
  "use strict";

  var searchInput = document.getElementById("library-search");
  var resultCount = document.getElementById("result-count");
  var emptyState = document.getElementById("empty-state");
  var cards = Array.prototype.slice.call(
    document.querySelectorAll(".resource-card")
  );

  var FILTERS = [
    { id: "filter-skill", attr: "skill" },
    { id: "filter-unit", attr: "unit" },
    { id: "filter-step", attr: "step" },
    { id: "filter-cycle", attr: "cycle" },
    { id: "filter-type", attr: "type" },
    { id: "filter-profile", attr: "profile" },
    { id: "filter-format", attr: "format" }
  ];

  function selectedValues() {
    var values = {};
    FILTERS.forEach(function (filter) {
      var el = document.getElementById(filter.id);
      values[filter.attr] = el ? el.value : "all";
    });
    return values;
  }

  function matches(card, values, query) {
    /* Search matches title + description text. */
    if (query) {
      var text = (card.textContent || "").toLowerCase();
      if (text.indexOf(query) === -1) return false;
    }
    /* Each data-* attribute holds a space-separated list of values;
       a filter matches when its value is in the list (or "all"). */
    return FILTERS.every(function (filter) {
      var wanted = values[filter.attr];
      if (!wanted || wanted === "all") return true;
      var held = (card.getAttribute("data-" + filter.attr) || "").split(/\s+/);
      return held.indexOf(wanted) !== -1;
    });
  }

  function applyFilters() {
    var values = selectedValues();
    var query = searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";
    var shown = 0;
    cards.forEach(function (card) {
      var show = matches(card, values, query);
      card.hidden = !show;
      if (show) shown += 1;
    });
    if (resultCount) {
      resultCount.textContent =
        "Showing " + shown + (shown === 1 ? " resource." : " resources.");
    }
    if (emptyState) emptyState.hidden = shown !== 0;
  }

  if (searchInput) searchInput.addEventListener("input", applyFilters);
  FILTERS.forEach(function (filter) {
    var el = document.getElementById(filter.id);
    if (el) el.addEventListener("change", applyFilters);
  });

  applyFilters();
})();
