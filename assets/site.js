// Google Scholar metrics. Copy values from your profile table (All column),
// then commit. Leave as null to keep this block hidden.
const SCHOLAR = {
  citations: 595,
  hIndex: 13,
  i10Index: 17,
  asOf: "December 2026"
};

(function () {
  const box = document.getElementById("metrics");
  const ready = [SCHOLAR.citations, SCHOLAR.hIndex, SCHOLAR.i10Index].every(v => Number.isFinite(v));
  if (box && ready) {
    box.innerHTML =
      '<div><b>' + SCHOLAR.citations.toLocaleString("en-AU") + '</b><span>Citations</span></div>' +
      '<div><b>' + SCHOLAR.hIndex + '</b><span>h-index</span></div>' +
      '<div><b>' + SCHOLAR.i10Index + '</b><span>i10-index</span></div>' +
      '<small>Google Scholar, ' + SCHOLAR.asOf + '</small>';
    box.classList.add("on");
  }
  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();

// Publication theme filter
(function () {
  const chips = document.querySelectorAll(".chips button");
  const items = document.querySelectorAll("#publications ul.pubs:not(.books) li");
  chips.forEach(function (b) {
    b.addEventListener("click", function () {
      chips.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      items.forEach(function (li) { li.hidden = b.dataset.f !== "all" && li.dataset.t !== b.dataset.f; });
    });
  });
})();
