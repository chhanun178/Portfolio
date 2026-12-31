/**
 * Global Minimalist Geometric Pattern Background
 *
 * Set `ENABLE_MINIMALIST_PATTERN` to:
 *   - `true`  -> Display the continuous minimalist geometric pattern across all views
 *   - `false` -> Use the default portfolio backgrounds
 */
export const ENABLE_MINIMALIST_PATTERN = true;

const PATTERN_STYLE_ID = 'minimalist-pattern-bg-style';
const PATTERN_CONTAINER_ID = 'minimalist-pattern-bg';

/**
 * Single continuous 1400x10000 SVG composition shared across desktop, tablet,
 * and mobile. On desktop it renders once at full scale; on tablet and mobile
 * it scales down to fit the viewport width (shrinking naturally for tablet and
 * shrinking further for mobile) and tiles with alternating vertical mirrors so
 * every boundary connects with zero seams.
 */
function buildPatternSvg(index, extraClass = '') {
  const s = `-${index}`;
  const classes = ['minimalist-pattern-svg', extraClass].filter(Boolean).join(' ');
  const preserveAspectRatio = index === 0 ? 'xMidYMin slice' : 'xMidYMin meet';

  return `
  <svg
    class="${classes}"
    viewBox="0 0 1400 10000"
    preserveAspectRatio="${preserveAspectRatio}"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <pattern id="mp-vlines-sage${s}" width="14" height="20" patternUnits="userSpaceOnUse">
        <line x1="7" y1="0" x2="7" y2="20" stroke="#b6bcb4" stroke-width="1.4" />
      </pattern>
      <pattern id="mp-vlines-light${s}" width="10" height="20" patternUnits="userSpaceOnUse">
        <line x1="5" y1="0" x2="5" y2="20" stroke="#f8f9f7" stroke-width="1.6" stroke-opacity="0.72" />
      </pattern>
      <pattern id="mp-hlines-taupe${s}" width="20" height="14" patternUnits="userSpaceOnUse">
        <line x1="0" y1="7" x2="20" y2="7" stroke="#b8b6ad" stroke-width="1.3" />
      </pattern>
      <pattern id="mp-diag-sage${s}" width="18" height="18" patternUnits="userSpaceOnUse">
        <path d="M-4,4 L4,-4 M0,18 L18,0 M14,22 L22,14" stroke="#b6c4bc" stroke-width="1.3" />
      </pattern>
      <pattern id="mp-dots-sage${s}" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="11" cy="11" r="2.2" fill="#b4c4bc" />
      </pattern>
      <pattern id="mp-dots-ochre${s}" width="24" height="24" patternUnits="userSpaceOnUse">
        <circle cx="12" cy="12" r="2.2" fill="#d9b77c" />
      </pattern>
    </defs>

    <!-- Band 1 (0 - 1000): Reference-inspired Bauhaus opening + diamond & fan accents -->
    <g fill="#c4d3cb">
      <rect x="0" y="0" width="290" height="42" />
      <rect x="0" y="64" width="290" height="58" />
      <rect x="0" y="144" width="290" height="58" />
      <rect x="0" y="224" width="290" height="58" />
      <rect x="0" y="304" width="290" height="58" />
      <rect x="0" y="384" width="290" height="58" />
      <rect x="0" y="464" width="290" height="58" />
    </g>
    <rect x="350" y="0" width="370" height="295" fill="url(#mp-vlines-sage${s})" />
    <circle cx="1290" cy="145" r="420" fill="none" stroke="#f9e2dc" stroke-width="148" />
    <circle cx="1290" cy="145" r="245" fill="#bfd0c7" />
    <rect x="1040" y="0" width="360" height="620" fill="url(#mp-vlines-light${s})" />
    <circle cx="975" cy="495" r="92" fill="#c3d3cb" />
    <!-- Quarter-circle fan -->
    <path d="M 380 560 L 380 410 A 150 150 0 0 1 530 560 Z" fill="#fae4df" />
    <!-- 4-point star accent -->
    <path d="M 1185 710 Q 1185 755 1230 755 Q 1185 755 1185 800 Q 1185 755 1140 755 Q 1185 755 1185 710 Z" fill="#ebc07d" />
    <rect x="665" y="655" width="184" height="210" fill="#c6d5cd" />
    <circle cx="757" cy="960" r="210" fill="#ebc07d" />

    <!-- Band 2 (1000 - 2000): Soft blush ring, right triangle, semicircle & wave -->
    <circle cx="70" cy="1130" r="320" fill="none" stroke="#bebcb3" stroke-width="72" />
    <circle cx="70" cy="1130" r="230" fill="#fae4df" />
    <g fill="#c4c2b8">
      <rect x="1256" y="1020" width="144" height="30" />
      <rect x="1256" y="1062" width="144" height="30" />
      <rect x="1256" y="1104" width="144" height="30" />
      <rect x="1256" y="1146" width="144" height="30" />
      <rect x="1256" y="1188" width="144" height="30" />
      <rect x="1256" y="1230" width="144" height="30" />
    </g>
    <!-- Right triangle -->
    <polygon points="880,1180 1070,1180 1070,1360" fill="#d5e1da" />
    <rect x="440" y="1380" width="340" height="190" fill="url(#mp-hlines-taupe${s})" />
    <rect x="1010" y="1460" width="290" height="110" rx="55" fill="#c4d3cb" />
    <rect x="1090" y="1600" width="210" height="84" rx="42" fill="#f1d29e" />
    <!-- Semicircle -->
    <path d="M 520 1760 A 135 135 0 0 1 790 1760 Z" fill="#f9e2dc" />
    <!-- Sinuous wave -->
    <path d="M 880 1835 Q 935 1790 990 1835 T 1100 1835 T 1210 1835" fill="none" stroke="#bebcb3" stroke-width="10" stroke-linecap="round" />
    <circle cx="240" cy="1760" r="130" fill="#cfd9e0" />
    <circle cx="340" cy="1860" r="64" fill="#ebc07d" />

    <!-- Band 3 (2000 - 3000): Tall sage arch, hexagon, tombstone arch & plus -->
    <rect x="1080" y="2020" width="220" height="440" rx="110" fill="#bfd0c7" />
    <rect x="970" y="2120" width="170" height="320" fill="url(#mp-vlines-sage${s})" />
    <!-- Bauhaus flat-bottom arch -->
    <path d="M 540 2320 L 540 2185 A 95 95 0 0 1 730 2185 L 730 2320 Z" fill="#cfd9e0" />
    <circle cx="210" cy="2320" r="240" fill="none" stroke="#f9e2dc" stroke-width="96" />
    <circle cx="210" cy="2320" r="110" fill="#ebc07d" />
    <rect x="520" y="2460" width="250" height="210" fill="url(#mp-dots-sage${s})" />
    <!-- Soft hexagon -->
    <polygon points="880,2640 970,2692 970,2796 880,2848 790,2796 790,2692" fill="none" stroke="#c4d3cb" stroke-width="18" />
    <!-- Geometric plus -->
    <path d="M 275 2740 H 315 V 2785 H 360 V 2825 H 315 V 2870 H 275 V 2825 H 230 V 2785 H 275 Z" fill="#d9d7cf" />
    <circle cx="1220" cy="2790" r="155" fill="#fae4df" />
    <circle cx="1065" cy="2880" r="72" fill="#bebcb3" />

    <!-- Band 4 (3000 - 4000): Stone rings, diamonds, quarter-fan & diagonal triangle -->
    <g fill="#c4c2b8">
      <rect x="1110" y="3110" width="290" height="38" />
      <rect x="1110" y="3170" width="290" height="38" />
      <rect x="1110" y="3230" width="290" height="38" />
      <rect x="1110" y="3290" width="290" height="38" />
      <rect x="1110" y="3350" width="290" height="38" />
    </g>
    <!-- Diamond pair -->
    <polygon points="780,3100 875,3210 780,3320 685,3210" fill="#f1d29e" />
    <polygon points="865,3165 935,3245 865,3325 795,3245" fill="none" stroke="#bebcb3" stroke-width="10" />
    <circle cx="330" cy="3360" r="230" fill="none" stroke="#bebcb3" stroke-width="64" />
    <circle cx="465" cy="3470" r="128" fill="#cfd9e0" />
    <rect x="850" y="3580" width="320" height="120" rx="60" fill="#f9e2dc" />
    <!-- Diagonal-hatched triangle -->
    <polygon points="1090,3760 1310,3760 1200,3950" fill="url(#mp-diag-sage${s})" />
    <rect x="140" y="3720" width="300" height="190" fill="url(#mp-hlines-taupe${s})" />
    <!-- Quarter-circle fan -->
    <path d="M 520 3950 L 520 3780 A 170 170 0 0 1 690 3950 Z" fill="#c4d3cb" />
    <circle cx="720" cy="3890" r="108" fill="#c4d3cb" />

    <!-- Band 5 (4000 - 5000): Vertical bar cadence, triangles, semicircle & wave -->
    <g fill="#c4d3cb">
      <rect x="0" y="4110" width="44" height="270" />
      <rect x="64" y="4110" width="44" height="270" />
      <rect x="128" y="4110" width="44" height="270" />
      <rect x="192" y="4110" width="44" height="270" />
      <rect x="256" y="4110" width="44" height="270" />
    </g>
    <!-- Outlined + solid equilateral triangle pair -->
    <polygon points="560,4140 675,4340 445,4340" fill="none" stroke="#cfd9e0" stroke-width="22" />
    <polygon points="625,4210 700,4340 550,4340" fill="#fae4df" />
    <circle cx="1110" cy="4340" r="275" fill="none" stroke="#ebc07d" stroke-width="88" />
    <circle cx="1110" cy="4340" r="150" fill="#d5e1da" />
    <rect x="960" y="4180" width="260" height="260" fill="url(#mp-dots-ochre${s})" />
    <rect x="240" y="4620" width="280" height="135" rx="67" fill="#fae4df" />
    <!-- Inverted semicircle -->
    <path d="M 860 4690 A 130 130 0 0 0 1120 4690 Z" fill="#cfd9e0" />
    <!-- Sinuous wave -->
    <path d="M 140 4895 Q 200 4845 260 4895 T 380 4895 T 500 4895" fill="none" stroke="#c4d3cb" stroke-width="11" stroke-linecap="round" />
    <circle cx="620" cy="4760" r="84" fill="#bebcb3" />

    <!-- Band 6 (5000 - 6000): Asymmetrical blocks, hexagon, arch & 4-point star -->
    <rect x="80" y="5110" width="310" height="260" fill="url(#mp-vlines-sage${s})" />
    <!-- Solid hexagon -->
    <polygon points="620,5120 715,5175 715,5285 620,5340 525,5285 525,5175" fill="#f9e2dc" />
    <rect x="180" y="5410" width="260" height="96" rx="48" fill="#ebc07d" />
    <circle cx="1180" cy="5270" r="190" fill="#c3d3cb" />
    <circle cx="1010" cy="5470" r="155" fill="none" stroke="#f9e2dc" stroke-width="76" />
    <!-- Bauhaus arch -->
    <path d="M 650 5730 L 650 5580 A 105 105 0 0 1 860 5580 L 860 5730 Z" fill="#d5e1da" />
    <!-- 4-point star -->
    <path d="M 220 5680 Q 220 5740 280 5740 Q 220 5740 220 5800 Q 220 5740 160 5740 Q 220 5740 220 5680 Z" fill="#bebcb3" />
    <rect x="1150" y="5560" width="180" height="180" fill="#d9d7cf" />
    <circle cx="480" cy="5820" r="145" fill="#cfd9e0" />

    <!-- Band 7 (6000 - 7000): Airy framing for Experience + fan, diamond & wave -->
    <rect x="60" y="6120" width="200" height="360" rx="100" fill="#fae4df" />
    <circle cx="290" cy="6420" r="68" fill="#c4d3cb" />
    <!-- Diamond -->
    <polygon points="640,6130 725,6225 640,6320 555,6225" fill="#cfd9e0" />
    <rect x="980" y="6160" width="340" height="210" fill="url(#mp-hlines-taupe${s})" />
    <!-- Quarter-circle fan -->
    <path d="M 110 6690 L 110 6530 A 160 160 0 0 1 270 6690 Z" fill="#ebc07d" />
    <!-- Sinuous wave -->
    <path d="M 560 6650 Q 620 6605 680 6650 T 800 6650 T 920 6650" fill="none" stroke="#f9e2dc" stroke-width="14" stroke-linecap="round" />
    <circle cx="1220" cy="6620" r="185" fill="#bebcb3" />
    <circle cx="1095" cy="6740" r="98" fill="#f1d29e" />
    <rect x="340" y="6760" width="260" height="160" fill="url(#mp-dots-sage${s})" />

    <!-- Band 8 (7000 - 8000): Concentric rings, vertical capsule, triangle, hexagon & plus -->
    <circle cx="220" cy="7260" r="265" fill="none" stroke="#c4d3cb" stroke-width="78" />
    <circle cx="220" cy="7260" r="140" fill="#cfd9e0" />
    <!-- Right triangle -->
    <polygon points="620,7150 810,7340 620,7340" fill="#fae4df" />
    <rect x="1080" y="7180" width="160" height="350" rx="80" fill="#ebc07d" />
    <rect x="930" y="7320" width="210" height="280" fill="url(#mp-vlines-sage${s})" />
    <g fill="#c4c2b8">
      <rect x="0" y="7660" width="260" height="36" />
      <rect x="0" y="7718" width="260" height="36" />
      <rect x="0" y="7776" width="260" height="36" />
      <rect x="0" y="7834" width="260" height="36" />
      <rect x="0" y="7892" width="260" height="36" />
    </g>
    <!-- Soft hexagon -->
    <polygon points="1180,7680 1270,7732 1270,7836 1180,7888 1090,7836 1090,7732" fill="#d5e1da" />
    <!-- Geometric plus -->
    <path d="M 480 7700 H 516 V 7740 H 556 V 7776 H 516 V 7816 H 480 V 7776 H 440 V 7740 H 480 Z" fill="#ebc07d" />
    <circle cx="720" cy="7850" r="118" fill="#fae4df" />

    <!-- Band 9 (8000 - 9000): Creative pastel composition + semicircle, star & diagonal block -->
    <circle cx="1200" cy="8250" r="215" fill="#f9e2dc" />
    <circle cx="1010" cy="8420" r="145" fill="none" stroke="#bebcb3" stroke-width="58" />
    <!-- Semicircle -->
    <path d="M 550 8310 A 130 130 0 0 1 810 8310 Z" fill="#cfd9e0" />
    <rect x="90" y="8280" width="290" height="230" rx="48" fill="#c6d5cd" />
    <rect x="270" y="8440" width="240" height="200" fill="url(#mp-dots-ochre${s})" />
    <!-- Diagonal-hatched block -->
    <rect x="600" y="8520" width="220" height="170" fill="url(#mp-diag-sage${s})" />
    <!-- 4-point star -->
    <path d="M 210 8750 Q 210 8810 270 8810 Q 210 8810 210 8870 Q 210 8810 150 8810 Q 210 8810 210 8750 Z" fill="#f1d29e" />
    <circle cx="880" cy="8790" r="150" fill="#ebc07d" />
    <rect x="1140" y="8760" width="260" height="170" fill="url(#mp-hlines-taupe${s})" />

    <!-- Band 10 (9000 - 10000): Calm closing composition + arch, diamond & triangle -->
    <g fill="#c4d3cb">
      <rect x="0" y="9140" width="280" height="44" />
      <rect x="0" y="9206" width="280" height="44" />
      <rect x="0" y="9272" width="280" height="44" />
      <rect x="0" y="9338" width="280" height="44" />
      <rect x="0" y="9404" width="280" height="44" />
    </g>
    <rect x="360" y="9160" width="300" height="220" fill="url(#mp-vlines-sage${s})" />
    <!-- Bauhaus arch -->
    <path d="M 760 9460 L 760 9335 A 85 85 0 0 1 930 9335 L 930 9460 Z" fill="#cfd9e0" />
    <circle cx="1180" cy="9420" r="250" fill="none" stroke="#f9e2dc" stroke-width="110" />
    <circle cx="1180" cy="9420" r="130" fill="#bfd0c7" />
    <!-- Diamond accent -->
    <polygon points="210,9610 285,9695 210,9780 135,9695" fill="#ebc07d" />
    <circle cx="490" cy="9660" r="145" fill="#fae4df" />
    <circle cx="660" cy="9720" r="92" fill="#d9d7cf" />
    <!-- Soft closing triangle -->
    <polygon points="1030,9820 1190,9820 1110,9685" fill="#d5e1da" />
  </svg>
`;
}

