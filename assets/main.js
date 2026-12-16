document.addEventListener("DOMContentLoaded", function () {
  var html = document.documentElement;

  /* Year in footer */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Theme toggle (initial theme is set inline in <head> to avoid a flash) */
  var toggle = document.getElementById("theme-toggle");

  function showTheme(theme) {
    if (!toggle) return;
    var isDark = theme === "dark";
    toggle.setAttribute("aria-pressed", String(isDark));
    var label = toggle.querySelector(".theme-toggle__label");
    if (label) label.textContent = isDark ? "Light mode" : "Dark mode";
  }

  showTheme(html.getAttribute("data-theme"));

  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
      showTheme(next);
    });
  }

  /* Energise the hero diagram once it is on screen */
  var diagram = document.querySelector(".one-line--hero");
  if (diagram) {
    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            diagram.classList.add("is-live");
            observer.disconnect();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(diagram);
    } else {
      diagram.classList.add("is-live");
    }
  }

  /* Mobile menu */
  var menuButton = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");

  function setMenu(open) {
    if (!menuButton || !nav) return;
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "Close" : "Menu";
    nav.classList.toggle("is-open", open);
  }

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  /* Project filters */
  var filters = document.querySelectorAll(".filter");
  var projects = document.querySelectorAll(".project");
  var status = document.querySelector(".filter-status");

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      var group = button.dataset.filter;
      var shown = 0;

      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === button)); });

      projects.forEach(function (project) {
        var match = group === "all" || project.dataset.group === group;
        project.hidden = !match;
        if (match) shown += 1;
      });

      if (status) {
        status.textContent = "Showing " + shown + " project" + (shown === 1 ? "" : "s") + ".";
      }
    });
  });
});
