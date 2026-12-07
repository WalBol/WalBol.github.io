/* =========================================================
   Hazrolizwan — portfolio interactions
   Vanilla JS, no dependencies
   ========================================================= */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;
  const header = document.getElementById("site-header");
  const progress = document.getElementById("scroll-progress");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const hero = document.querySelector(".hero");
  const heroGlow = document.getElementById("hero-glow");

  /* ---------- current year ---------- */

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- scroll progress + header state ---------- */

  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? (scrollTop / scrollable) * 100 : 0;

      if (progress) progress.style.width = pct + "%";
      if (header) header.classList.toggle("is-scrolled", scrollTop > 30);

      ticking = false;
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */

  const revealEls = Array.from(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Safety net: reveal anything in view if IntersectionObserver is delayed
  // (background tabs, older browsers, or a 0-height viewport).
  if (!prefersReducedMotion) {
    let revealTick = false;

    function revealInView() {
      const viewportHeight = window.innerHeight;
      revealEls.forEach(function (el) {
        if (el.classList.contains("is-visible")) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < viewportHeight * 0.92 && rect.bottom > 0) {
          el.classList.add("is-visible");
        }
      });
    }

    function queueRevealCheck() {
      if (revealTick) return;
      revealTick = true;
      window.requestAnimationFrame(function () {
        revealInView();
        revealTick = false;
      });
    }

    window.addEventListener("scroll", queueRevealCheck, { passive: true });
    window.addEventListener("resize", queueRevealCheck);
    window.addEventListener("load", queueRevealCheck);
    revealInView();
  }

  /* ---------- count-up stats ---------- */

  const statEls = Array.from(document.querySelectorAll("[data-count]"));

  function animateCount(el) {
    const target = parseFloat(el.getAttribute("data-count"));
    const decimals = el.getAttribute("data-count").includes(".")
      ? el.getAttribute("data-count").split(".")[1].length
      : 0;
    const pad = parseInt(el.getAttribute("data-pad") || "0", 10);
    const suffix = el.getAttribute("data-suffix") || "";
    const duration = 1300;
    const start = performance.now();

    function format(value) {
      let text = value.toFixed(decimals);
      if (pad > 0) text = text.padStart(pad, "0");
      return text + suffix;
    }

    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = format(target * eased);
      if (t < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = format(target);
      }
    }

    window.requestAnimationFrame(frame);
  }

  if (statEls.length) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            animateCount(entry.target);
            statObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.6 }
      );
      statEls.forEach(function (el) {
        statObserver.observe(el);
      });
    } else {
      statEls.forEach(function (el) {
        const pad = parseInt(el.getAttribute("data-pad") || "0", 10);
        const suffix = el.getAttribute("data-suffix") || "";
        const value = el.getAttribute("data-count");
        el.textContent = (pad > 0 ? value.padStart(pad, "0") : value) + suffix;
      });
    }
  }

  /* ---------- hero pointer glow ---------- */

  if (hero && heroGlow && !prefersReducedMotion) {
    let raf = null;
    let targetX = 0;
    let targetY = 0;

    hero.addEventListener("pointermove", function (event) {
      if (event.pointerType === "touch") return;
      const rect = hero.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 46;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 46;

      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        heroGlow.style.setProperty("--mx", targetX.toFixed(1) + "px");
        heroGlow.style.setProperty("--my", targetY.toFixed(1) + "px");
        raf = null;
      });
    });

    hero.addEventListener("pointerleave", function () {
      heroGlow.style.setProperty("--mx", "0px");
      heroGlow.style.setProperty("--my", "0px");
    });
  }

  /* ---------- active nav link ---------- */

  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            link.classList.remove("is-active");
          });
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------- mobile menu ---------- */

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    if (open) {
      const first = mobileMenu.querySelector("a");
      if (first) window.setTimeout(function () { first.focus(); }, 220);
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      setMenu(!body.classList.contains("menu-open"));
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
        menuToggle.focus();
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && body.classList.contains("menu-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });
  }

  /* ---------- project data + modal ---------- */

  const projects = {
    ohmyasset: {
      index: "01",
      title: "OhMyAsset",
      subtitle: "Public-sector asset management, end to end.",
      year: "2026",
      role: "Co-developer — analytics & lifecycle",
      context: "INTAN Kampus Wilayah Selatan (IKWAS)",
      summary:
        "A KEW.PA-aligned asset management system for a public training institute — covering registration, movement, loans, inspections, maintenance, disposal and reporting.",
      brief:
        "IKWAS needed to modernise how it administers public-sector assets. The existing workflow was spread across a legacy Flask and Firebase application, and the new system had to support KEW.PA processes without making life harder for the administrative staff who use it every day.",
      highlights: [
        "Built asset lifecycle features including movement tracking, QR-based asset lookup, inspection records, loan approvals, audit trails and Excel-based asset import.",
        "Developed analytics and lifecycle monitoring: asset lifespan, straight-line depreciation, maintenance and disposal indicators, and automated recommendations based on movement and usage.",
        "Supported the migration from Flask and Firebase Firestore to a Laravel and PostgreSQL system with role-based access control and administrative workflows."
      ],
      stack: ["PHP 8.3", "Laravel 13", "PostgreSQL 17", "Python", "Flask", "Blade", "Tailwind CSS", "Alpine.js", "Docker", "Vite"],
      link: null,
      note: "Internal system — source code is not public."
    },
    livingcost: {
      index: "02",
      title: "Malaysia District Living Cost",
      subtitle: "A bilingual cost-of-living and affordability atlas.",
      year: "2026",
      role: "Data pipelines · Analytics · Visualisation",
      context: "Independent project",
      summary:
        "An analytics application that makes district-level living costs, household affordability, income, poverty and price trends easier to explore across Malaysia.",
      brief:
        "Cost-of-living data in Malaysia is published by several agencies in different formats. The goal was to bring it into one coherent, bilingual experience — and to make the numbers useful for ordinary households, not just analysts.",
      highlights: [
        "Integrated BNM, DOSM/OpenDOSM and KPDN PriceCatcher datasets, processing 1.4 million price records across 166 districts.",
        "Built interactive dashboards for district comparisons, household budget calculations, historical price trends, five-year projections, OPR and debt analysis, and item-level price comparisons.",
        "Developed the data pipelines, forecasting methodology, visualisations and automated PDF reports."
      ],
      stack: ["Python", "Pandas", "NumPy", "SQLite", "FastAPI", "Streamlit", "Plotly", "Leaflet", "Chart.js", "Docker"],
      link: "https://github.com/WalBol/kos-hidup-kita",
      note: null
    },
    jobmismatch: {
      index: "03",
      title: "Job Mismatch",
      subtitle: "Malaysia's skills-related underemployment, in data.",
      year: "2026",
      role: "Data processing · Dashboards",
      context: "Independent project",
      summary:
        "A bilingual analytics application examining skills-related underemployment, wage disparities, education returns and labour-market outcomes across Malaysia.",
      brief:
        "Underemployment is easy to mention and hard to see. This project pulls public labour-market data into views that show who is affected, where, and how wages change by education and occupation.",
      highlights: [
        "Integrated OpenDOSM and Bank Negara Malaysia datasets to analyse underemployment trends, wages by education and occupation, state-level wage differences and wider economic indicators.",
        "Built interactive dashboards for age-group comparisons, wage trends, occupation analysis, salary percentiles and a personalised salary benchmarking tool.",
        "Implemented data processing pipelines in Python and Pandas, stored data in SQLite, and built the interface with Streamlit and Plotly."
      ],
      stack: ["Python", "Pandas", "Requests", "SQLite", "Streamlit", "Plotly", "OpenDOSM API", "BNM datasets"],
      link: "https://github.com/WalBol/job-mismatch",
      note: null
    },
    oceanmarket: {
      index: "04",
      title: "Ocean Market",
      subtitle: "A direct line between fishermen and buyers.",
      year: "2024",
      role: "Main system developer · Diploma final year project",
      context: "Universiti Tun Hussein Onn Malaysia",
      summary:
        "An online seafood marketplace connecting fishermen directly with buyers, built to reduce dependence on middlemen and help local catch reach more people.",
      brief:
        "Small fishermen often lose margin to layers of middlemen. Ocean Market explores a simpler model: a mobile marketplace where buyers can discover and purchase fresh seafood directly from local fishermen.",
      highlights: [
        "Took the marketplace from mockup through implementation to a semi-finished working prototype.",
        "Built buyer discovery and purchase flows with FlutterFlow, Python and Firebase Firestore.",
        "Designed the experience around trust signals fishermen can maintain — fresh catch, clear pricing and direct contact."
      ],
      stack: ["FlutterFlow", "Python", "Firebase Firestore", "ChatGPT"],
      link: null,
      note: "Diploma final year project — source code is not public."
    }
  };

  const modal = document.getElementById("project-modal");
  const modalContent = document.getElementById("modal-content");
  const modalClose = document.getElementById("modal-close");
  let lastFocused = null;

  function projectMarkup(project) {
    const link = project.link
      ? '<a class="modal-link" href="' + project.link + '" target="_blank" rel="noopener">View on GitHub <svg class="icon" aria-hidden="true"><use href="#i-arrow-up-right"/></svg></a>'
      : '<span class="modal-note">' + project.note + "</span>";

    return (
      '<p class="modal-kicker"><span>Case study ' + project.index + "</span> / " + project.year + "</p>" +
      '<h2 id="modal-title">' + project.title + "</h2>" +
      '<p class="modal-sub">' + project.subtitle + "</p>" +
      '<div class="modal-meta">' +
        "<div><span>Year</span><strong>" + project.year + "</strong></div>" +
        "<div><span>Role</span><strong>" + project.role + "</strong></div>" +
        "<div><span>Context</span><strong>" + project.context + "</strong></div>" +
      "</div>" +
      '<div class="modal-section"><h3>The brief</h3><p>' + project.brief + "</p></div>" +
      '<div class="modal-section"><h3>What I built</h3><ul class="modal-highlights">' +
        project.highlights.map(function (item) { return "<li>" + item + "</li>"; }).join("") +
      "</ul></div>" +
      '<div class="modal-foot"><ul class="modal-tags">' +
        project.stack.map(function (item) { return "<li>" + item + "</li>"; }).join("") +
      "</ul>" + link + "</div>"
    );
  }

  function openProject(key) {
    if (!modal || !modalContent) return;
    const project = projects[key];
    if (!project) return;

    lastFocused = document.activeElement;
    modalContent.innerHTML = projectMarkup(project);
    modal.showModal();
    body.classList.add("modal-open");
    modal.scrollTop = 0;
    const shell = modal.querySelector(".modal-shell");
    if (shell) shell.scrollTop = 0;
    if (modalClose) modalClose.focus();
  }

  function closeProject() {
    if (!modal) return;
    modal.close();
  }

  document.querySelectorAll("[data-open-project]").forEach(function (button) {
    button.addEventListener("click", function () {
      openProject(button.getAttribute("data-open-project"));
    });
  });

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeProject();
    });

    modal.addEventListener("close", function () {
      body.classList.remove("modal-open");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    });

    if (modalClose) {
      modalClose.addEventListener("click", closeProject);
    }
  }

  /* ---------- decorative district grid ---------- */

  const dotMap = document.getElementById("dot-map");
  if (dotMap) {
    const fragment = document.createDocumentFragment();
    const cols = 13;
    const rows = 8;

    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const dot = document.createElement("i");
        const wave = (Math.sin(r * 1.45 + c * 0.82) + 1) / 2;
        const noise = ((r * cols + c) * 37) % 100 / 100;
        const value = wave * 0.72 + noise * 0.28;

        if (value > 0.76) dot.className = "is-high";
        else if (value > 0.53) dot.className = "is-mid";
        else if (value > 0.34) dot.className = "is-low";

        fragment.appendChild(dot);
      }
    }
    dotMap.appendChild(fragment);
  }

  /* ---------- copy email ---------- */

  const copyButton = document.getElementById("copy-email");
  const feedback = document.getElementById("copy-feedback");
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  function fallbackCopy(text) {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      const email = copyButton.getAttribute("data-email") || "hazrolizwan8@gmail.com";

      function done(ok) {
        if (ok) {
          showToast("Email copied to clipboard");
          if (feedback) feedback.textContent = "Copied — talk soon.";
        } else {
          if (feedback) feedback.textContent = "Copy failed. Email: " + email;
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () {
          done(true);
        }).catch(function () {
          done(fallbackCopy(email));
        });
      } else {
        done(fallbackCopy(email));
      }
    });
  }

  /* ---------- smooth close for same-page links ---------- */

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      const id = link.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: isReduced ? "auto" : "smooth", block: "start" });
      if (history.replaceState) history.replaceState(null, "", id);
    });
  });
})();
