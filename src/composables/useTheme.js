import { ref } from 'vue';

const THEME_STORAGE_KEY = 'portfolio_theme_mode';

// Reactive state: false for 'gradient' (default), true for 'gray'
export const isGrayTheme = ref(false);

/**
 * Initialize theme from localStorage or fallback to default 'gradient'.
 */
export function initTheme() {
  if (typeof window === 'undefined') return;
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  if (saved === 'gray') {
    setTheme(true);
  } else {
    setTheme(false);
  }
}

/**
 * Switch theme between Gradients and Gray.
 * @param {boolean} gray - true for Gray mode, false for Gradient mode
 */
export function setTheme(gray) {
  isGrayTheme.value = Boolean(gray);
  if (typeof document !== 'undefined') {
    if (isGrayTheme.value) {
      document.documentElement.classList.add('theme-gray');
      if (document.body) {
        document.body.classList.add('theme-gray');
      }
      localStorage.setItem(THEME_STORAGE_KEY, 'gray');
    } else {
      document.documentElement.classList.remove('theme-gray');
      if (document.body) {
        document.body.classList.remove('theme-gray');
      }
      localStorage.setItem(THEME_STORAGE_KEY, 'gradient');
    }
  }
}

/**
 * Toggle between Gradients and Gray theme.
 */
export function toggleTheme() {
  setTheme(!isGrayTheme.value);
}

