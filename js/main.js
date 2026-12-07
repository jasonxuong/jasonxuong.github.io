// Light/dark theme toggle (remembers the choice in this browser)
(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (saved) {
    root.setAttribute("data-theme", saved);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
    root.setAttribute("data-theme", "dark");
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.querySelector(".theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        root.setAttribute("data-theme", next);
        try { localStorage.setItem("theme", next); } catch (e) {}
      });
    }

    // Show download links only once the file exists in the repo
    document.querySelectorAll("[data-requires]").forEach(function (el) {
      fetch(el.getAttribute("data-requires"), { method: "HEAD" })
        .then(function (r) { if (r.ok) el.hidden = false; })
        .catch(function () {});
    });

    // Category filter on the home page
    var buttons = document.querySelectorAll(".filters button");
    var projects = document.querySelectorAll(".project");
    buttons.forEach(function (b) {
      b.addEventListener("click", function () {
        var cat = b.getAttribute("data-filter");
        buttons.forEach(function (x) { x.classList.remove("active"); });
        b.classList.add("active");
        projects.forEach(function (p) {
          var cats = (p.getAttribute("data-cat") || "").split(" ");
          p.hidden = !(cat === "all" || cats.indexOf(cat) !== -1);
        });
      });
    });
  });
})();
