import { PROFILE, DISCIPLINES, PROJECTS, SKILLS, EDUCATION, LEADERSHIP } from "./data.js";
import { initFoldStage } from "./fold-hero.js";

const appEl = document.getElementById("app");
const preloaderEl = document.getElementById("preloader");
const preloaderCounterEl = document.getElementById("preloader-counter");
const clockEl = document.getElementById("live-clock");
const menuBtn = document.getElementById("menu-toggle");
const menuCloseBtn = document.getElementById("menu-close");
const bigMenuEl = document.getElementById("big-menu");

let cleanupCurrentView = () => {};
let activeFilter = "all";
let workViewMode = "grid";

/* ==========================================================================
   HELPERS
   ========================================================================== */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSchematicArt(type, compact = false) {
  if (type === "interactive:hex-box") {
    return `
      <div class="schematic-thumb" aria-hidden="true">
        <span class="mono-tag" style="color:var(--accent-amber);">CAD DIE-LINE · 21 ITEMS</span>
        <svg viewBox="0 0 260 140" fill="none">
          <polygon points="130,18 178,46 178,100 130,128 82,100 82,46" stroke="#e8a33d" stroke-width="1.8" fill="rgba(75,112,66,0.35)"/>
          <polygon points="130,36 162,55 162,91 130,110 98,91 98,55" stroke="#e6e6d6" stroke-dasharray="4 3" stroke-width="1.2"/>
          <line x1="130" y1="18" x2="130" y2="36" stroke="#e8a33d" stroke-dasharray="3 3"/>
          <line x1="178" y1="46" x2="162" y2="55" stroke="#e8a33d" stroke-dasharray="3 3"/>
          <line x1="178" y1="100" x2="162" y2="91" stroke="#e8a33d" stroke-dasharray="3 3"/>
          <line x1="130" y1="128" x2="130" y2="110" stroke="#e8a33d" stroke-dasharray="3 3"/>
          <line x1="82" y1="100" x2="98" y2="91" stroke="#e8a33d" stroke-dasharray="3 3"/>
          <line x1="82" y1="46" x2="98" y2="55" stroke="#e8a33d" stroke-dasharray="3 3"/>
          <circle cx="130" cy="73" r="8" fill="#e8a33d"/>
        </svg>
        ${compact ? "" : `<span class="mono-tag" style="color:var(--ink-light-muted);">AUTODESK FUSION · GREYBOARD</span>`}
      </div>`;
  }
  if (type === "interactive:configurator") {
    return `
      <div class="schematic-thumb" aria-hidden="true">
        <span class="mono-tag" style="color:var(--accent-amber);">WMNC EXPO · INTERACTIVE UX</span>
        <svg viewBox="0 0 260 140" fill="none">
          <rect x="24" y="20" width="212" height="102" rx="8" stroke="#e6e6d6" stroke-opacity="0.35"/>
          <rect x="38" y="36" width="94" height="70" rx="4" fill="rgba(75,112,66,0.38)" stroke="#e8a33d"/>
          <polygon points="85,48 106,60 106,82 85,94 64,82 64,60" stroke="#e6e6d6" stroke-width="1.5"/>
          <rect x="148" y="40" width="70" height="12" rx="6" fill="#e6e6d6" fill-opacity="0.8"/>
          <rect x="148" y="62" width="54" height="10" rx="5" fill="#e8a33d" fill-opacity="0.7"/>
          <rect x="148" y="82" width="66" height="10" rx="5" fill="#4b7042"/>
        </svg>
        ${compact ? "" : `<span class="mono-tag" style="color:var(--ink-light-muted);">V0 · FRAMER CONFIGURATOR</span>`}
      </div>`;
  }
  return `
    <div class="schematic-thumb" aria-hidden="true">
      <span class="mono-tag" style="color:var(--accent-amber);">SPATIAL RENDER · SKETCHUP</span>
      <svg viewBox="0 0 260 140" fill="none">
        <path d="M40 96 L130 46 L220 96 L130 128 Z" fill="rgba(230,230,214,0.08)" stroke="#e6e6d6" stroke-opacity="0.45"/>
        <path d="M40 96 L40 44 L130 14 L130 46" stroke="#e8a33d" stroke-width="1.4"/>
        <path d="M130 14 L220 44 L220 96" stroke="#e6e6d6" stroke-opacity="0.65"/>
        <rect x="74" y="54" width="32" height="36" stroke="#e8a33d" stroke-dasharray="3 3"/>
        <line x1="150" y1="68" x2="195" y2="85" stroke="#4b7042" stroke-width="3"/>
      </svg>
      ${compact ? "" : `<span class="mono-tag" style="color:var(--ink-light-muted);">INTERIOR & ARCHITECTURAL VIZ</span>`}
    </div>`;
}

function renderOrbitNodeVisual(project) {
  if (!project.cover.startsWith("interactive:")) {
    return `<img src="${project.cover}" alt="" />`;
  }
  if (project.cover === "interactive:hex-box") {
    return `<div class="orbit-node__fallback" aria-hidden="true">
      <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
        <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" stroke="#e8a33d" stroke-width="2.5" fill="rgba(230,230,214,0.1)"/>
        <polygon points="32,18 44,25 44,39 32,46 20,39 20,25" stroke="#e6e6d6" stroke-dasharray="3 2" stroke-width="1.5"/>
      </svg>
    </div>`;
  }
  if (project.cover === "interactive:configurator") {
    return `<div class="orbit-node__fallback" aria-hidden="true">
      <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
        <rect x="10" y="14" width="44" height="36" rx="5" stroke="#e6e6d6" stroke-width="2"/>
        <rect x="16" y="22" width="16" height="20" rx="2" stroke="#e8a33d" stroke-width="2"/>
        <line x1="38" y1="25" x2="48" y2="25" stroke="#e6e6d6" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="38" y1="33" x2="46" y2="33" stroke="#e8a33d" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    </div>`;
  }
  return `<div class="orbit-node__fallback" aria-hidden="true">
    <svg width="42" height="42" viewBox="0 0 64 64" fill="none">
      <path d="M12 42 L32 28 L52 42 L32 54 Z" stroke="#e6e6d6" stroke-width="2" fill="rgba(230,230,214,0.08)"/>
      <path d="M12 42 L12 22 L32 10 L32 28" stroke="#e8a33d" stroke-width="2"/>
      <path d="M32 10 L52 22 L52 42" stroke="#e6e6d6" stroke-width="2"/>
    </svg>
  </div>`;
}

