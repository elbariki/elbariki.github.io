(function () {
  // Hide the placeholder block shown in the exams bank while no official
  // documents are available. Remove this file (and its workflow step)
  // once real content replaces it.
  var TITLES = [
    "خانات بانتظار وثائق رسمية",
    "En attente des documents officiels"
  ];

  function hide() {
    var sections = document.querySelectorAll("section.lesson-group");
    for (var i = 0; i < sections.length; i++) {
      var title = sections[i].querySelector("h2");
      if (title && TITLES.indexOf(title.textContent.trim()) !== -1 && !sections[i].hidden) {
        sections[i].hidden = true;
        sections[i].style.display = "none";
      }
    }
  }

  hide();
  new MutationObserver(hide).observe(document.documentElement, { childList: true, subtree: true });
})();
