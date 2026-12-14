/**
 * Realistic Interactive 3D Hexagonal Die-Line Fold Controller
 * Features:
 * - Regular hexagonal base with 21-cell internal divider grid
 * - 6 exact-edge walls hinged cleanly at apothem = size * 0.866
 * - 6 tapered trapezoidal glue flaps that fold inward at 60 deg to bond adjacent walls
 * - Proper 3D telescoping lid (hexagonal cap + 6 downward skirt walls) that slips over the tray
 * - Scroll-scrubbed mode (#home) and compact inline interactive workbench mode (case study)
 */

export function initFoldStage(container, options = {}) {
  if (!container) return () => {};

  const inlineMode = Boolean(options.inlineMode);
  const size = options.size ?? (window.innerWidth < 640 ? 74 : 104);
  const wallH = size * 0.72;
  const flapW = size * 0.22;
  const lidSize = size * 1.055;
  const lidSkirtH = size * 0.30;

  const baseColor = options.baseColor ?? "#e6e6d6";
  const wallColor = options.wallColor ?? "#3d5c36";
  const flapColor = options.flapColor ?? "#c9c8b4";
  const lidColor = options.lidColor ?? "#262624";
  const lidSkirtColor = options.lidSkirtColor ?? "#31312e";
  const accent = options.accent ?? "#e8a33d";
  const captions = options.captions ?? [
    "Every box starts as a flat CAD die-line with angled glue flaps.",
    "Glue tabs fold inward at 60° as the six walls lock into form.",
    "A 3D telescoping hexagonal lid seals all 21 festive compartments."
  ];

  const hexW = size * 2;
  const hexH = size * 1.73205;
  const lidW = lidSize * 2;
  const lidH = lidSize * 1.73205;

  container.innerHTML = `
    <div class="fold-stage ${inlineMode ? "fold-stage--inline" : ""}" data-fold-stage>
      <div class="fold-stage__sticky ${inlineMode ? "fold-stage__sticky--inline" : ""}">
        <div class="fold-stage__topbar">
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;">
            <span class="mono-tag">3D CAD DIE-LINE · 21-HEX</span>
            <span class="mono-tag fold-hint" style="opacity:0.78;">${inlineMode ? "Drag box to orbit · Scrub or animate" : "Scroll or scrub phases"}</span>
          </div>
          <div class="fold-stage__controls" role="group" aria-label="Die-line fold controls">
            ${inlineMode ? `<button type="button" class="fold-chip fold-chip--play" data-fold-play>▶ Auto-Fold</button>` : ""}
            <button type="button" class="fold-chip" data-fold-preset="0">01 Flat Die-Line</button>
            <button type="button" class="fold-chip" data-fold-preset="0.35">02 Glue Flaps</button>
            <button type="button" class="fold-chip" data-fold-preset="0.62">03 Fold Tray</button>
            <button type="button" class="fold-chip" data-fold-preset="1">04 3D Lid Seal</button>
          </div>
        </div>

        <div class="fold-stage__viewport" data-fold-viewport aria-hidden="true">
          <div class="fold-box" data-fold-box>
            <!-- Hexagonal Base Tray + 21-item internal divider grid -->
            <div
              class="fold-hex fold-hex--base"
              style="background:${baseColor}; width:${hexW}px; height:${hexH}px; margin:${-hexH / 2}px 0 0 ${-hexW / 2}px;"
            >
              <svg viewBox="0 0 200 173" width="100%" height="100%" style="display:block; opacity:0.55;">
                <polygon points="50,3 150,3 197,86.5 150,170 50,170 3,86.5" fill="none" stroke="${wallColor}" stroke-width="2" stroke-dasharray="4 3"/>
                <line x1="50" y1="3" x2="150" y2="170" stroke="${wallColor}" stroke-width="1" stroke-dasharray="3 3"/>
                <line x1="150" y1="3" x2="50" y2="170" stroke="${wallColor}" stroke-width="1" stroke-dasharray="3 3"/>
                <line x1="3" y1="86.5" x2="197" y2="86.5" stroke="${wallColor}" stroke-width="1" stroke-dasharray="3 3"/>
                <polygon points="68,32 132,32 164,86.5 132,141 68,141 36,86.5" fill="none" stroke="${accent}" stroke-width="1.4"/>
                <circle cx="100" cy="86.5" r="18" fill="none" stroke="${wallColor}" stroke-width="1.3"/>
              </svg>
            </div>

            <!-- 6 Hinged Tray Walls + 6 Tapered Glue Flaps -->
            ${[0, 1, 2, 3, 4, 5]
              .map(
                (i) => `
              <div
                class="fold-wall"
                data-fold-wall="${i}"
                style="
                  width:${wallH}px;
                  height:${size}px;
                  margin-top:${-size / 2}px;
                  background:${wallColor};
                  border-top:1px solid rgba(24,24,22,0.35);
                  border-bottom:1px solid rgba(24,24,22,0.35);
                  border-right:2px solid ${accent};
                  border-left:2px dashed ${accent};
                "
              >
                <div class="fold-wall__pattern"></div>
                <div
                  class="fold-glue-flap"
                  data-fold-flap="${i}"
                  style="
                    width:${wallH}px;
                    height:${flapW}px;
                    background:${flapColor};
                    border-top:1.5px dashed ${accent};
                  "
                >
                  <span class="fold-glue-label">GLUE</span>
                </div>
              </div>`
              )
              .join("")}

            <!-- Proper 3D Telescoping Hexagonal Lid Assembly -->
            <div class="fold-lid-assembly" data-fold-lid>
              <div
                class="fold-hex fold-hex--lid-cap"
                style="
                  background:${lidColor};
                  width:${lidW}px;
                  height:${lidH}px;
                  margin:${-lidH / 2}px 0 0 ${-lidW / 2}px;
                  box-shadow: inset 0 0 0 3px ${accent};
                "
              >
                <div class="fold-lid-ring">
                  <span class="fold-lid-mark">21·HEX</span>
                </div>
              </div>
              ${[0, 1, 2, 3, 4, 5]
                .map(
                  (i) => `
                <div
                  class="fold-lid-skirt"
                  style="
                    width:${lidSkirtH}px;
                    height:${lidSize}px;
                    margin-top:${-lidSize / 2}px;
                    background:${lidSkirtColor};
                    border-left:2px solid ${accent};
                    border-right:1px solid rgba(232,163,61,0.55);
                    border-top:1px solid rgba(24,24,22,0.5);
                    border-bottom:1px solid rgba(24,24,22,0.5);
                    transform: rotateZ(${30 + i * 60}deg) translateX(${lidSize * 0.866025}px) rotateY(90deg);
                  "
                ></div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="fold-stage__bottom">
          <div>
            <div class="fold-captions" aria-live="polite">
              ${captions
                .map(
                  (text, idx) =>
                    `<p class="fold-caption ${idx === 0 ? "is-active" : ""}" data-fold-caption="${idx}">${text}</p>`
                )
                .join("")}
            </div>
            <div class="fold-legend mono-tag">
              <span>■ Base + 21 Cells</span>
              <span>■ 6× Folded Walls</span>
              <span>■ 6× 60° Glue Flaps</span>
              <span>■ 3D Skirt Lid</span>
            </div>
          </div>

          <div class="fold-scrubber-wrap">
            <label for="foldRangeInput-${inlineMode ? "inline" : "home"}" class="fold-scrubber-label">
              <span>Assembly progress</span>
              <span class="mono-tag" data-fold-pct>00%</span>
            </label>
            <input
              id="foldRangeInput-${inlineMode ? "inline" : "home"}"
              class="fold-range"
              type="range"
              min="0"
              max="100"
              value="${inlineMode ? 65 : 0}"
              aria-label="Scrub hexagonal die-line fold progress"
            />
          </div>
        </div>
      </div>
    </div>
  `;

  const stage = container.querySelector("[data-fold-stage]");
  const viewport = container.querySelector("[data-fold-viewport]");
  const box = container.querySelector("[data-fold-box]");
  const lid = container.querySelector("[data-fold-lid]");
  const walls = Array.from(container.querySelectorAll("[data-fold-wall]"));
  const flaps = Array.from(container.querySelectorAll("[data-fold-flap]"));
  const capEls = Array.from(container.querySelectorAll("[data-fold-caption]"));
  const pctEl = container.querySelector("[data-fold-pct]");
  const rangeEl = container.querySelector(".fold-range");
  const presetBtns = Array.from(container.querySelectorAll("[data-fold-preset]"));
  const playBtn = container.querySelector("[data-fold-play]");

  const cl = (x) => Math.min(1, Math.max(0, x));
  const ez = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let manualOverride = inlineMode;
  let currentProgress = inlineMode ? 0.65 : 0;
  let orbitRotXOffset = 0;
  let orbitRotZOffset = 0;
  let animRaf = 0;

  const render = (p) => {
    currentProgress = cl(p);
    // Glue flaps tuck inward at 60 deg ahead of / during wall fold
    const flapQ = ez(cl((currentProgress - 0.06) / 0.44));
    // Tray walls fold upright from 0 to 0.62
    const wallQ = ez(cl(currentProgress / 0.62));

    walls.forEach((wall, i) => {
      wall.style.transform = `rotateZ(${30 + i * 60}deg) translateX(${size * 0.866025}px) rotateY(${-90 * wallQ}deg)`;
    });
    flaps.forEach((flap) => {
      flap.style.transform = `rotateX(${60 * flapQ}deg)`;
    });

    const basePitch = 56 * ez(cl(currentProgress / 0.55 + 0.15));
    const baseYaw = 28 * currentProgress;
    if (box) {
      const pitch = Math.max(12, Math.min(78, basePitch + orbitRotXOffset));
      const yaw = baseYaw + orbitRotZOffset;
      box.style.transform = `rotateX(${pitch}deg) rotateZ(${yaw}deg)`;
    }

    // 3D lid enters at p = 0.60 and seats down onto the tray rim (z = wallH + 2px)
    const lidAppear = cl((currentProgress - 0.58) / 0.14);
    const lidDrop = ez(cl((currentProgress - 0.64) / 0.36));
    if (lid) {
      const zTravel = wallH + 2 + (1 - lidDrop) * (size * 1.25);
      lid.style.opacity = String(lidAppear);
      lid.style.transform = `translateZ(${zTravel}px)`;
    }

    const activeIdx = currentProgress < 0.3 ? 0 : currentProgress < 0.68 ? 1 : 2;
    capEls.forEach((cap, i) => {
      cap.classList.toggle("is-active", i === activeIdx || reducedMotion);
    });
    if (pctEl) {
      pctEl.textContent = `${String(Math.round(currentProgress * 100)).padStart(2, "0")}%`;
    }
    if (rangeEl && document.activeElement !== rangeEl) {
      rangeEl.value = String(Math.round(currentProgress * 100));
    }
    presetBtns.forEach((btn) => {
      const target = Number(btn.getAttribute("data-fold-preset"));
      btn.classList.toggle("is-active", Math.abs(currentProgress - target) < 0.08);
    });
  };

  if (reducedMotion) {
    render(1);
    return () => {};
  }

  let rafPending = false;
  const updateFromScroll = () => {
    rafPending = false;
    if (manualOverride || inlineMode || !stage) return;
    const rect = stage.getBoundingClientRect();
    const denom = Math.max(1, rect.height - window.innerHeight);
    render(cl(-rect.top / denom));
  };

  const onScroll = () => {
    if (!rafPending && !inlineMode) {
      rafPending = true;
      requestAnimationFrame(updateFromScroll);
    }
  };

  const animateTo = (target, startOverride = currentProgress, duration = 620) => {
    if (animRaf) cancelAnimationFrame(animRaf);
    const start = startOverride;
    const startTime = performance.now();
    const step = (now) => {
      const t = cl((now - startTime) / duration);
      render(start + (target - start) * ez(t));
      if (t < 1) {
        animRaf = requestAnimationFrame(step);
      } else {
        animRaf = 0;
      }
    };
    animRaf = requestAnimationFrame(step);
  };

  const onInput = (e) => {
    manualOverride = true;
    if (animRaf) cancelAnimationFrame(animRaf);
    render(Number(e.target.value) / 100);
  };

  const onPreset = (e) => {
    manualOverride = true;
    const target = Number(e.currentTarget.getAttribute("data-fold-preset"));
    animateTo(target);
  };

  const onPlay = () => {
    manualOverride = true;
    const fromZero = currentProgress > 0.92;
    if (fromZero) {
      render(0);
      animateTo(1, 0, 2200);
    } else {
      animateTo(1, currentProgress, 1800 * (1 - currentProgress) + 400);
    }
  };

  // Drag-to-orbit camera on the 3D viewport
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  const onPointerDown = (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    viewport?.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    orbitRotZOffset += dx * 0.45;
    orbitRotXOffset = Math.max(-28, Math.min(22, orbitRotXOffset - dy * 0.35));
    render(currentProgress);
  };
  const onPointerUp = () => {
    dragging = false;
  };

  const onWheel = () => {
    if (!inlineMode) manualOverride = false;
  };

  if (!inlineMode) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("wheel", onWheel, { passive: true });
    updateFromScroll();
  } else {
    render(0.68);
  }

  rangeEl?.addEventListener("input", onInput);
  presetBtns.forEach((b) => b.addEventListener("click", onPreset));
  playBtn?.addEventListener("click", onPlay);
  viewport?.addEventListener("pointerdown", onPointerDown);
  viewport?.addEventListener("pointermove", onPointerMove);
  viewport?.addEventListener("pointerup", onPointerUp);
  viewport?.addEventListener("pointercancel", onPointerUp);

  return () => {
    if (animRaf) cancelAnimationFrame(animRaf);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    window.removeEventListener("wheel", onWheel);
    rangeEl?.removeEventListener("input", onInput);
    presetBtns.forEach((b) => b.removeEventListener("click", onPreset));
    playBtn?.removeEventListener("click", onPlay);
    viewport?.removeEventListener("pointerdown", onPointerDown);
    viewport?.removeEventListener("pointermove", onPointerMove);
    viewport?.removeEventListener("pointerup", onPointerUp);
    viewport?.removeEventListener("pointercancel", onPointerUp);
  };
}