function renderCardMedia(project) {
  if (project.cover.startsWith("interactive:")) {
    return `<div class="project-card__media">${renderSchematicArt(project.cover)}</div>`;
  }
  if (project.isPortraitMockup) {
    return `
      <div class="project-card__media project-card__media--phone">
        <img src="${project.cover}" alt="${escapeHtml(project.title)} mobile interface preview" />
      </div>`;
  }
  return `
    <div class="project-card__media">
      <img src="${project.cover}" alt="${escapeHtml(project.title)} preview" />
    </div>`;
}

/* ==========================================================================
   PRELOADER + LIVE IST CLOCK + BIG MENU
   ========================================================================== */
function runPreloader() {
  if (!preloaderEl || !preloaderCounterEl) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    preloaderEl.classList.add("is-done");
    return;
  }
  let val = 0;
  const start = performance.now();
  const dur = 760;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    val = Math.round(eased * 100);
    preloaderCounterEl.textContent = String(val).padStart(3, "0");
    if (p < 1) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => preloaderEl.classList.add("is-done"), 140);
    }
  };
  requestAnimationFrame(tick);
}

function startClock() {
  if (!clockEl) return;
  const fmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  });
  const update = () => {
    clockEl.textContent = `${fmt.format(new Date())} IST`;
  };
  update();
  setInterval(update, 1000);
}

function setMenuOpen(open) {
  if (!bigMenuEl || !menuBtn) return;
  bigMenuEl.classList.toggle("is-open", open);
  bigMenuEl.setAttribute("aria-hidden", String(!open));
  menuBtn.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("is-menu-open", open);
  if (open) {
    menuCloseBtn?.focus();
  } else {
    menuBtn.focus();
  }
}

/* ==========================================================================
   HOME VIEW (Orbital Hero + FoldHero + Who I Am + Skills + Education + Stage)
   ========================================================================== */