const PATTERN_SVG = [
  buildPatternSvg(0, 'minimalist-pattern-svg--primary'),
  buildPatternSvg(1, 'minimalist-pattern-svg--repeat minimalist-pattern-svg--flip'),
  buildPatternSvg(2, 'minimalist-pattern-svg--repeat'),
  buildPatternSvg(3, 'minimalist-pattern-svg--repeat minimalist-pattern-svg--flip'),
  buildPatternSvg(4, 'minimalist-pattern-svg--repeat'),
  buildPatternSvg(5, 'minimalist-pattern-svg--repeat minimalist-pattern-svg--flip'),
].join('');

const PATTERN_CSS = `
  html.has-minimalist-pattern {
    --section-bg-gray: #f8f9f7;
    background-color: #f8f9f7 !important;
  }

  html.has-minimalist-pattern body {
    position: relative;
    background-color: #f8f9f7 !important;
  }

  html.has-minimalist-pattern #app {
    position: relative;
    z-index: 1;
  }

  html.has-minimalist-pattern .main-content,
  html.has-minimalist-pattern .hero-container,
  html.has-minimalist-pattern .viewport-section,
  html.has-minimalist-pattern .all-projects-page,
  html.has-minimalist-pattern .internship-page,
  html.has-minimalist-pattern .tech-template-container,
  html.has-minimalist-pattern .main-body {
    background: transparent !important;
    background-color: transparent !important;
  }

  html.has-minimalist-pattern .hero-container::before,
  html.has-minimalist-pattern .viewport-section::before,
  html.has-minimalist-pattern section::before {
    background: transparent !important;
    opacity: 0 !important;
  }

  #${PATTERN_CONTAINER_ID} {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
  }

  #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg {
    width: 100%;
    height: 100%;
    display: block;
    opacity: 0.62;
  }

  #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--repeat {
    display: none;
  }

  #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--flip {
    transform: scaleY(-1);
  }

  /* Dark mode adaptation: deep neutral canvas with soft low-opacity geometric accents */
  html.has-minimalist-pattern.theme-dark {
    --section-bg-gray: #0c0e11;
    background-color: #0c0e11 !important;
  }

  html.has-minimalist-pattern.theme-dark body {
    background-color: #0c0e11 !important;
  }

  html.has-minimalist-pattern.theme-dark #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg {
    opacity: 0.22;
  }

  /* Tablet (<= 1024px): exact same shapes & patterns, shrunk proportionally to viewport width */
  @media (max-width: 1024px) {
    #${PATTERN_CONTAINER_ID} {
      display: flex;
      flex-direction: column;
    }

    #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--primary,
    #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--repeat {
      display: block;
      width: 100%;
      height: auto;
      flex-shrink: 0;
      opacity: 0.45;
    }

    #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--repeat {
      margin-top: -1px;
    }

    html.has-minimalist-pattern.theme-dark #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--primary,
    html.has-minimalist-pattern.theme-dark #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--repeat {
      opacity: 0.16;
    }
  }

  /* Mobile (<= 768px): exact same shapes & patterns, shrunk further down for phone screens */
  @media (max-width: 768px) {
    #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--primary,
    #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--repeat {
      opacity: 0.38;
    }

    html.has-minimalist-pattern.theme-dark #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--primary,
    html.has-minimalist-pattern.theme-dark #${PATTERN_CONTAINER_ID} .minimalist-pattern-svg--repeat {
      opacity: 0.14;
    }
  }
`;

