(() => {
  const root = document.documentElement;
  const theme = document.querySelector(".theme-toggle");
  const nav = document.getElementById("site-nav");
  const menu = document.querySelector(".menu-toggle");
  const header = document.querySelector(".site-header");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const compact = window.matchMedia("(max-width: 890px)");

  function updateTheme() {
    const dark = root.dataset.theme === "dark";
    theme.setAttribute("aria-pressed", String(dark));
    theme.title = dark ? "Use light mode" : "Use dark mode";
    document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--paper").trim();
  }

  updateTheme();
  function switchTheme() {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (error) {}
    updateTheme();
  }

  let themeTimer;
  theme.addEventListener("click", () => {
    if (reduced.matches || !document.startViewTransition) {
      switchTheme();
      return;
    }
    document.startViewTransition(() => {
      root.classList.add("theme-change");
      switchTheme();
      clearTimeout(themeTimer);
      themeTimer = setTimeout(() => root.classList.remove("theme-change"), 850);
    });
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
  compact.addEventListener("change", () => setMenu(false));

  // Keep the marker in place as focus moves between links, and follow the
  // section in view when the pointer leaves the navigation.
  const sections = [...nav.querySelectorAll("a")].map(link => ({
    link, section: document.getElementById(link.hash.slice(1))
  })).filter(item => item.section);
  let currentLink;
  let hoveredLink;

  function positionMarker() {
    if (compact.matches) return;
    const link = hoveredLink || nav.querySelector("a:focus-visible") || currentLink;
    if (link) {
      nav.style.setProperty("--mark-x", link.offsetLeft + "px");
      nav.style.setProperty("--mark-width", link.offsetWidth + "px");
    }
    nav.style.setProperty("--mark-visible", link ? "1" : "0");
  }

  function updateNavigation() {
    const top = header.offsetHeight + 36;
    const atEnd = window.scrollY + window.innerHeight >= root.scrollHeight - 1;
    const next = !atEnd && sections.find(({ section }) => {
      const box = section.getBoundingClientRect();
      return box.top <= top && box.bottom > top;
    });
    const link = next ? next.link : null;
    if (link !== currentLink) {
      currentLink?.removeAttribute("aria-current");
      currentLink = link;
      currentLink?.setAttribute("aria-current", "location");
      positionMarker();
    }
  }
  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("pointerenter", event => {
      if (event.pointerType === "touch") return;
      hoveredLink = link;
      positionMarker();
    });
  });
  nav.addEventListener("pointerleave", () => { hoveredLink = null; positionMarker(); });
  nav.addEventListener("focusin", positionMarker);
  nav.addEventListener("focusout", () => requestAnimationFrame(positionMarker));
  window.addEventListener("resize", () => { updateNavigation(); positionMarker(); });
  if (sections.length) window.addEventListener("scroll", updateNavigation, { passive: true });
  updateNavigation();
  document.fonts.ready.then(positionMarker);

  // Move the distant wave and the portrait in opposite directions.
  const portrait = document.querySelector(".portrait");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  portrait?.addEventListener("pointermove", event => {
    if (reduced.matches || !finePointer.matches) return;
    const bounds = portrait.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    portrait.style.setProperty("--look-x", (x * 2 - 1).toFixed(3));
    portrait.style.setProperty("--look-y", (y * 2 - 1).toFixed(3));
  });

  // Only decorate elements once they actually enter the viewport. Nothing is
  // hidden while waiting for the observer, including on direct anchor links.
  if ("IntersectionObserver" in window && !reduced.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (!reduced.matches && !target.matches(":focus-within")) target.classList.add("entered");
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    document.querySelectorAll([
      ".research-copy", ".virginia", ".projects-head", ".portrait", ".about-copy",
      ".timeline li", ".skills dl > div", ".contact .wrap", ".comparison", ".case-figure"
    ].join(",")).forEach(element => observer.observe(element));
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

    // A complete 120° turn returns the three blades to their resting positions.
    const turbine = gallery.querySelector(".rotating-blades")?.closest("a");
    function turnBlades() {
      if (!reduced.matches) turbine?.classList.add("spinning");
    }
    if (turbine) {
      turbine.addEventListener("pointerenter", turnBlades);
      turbine.addEventListener("focus", turnBlades);
      function finishTurn(event) {
        if (event.animationName === "rotor") turbine.classList.remove("spinning");
      }
      turbine.addEventListener("animationend", finishTurn);
      turbine.addEventListener("animationcancel", finishTurn);
    }

    if ("IntersectionObserver" in window && matchMedia("(hover: none)").matches && !reduced.matches) {
      const sketches = new IntersectionObserver(entries => {
        for (const { target, intersectionRatio } of entries) {
          if (intersectionRatio < .6) continue;
          sketches.unobserve(target);
          if (reduced.matches) continue;
          const link = target.closest("a");
          if (link === turbine) turnBlades();
          else {
            link.classList.add("in-view");
            setTimeout(() => link.classList.remove("in-view"), 1750);
          }
        }
      }, { threshold: .6 });
      gallery.querySelectorAll(".project-art").forEach(art => sketches.observe(art));
    }

    // Measure once before changing the grid. Animate the remaining cards
    // from the positions they occupied, even after a quick second click.
    const moving = new Map();
    function stopMoves() {
      moving.forEach(animation => animation.cancel());
      moving.clear();
    }
    reduced.addEventListener("change", stopMoves);
    function settleCards(previous) {
      let entering = 0;
      const moves = [];
      for (const card of projects) {
        if (card.hidden) continue;
        const rect = card.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > innerHeight) continue;
        const old = previous.get(card);
        const x = old ? old.left - rect.left : 0;
        const y = old ? old.top - rect.top : 0;
        if (old && !x && !y) continue;
        const nearby = old && Math.abs(y) < Math.min(innerHeight, 470);
        const from = nearby ? { transform: "translate(" + x + "px," + y + "px)" }
                            : { transform: "translateY(15px)", opacity: 0 };
        moves.push({ card, from, delay: nearby ? 0 : Math.min(entering++ * 35, 140) });
      }
      for (const { card, from, delay } of moves) {
        const motion = card.animate([from, { transform: "none", opacity: 1 }], {
          duration: 340, delay, easing: "cubic-bezier(.22,.76,.24,1)", fill: "backwards"
        });
        moving.set(card, motion);
        motion.onfinish = () => { if (moving.get(card) === motion) moving.delete(card); };
      }
    }

    function showProjects(group, announce = true) {
      const animate = announce && !reduced.matches && Boolean(gallery.animate);
      const previous = new Map();
      if (animate) {
        projects.forEach(card => { if (!card.hidden) previous.set(card, card.getBoundingClientRect()); });
      }
      stopMoves();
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
      if (animate) settleCards(previous);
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