function renderHomeView() {
  const activeCount = (id) =>
    id === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.discipline === id).length;

  const initialProject =
    PROJECTS.find((p) => activeFilter === "all" || p.discipline === activeFilter) || PROJECTS[0];

  appEl.innerHTML = `
    <!-- 1. MILA STONE-INSPIRED ORBITAL HERO -->
    <section class="hero-orbit" aria-label="Portfolio showcase">
      <div class="container hero-orbit__grid">
        <div class="hero-orbit__sidebar">
          <span class="mono-tag hero-kicker">
            <span class="brand-dot" aria-hidden="true"></span>
            ${escapeHtml(PROFILE.role)}
          </span>
          <h1 class="display-title hero-title">Nikhil John Thomas</h1>
          <p class="hero-bio">${escapeHtml(PROFILE.bioShort)}</p>

          <div>
            <p class="mono-tag" style="color:var(--ink-light-muted); margin:0 0 10px;">Discipline Index</p>
            <div class="index-list" role="group" aria-label="Filter orbital showcase by discipline">
              ${DISCIPLINES.map(
                (d) => `
                <button
                  type="button"
                  class="index-filter ${activeFilter === d.id ? "is-active" : ""}"
                  data-orbit-filter="${d.id}"
                >
                  <span>${escapeHtml(d.label)}</span>
                  <span style="opacity:0.65">[${String(activeCount(d.id)).padStart(2, "0")}]</span>
                </button>`
              ).join("")}
            </div>
          </div>

          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="#work" class="pill-btn pill-btn--solid">Explore All Work [${String(PROJECTS.length).padStart(2, "0")}]</a>
            <a href="#contact" class="pill-btn">Let’s Connect</a>
          </div>
        </div>

        <!-- Orbit Stage -->
        <div class="orbit-stage">
          <div class="orbit-ring" id="orbit-ring">
            <button
              type="button"
              class="orbit-center"
              id="orbit-center-btn"
              aria-label="Open case study for ${escapeHtml(initialProject.title)}"
            >
              <div id="orbit-center-visual" style="position:absolute; inset:0;">
                ${
                  initialProject.cover.startsWith("interactive:")
                    ? renderSchematicArt(initialProject.cover, true)
                    : `<img class="orbit-center__img" src="${initialProject.cover}" alt="${escapeHtml(initialProject.title)}" />`
                }
              </div>
              <div class="orbit-center__scrim">
                <span class="mono-tag" id="orbit-center-tag" style="color:var(--accent-amber);">
                  [${initialProject.index}] · ${escapeHtml(initialProject.disciplineLabel)}
                </span>
                <span class="orbit-center__title" id="orbit-center-title">${escapeHtml(initialProject.title)}</span>
                <span class="mono-tag" style="font-size:11px; color:var(--ink-light-muted);">Open Case Study →</span>
              </div>
            </button>

            <div class="orbit-nodes-mobile" id="orbit-nodes">
              ${PROJECTS.map((p, idx) => {
                const match = activeFilter === "all" || p.discipline === activeFilter;
                return `
                  <button
                    type="button"
                    class="orbit-node ${p.id === initialProject.id ? "is-selected" : ""} ${match ? "" : "is-filtered-out"}"
                    data-orbit-node="${p.id}"
                    data-idx="${idx}"
                    aria-label="Preview [${p.index}] ${escapeHtml(p.title)} (${escapeHtml(p.disciplineLabel)})"
                  >
                    ${renderOrbitNodeVisual(p)}
                    <span class="orbit-node__badge">${p.index}</span>
                  </button>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>

      <div class="container hero-orbit__bottom">
        <div class="now-showing" aria-live="polite">
          <span class="now-showing__dot" aria-hidden="true"></span>
          <div>
            <div class="mono-tag" style="color:var(--ink-light-muted); font-size:11px;">Now Showing</div>
            <div id="now-showing-text" style="font-size:var(--text-sm);">
              [${initialProject.index}] ${escapeHtml(initialProject.title)} — ${escapeHtml(initialProject.subtitle)}
            </div>
          </div>
        </div>
        <div class="mono-tag" style="color:var(--ink-light-muted);">
          Scroll for Hexagonal FoldHero ↓
        </div>
      </div>
    </section>

    <!-- 2. SIGNATURE MOMENT: FOLDHERO HEXAGONAL DIE-LINE -->
    <section class="fold-section" id="fold-hero-mount" aria-label="Interactive Hexagonal Die-Line Packaging Study"></section>

    <!-- 3. SELECTED WORK PREVIEW -->
    <section class="chapter chapter--dark" aria-labelledby="selected-work-heading">
      <div class="container">
        <div class="chapter__header">
          <div>
            <span class="mono-tag" style="color:var(--accent-amber);">Case Studies [06]</span>
            <h2 id="selected-work-heading" class="display-title chapter__heading">Selected Work</h2>
          </div>
          <a href="#work" class="pill-btn">View Archive & Filters →</a>
        </div>
        <div class="work-cards">
          ${PROJECTS.slice(0, 4)
            .map(
              (p) => `
            <a class="project-card" href="#project/${p.id}">
              ${renderCardMedia(p)}
              <div class="project-card__body">
                <div class="project-card__meta mono-tag">
                  <span>[${p.index}] ${escapeHtml(p.disciplineLabel)}</span>
                  <span>${p.year}</span>
                </div>
                <h3 class="project-card__title">${escapeHtml(p.title)}</h3>
                <p class="project-card__desc">${escapeHtml(p.subtitle)}</p>
              </div>
            </a>`
            )
            .join("")}
        </div>
      </div>
    </section>

    <!-- 4. WHO I AM (Editorial Paper Band) -->
    <section class="chapter chapter--paper" aria-labelledby="who-i-am-heading">
      <div class="container about-split">
        <div>
          <span class="mono-tag" style="color:var(--ink-moss);">Indore · Pune · Age ${PROFILE.age}</span>
          <h2 id="who-i-am-heading" class="display-title chapter__heading" style="margin-top:8px;">Who I Am</h2>
          ${PROFILE.bioExtended.map((para) => `<p style="max-width:58ch; font-size:var(--text-base);">${escapeHtml(para)}</p>`).join("")}
          <div style="margin-top:24px; display:flex; gap:12px; flex-wrap:wrap;">
            <a href="#about" class="pill-btn" style="background:var(--ink-dark); color:var(--bg-paper); border-color:var(--ink-dark);">Full Profile & Story</a>
            <a href="#contact" class="pill-btn" style="color:var(--ink-dark); border-color:var(--ink-dark); background:transparent;">Start a Conversation</a>
          </div>
        </div>
        <div class="portrait-frame">
          <img src="${PROFILE.portraits.aboutFront}" alt="Portrait of Nikhil John Thomas" />
        </div>
      </div>
    </section>

    <!-- 5. WHAT I BRING TO THE TABLE (Moss Green Band) -->
    <section class="chapter chapter--moss" aria-labelledby="skills-heading">
      <div class="container">
        <div class="chapter__header">
          <div>
            <span class="mono-tag" style="color:var(--bg-paper); opacity:0.85;">What I Bring To The Table</span>
            <h2 id="skills-heading" class="display-title chapter__heading">Personal Skills</h2>
          </div>
          <p style="max-width:38ch; margin:0; font-size:var(--text-sm);">
            Having the ambition and curiosity to learn ahead until I have mastered everything needed to build and present ideas effortlessly.
          </p>
        </div>

        <div class="skills-layout">
          <div>
            <h3 class="mono-tag" style="margin:0 0 12px;">3D, CAD & Technical</h3>
            <div class="skills-pills" style="margin-bottom:24px;">
              ${SKILLS["3D & Technical"].map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
            <h3 class="mono-tag" style="margin:0 0 12px;">UI/UX & Web</h3>
            <div class="skills-pills">
              ${SKILLS["UI/UX & Web"].map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>

          <div class="sketch-card">
            <img src="${PROFILE.portraits.sketchWide}" alt="Ink illustration of Nikhil John Thomas" />
          </div>

          <div>
            <h3 class="mono-tag" style="margin:0 0 12px;">Visual Design</h3>
            <div class="skills-pills" style="margin-bottom:24px;">
              ${SKILLS["Visual Design"].map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
            <h3 class="mono-tag" style="margin:0 0 12px;">Making & Stage</h3>
            <div class="skills-pills">
              ${SKILLS["Craft & Stage"].map((s) => `<span class="skill-pill">${escapeHtml(s)}</span>`).join("")}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 6. EDUCATION & SIDELINED SKILLS (Dark Band) -->
    <section class="chapter chapter--dark" aria-labelledby="edu-heading">
      <div class="container">
        <div class="chapter__header">
          <div>
            <span class="mono-tag" style="color:var(--accent-amber);">Foundation & Leadership</span>
            <h2 id="edu-heading" class="display-title chapter__heading">Education & Stage</h2>
          </div>
        </div>

        <div class="timeline-grid" style="margin-bottom:44px;">
          ${EDUCATION.map(
            (ed) => `
            <article class="timeline-card">
              <div class="mono-tag" style="color:var(--accent-amber); margin-bottom:8px;">${escapeHtml(ed.period)} · ${escapeHtml(ed.location)}</div>
              <h3 style="margin:0 0 6px; font-size:var(--text-lg);">${escapeHtml(ed.institution)}</h3>
              <p class="mono-tag" style="color:var(--ink-light-muted); margin:0 0 12px;">${escapeHtml(ed.focus)}</p>
              <p class="text-muted" style="margin:0; font-size:var(--text-sm);">${escapeHtml(ed.description)}</p>
            </article>`
          ).join("")}
        </div>

        <h3 class="mono-tag" style="color:var(--ink-light-muted); margin:0 0 16px;">Sidelined Skills & Leadership</h3>
        <div class="timeline-grid">
          ${LEADERSHIP.map(
            (item) => `
            <article class="timeline-card">
              <h4 style="margin:0 0 8px; font-size:var(--text-base); color:var(--bg-paper);">${escapeHtml(item.role)}</h4>
              <p class="text-muted" style="margin:0; font-size:var(--text-sm);">${escapeHtml(item.detail)}</p>
            </article>`
          ).join("")}
        </div>
      </div>
    </section>
  `;

  // Initialize FoldHero signature stage
  const foldMount = document.getElementById("fold-hero-mount");
  const destroyFold = initFoldStage(foldMount);

  // Position orbit nodes radially on desktop (> 640px)
  const orbitRing = document.getElementById("orbit-ring");
  const nodeEls = Array.from(document.querySelectorAll("[data-orbit-node]"));
  const centerBtn = document.getElementById("orbit-center-btn");
  const centerVisual = document.getElementById("orbit-center-visual");
  const centerTitle = document.getElementById("orbit-center-title");
  const centerTag = document.getElementById("orbit-center-tag");
  const nowText = document.getElementById("now-showing-text");

  let selectedProject = initialProject;

  const positionOrbitNodes = () => {
    if (!orbitRing) return;
    if (window.innerWidth <= 640) {
      nodeEls.forEach((n) => {
        n.style.left = "";
        n.style.top = "";
      });
      return;
    }
    const radiusPct = 42;
    nodeEls.forEach((node, i) => {
      const angle = ((i / nodeEls.length) * Math.PI * 2) - Math.PI / 2;
      const x = 50 + Math.cos(angle) * radiusPct;
      const y = 50 + Math.sin(angle) * radiusPct;
      node.style.left = `${x}%`;
      node.style.top = `${y}%`;
    });
  };
  positionOrbitNodes();
  window.addEventListener("resize", positionOrbitNodes);

  const focusProject = (project) => {
    selectedProject = project;
    nodeEls.forEach((n) => n.classList.toggle("is-selected", n.dataset.orbitNode === project.id));
    if (centerTitle) centerTitle.textContent = project.title;
    if (centerTag) centerTag.textContent = `[${project.index}] · ${project.disciplineLabel}`;
    if (nowText) nowText.textContent = `[${project.index}] ${project.title} — ${project.subtitle}`;
    if (centerBtn) centerBtn.setAttribute("aria-label", `Open case study for ${project.title}`);
    if (centerVisual) {
      centerVisual.innerHTML = project.cover.startsWith("interactive:")
        ? renderSchematicArt(project.cover, true)
        : `<img class="orbit-center__img" src="${project.cover}" alt="${escapeHtml(project.title)}" />`;
    }
  };

  nodeEls.forEach((node) => {
    const proj = PROJECTS.find((p) => p.id === node.dataset.orbitNode);
    if (!proj) return;
    const onEnter = () => {
      orbitRing?.classList.add("has-hover");
      nodeEls.forEach((n) => n.classList.toggle("is-hovered", n === node));
      focusProject(proj);
    };
    const onLeave = () => {
      orbitRing?.classList.remove("has-hover");
      node.classList.remove("is-hovered");
    };
    node.addEventListener("mouseenter", onEnter);
    node.addEventListener("focus", onEnter);
    node.addEventListener("mouseleave", onLeave);
    node.addEventListener("blur", onLeave);
    node.addEventListener("click", () => {
      window.location.hash = `#project/${proj.id}`;
    });
  });

  centerBtn?.addEventListener("click", () => {
    window.location.hash = `#project/${selectedProject.id}`;
  });

  document.querySelectorAll("[data-orbit-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.orbitFilter;
      document.querySelectorAll("[data-orbit-filter]").forEach((b) =>
        b.classList.toggle("is-active", b.dataset.orbitFilter === activeFilter)
      );
      nodeEls.forEach((n) => {
        const p = PROJECTS.find((x) => x.id === n.dataset.orbitNode);
        const match = activeFilter === "all" || p?.discipline === activeFilter;
        n.classList.toggle("is-filtered-out", !match);
      });
      const firstMatch = PROJECTS.find((p) => activeFilter === "all" || p.discipline === activeFilter);
      if (firstMatch) focusProject(firstMatch);
    });
  });

  return () => {
    destroyFold();
    window.removeEventListener("resize", positionOrbitNodes);
  };
}

