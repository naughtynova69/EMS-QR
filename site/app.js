/* EMS-QR explainer
   Vanilla JS: theme, reading progress, scroll spy, document search,
   scale lab, reveal-on-scroll. No dependencies. */

(() => {
  "use strict";

  const root = document.documentElement;
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  /* ---------------------------------------------------------------- theme */
  const themeToggle = $("#themeToggle");
  const themeIcon = $("#themeIcon");

  const applyTheme = (theme, persist = true) => {
    root.dataset.theme = theme;
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀" : "◐";
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
      );
    }
    if (persist) {
      try { localStorage.setItem("emsqr-theme", theme); } catch (_) { /* file:// privacy mode */ }
    }
  };

  let storedTheme = null;
  try { storedTheme = localStorage.getItem("emsqr-theme"); } catch (_) {}
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(storedTheme || (prefersDark ? "dark" : "light"), false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    });
  }

  /* ------------------------------------------------------- reading progress */
  const progress = $("#progress");
  const updateProgress = () => {
    if (!progress) return;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* ------------------------------------------------------------- scroll spy */
  const spyLinks = $$("#sideNav a[data-spy]");
  const spyTargets = spyLinks
    .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
    .filter(Boolean);

  if ("IntersectionObserver" in window && spyTargets.length) {
    const setActive = (id) => {
      spyLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
      });
    };
    const spy = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.2, 0.5] }
    );
    spyTargets.forEach((t) => spy.observe(t));
  }

  /* -------------------------------------------------------- document search */
  const search = $("#docSearch");
  const chips = $$("#docChips .chip");
  const cards = $$("#docGrid .doc-card");
  const noResults = $("#noResults");
  const resultCount = $("#resultCount");
  let activeFilter = "all";

  const applyFilters = () => {
    const query = (search ? search.value : "").trim().toLowerCase();
    let shown = 0;

    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(/\s+/);
      const haystack = [
        card.dataset.keywords || "",
        card.querySelector("h3")?.textContent || "",
        card.querySelector(".doc-q")?.textContent || "",
        card.textContent || "",
      ].join(" ").toLowerCase();

      const matchesChip = activeFilter === "all" || tags.includes(activeFilter);
      const matchesQuery = !query || haystack.includes(query);
      const visible = matchesChip && matchesQuery;

      card.classList.toggle("is-hidden", !visible);
      if (visible) shown += 1;
    });

    if (resultCount) {
      resultCount.textContent = `${shown} document${shown === 1 ? "" : "s"}`;
    }
    if (noResults) noResults.hidden = shown !== 0;
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.toggle("is-active", c === chip));
      activeFilter = chip.dataset.filter || "all";
      applyFilters();
    });
  });

  if (search) {
    search.addEventListener("input", applyFilters);
    document.addEventListener("keydown", (e) => {
      const tag = (e.target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
      if (e.key === "/" && !typing) {
        e.preventDefault();
        search.focus();
      } else if (e.key === "Escape" && document.activeElement === search) {
        search.value = "";
        applyFilters();
        search.blur();
      }
    });
  }
  applyFilters();

  /* --------------------------------------------------------------- scale lab */
  const SCALES = {
    800: {
      kicker: "Today",
      title: "800 attendees",
      cost: "₹0–600 / month",
      metrics: [
        ["Peak API", "200 req/s burst"],
        ["Sustained API", "50 req/s"],
        ["API instances", "1 (2 workers)"],
        ["Database", "1 Neon Postgres primary"],
        ["Cache / queue", "Optional Redis · in-process jobs"],
        ["Data per event", "< 100 MB"],
        ["DB connections", "10"],
        ["Latency target", "p95 < 300 ms"],
      ],
      note:
        "<b>What runs now:</b> one API instance, one database, optional Redis, offline scanner queue and keep-alive during the event. This is the deployment being sized today; no Kubernetes, Kafka or sharding.",
    },
    10000: {
      kicker: "Next stage",
      title: "10,000 attendees",
      cost: "~$50–150 / month",
      metrics: [
        ["Peak API", "~500 req/s"],
        ["Sustained API", "~150 req/s"],
        ["API instances", "2–3 behind a load balancer"],
        ["Database", "PgBouncer + optional read replica"],
        ["Cache / queue", "Redis + 1 worker"],
        ["Data per event", "~1–2 GB"],
        ["DB connections", "40–60 pooled"],
        ["Latency target", "p95 < 300 ms"],
      ],
      note:
        "<b>What changes:</b> multiple stateless instances, pooled connections, a worker for exports and aggregates, object storage for exports, and partitioning when scans pass a few million rows. The code does not change its contract.",
    },
    100000: {
      kicker: "Future posture",
      title: "100,000 attendees",
      cost: "~$500–2,000 / month",
      metrics: [
        ["Peak API", "1,000–3,000 req/s"],
        ["Sustained API", "~1,000 req/s"],
        ["API instances", "10–30 autoscaled"],
        ["Database", "Primary + 2 read replicas, partitioned"],
        ["Cache / queue", "Redis cluster + queue workers"],
        ["Data per event", "~10–30 GB"],
        ["DB connections", "100–200 via PgBouncer"],
        ["Latency target", "SLO-backed p95 < 300 ms"],
      ],
      note:
        "<b>What changes:</b> horizontal API scale, read replicas, partitioned hot tables, async audit/export pipeline, aggregated leaderboard, edge rate limits and on-call SLOs. The check-in transaction, QR format and invariants stay identical.",
    },
  };

  const scaleTabs = $$("#scaleTabs .seg");
  const scaleTitle = $("#scaleTitle");
  const scaleKicker = $("#scaleKicker");
  const scaleCost = $("#scaleCost");
  const scaleMetrics = $("#scaleMetrics");
  const scaleNote = $("#scaleNote");

  const renderScale = (key) => {
    const data = SCALES[key];
    if (!data) return;
    if (scaleKicker) scaleKicker.textContent = data.kicker;
    if (scaleTitle) scaleTitle.textContent = data.title;
    if (scaleCost) scaleCost.textContent = data.cost;
    if (scaleMetrics) {
      scaleMetrics.innerHTML = data.metrics
        .map(
          ([label, value]) =>
            `<div class="metric"><span class="metric-l">${label}</span><span class="metric-v">${value}</span></div>`
        )
        .join("");
    }
    if (scaleNote) scaleNote.innerHTML = data.note;
  };

  scaleTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      scaleTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderScale(tab.dataset.scale);
    });
  });
  renderScale(800);

  /* ------------------------------------------------------ reveal on scroll */
  const revealEls = $$("[data-reveal]");
  if ("IntersectionObserver" in window && revealEls.length) {
    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            reveal.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => reveal.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
