import { ref } from 'vue';

// Reactive state: true for 'gray/white' (default), false for 'gradient'
export const isGrayTheme = ref(true);

/**
 * Always initialize the page in the white/gray background version on entry.
 */
export function initTheme() {
  if (typeof window === 'undefined') return;
  setTheme(true);
}

/**
 * Switch theme between Gradients and Gray/White.
 * @param {boolean} gray - true for Gray/White mode, false for Gradient mode
 */
export function setTheme(gray) {
  isGrayTheme.value = Boolean(gray);
  if (typeof document !== 'undefined') {
    if (isGrayTheme.value) {
      document.documentElement.classList.add('theme-gray');
      if (document.body) {
        document.body.classList.add('theme-gray');
      }
    } else {
      document.documentElement.classList.remove('theme-gray');
      if (document.body) {
        document.body.classList.remove('theme-gray');
      }
    }
  }
}

/**
 * Toggle between Gradients and Gray theme.
 */
export function toggleTheme() {
  setTheme(!isGrayTheme.value);
}