/* ==========================================================================
   WORK ARCHIVE VIEW (Grid / List + Discipline Filters)
   ========================================================================== */
function renderWorkView() {
  const filtered =
    activeFilter === "all" ? PROJECTS : PROJECTS.filter((p) => p.discipline === activeFilter);

  appEl.innerHTML = `
    <section class="page-shell container" aria-labelledby="work-archive-title">
      <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:16px;">
        <div>
          <span class="mono-tag" style="color:var(--accent-amber);">Archive · 2023—2026</span>
          <h1 id="work-archive-title" class="display-title" style="font-size:clamp(3.6rem,9vw,7.4rem);">
            Work [${String(filtered.length).padStart(2, "0")}]
          </h1>
        </div>
        <div class="filter-group" role="group" aria-label="View layout">
          <button type="button" class="filter-btn ${workViewMode === "grid" ? "is-active" : ""}" data-view-mode="grid">Grid</button>
          <button type="button" class="filter-btn ${workViewMode === "list" ? "is-active" : ""}" data-view-mode="list">List</button>
        </div>
      </div>

      <div class="work-toolbar">
        <div class="filter-group" role="group" aria-label="Filter projects by discipline">
          ${DISCIPLINES.map(
            (d) => `
            <button type="button" class="filter-btn ${activeFilter === d.id ? "is-active" : ""}" data-work-filter="${d.id}">
              ${escapeHtml(d.label)}
            </button>`
          ).join("")}
        </div>
        <span class="mono-tag" style="color:var(--ink-light-muted);">Showing ${filtered.length} of ${PROJECTS.length}</span>
      </div>

      ${
        workViewMode === "grid"
          ? `<div class="work-cards">
              ${filtered
                .map(
                  (p) => `
                <a class="project-card" href="#project/${p.id}">
                  ${renderCardMedia(p)}
                  <div class="project-card__body">
                    <div class="project-card__meta mono-tag">
                      <span>[${p.index}] ${escapeHtml(p.disciplineLabel)}</span>
                      <span>${p.year}</span>
                    </div>
                    <h2 class="project-card__title">${escapeHtml(p.title)}</h2>
                    <p class="project-card__desc">${escapeHtml(p.summary)}</p>
                  </div>
                </a>`
                )
                .join("")}
            </div>`
          : `<div class="work-list">
              ${filtered
                .map(
                  (p) => `
                <a class="work-list__row" href="#project/${p.id}">
                  <span class="mono-tag" style="color:var(--accent-amber);">[${p.index}]</span>
                  <div>
                    <div class="work-list__title">${escapeHtml(p.title)}</div>
                    <div class="text-muted" style="font-size:var(--text-sm);">${escapeHtml(p.subtitle)}</div>
                  </div>
                  <span class="mono-tag" style="color:var(--ink-light-muted);">${escapeHtml(p.disciplineLabel)} · ${p.year} →</span>
                </a>`
                )
                .join("")}
            </div>`
      }
    </section>
  `;

  document.querySelectorAll("[data-work-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.workFilter;
      renderWorkView();
    });
  });

  document.querySelectorAll("[data-view-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      workViewMode = btn.dataset.viewMode;
      renderWorkView();
    });
  });

  return () => {};
}

