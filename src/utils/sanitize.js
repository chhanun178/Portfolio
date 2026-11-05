import DOMPurify from 'dompurify';

/**
 * Sanitizes an untrusted HTML or rich-text string to prevent Cross-Site Scripting (XSS).
 * Strictly strips dangerous tags (<script>, <iframe>, <object>, <embed>) and event handlers (onclick, onerror, etc.).
 *
 * @param {string} dirty - The raw HTML string to sanitize.
 * @param {object} [options] - Additional DOMPurify configuration options.
 * @returns {string} The safe, sanitized HTML string.
 */
export function sanitizeHtml(dirty, options = {}) {
  if (typeof dirty !== 'string') return '';

  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [
      'b', 'i', 'em', 'strong', 'a', 'p', 'span', 'br', 'ul', 'ol', 'li',
      'code', 'pre', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr',
    ],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'class', 'title'],
    ALLOW_DATA_ATTR: false,
    ...options,
  });
}

/**
 * Vue custom directive `v-safe-html`:
 * Safe, drop-in alternative to Vue's native `v-html`.
 * Usage in templates: `<div v-safe-html="untrustedHtmlContent"></div>`
 */
export const safeHtmlDirective = {
  mounted(el, binding) {
    el.innerHTML = sanitizeHtml(binding.value || '');
  },
  updated(el, binding) {
    el.innerHTML = sanitizeHtml(binding.value || '');
  },
};

export default sanitizeHtml;

