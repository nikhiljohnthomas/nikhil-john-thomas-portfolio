/**
 * Interactive 3D Hexagonal Die-Line Fold Controller
 * Direct web port of Nikhil's Framer FoldHero component with added
 * accessible manual scrubber, preset phase buttons, and reduced-motion mode.
 */

export function initFoldStage(container, options = {}) {
  if (!container) return () => {};

  const size = options.size ?? (window.innerWidth < 640 ? 78 : 112);
  const baseColor = options.baseColor ?? "#e6e6d6";
  const wallColor = options.wallColor ?? "#3d5c36";
  const lidColor = options.lidColor ?? "#262624";
  const accent = options.accent ?? "#e8a33d";
  const captions = options.captions ?? [
    "Every box I design starts as a flat drawing.",
    "It folds into a form.",
    "Then it’s made to be opened."
  ];

  container.innerHTML = `
    <div class="fold-stage" data-fold-stage>
      <div class="fold-stage__sticky">
        <div class="fold-stage__topbar">
          <span class="mono-tag">SIGNATURE MECHANISM · FOLDHERO.TSX</span>
          <div class="fold-stage__controls" role="group" aria-label="Die-line fold controls">
            <button type="button" class="fold-chip" data-fold-preset="0">01 Flat Die-Line</button>
            <button type="button" class="fold-chip" data-fold-preset="0.58">02 Fold Walls</button>
            <button type="button" class="fold-chip" data-fold-preset="1">03 Seal Lid</button>
          </div>
        </div>

        <div class="fold-stage__viewport" aria-hidden="true">
          <div class="fold-box" data-fold-box>
            <div class="fold-hex fold-hex--base" style="background:${baseColor}; width:${size * 2}px; height:${size * 1.732}px; margin:${-size * 0.866}px 0 0 ${-size}px;"></div>
            ${[0, 1, 2, 3, 4, 5]
              .map(
                (i) => `
              <div
                class="fold-wall"
                data-fold-wall="${i}"
                style="
                  width:${size * 0.82}px;
                  height:${size}px;
                  margin-top:${-size / 2}px;
                  background:${wallColor};
                  border:2px dashed ${accent};
                  border-left:2px solid ${accent};
                "
              ></div>`
              )
              .join("")}
            <div
              class="fold-hex fold-hex--lid"
              data-fold-lid
              style="
                background:${lidColor};
                width:${size * 2}px;
                height:${size * 1.732}px;
                margin:${-size * 0.866}px 0 0 ${-size}px;
                box-shadow: inset 0 0 0 3px ${accent};
              "
            >
              <span class="fold-lid-mark">21·HEX</span>
            </div>
          </div>
        </div>

        <div class="fold-stage__bottom">
          <div class="fold-captions" aria-live="polite">
            ${captions
              .map(
                (text, idx) =>
                  `<p class="fold-caption ${idx === 0 ? "is-active" : ""}" data-fold-caption="${idx}">${text}</p>`
              )
              .join("")}
          </div>

          <div class="fold-scrubber-wrap">
            <label for="foldRangeInput" class="fold-scrubber-label">
              <span>Fold progress</span>
              <span class="mono-tag" data-fold-pct>00%</span>
            </label>
            <input
              id="foldRangeInput"
              class="fold-range"
              type="range"
              min="0"
              max="100"
              value="0"
              aria-label="Scrub hexagonal die-line fold progress"
            />
          </div>
        </div>
      </div>
    </div>
  `;

  const stage = container.querySelector("[data-fold-stage]");
  const box = container.querySelector("[data-fold-box]");
  const lid = container.querySelector("[data-fold-lid]");
  const walls = Array.from(container.querySelectorAll("[data-fold-wall]"));
  const capEls = Array.from(container.querySelectorAll("[data-fold-caption]"));
  const pctEl = container.querySelector("[data-fold-pct]");
  const rangeEl = container.querySelector("#foldRangeInput");
  const presetBtns = Array.from(container.querySelectorAll("[data-fold-preset]"));

  const cl = (x) => Math.min(1, Math.max(0, x));
  const ez = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let manualOverride = false;
  let currentProgress = 0;

  const render = (p) => {
    currentProgress = cl(p);
    const q = ez(cl(currentProgress / 0.6));
    walls.forEach((wall, i) => {
      wall.style.transform = `rotateZ(${30 + i * 60}deg) translateX(${size * 0.866}px) rotateY(${-90 * q}deg)`;
    });
    if (box) {
      box.style.transform = `rotateX(${58 * q}deg) rotateZ(${35 * currentProgress}deg)`;
    }
    const l = cl((currentProgress - 0.65) / 0.3);
    if (lid) {
      lid.style.opacity = String(l);
      lid.style.transform = `translateZ(${size * (2.5 - 1.72 * ez(l))}px)`;
    }
    const activeIdx = currentProgress < 0.3 ? 0 : currentProgress < 0.7 ? 1 : 2;
    capEls.forEach((cap, i) => {
      cap.classList.toggle("is-active", i === activeIdx || reducedMotion);
    });
    if (pctEl) {
      pctEl.textContent = `${String(Math.round(currentProgress * 100)).padStart(2, "0")}%`;
    }
    if (rangeEl && document.activeElement !== rangeEl) {
      rangeEl.value = String(Math.round(currentProgress * 100));
    }
  };

  if (reducedMotion) {
    render(1);
    return () => {};
  }

  let rafPending = false;
  const updateFromScroll = () => {
    rafPending = false;
    if (manualOverride || !stage) return;
    const rect = stage.getBoundingClientRect();
    const denom = Math.max(1, rect.height - window.innerHeight);
    const progress = cl(-rect.top / denom);
    render(progress);
  };

  const onScroll = () => {
    // Re-engage scroll sync only if user scrolls significantly away after manual scrub
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateFromScroll);
    }
  };

  const onInput = (e) => {
    manualOverride = true;
    render(Number(e.target.value) / 100);
  };

  const onPreset = (e) => {
    manualOverride = true;
    const target = Number(e.currentTarget.getAttribute("data-fold-preset"));
    const start = currentProgress;
    const startTime = performance.now();
    const duration = 520;
    const step = (now) => {
      const t = cl((now - startTime) / duration);
      render(start + (target - start) * ez(t));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  // Double click stage or scroll back above stage resets manual override
  const onWheel = () => {
    manualOverride = false;
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("wheel", onWheel, { passive: true });
  rangeEl?.addEventListener("input", onInput);
  presetBtns.forEach((b) => b.addEventListener("click", onPreset));

  updateFromScroll();

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
    window.removeEventListener("wheel", onWheel);
    rangeEl?.removeEventListener("input", onInput);
    presetBtns.forEach((b) => b.removeEventListener("click", onPreset));
  };
}
