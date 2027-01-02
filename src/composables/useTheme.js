import { ref } from 'vue';

// Reactive state: true for 'gray/white' (default), false for 'gradient'
export const isGrayTheme = ref(true);

// Reactive state: true between 6:00 PM (18:00) and 6:00 AM (05:59)
export const isDarkMode = ref(false);

let autoDarkIntervalId = null;
let visibilityListenerAttached = false;

export function isNightTime(date = new Date()) {
  const hour = date.getHours();
  return hour >= 18 || hour < 6;
}

function syncThemeColorMeta() {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const isDark = root.classList.contains('theme-dark');
  const isCold = root.classList.contains('has-cold-bg');
  const isPattern = root.classList.contains('has-minimalist-pattern');

  let color = '#f5f5f7';
  if (isPattern) {
    color = isDark ? '#0c0e11' : '#f8f9f7';
  } else if (isCold) {
    color = isDark ? '#17212b' : '#e9f1fa';
  } else if (isDark) {
    color = '#000000';
  }

  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', color);
}

function applyThemeClasses() {
  if (typeof document === 'undefined') return;
  const shouldApplyDark = isDarkMode.value && isGrayTheme.value;
  document.documentElement.classList.toggle('theme-dark', shouldApplyDark);
  document.documentElement.classList.toggle('theme-gray', isGrayTheme.value);
  if (document.body) {
    document.body.classList.toggle('theme-dark', shouldApplyDark);
    document.body.classList.toggle('theme-gray', isGrayTheme.value);
  }
  syncThemeColorMeta();
}

export function setDarkMode(dark) {
  isDarkMode.value = Boolean(dark);
  applyThemeClasses();
}

export function toggleDarkMode() {
  const nextDark = !isDarkMode.value;
  if (nextDark && !isGrayTheme.value) {
    isGrayTheme.value = true;
  }
  setDarkMode(nextDark);
}

export function syncAutoDarkMode() {
  setDarkMode(isNightTime());
}

/**
 * Always initialize the page in the white/gray bgoackground version on entry,
 * and apply automatic dark mode from 6:00 PM to 6:00 AM.
 */
export function initTheme() {
  if (typeof window === 'undefined') return;
  setTheme(true);
  syncAutoDarkMode();

  if (autoDarkIntervalId === null) {
    autoDarkIntervalId = window.setInterval(syncAutoDarkMode, 60_000);
  }

  if (!visibilityListenerAttached && typeof document !== 'undefined') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') {
        syncAutoDarkMode();
      }
    });
    visibilityListenerAttached = true;
  }
}

/**
 * Switch theme between Gradients and Gray/White.
 * @param {boolean} gray - true for Gray/White mode, false for Gradient mode
 */
export function setTheme(gray) {
  isGrayTheme.value = Boolean(gray);
  applyThemeClasses();
}

/**
 * Toggle between Gradients and Gray theme.
 */
export function toggleTheme() {
  setTheme(!isGrayTheme.value);
}

