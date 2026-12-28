/* ==========================================================================
   Joseph Vincen P — Portfolio Interactivity
   ========================================================================== */

(function () {
  "use strict";

  const root = document.documentElement;
  const data = window.PORTFOLIO_DATA || { flagships: [], projects: [], archive: [] };

  /* -------------------- Theme Toggle -------------------- */
  const themeBtn = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "light" ? "#fafafa" : "#09090b");
    }
    if (themeBtn) {
      const icon = themeBtn.querySelector("i");
      if (icon) {
        icon.className = theme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
      }
      themeBtn.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark theme" : "Switch to light theme"
      );
    }
  }

  applyTheme(root.getAttribute("data-theme") || "dark");

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try {
        localStorage.setItem("jvp-theme", next);
      } catch (_) {}
    });
  }

  /* -------------------- Mobile Menu -------------------- */
  const menuBtn = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function setMenuOpen(open) {
    if (!menuBtn || !mobileNav) return;
    mobileNav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    const icon = menuBtn.querySelector("i");
    if (icon) icon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      setMenuOpen(!mobileNav.classList.contains("open"));
    });
    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuOpen(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    });
  }

  /* -------------------- Portrait Error Fallback -------------------- */
  const portraitImg = document.getElementById("portrait-img");
  const portraitFrame = document.getElementById("portrait-frame");
  if (portraitImg && portraitFrame) {
    portraitImg.addEventListener("error", () => {
      portraitFrame.classList.add("img-error");
    });
  }

  /* -------------------- Safe Element Helper -------------------- */
  function el(tag, attrs = {}, children = []) {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (k === "class") node.className = v;
      else if (k === "text") node.textContent = v;
      else if (k === "dataset") Object.entries(v).forEach(([dk, dv]) => (node.dataset[dk] = dv));
      else node.setAttribute(k, v);
    });
    children.forEach((child) => {
      if (child) node.appendChild(child);
    });
    return node;
  }

  /* -------------------- Render Flagships (The 11 Suite) -------------------- */
  const suiteContainer = document.getElementById("suite-grid");
  if (suiteContainer && Array.isArray(data.flagships)) {
    data.flagships.forEach((item) => {
      const btnClass = item.accent === "sky" ? "btn btn-sky btn-sm" : "btn btn-rose btn-sm";
      const card = el("article", { class: `suite-card reveal ${item.accent === "sky" ? "sky" : ""}` }, [
        el("div", {}, [
          el("div", { class: "suite-top" }, [
            el("span", { class: "suite-badge" }, [
              el("i", { class: "fa-solid fa-bolt", "aria-hidden": "true" }),
              document.createTextNode(item.badge),
            ]),
            el("span", { class: "suite-privacy", text: item.privacy }),
          ]),
          el("h3", { text: item.name }),
          el("p", { text: item.description }),
          el(
            "div",
            { class: "chips" },
            item.tags.map((t) => el("span", { class: "chip", text: t }))
          ),
        ]),
        el("div", { class: "suite-actions" }, [
          el(
            "a",
            {
              href: item.liveUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              class: btnClass,
            },
            [
              el("i", { class: "fa-solid fa-arrow-up-right-from-square", "aria-hidden": "true" }),
              document.createTextNode(` Launch ${item.name}`),
            ]
          ),
          el(
            "a",
            {
              href: item.repoUrl,
              target: "_blank",
              rel: "noopener noreferrer",
              class: "btn btn-secondary btn-sm",
            },
            [
              el("i", { class: "fa-brands fa-github", "aria-hidden": "true" }),
              document.createTextNode(" Source Code"),
            ]
          ),
        ]),
      ]);
      suiteContainer.appendChild(card);
    });
  }

  /* -------------------- Render Filterable Projects -------------------- */
  const filterBar = document.getElementById("project-filters");
  const projectsGrid = document.getElementById("projects-grid");
  const categories = ["All", ...new Set(data.projects.map((p) => p.category))];

  function renderProjects(category) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";
    const filtered =
      category === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === category);

    filtered.forEach((project) => {
      const card = el(
        "article",
        {
          class: "project-card reveal visible",
          dataset: { accent: project.accent || "sky", category: project.category },
        },
        [
          el("div", {}, [
            el("div", { class: "project-top" }, [
              el("div", { class: "project-icon", "aria-hidden": "true" }, [
                el("i", { class: `fa-solid ${project.icon}` }),
              ]),
              el("span", { class: "project-cat", text: project.category }),
            ]),
            el("h3", { text: project.title }),
            el("p", { text: project.description }),
            el(
              "div",
              { class: "project-tags" },
              project.tags.map((tag) => el("span", { class: "tag", text: tag }))
            ),
          ]),
          el(
            "div",
            { class: "project-links" },
            project.links.map((lnk) =>
              el(
                "a",
                {
                  href: lnk.url,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  class: lnk.primary ? "project-link" : "project-link secondary",
                },
                [
                  el("i", { class: lnk.icon, "aria-hidden": "true" }),
                  document.createTextNode(lnk.label),
                ]
              )
            )
          ),
        ]
      );
      projectsGrid.appendChild(card);
    });
  }

  if (filterBar && projectsGrid) {
    categories.forEach((cat, idx) => {
      const btn = el("button", {
        type: "button",
        class: idx === 0 ? "filter-btn active" : "filter-btn",
        text: cat,
        dataset: { filter: cat },
        "aria-pressed": idx === 0 ? "true" : "false",
      });
      btn.addEventListener("click", () => {
        filterBar.querySelectorAll(".filter-btn").forEach((b) => {
          const isCurrent = b === btn;
          b.classList.toggle("active", isCurrent);
          b.setAttribute("aria-pressed", String(isCurrent));
        });
        renderProjects(cat);
      });
      filterBar.appendChild(btn);
    });
    renderProjects("All");
  }

  /* -------------------- Render Archive -------------------- */
  const archiveList = document.getElementById("archive-list");
  const archiveCount = document.getElementById("archive-count");
  if (archiveCount) {
    archiveCount.textContent = String(data.archive.length);
  }
  if (archiveList && Array.isArray(data.archive)) {
    data.archive.forEach((repo) => {
      const item = el(
        "a",
        {
          href: repo.repo || repo.url,
          target: "_blank",
          rel: "noopener noreferrer",
          class: "archive-item",
        },
        [
          el("div", {}, [
            el("div", { class: "archive-item-title", text: repo.name }),
            el("div", { class: "archive-item-meta", text: repo.meta }),
          ]),
          el("i", {
            class: "fa-solid fa-arrow-up-right-from-square archive-item-meta",
            "aria-hidden": "true",
          }),
        ]
      );
      archiveList.appendChild(item);
    });
  }

  /* -------------------- Live Stats (Graceful Fallback) -------------------- */
  const repoStat = document.getElementById("stat-repos");
  const featuredStat = document.getElementById("stat-featured");
  if (featuredStat) {
    featuredStat.textContent = String(data.flagships.length + data.projects.length);
  }
  if (repoStat) {
    repoStat.textContent = `${data.flagships.length + data.projects.length + data.archive.length}+`;
    fetch("https://api.github.com/users/josephvincenp2804")
      .then((res) => (res.ok ? res.json() : null))
      .then((user) => {
        if (user && typeof user.public_repos === "number") {
          repoStat.textContent = `${user.public_repos}`;
        }
      })
      .catch(() => {});
  }

  /* -------------------- Copy Email & Toast -------------------- */
  const toast = document.getElementById("toast");
  const copyEmailBtn = document.getElementById("copy-email");
  let toastTimer;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "josephvincenp2804@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email copied to clipboard!");
      } catch (_) {
        showToast(email);
      }
    });
  }

  /* -------------------- Scroll Reveal -------------------- */
  const reveals = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((n) => n.classList.add("visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((n) => observer.observe(n));
  }

  /* -------------------- Active Nav Scroll-Spy -------------------- */
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");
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
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* -------------------- Dynamic Year -------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
