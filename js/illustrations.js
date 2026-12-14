/**
 * Technical / CAD vector illustrations for all 6 projects on the front page (#home).
 * Unified dark-blueprint aesthetic (#252822 / #171815, #e6e6d6 paper ink, #4b7042 moss, #e8a33d amber).
 */

export function getProjectIllustration(projectId, variant = "card") {
  if (variant === "orbit") {
    return getOrbitIcon(projectId);
  }
  return getCardSchematic(projectId);
}

function getOrbitIcon(id) {
  const icons = {
    dryspill: `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M20 14 L44 14 L48 24 L44 50 L20 50 L16 24 Z" stroke="#e6e6d6" stroke-width="2" fill="rgba(230,230,214,0.08)"/>
        <path d="M16 24 L48 24" stroke="#e8a33d" stroke-dasharray="3 2" stroke-width="1.6"/>
        <rect x="24" y="34" width="16" height="10" rx="1.5" fill="#e8a33d" fill-opacity="0.32" stroke="#e8a33d" stroke-width="1.6"/>
      </svg>`,
    "coolie-aid": `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <ellipse cx="24" cy="43" rx="11" ry="6" stroke="#e8a33d" stroke-width="2" fill="rgba(232,163,61,0.18)"/>
        <path d="M19 14 L27 14 L30 22 L36 22 L39 14 L47 14 L49 32 L17 32 Z" stroke="#e6e6d6" stroke-width="1.8" fill="rgba(230,230,214,0.06)"/>
        <rect x="39" y="34" width="10" height="17" rx="4" stroke="#e6e6d6" stroke-width="1.8"/>
        <circle cx="44" cy="40" r="2" fill="#e8a33d"/>
      </svg>`,
    "ngo-volunteer-app": `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="20" y="9" width="24" height="46" rx="5" stroke="#e6e6d6" stroke-width="2" fill="rgba(230,230,214,0.06)"/>
        <rect x="25" y="16" width="14" height="7" rx="2" fill="#e8a33d" fill-opacity="0.75"/>
        <rect x="25" y="28" width="4" height="14" rx="1" fill="#e6e6d6"/>
        <rect x="31" y="24" width="4" height="18" rx="1" fill="#e8a33d"/>
        <rect x="37" y="31" width="4" height="11" rx="1" fill="#6a995e"/>
      </svg>`,
    "hexagonal-festive-box": `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <polygon points="32,8 54,20 54,44 32,56 10,44 10,20" stroke="#e8a33d" stroke-width="2.2" fill="rgba(230,230,214,0.1)"/>
        <polygon points="32,18 44,25 44,39 32,46 20,39 20,25" stroke="#e6e6d6" stroke-dasharray="3 2" stroke-width="1.5"/>
        <line x1="32" y1="8" x2="32" y2="56" stroke="#e8a33d" stroke-opacity="0.45" stroke-width="1"/>
        <line x1="10" y1="20" x2="54" y2="44" stroke="#e8a33d" stroke-opacity="0.45" stroke-width="1"/>
        <line x1="54" y1="20" x2="10" y2="44" stroke="#e8a33d" stroke-opacity="0.45" stroke-width="1"/>
      </svg>`,
    "wmnc-configurator": `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="10" y="14" width="44" height="36" rx="5" stroke="#e6e6d6" stroke-width="2"/>
        <rect x="16" y="22" width="16" height="20" rx="2" stroke="#e8a33d" stroke-width="2"/>
        <line x1="38" y1="25" x2="48" y2="25" stroke="#e6e6d6" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="38" y1="33" x2="46" y2="33" stroke="#e8a33d" stroke-width="2.5" stroke-linecap="round"/>
      </svg>`,
    "architectural-3d-viz": `
      <svg width="44" height="44" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M12 42 L32 28 L52 42 L32 54 Z" stroke="#e6e6d6" stroke-width="2" fill="rgba(230,230,214,0.08)"/>
        <path d="M12 42 L12 22 L32 10 L32 28" stroke="#e8a33d" stroke-width="2"/>
        <path d="M32 10 L52 22 L52 42" stroke="#e6e6d6" stroke-width="2"/>
      </svg>`
  };
  return `<div class="orbit-node__fallback" aria-hidden="true">${icons[id] || icons["hexagonal-festive-box"]}</div>`;
}

