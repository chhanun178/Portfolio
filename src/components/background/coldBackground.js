/**
 * Global Cold & Snowfall Background Configuration
 *
 * Set `ENABLE_COLD_BACKGROUND` to:
 *   - `true`  -> Apply the cold background & falling snow/snowflakes across the entire application
 *   - `false` -> Use the default portfolio backgrounds
 */
export const ENABLE_COLD_BACKGROUND = true;

const COLD_BG_STYLE_ID = 'cold-background-style';
const COLD_SNOW_CONTAINER_ID = 'cold-snow-overlay';

const SNOWFLAKE_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <line x1="12" y1="2" x2="12" y2="22" />
    <line x1="3.34" y1="7" x2="20.66" y2="17" />
    <line x1="20.66" y1="7" x2="3.34" y2="17" />
    <polyline points="9.5 4.5 12 7 14.5 4.5" />
    <polyline points="9.5 19.5 12 17 14.5 19.5" />
    <polyline points="4.5 10.5 7.5 9.5 6.5 6.5" />
    <polyline points="19.5 13.5 16.5 14.5 17.5 17.5" />
    <polyline points="17.5 6.5 16.5 9.5 19.5 10.5" />
    <polyline points="6.5 17.5 7.5 14.5 4.5 13.5" />
  </svg>
