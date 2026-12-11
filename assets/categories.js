// ToiletBuyGuide — hide categories that have no published guides yet.
// Reads the counts in assets/site-data.js and hides every element marked
// with data-category="<slug>" when that category's count is 0. This runs
// in the browser, so no page needs to be edited when a category opens:
// updating the count in site-data.js is enough.
(function () {
  function hideEmptyCategories() {
    var counts = window.TBG_CATEGORY_POSTS || {};
    document.querySelectorAll("[data-category]").forEach(function (el) {
      if (counts[el.getAttribute("data-category")] === 0) {
        el.style.display = "none";
      }
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hideEmptyCategories);
  } else {
    hideEmptyCategories();
  }
})();
