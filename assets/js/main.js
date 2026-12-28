/* ==========================================================================
   Joseph Vincen P — Editorial Monograph Interactivity
   Index Accordion · View Switch · Live IST Clock · Paper/Ink Toggle
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const data = window.PORTFOLIO_DATA || { projects: [], archive: [] };

  /* -------------------- 4 Soft, Calm Theme Switcher -------------------- */
  const THEMES = {
    mist: "#f2f5f7",
    sage: "#f1f4f0",
    lavender: "#f5f4f9",
    dusk: "#151b22",
  };
  const swatches = document.querySelectorAll("[data-set-theme]");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    const mode = Object.prototype.hasOwnProperty.call(THEMES, theme) ? theme : "mist";
    root.setAttribute("data-theme", mode);
    if (themeMeta) themeMeta.setAttribute("content", THEMES[mode]);
    swatches.forEach((btn) => {
      const isActive = btn.getAttribute("data-set-theme") === mode;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  applyTheme(root.getAttribute("data-theme") || "mist");

  swatches.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.getAttribute("data-set-theme");
      applyTheme(next);
      try {
        localStorage.setItem("jvp-calm-theme", next);
      } catch (_) {}
    });
  });

  /* -------------------- Live IST Clock -------------------- */
  const clockEl = document.getElementById("ist-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const fmt = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      clockEl.textContent = `${fmt.format(new Date())} IST`;
    } catch (_) {
      clockEl.textContent = "IST";
    }
  }
  updateClock();
  setInterval(updateClock, 30000);

  /* -------------------- Mobile Drawer -------------------- */
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");

  function setDrawer(open) {
    if (!menuBtn || !drawer) return;
    drawer.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener("click", () => {
      setDrawer(!drawer.classList.contains("open"));
    });
    drawer.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => setDrawer(false))
    );
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setDrawer(false);
    });
  }

  /* -------------------- Safe DOM Helper -------------------- */
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else node.setAttribute(k, v);
    });
    children.forEach((c) => {
      if (c) node.appendChild(c);
    });
    return node;
  }

  /* -------------------- Index / Sheet View Toggle -------------------- */
  const projectsList = document.getElementById("projects-grid");
  const viewListBtn = document.getElementById("view-list");
  const viewSheetBtn = document.getElementById("view-sheet");

  function setView(mode) {
    if (!projectsList || !viewListBtn || !viewSheetBtn) return;
    const isSheet = mode === "sheet";
    projectsList.classList.toggle("sheet-view", isSheet);
    viewListBtn.classList.toggle("active", !isSheet);
    viewListBtn.setAttribute("aria-pressed", String(!isSheet));
    viewSheetBtn.classList.toggle("active", isSheet);
    viewSheetBtn.setAttribute("aria-pressed", String(isSheet));
  }

  if (viewListBtn && viewSheetBtn) {
    viewListBtn.addEventListener("click", () => setView("list"));
    viewSheetBtn.addEventListener("click", () => setView("sheet"));
  }

  /* -------------------- Filterable + Searchable Editorial Project Index -------------------- */
  const filterBar = document.getElementById("project-filters");
  const searchInput = document.getElementById("project-search");
  const resultMeta = document.getElementById("result-meta");
  const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
  let activeCategory = "All";
  let searchQuery = "";

  function countFor(cat) {
    return cat === "All"
      ? data.projects.length
      : data.projects.filter((p) => p.category === cat).length;
  }

  function renderProjects() {
    if (!projectsList) return;
    projectsList.innerHTML = "";

    const q = searchQuery.trim().toLowerCase();
    const filtered = data.projects.filter((p) => {
      const catMatch = activeCategory === "All" || p.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      const hay = [p.title, p.description, p.category, ...p.tags].join(" ").toLowerCase();
      return hay.includes(q);
    });

    if (resultMeta) {
      resultMeta.textContent =
        filtered.length === data.projects.length && !q
          ? `Showing ${filtered.length} works`
          : `Found ${filtered.length} of ${data.projects.length}`;
    }

    if (filtered.length === 0) {
      const resetBtn = el("button", { type: "button", text: "Reset filters" });
      resetBtn.addEventListener("click", () => {
        activeCategory = "All";
        searchQuery = "";
        if (searchInput) searchInput.value = "";
        if (filterBar) {
          filterBar.querySelectorAll(".filter-tab").forEach((b, i) => {
            b.classList.toggle("active", i === 0);
            b.setAttribute("aria-pressed", String(i === 0));
          });
        }
        renderProjects();
      });
      projectsList.appendChild(
        el("div", { class: "empty-state" }, [
          document.createTextNode(`No projects matched "${searchQuery}".`),
          resetBtn,
        ])
      );
      return;
    }

    filtered.forEach((project, idx) => {
      const num = String(idx + 1).padStart(2, "0");
      const stackSummary = project.tags.slice(0, 3).join(" · ");
      const isFirst = idx === 0 && activeCategory === "All" && !q;

      const article = el("article", {
        class: isFirst ? "index-item open" : "index-item",
      });

      const toggleLabel = el("span", {
        class: "item-toggle",
        text: isFirst ? "Close −" : "Open +",
        "aria-hidden": "true",
      });

      const trigger = el(
        "button",
        {
          type: "button",
          class: "index-trigger",
          "aria-expanded": isFirst ? "true" : "false",
        },
        [
          el("span", { class: "item-num", text: num }),
          el("span", { class: "item-title", text: project.title }),
          el("span", { class: "item-stack", text: stackSummary }),
          el("span", { class: "item-cat", text: project.category }),
          toggleLabel,
        ]
      );

      const drawerEl = el("div", { class: "item-drawer" }, [
        el("div", {}, [
          el("p", { class: "drawer-desc", text: project.description }),
          el(
            "div",
            { class: "drawer-tags" },
            project.tags.map((t) => el("span", { class: "token", text: t }))
          ),
        ]),
        el(
          "div",
          { class: "drawer-actions" },
          project.links.map((lnk) =>
            el(
              "a",
              {
                href: lnk.url,
                target: "_blank",
                rel: "noopener noreferrer",
                class: lnk.primary ? "action-box primary" : "action-box",
              },
              [
                el("span", { text: lnk.label }),
                el("span", { text: "↗", "aria-hidden": "true" }),
              ]
            )
          )
        ),
      ]);

      trigger.addEventListener("click", () => {
        if (projectsList.classList.contains("sheet-view")) return;
        const willOpen = !article.classList.contains("open");
        projectsList.querySelectorAll(".index-item.open").forEach((other) => {
          if (other !== article) {
            other.classList.remove("open");
            const ob = other.querySelector(".index-trigger");
            const ot = other.querySelector(".item-toggle");
            if (ob) ob.setAttribute("aria-expanded", "false");
            if (ot) ot.textContent = "Open +";
          }
        });
        article.classList.toggle("open", willOpen);
        trigger.setAttribute("aria-expanded", String(willOpen));
        toggleLabel.textContent = willOpen ? "Close −" : "Open +";
      });

      article.appendChild(trigger);
      article.appendChild(drawerEl);
      projectsList.appendChild(article);
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      searchQuery = searchInput.value;
      renderProjects();
    });
  }

  if (filterBar && projectsList) {
    categories.forEach((cat, idx) => {
      const btn = el(
        "button",
        {
          type: "button",
          class: idx === 0 ? "filter-tab active" : "filter-tab",
          "aria-pressed": idx === 0 ? "true" : "false",
        },
        [
          document.createTextNode(cat),
          el("span", { class: "tab-count", text: `[${countFor(cat)}]` }),
        ]
      );
      btn.addEventListener("click", () => {
        activeCategory = cat;
        filterBar.querySelectorAll(".filter-tab").forEach((b) => {
          const current = b === btn;
          b.classList.toggle("active", current);
          b.setAttribute("aria-pressed", String(current));
        });
        renderProjects();
      });
      filterBar.appendChild(btn);
    });
    renderProjects();
  }

  /* -------------------- Archive Ledger -------------------- */
  const archiveList = document.getElementById("archive-list");
  const archiveCount = document.getElementById("archive-count");
  if (archiveCount) archiveCount.textContent = String(data.archive.length);

  if (archiveList && Array.isArray(data.archive)) {
    data.archive.forEach((repo) => {
      const row = el(
        "a",
        {
          href: repo.repo || repo.url,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "archive-row",
        },
        [
          el("span", { text: repo.name }),
          el("span", { class: "archive-meta", text: `${repo.meta}  ↗` }),
        ]
      );
      archiveList.appendChild(row);
    });
  }

  /* -------------------- Live Stats -------------------- */
  const featuredEl = document.getElementById("stat-featured");
  const liveEl = document.getElementById("stat-live");
  const reposEl = document.getElementById("stat-repos");

  if (featuredEl) featuredEl.textContent = String(data.projects.length);
  if (liveEl) {
    liveEl.textContent = String(
      data.projects.filter((p) => p.links.some((l) => /^Live\b/i.test(l.label))).length
    );
  }
  if (reposEl) {
    reposEl.textContent = `${data.projects.length + data.archive.length}+`;
    fetch("https://api.github.com/users/josephvincenp2804")
      .then((res) => (res.ok ? res.json() : null))
      .then((user) => {
        if (user && typeof user.public_repos === "number") {
          reposEl.textContent = String(user.public_repos);
        }
      })
      .catch(() => {});
  }

  /* -------------------- Copy Address Stamp -------------------- */
  const copyBtn = document.getElementById("copy-email");
  let copyTimer;
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "josephvincenp2804@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = "Copied ✓";
        copyBtn.classList.add("copied");
      } catch (_) {
        copyBtn.textContent = email;
      }
      clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copyBtn.textContent = "Copy Address";
        copyBtn.classList.remove("copied");
      }, 2400);
    });
  }

  /* -------------------- Scroll Reveal -------------------- */
  const reveals = document.querySelectorAll(".reveal");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced || !("IntersectionObserver" in window)) {
    reveals.forEach((n) => n.classList.add("visible"));
  } else {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((n) => obs.observe(n));
  }

  /* -------------------- Masthead Scroll Spy -------------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".masthead-nav a");
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* -------------------- Back to Top Button -------------------- */
  const topBtn = document.getElementById("top-btn");
  if (topBtn) {
    window.addEventListener(
      "scroll",
      () => {
        topBtn.classList.toggle("show", window.scrollY > 420);
      },
      { passive: true }
    );
  }

  /* -------------------- Dynamic Year -------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
