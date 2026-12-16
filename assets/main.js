(() => {
  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  const nav = document.getElementById("site-nav");
  const menu = document.querySelector(".menu-toggle");
  const header = document.querySelector(".site-header");

  function updateTheme() {
    const dark = root.dataset.theme === "dark";
    theme.setAttribute("aria-pressed", String(dark));
    theme.title = dark ? "Use light mode" : "Use dark mode";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0c1426" : "#fdfdfb";
  }

  updateTheme();
  theme.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (error) {}
    updateTheme();
  });

  function setMenu(open) {
    menu.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    if (open) nav.querySelector("a").focus();
  }
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  document.addEventListener("click", event => {
    if (!menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener("focusin", event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      menu.focus();
    }
  });
  window.matchMedia("(max-width: 890px)").addEventListener("change", () => setMenu(false));

  const sections = [...nav.querySelectorAll("a")].map(link => ({
    link, section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  if (sections.length) {
    const updateNavigation = () => {
      const top = header.offsetHeight + 36;
      for (const { link, section } of sections) {
        const box = section.getBoundingClientRect();
        if (box.top <= top && box.bottom > top && window.scrollY + window.innerHeight < root.scrollHeight - 1) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    };
    updateNavigation();
    window.addEventListener("scroll", updateNavigation, { passive: true });
    window.addEventListener("resize", updateNavigation);
  }

  const gallery = document.getElementById("gallery");
  if (gallery) {
    const projects = [...gallery.children];
    const filters = [...document.querySelectorAll("[data-filter]")];
    const more = document.querySelector(".more");
    const label = more.querySelector("span");
    const allText = label.textContent;
    const status = document.getElementById("filter-status");
    const initialCount = 6;

    function showProjects(group, announce = true) {
      const expanded = group === "all";
      let count = 0;
      filters.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.filter === group));
      });
      projects.forEach((card, i) => {
        card.hidden = group === "selected" ? i >= initialCount : !expanded && card.dataset.group !== group;
        if (!card.hidden) count++;
      });
      more.hidden = (!expanded && group !== "selected") || initialCount >= projects.length;
      more.setAttribute("aria-expanded", String(expanded));
      label.textContent = expanded ? "Show fewer projects" : allText;
      if (announce) {
        status.textContent = "Showing " + count + " of " + projects.length + " projects.";
        history.replaceState({ ...history.state, group }, "");
      }
    }

    function restoreGallery() {
      const state = history.state || {};
      const group = filters.some(f => f.dataset.filter === state.group) ? state.group : "selected";
      showProjects(group, false);
    }
    restoreGallery();
    window.addEventListener("popstate", restoreGallery);
    filters.forEach(button => button.addEventListener("click", () => {
      showProjects(button.dataset.filter);
    }));
    more.addEventListener("click", () => {
      const expand = more.getAttribute("aria-expanded") !== "true";
      showProjects(expand ? "all" : "selected");
      if (expand) {
        const firstNew = projects[initialCount].querySelector("a");
        firstNew.focus({ preventScroll: true });
        firstNew.scrollIntoView({ block: "start" });
      } else {
        filters[0].focus({ preventScroll: true });
        document.getElementById("projects").scrollIntoView();
      }
    });
  }

  const copy = document.querySelector(".copy");
  if (copy && navigator.clipboard) {
    copy.hidden = false;
    const address = document.querySelector(".email");
    const status = document.getElementById("copy-status");
    let timer;
    copy.addEventListener("click", async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(address.textContent);
        status.textContent = "Copied";
        copy.classList.add("done");
      } catch (error) {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Email selected. Use Copy to save it.";
      }
      timer = setTimeout(() => {
        status.textContent = "";
        copy.classList.remove("done");
      }, 2500);
    });
  }
})();