`;

const SNOW_PARTICLES = [
  { type: 'dot', left: 3, size: 5, opacity: 0.72, duration: 13, delay: -2, drift: 18 },
  { type: 'flake', left: 7, size: 16, opacity: 0.55, duration: 17, delay: -7, drift: -22 },
  { type: 'dot', left: 10, size: 4, opacity: 0.45, duration: 11, delay: -5, drift: 14 },
  { type: 'flake', left: 13, size: 13, opacity: 0.35, duration: 19, delay: -12, drift: 20 },
  { type: 'dot', left: 16, size: 6, opacity: 0.75, duration: 14, delay: -9, drift: -15 },
  { type: 'flake', left: 19, size: 15, opacity: 0.62, duration: 16, delay: -3, drift: 16 },
  { type: 'dot', left: 22, size: 4, opacity: 0.5, duration: 12, delay: -8, drift: -12 },
  { type: 'flake', left: 25, size: 18, opacity: 0.68, duration: 18, delay: -14, drift: 22 },
  { type: 'dot', left: 28, size: 7, opacity: 0.8, duration: 14, delay: -4, drift: -16 },
  { type: 'flake', left: 32, size: 14, opacity: 0.42, duration: 20, delay: -11, drift: 19 },
  { type: 'dot', left: 35, size: 5, opacity: 0.58, duration: 11, delay: -1, drift: -14 },
  { type: 'flake', left: 38, size: 18, opacity: 0.65, duration: 16, delay: -9, drift: 24 },
  { type: 'dot', left: 41, size: 4, opacity: 0.48, duration: 13, delay: -6, drift: 15 },
  { type: 'flake', left: 44, size: 15, opacity: 0.5, duration: 21, delay: -4, drift: -20 },
  { type: 'dot', left: 47, size: 6, opacity: 0.72, duration: 12, delay: -10, drift: 12 },
  { type: 'flake', left: 50, size: 14, opacity: 0.4, duration: 20, delay: -14, drift: 16 },
  { type: 'dot', left: 53, size: 5, opacity: 0.64, duration: 15, delay: -3, drift: -18 },
  { type: 'flake', left: 56, size: 17, opacity: 0.6, duration: 17, delay: -8, drift: 20 },
  { type: 'dot', left: 59, size: 4, opacity: 0.65, duration: 10, delay: -6, drift: -18 },
  { type: 'flake', left: 62, size: 17, opacity: 0.72, duration: 15, delay: -3, drift: 22 },
  { type: 'dot', left: 65, size: 6, opacity: 0.52, duration: 13, delay: -12, drift: -14 },
  { type: 'flake', left: 68, size: 13, opacity: 0.36, duration: 19, delay: -5, drift: 17 },
  { type: 'dot', left: 71, size: 6, opacity: 0.7, duration: 11, delay: -9, drift: 14 },
  { type: 'flake', left: 74, size: 15, opacity: 0.45, duration: 18, delay: -11, drift: 18 },
  { type: 'dot', left: 77, size: 5, opacity: 0.58, duration: 14, delay: -2, drift: -16 },
  { type: 'flake', left: 80, size: 16, opacity: 0.66, duration: 16, delay: -7, drift: 21 },
  { type: 'dot', left: 83, size: 7, opacity: 0.78, duration: 12, delay: -5, drift: -20 },
  { type: 'flake', left: 86, size: 19, opacity: 0.75, duration: 16, delay: -13, drift: 15 },
  { type: 'dot', left: 89, size: 4, opacity: 0.54, duration: 11, delay: -8, drift: -12 },
  { type: 'flake', left: 92, size: 13, opacity: 0.38, duration: 19, delay: -15, drift: -16 },
  { type: 'dot', left: 94, size: 5, opacity: 0.62, duration: 13, delay: -4, drift: 14 },
  { type: 'flake', left: 97, size: 15, opacity: 0.52, duration: 17, delay: -6, drift: -14 },
  { type: 'dot', left: 6, size: 4, opacity: 0.42, duration: 15, delay: -11, drift: -11 },
  { type: 'dot', left: 14, size: 5, opacity: 0.6, duration: 12, delay: -1, drift: 16 },
  { type: 'flake', left: 21, size: 12, opacity: 0.44, duration: 18, delay: -13, drift: -19 },
  { type: 'dot', left: 29, size: 4, opacity: 0.55, duration: 11, delay: -7, drift: 13 },
  { type: 'flake', left: 36, size: 14, opacity: 0.48, duration: 20, delay: -2, drift: -17 },
  { type: 'dot', left: 45, size: 7, opacity: 0.74, duration: 14, delay: -12, drift: 18 },
  { type: 'flake', left: 54, size: 13, opacity: 0.34, duration: 19, delay: -9, drift: -15 },
  { type: 'dot', left: 63, size: 5, opacity: 0.66, duration: 12, delay: -4, drift: 15 },
  { type: 'flake', left: 72, size: 16, opacity: 0.58, duration: 16, delay: -14, drift: -21 },
  { type: 'dot', left: 81, size: 4, opacity: 0.46, duration: 10, delay: -3, drift: 12 },
  { type: 'flake', left: 88, size: 15, opacity: 0.62, duration: 18, delay: -10, drift: 19 },
  { type: 'dot', left: 96, size: 6, opacity: 0.68, duration: 13, delay: -6, drift: -14 },
];

const COLD_BG_CSS = `
  html.has-cold-bg {
    --section-bg-gray: #e9f1fa;
  }

  html.has-cold-bg,
  html.has-cold-bg body,
  html.has-cold-bg .main-content,
  html.has-cold-bg .hero-container,
  html.has-cold-bg .viewport-section,
  html.has-cold-bg .all-projects-page,
  html.has-cold-bg .internship-page,
  html.has-cold-bg .main-body {
    background: linear-gradient(180deg, #e7f0fb 0%, #eef5fc 50%, #e4eef9 100%) !important;
    background-attachment: fixed !important;
  }

  html.has-cold-bg .hero-container::before,
  html.has-cold-bg .viewport-section::before,
  html.has-cold-bg section::before {
    background: transparent !important;
    opacity: 0 !important;
  }

  html.has-cold-bg.theme-dark {
    --section-bg-gray: #17212b;
  }

  html.has-cold-bg.theme-dark,
  html.has-cold-bg.theme-dark body,
  html.has-cold-bg.theme-dark .main-content,
  html.has-cold-bg.theme-dark .hero-container,
  html.has-cold-bg.theme-dark .viewport-section,
  html.has-cold-bg.theme-dark .all-projects-page,
  html.has-cold-bg.theme-dark .internship-page,
  html.has-cold-bg.theme-dark .main-body {
    background: linear-gradient(180deg, #151e27 0%, #19232e 50%, #131c25 100%) !important;
    background-attachment: fixed !important;
  }

  #${COLD_SNOW_CONTAINER_ID} {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 40;
    overflow: hidden;
  }

  .cold-snow-track {
    position: relative;
    width: 100%;
    height: 200vh;
    transform: translate3d(0, var(--snow-scroll-y, 0px), 0);
    will-change: transform;
  }

  .cold-snow-layer {
    position: absolute;
    left: 0;
    right: 0;
    height: 100vh;
    overflow: hidden;
  }

  .cold-snow-layer.is-primary {
    top: 0;
  }

  .cold-snow-layer.is-clone {
    top: 100vh;
  }

  .cold-snow-particle {
    position: absolute;
    top: -32px;
    left: var(--snow-left, 50%);
    opacity: var(--snow-opacity, 0.6);
    color: rgba(110, 155, 215, 0.72);
    will-change: transform;
    animation: cold-snow-fall var(--snow-duration, 14s) linear infinite;
    animation-delay: var(--snow-delay, 0s);
  }

  #${COLD_SNOW_CONTAINER_ID}.is-scrolling .cold-snow-particle {
    animation-play-state: paused !important;
  }

  html.theme-dark .cold-snow-particle {
    color: rgba(255, 255, 255, 0.92);
  }

  .cold-snow-particle.is-dot {
    width: var(--snow-size, 6px);
    height: var(--snow-size, 6px);
    border-radius: 50%;
    background: currentColor;
  }

  .cold-snow-particle.is-flake {
    width: var(--snow-size, 16px);
    height: var(--snow-size, 16px);
  }

  .cold-snow-particle.is-flake svg {
    width: 100%;
    height: 100%;
    display: block;
  }

  @keyframes cold-snow-fall {
    0% {
      transform: translate3d(0, -40px, 0) rotate(0deg);
    }
    50% {
      transform: translate3d(var(--snow-drift, 16px), 52vh, 0) rotate(140deg);
    }
    100% {
      transform: translate3d(0, 108vh, 0) rotate(280deg);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .cold-snow-particle {
      animation: none;
      top: calc(var(--snow-left, 50%) * 0.85);
    }
  }
`;

function createSnowLayer(className) {
  const layer = document.createElement('div');
  layer.className = `cold-snow-layer ${className}`;

  SNOW_PARTICLES.forEach((p) => {
    const el = document.createElement('span');
    el.className = `cold-snow-particle ${p.type === 'flake' ? 'is-flake' : 'is-dot'}`;
    el.style.setProperty('--snow-left', `${p.left}%`);
    el.style.setProperty('--snow-size', `${p.size}px`);
    el.style.setProperty('--snow-opacity', String(p.opacity));
    el.style.setProperty('--snow-duration', `${p.duration}s`);
    el.style.setProperty('--snow-delay', `${p.delay}s`);
    el.style.setProperty('--snow-drift', `${p.drift}px`);

    if (p.type === 'flake') {
      el.innerHTML = SNOWFLAKE_SVG;
    }
    layer.appendChild(el);
  });

  return layer;
}

let scrollStopTimer = null;
let scrollListenerAttached = false;

function handleSnowScroll() {
  const container = document.getElementById(COLD_SNOW_CONTAINER_ID);
  if (!container) return;

  const vh = window.innerHeight || 1;
  const offset = -((window.scrollY || window.pageYOffset || 0) % vh);
  container.style.setProperty('--snow-scroll-y', `${offset}px`);
  container.classList.add('is-scrolling');

  clearTimeout(scrollStopTimer);
  scrollStopTimer = setTimeout(() => {
    container.classList.remove('is-scrolling');
  }, 150);
}

function mountSnowOverlay() {
  if (document.getElementById(COLD_SNOW_CONTAINER_ID)) return;

  const container = document.createElement('div');
  container.id = COLD_SNOW_CONTAINER_ID;
  container.setAttribute('aria-hidden', 'true');

  const track = document.createElement('div');
  track.className = 'cold-snow-track';
  track.appendChild(createSnowLayer('is-primary'));
  track.appendChild(createSnowLayer('is-clone'));
  container.appendChild(track);

  document.body.appendChild(container);

  if (!scrollListenerAttached) {
    window.addEventListener('scroll', handleSnowScroll, { passive: true });
    scrollListenerAttached = true;
  }
}

function unmountSnowOverlay() {
  const existing = document.getElementById(COLD_SNOW_CONTAINER_ID);
  if (existing) existing.remove();
  if (scrollListenerAttached) {
    window.removeEventListener('scroll', handleSnowScroll);
    scrollListenerAttached = false;
  }
  clearTimeout(scrollStopTimer);
}

export function applyColdBackground(enabled = ENABLE_COLD_BACKGROUND) {
  if (typeof document === 'undefined') return;

  const root = document.documentElement;
  root.classList.toggle('has-cold-bg', Boolean(enabled));

  let styleEl = document.getElementById(COLD_BG_STYLE_ID);
  if (enabled) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = COLD_BG_STYLE_ID;
      styleEl.textContent = COLD_BG_CSS;
      document.head.appendChild(styleEl);
    }
    if (document.body) {
      mountSnowOverlay();
    } else {
      window.addEventListener('DOMContentLoaded', mountSnowOverlay, { once: true });
    }
  } else {
    if (styleEl) styleEl.remove();
    unmountSnowOverlay();
  }
}