function getCardSchematic(id) {
  if (id === "dryspill") {
    return `
      <div class="schematic-thumb" aria-hidden="true">
        <span class="mono-tag" style="color:var(--accent-amber);">PRODUCT DESIGN · MATERIAL DIE-LINE</span>
        <svg viewBox="0 0 260 140" fill="none">
          <!-- Unfolded die-line sheet on left -->
          <rect x="20" y="22" width="112" height="96" stroke="#e6e6d6" stroke-opacity="0.45" stroke-dasharray="4 3"/>
          <line x1="20" y1="48" x2="132" y2="48" stroke="#e6e6d6" stroke-opacity="0.4" stroke-dasharray="2 2"/>
          <line x1="20" y1="92" x2="132" y2="92" stroke="#e6e6d6" stroke-opacity="0.4" stroke-dasharray="2 2"/>
          <line x1="56" y1="22" x2="56" y2="118" stroke="#e6e6d6" stroke-opacity="0.4" stroke-dasharray="2 2"/>
          <line x1="96" y1="22" x2="96" y2="118" stroke="#e6e6d6" stroke-opacity="0.4" stroke-dasharray="2 2"/>
          <!-- Cocopeat core pad -->
          <rect x="58" y="50" width="36" height="40" fill="rgba(232,163,61,0.28)" stroke="#e8a33d" stroke-width="1.6"/>
          <!-- Folded 3D bagasse bin liner on right -->
          <path d="M162 42 L222 42 L214 114 L170 114 Z" fill="rgba(75,112,66,0.34)" stroke="#e6e6d6" stroke-width="1.6"/>
          <path d="M162 42 L172 30 L212 30 L222 42" stroke="#e8a33d" stroke-width="1.4"/>
          <ellipse cx="192" cy="100" rx="16" ry="5" fill="#e8a33d" fill-opacity="0.45" stroke="#e8a33d"/>
        </svg>
        <span class="mono-tag" style="color:var(--ink-light-muted);">BAGASSE · SHELLAC · COCOPEAT</span>
      </div>`;
  }

  if (id === "coolie-aid") {
    return `
      <div class="schematic-thumb" aria-hidden="true">
        <span class="mono-tag" style="color:var(--accent-amber);">ERGONOMICS · PORTABLE HARDWARE</span>
        <svg viewBox="0 0 260 140" fill="none">
          <!-- Load-bearing vest wireframe -->
          <path d="M44 24 L64 24 L70 42 L84 42 L90 24 L110 24 L118 68 L112 114 L42 114 L36 68 Z" fill="rgba(75,112,66,0.3)" stroke="#e6e6d6" stroke-width="1.6"/>
          <path d="M48 24 L64 24 L68 50 L44 50 Z" fill="rgba(232,163,61,0.35)" stroke="#e8a33d"/>
          <path d="M90 24 L106 24 L110 50 L86 50 Z" fill="rgba(232,163,61,0.35)" stroke="#e8a33d"/>
          <line x1="77" y1="42" x2="77" y2="114" stroke="#e6e6d6" stroke-dasharray="3 2"/>
          <!-- Head-mounted cushion ring -->
          <ellipse cx="164" cy="94" rx="28" ry="15" fill="rgba(232,163,61,0.22)" stroke="#e8a33d" stroke-width="1.8"/>
          <ellipse cx="164" cy="92" rx="12" ry="6" stroke="#e6e6d6" stroke-opacity="0.7"/>
          <!-- Digital scale readout -->
          <rect x="200" y="28" width="36" height="82" rx="10" fill="rgba(230,230,214,0.08)" stroke="#e6e6d6" stroke-width="1.6"/>
          <rect x="206" y="42" width="24" height="16" rx="2" fill="rgba(232,163,61,0.28)" stroke="#e8a33d"/>
          <text x="218" y="53" text-anchor="middle" fill="#e6e6d6" font-size="7" font-family="monospace">24KG</text>
          <circle cx="218" cy="72" r="4" stroke="#e6e6d6"/>
        </svg>
        <span class="mono-tag" style="color:var(--ink-light-muted);">VEST · HEAD PAD · FARE SCALE</span>
      </div>`;
  }

  if (id === "ngo-volunteer-app") {
    return `
      <div class="schematic-thumb" aria-hidden="true">
        <span class="mono-tag" style="color:var(--accent-amber);">UX SYSTEM · LINKEDIN INTEGRATION</span>
        <svg viewBox="0 0 260 140" fill="none">
          <!-- Three cascading UI mobile wireframes -->
          <rect x="34" y="20" width="54" height="100" rx="7" fill="rgba(230,230,214,0.05)" stroke="#e6e6d6" stroke-opacity="0.55"/>
          <circle cx="61" cy="38" r="9" stroke="#e8a33d" stroke-width="1.5"/>
          <rect x="42" y="54" width="38" height="8" rx="3" fill="#e6e6d6" fill-opacity="0.45"/>
          <rect x="42" y="68" width="38" height="18" rx="3" fill="rgba(75,112,66,0.4)" stroke="#4b7042"/>
          <rect x="42" y="92" width="26" height="6" rx="3" fill="#e8a33d" fill-opacity="0.65"/>

          <rect x="103" y="14" width="58" height="112" rx="8" fill="rgba(75,112,66,0.22)" stroke="#e8a33d" stroke-width="1.6"/>
          <text x="132" y="38" text-anchor="middle" fill="#e8a33d" font-size="14" font-family="monospace" font-weight="700">124</text>
          <text x="132" y="48" text-anchor="middle" fill="#e6e6d6" font-size="6" font-family="monospace">HOURS</text>
          <rect x="114" y="76" width="10" height="28" rx="1" fill="#e6e6d6" fill-opacity="0.5"/>
          <rect x="127" y="64" width="10" height="40" rx="1" fill="#e8a33d"/>
          <rect x="140" y="82" width="10" height="22" rx="1" fill="#4b7042"/>

          <rect x="176" y="20" width="54" height="100" rx="7" fill="rgba(230,230,214,0.05)" stroke="#e6e6d6" stroke-opacity="0.55"/>
          <rect x="184" y="32" width="38" height="20" rx="3" stroke="#e6e6d6" stroke-opacity="0.6"/>
          <rect x="184" y="58" width="38" height="20" rx="3" stroke="#e8a33d" stroke-opacity="0.7"/>
          <rect x="184" y="84" width="38" height="18" rx="3" fill="rgba(232,163,61,0.22)"/>
        </svg>
        <span class="mono-tag" style="color:var(--ink-light-muted);">SKILL MATCH · LEADERBOARD · CSR</span>
      </div>`;
  }

  if (id === "hexagonal-festive-box") {
    return `
      <div class="schematic-thumb" aria-hidden="true">
        <span class="mono-tag" style="color:var(--accent-amber);">CAD DIE-LINE · 21 PRISM CELLS</span>
        <svg viewBox="0 0 260 140" fill="none">
          <!-- Outer unfolded walls & angled glue flaps -->
          <polygon points="130,14 182,44 182,100 130,130 78,100 78,44" stroke="#e8a33d" stroke-width="1.8" fill="rgba(75,112,66,0.34)"/>
          <!-- Glue flap ears -->
          <polygon points="182,44 198,52 198,92 182,100" fill="rgba(232,163,61,0.22)" stroke="#e8a33d" stroke-dasharray="3 2"/>
          <polygon points="78,44 62,52 62,92 78,100" fill="rgba(232,163,61,0.22)" stroke="#e8a33d" stroke-dasharray="3 2"/>
          <!-- Inner hexagonal base + 21-cell radial matrix -->
          <polygon points="130,36 164,55 164,89 130,108 96,89 96,55" stroke="#e6e6d6" stroke-dasharray="4 3" stroke-width="1.3"/>
          <line x1="130" y1="36" x2="130" y2="108" stroke="#e6e6d6" stroke-opacity="0.45"/>
          <line x1="96" y1="55" x2="164" y2="89" stroke="#e6e6d6" stroke-opacity="0.45"/>
          <line x1="164" y1="55" x2="96" y2="89" stroke="#e6e6d6" stroke-opacity="0.45"/>
          <circle cx="130" cy="72" r="14" stroke="#e8a33d" stroke-width="1.4" fill="rgba(24,24,22,0.5)"/>
          <text x="130" y="75" text-anchor="middle" fill="#e6e6d6" font-size="8" font-family="monospace">21</text>
        </svg>
        <span class="mono-tag" style="color:var(--ink-light-muted);">AUTODESK FUSION · 3D TELESCOPING LID</span>
      </div>`;
  }

  if (id === "wmnc-configurator") {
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
        <span class="mono-tag" style="color:var(--ink-light-muted);">V0 · FRAMER CONFIGURATOR</span>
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
      <span class="mono-tag" style="color:var(--ink-light-muted);">INTERIOR &amp; ARCHITECTURAL VIZ</span>
    </div>`;
}