/* ==========================================================================
   PROJECT CASE STUDY VIEW
   ========================================================================== */
function renderProjectView(projectId) {
  const idx = PROJECTS.findIndex((p) => p.id === projectId);
  if (idx === -1) {
    return renderNotFoundView();
  }
  const project = PROJECTS[idx];
  const nextProject = PROJECTS[(idx + 1) % PROJECTS.length];

  appEl.innerHTML = `
    <article class="page-shell container">
      <div class="case-nav">
        <a href="#work" class="pill-btn">← All Work</a>
        <span class="mono-tag" style="color:var(--ink-light-muted);">[${project.index}] / [${String(PROJECTS.length).padStart(2, "0")}]</span>
        <a href="#project/${nextProject.id}" class="pill-btn">Next: ${escapeHtml(nextProject.title)} →</a>
      </div>

      <span class="mono-tag" style="color:var(--accent-amber);">${escapeHtml(project.disciplineLabel)} · ${project.year}</span>
      <h1 class="display-title" style="font-size:clamp(3.6rem,9.5vw,8rem); margin-top:8px;">
        ${escapeHtml(project.title)}
      </h1>
      <p style="font-size:var(--text-lg); color:var(--ink-light-muted); max-width:58ch; margin:12px 0 0;">
        ${escapeHtml(project.summary)}
      </p>

      <dl class="case-meta-grid">
        <div class="case-meta-item">
          <dt>Context / Client</dt>
          <dd>${escapeHtml(project.client)}</dd>
        </div>
        <div class="case-meta-item">
          <dt>Year</dt>
          <dd>${escapeHtml(project.year)}</dd>
        </div>
        <div class="case-meta-item">
          <dt>Role</dt>
          <dd>${escapeHtml(project.role)}</dd>
        </div>
        <div class="case-meta-item">
          <dt>Tools & Craft</dt>
          <dd>${project.tools.map(escapeHtml).join(" · ")}</dd>
        </div>
      </dl>

      <div class="case-story-grid">
        <section class="case-block">
          <h2 class="mono-tag" style="color:var(--accent-amber); margin:0 0 12px;">01 · Problem & Field Insight</h2>
          <p style="margin:0; color:var(--ink-light);">${escapeHtml(project.problem)}</p>
        </section>
        <section class="case-block">
          <h2 class="mono-tag" style="color:var(--accent-moss); margin:0 0 12px;">02 · Design Intervention</h2>
          <p style="margin:0; color:var(--ink-light);">${escapeHtml(project.solution)}</p>
        </section>
      </div>

      <dl class="case-meta-grid" style="margin-top:0;">
        ${project.metrics
          .map(
            (m) => `
          <div class="case-meta-item">
            <dt>${escapeHtml(m.label)}</dt>
            <dd style="font-size:var(--text-base); font-weight:600;">${escapeHtml(m.value)}</dd>
          </div>`
          )
          .join("")}
      </dl>

      <div id="case-interactive-mount" style="margin-bottom:36px;"></div>

      ${
        project.gallery.length
          ? `<section aria-label="Project gallery">
              <h2 class="mono-tag" style="color:var(--ink-light-muted); margin:0 0 18px;">Visual Documentation</h2>
              <div class="case-gallery">
                ${project.gallery
                  .map(
                    (g) => `
                  <figure class="case-figure">
                    <div class="case-figure__img-wrap ${g.isPhone ? "case-figure__img-wrap--phone" : ""} ${g.cropTall ? "case-figure__img-wrap--crop" : ""}">
                      <img src="${g.src}" alt="${escapeHtml(g.caption)}" loading="lazy" />
                    </div>
                    <figcaption>${escapeHtml(g.caption)}</figcaption>
                  </figure>`
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }
    </article>
  `;

  let destroyInteractive = () => {};
  const interactiveMount = document.getElementById("case-interactive-mount");

  if (project.interactiveDemo === "hex-fold" && interactiveMount) {
    interactiveMount.className = "fold-section";
    interactiveMount.style.borderRadius = "18px";
    interactiveMount.style.overflow = "hidden";
    destroyInteractive = initFoldStage(interactiveMount, { size: 100 });
  } else if (project.interactiveDemo === "box-configurator" && interactiveMount) {
    destroyInteractive = mountBoxConfigurator(interactiveMount);
  } else if (project.interactiveDemo === "spatial-wireframe" && interactiveMount) {
    destroyInteractive = mountSpatialDemo(interactiveMount);
  }

  return () => destroyInteractive();
}

function mountBoxConfigurator(mount) {
  const state = {
    geometry: "Hexagonal 21-Item",
    finish: "#4b7042",
    finishName: "Moss Stock",
    theme: "Festive Gold Foil"
  };

  const render = () => {
    const sides = state.geometry.includes("Hexagonal") ? 6 : state.geometry.includes("Octagonal") ? 8 : 4;
    const pts = Array.from({ length: sides }, (_, i) => {
      const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
      return `${(110 + Math.cos(a) * 68).toFixed(1)},${(110 + Math.sin(a) * 68).toFixed(1)}`;
    }).join(" ");
    const strokeAccent = state.theme.includes("Gold") ? "#e8a33d" : state.theme.includes("Crimson") ? "#d9534f" : "#e6e6d6";

    mount.innerHTML = `
      <div class="configurator-box">
        <div class="configurator-preview">
          <span class="mono-tag" style="color:var(--accent-amber);">WMNC Interactive Box Configurator</span>
          <svg width="220" height="220" viewBox="0 0 220 220" aria-label="Configured box geometry preview">
            <polygon points="${pts}" fill="${state.finish}" stroke="${strokeAccent}" stroke-width="3"/>
            <circle cx="110" cy="110" r="22" fill="rgba(24,24,22,0.45)" stroke="${strokeAccent}" stroke-dasharray="4 3"/>
            <text x="110" y="114" text-anchor="middle" fill="#e6e6d6" font-size="11" font-family="monospace">${sides} SIDES</text>
          </svg>
          <div class="mono-tag" style="text-align:center;">
            ${escapeHtml(state.geometry)} · ${escapeHtml(state.finishName)} · ${escapeHtml(state.theme)}
          </div>
        </div>
        <div class="configurator-controls">
          <div class="config-group">
            <label>01 · Box Geometry</label>
            <div class="filter-group">
              ${["Hexagonal 21-Item", "Octagonal 16-Item", "Square 9-Item"]
                .map(
                  (g) => `<button type="button" class="filter-btn ${state.geometry === g ? "is-active" : ""}" data-cfg-geo="${g}">${g}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="config-group">
            <label>02 · Board Finish</label>
            <div class="filter-group">
              ${[
                { name: "Moss Stock", hex: "#4b7042" },
                { name: "Charcoal Greyboard", hex: "#2a2a27" },
                { name: "Warm Ivory", hex: "#8c8976" }
              ]
                .map(
                  (f) => `<button type="button" class="filter-btn ${state.finishName === f.name ? "is-active" : ""}" data-cfg-finish="${f.name}" data-cfg-hex="${f.hex}">${f.name}</button>`
                )
                .join("")}
            </div>
          </div>
          <div class="config-group">
            <label>03 · Festive Foil Theme</label>
            <div class="filter-group">
              ${["Festive Gold Foil", "Royal Crimson", "Minimal Blind Deboss"]
                .map(
                  (t) => `<button type="button" class="filter-btn ${state.theme === t ? "is-active" : ""}" data-cfg-theme="${t}">${t}</button>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;

    mount.querySelectorAll("[data-cfg-geo]").forEach((b) =>
      b.addEventListener("click", () => {
        state.geometry = b.dataset.cfgGeo;
        render();
      })
    );
    mount.querySelectorAll("[data-cfg-finish]").forEach((b) =>
      b.addEventListener("click", () => {
        state.finishName = b.dataset.cfgFinish;
        state.finish = b.dataset.cfgHex;
        render();
      })
    );
    mount.querySelectorAll("[data-cfg-theme]").forEach((b) =>
      b.addEventListener("click", () => {
        state.theme = b.dataset.cfgTheme;
        render();
      })
    );
  };
  render();
  return () => {};
}

function mountSpatialDemo(mount) {
  let lighting = "Daylight";
  const presets = {
    Daylight: { bg: "#2b302a", key: "#e6e6d6", accent: "#e8a33d", label: "Natural North-East Daylight" },
    Golden: { bg: "#32271e", key: "#f4c07a", accent: "#e8a33d", label: "Late Afternoon Sun Study" },
    Evening: { bg: "#17181d", key: "#8fb39b", accent: "#6a995e", label: "Warm Interior Cove Wash" }
  };

  const render = () => {
    const p = presets[lighting];
    mount.innerHTML = `
      <div class="configurator-box">
        <div class="configurator-preview" style="background:${p.bg};">
          <span class="mono-tag" style="color:${p.accent};">${p.label}</span>
          <svg width="260" height="170" viewBox="0 0 260 170" aria-label="Architectural spatial study">
            <polygon points="30,130 130,80 230,130 130,158" fill="rgba(255,255,255,0.06)" stroke="${p.key}" stroke-opacity="0.55"/>
            <polygon points="30,130 30,52 130,16 130,80" fill="rgba(255,255,255,0.04)" stroke="${p.key}"/>
            <polygon points="130,80 130,16 230,52 230,130" fill="rgba(255,255,255,0.02)" stroke="${p.key}" stroke-opacity="0.6"/>
            <polygon points="56,105 94,88 94,48 56,65" fill="${p.accent}" fill-opacity="0.24" stroke="${p.accent}"/>
            <polygon points="94,88 210,126 142,146 56,105" fill="${p.key}" fill-opacity="0.14"/>
          </svg>
        </div>
        <div>
          <h3 class="mono-tag" style="color:var(--accent-amber); margin:0 0 10px;">Lighting Study Selector</h3>
          <p class="text-muted" style="margin:0 0 16px; font-size:var(--text-sm);">
            Toggle spatial lighting conditions used to communicate mood and material depth during client walkthroughs.
          </p>
          <div class="filter-group">
            ${Object.keys(presets)
              .map((k) => `<button type="button" class="filter-btn ${lighting === k ? "is-active" : ""}" data-light="${k}">${k}</button>`)
              .join("")}
          </div>
        </div>
      </div>
    `;
    mount.querySelectorAll("[data-light]").forEach((b) =>
      b.addEventListener("click", () => {
        lighting = b.dataset.light;
        render();
      })
    );
  };
  render();
  return () => {};
}

/* ==========================================================================
   ABOUT VIEW
   ========================================================================== */
function renderAboutView() {
  appEl.innerHTML = `
    <section class="page-shell container">
      <span class="mono-tag" style="color:var(--accent-amber);">Profile · ${escapeHtml(PROFILE.handle)}</span>
      <h1 class="display-title" style="font-size:clamp(3.6rem,9vw,7.5rem); margin-top:8px;">About Nikhil</h1>

      <div class="about-split" style="margin-top:32px; margin-bottom:56px;">
        <div>
          ${PROFILE.bioExtended.map((t) => `<p style="font-size:var(--text-lg); max-width:54ch;">${escapeHtml(t)}</p>`).join("")}
          <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:24px;">
            <a href="#work" class="pill-btn pill-btn--solid">Explore Case Studies</a>
            <a href="#contact" class="pill-btn">Get In Touch</a>
          </div>
        </div>
        <div class="portrait-frame" style="background:var(--bg-elevated); border-color:var(--line-dark);">
          <img src="${PROFILE.portraits.portraitDark}" alt="Portrait of Nikhil John Thomas" />
        </div>
      </div>

      <h2 class="mono-tag" style="color:var(--accent-amber); margin:0 0 18px;">Education</h2>
      <div class="timeline-grid" style="margin-bottom:48px;">
        ${EDUCATION.map(
          (ed) => `
          <article class="timeline-card">
            <div class="mono-tag" style="color:var(--accent-amber); margin-bottom:8px;">${escapeHtml(ed.period)} · ${escapeHtml(ed.location)}</div>
            <h3 style="margin:0 0 6px; font-size:var(--text-lg);">${escapeHtml(ed.institution)}</h3>
            <p class="mono-tag" style="color:var(--ink-light-muted); margin:0 0 10px;">${escapeHtml(ed.focus)}</p>
            <p class="text-muted" style="margin:0; font-size:var(--text-sm);">${escapeHtml(ed.description)}</p>
          </article>`
        ).join("")}
      </div>

      <h2 class="mono-tag" style="color:var(--accent-amber); margin:0 0 18px;">Leadership, Stage & Athletics</h2>
      <div class="timeline-grid">
        ${LEADERSHIP.map(
          (l) => `
          <article class="timeline-card">
            <h3 style="margin:0 0 8px; font-size:var(--text-base);">${escapeHtml(l.role)}</h3>
            <p class="text-muted" style="margin:0; font-size:var(--text-sm);">${escapeHtml(l.detail)}</p>
          </article>`
        ).join("")}
      </div>
    </section>
  `;
  return () => {};
}

/* ==========================================================================
   CONTACT VIEW
   ========================================================================== */
function renderContactView() {
  appEl.innerHTML = `
    <section class="page-shell container">
      <span class="mono-tag" style="color:var(--accent-amber);">Direct Inquiry</span>
      <h1 class="display-title" style="font-size:clamp(3.6rem,9vw,7.5rem); margin-top:8px;">Let’s Connect</h1>

      <div class="contact-grid" style="margin-top:32px;">
        <div>
          <p style="font-size:var(--text-lg); max-width:44ch; margin-top:0;">
            Available for product design internships, structural packaging commissions, Framer builds, and exhibition UX collaborations.
          </p>

          <div class="timeline-card" style="margin-bottom:16px;">
            <span class="mono-tag" style="color:var(--ink-light-muted);">Email</span>
            <p style="margin:6px 0 0; font-size:var(--text-lg);">
              <a href="mailto:${PROFILE.email}" style="text-decoration:underline; text-underline-offset:4px;">${PROFILE.email}</a>
            </p>
          </div>
          <div class="timeline-card" style="margin-bottom:16px;">
            <span class="mono-tag" style="color:var(--ink-light-muted);">Phone</span>
            <p style="margin:6px 0 0; font-size:var(--text-lg);">
              <a href="tel:+917999339640">${PROFILE.phone}</a>
            </p>
          </div>
          <div class="timeline-card">
            <span class="mono-tag" style="color:var(--ink-light-muted);">Base & Availability</span>
            <p style="margin:6px 0 0; font-size:var(--text-base);">${PROFILE.location} · ${PROFILE.availability}</p>
          </div>
        </div>

        <div class="form-panel">
          <form id="contact-form" novalidate>
            <div class="field">
              <label for="c-name">Your Name</label>
              <input id="c-name" name="name" type="text" autocomplete="name" required placeholder="e.g. Aarav Mehta" />
              <p class="field-error" id="err-name" aria-live="polite"></p>
            </div>
            <div class="field">
              <label for="c-email">Email Address</label>
              <input id="c-email" name="email" type="email" autocomplete="email" required placeholder="you@studio.com" />
              <p class="field-error" id="err-email" aria-live="polite"></p>
            </div>
            <div class="field">
              <label for="c-scope">Project Scope</label>
              <select id="c-scope" name="scope">
                <option value="Product Design & Prototyping">Product Design & Prototyping</option>
                <option value="Structural Packaging & CAD Die-Lines">Structural Packaging & CAD Die-Lines</option>
                <option value="UI/UX & Framer Development">UI/UX & Framer Development</option>
                <option value="3D Spatial Visualization">3D Spatial Visualization</option>
                <option value="Internship / Studio Role">Internship / Studio Role</option>
              </select>
            </div>
            <div class="field">
              <label for="c-msg">Brief or Message</label>
              <textarea id="c-msg" name="message" rows="4" required placeholder="Tell me about the product, timeline, or collaboration..."></textarea>
              <p class="field-error" id="err-msg" aria-live="polite"></p>
            </div>
            <button type="submit" class="pill-btn pill-btn--solid" id="c-submit" style="width:100%;">
              Send Inquiry →
            </button>
            <div id="c-status" class="form-status" hidden aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>
  `;

  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("c-status");
  const submitBtn = document.getElementById("c-submit");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("c-name").value.trim();
    const email = document.getElementById("c-email").value.trim();
    const scope = document.getElementById("c-scope").value;
    const message = document.getElementById("c-msg").value.trim();

    document.getElementById("err-name").textContent = "";
    document.getElementById("err-email").textContent = "";
    document.getElementById("err-msg").textContent = "";

    let valid = true;
    if (name.length < 2) {
      document.getElementById("err-name").textContent = "Please enter your name.";
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      document.getElementById("err-email").textContent = "Please enter a valid email address.";
      valid = false;
    }
    if (message.length < 10) {
      document.getElementById("err-msg").textContent = "Please share a brief message (at least 10 characters).";
      valid = false;
    }
    if (!valid) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Preparing Brief…";
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry →";
      statusEl.hidden = false;
      const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(`[Portfolio Inquiry] ${scope} — ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\nScope: ${scope}\n\n${message}`)}`;
      statusEl.innerHTML = `
        <strong>Brief prepared for ${escapeHtml(name)}.</strong> Because this is a static portfolio build,
        <a href="${mailto}" style="text-decoration:underline; color:var(--accent-amber);">click here to open your email client pre-filled</a>,
        or write directly to <code>${PROFILE.email}</code>.
      `;
      form.reset();
    }, 350);
  });

  return () => {};
}

function renderNotFoundView() {
  appEl.innerHTML = `
    <section class="page-shell container" style="display:flex; flex-direction:column; justify-content:center; align-items:flex-start;">
      <span class="mono-tag" style="color:var(--accent-amber);">Error 404</span>
      <h1 class="display-title" style="font-size:clamp(4rem,12vw,9rem);">Page Not Folded</h1>
      <p class="text-muted" style="max-width:44ch;">That die-line route doesn’t exist. Return to the main showcase or browse the work archive.</p>
      <div style="display:flex; gap:12px; margin-top:16px;">
        <a href="#home" class="pill-btn pill-btn--solid">Back Home</a>
        <a href="#work" class="pill-btn">Browse Work</a>
      </div>
    </section>
  `;
  return () => {};
}

/* ==========================================================================
   ROUTER
   ========================================================================== */
function route() {
  cleanupCurrentView();
  const hash = window.location.hash || "#home";
  setMenuOpen(false);

  // Update active state inside Big Menu
  document.querySelectorAll(".big-menu__item").forEach((link) => {
    const href = link.getAttribute("href");
    const isCurrent =
      (href === "#home" && (hash === "#home" || hash === "")) ||
      (href === "#work" && (hash === "#work" || hash.startsWith("#project/"))) ||
      href === hash;
    if (isCurrent) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  window.scrollTo({ top: 0, behavior: "instant" });

  if (hash === "#home" || hash === "") {
    cleanupCurrentView = renderHomeView();
  } else if (hash === "#work") {
    cleanupCurrentView = renderWorkView();
  } else if (hash.startsWith("#project/")) {
    cleanupCurrentView = renderProjectView(hash.replace("#project/", ""));
  } else if (hash === "#about") {
    cleanupCurrentView = renderAboutView();
  } else if (hash === "#contact") {
    cleanupCurrentView = renderContactView();
  } else {
    cleanupCurrentView = renderNotFoundView();
  }
}

/* ==========================================================================
   BOOT
   ========================================================================== */
menuBtn?.addEventListener("click", () => {
  const isOpen = bigMenuEl?.classList.contains("is-open");
  setMenuOpen(!isOpen);
});
menuCloseBtn?.addEventListener("click", () => setMenuOpen(false));

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && bigMenuEl?.classList.contains("is-open")) {
    setMenuOpen(false);
  }
});

window.addEventListener("hashchange", route);

runPreloader();
startClock();
route();