function mountPatternLayer() {
  if (document.getElementById(PATTERN_CONTAINER_ID)) return;
  const container = document.createElement('div');
  container.id = PATTERN_CONTAINER_ID;
  container.setAttribute('aria-hidden', 'true');
  container.innerHTML = PATTERN_SVG;
  document.body.prepend(container);
}

function unmountPatternLayer() {
  const existing = document.getElementById(PATTERN_CONTAINER_ID);
  if (existing) existing.remove();
}

export function applyMinimalistPatternBackground(enabled = ENABLE_MINIMALIST_PATTERN) {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  root.classList.toggle('has-minimalist-pattern', Boolean(enabled));

  let styleEl = document.getElementById(PATTERN_STYLE_ID);
  if (enabled) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = PATTERN_STYLE_ID;
      styleEl.textContent = PATTERN_CSS;
      document.head.appendChild(styleEl);
    }
    if (document.body) {
      mountPatternLayer();
    } else {
      window.addEventListener('DOMContentLoaded', mountPatternLayer, { once: true });
    }
  } else {
    if (styleEl) styleEl.remove();
    unmountPatternLayer();
  }

  const isDark = root.classList.contains('theme-dark');
  const metaColor = enabled
    ? isDark
      ? '#0c0e11'
      : '#f8f9f7'
    : isDark
      ? '#000000'
      : '#f5f5f7';
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', metaColor);
}
