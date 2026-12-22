const ALLOWED_ELEMENTS = [
  'b', 'i', 'em', 'strong', 'a', 'p', 'span', 'br', 'ul', 'ol', 'li',
  'code', 'pre', 'blockquote', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'hr',
];
const ALLOWED_ATTRIBUTES = ['href', 'target', 'rel', 'class', 'title'];

let domPurifyPromise;

function loadDOMPurify() {
  // Code-split DOMPurify so browsers with native Sanitizer API don't download it
  domPurifyPromise ??= import('dompurify').then((mod) => mod.default ?? mod);
  return domPurifyPromise;
}

/**
 * Safely sanitizes and inserts untrusted HTML into an element using the native
 * Sanitizer API (`Element.prototype.setHTML`) when available, falling back to
 * dynamically imported DOMPurify in browsers without Sanitizer support.
 *
 * @param {Element} el - The target DOM element.
 * @param {string} dirty - The raw HTML string to sanitize and insert.
 */
export async function safeSetHTML(el, dirty) {
  const html = typeof dirty === 'string' ? dirty : '';

  if ('setHTML' in Element.prototype) {
    el.setHTML(html, {
      sanitizer: {
        elements: ALLOWED_ELEMENTS,
        attributes: ALLOWED_ATTRIBUTES,
      },
    });
    return;
  }

  const DOMPurify = await loadDOMPurify();
  el.innerHTML = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: [...ALLOWED_ELEMENTS, '#text'],
    ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
    ALLOW_ARIA_ATTR: false,
    ALLOW_DATA_ATTR: false,
    KEEP_CONTENT: false,
  });
}

/**
 * Sanitizes an untrusted HTML or rich-text string using DOMPurify.
 * Prefer `safeSetHTML(el, dirty)` or `v-safe-html` for direct DOM insertion.
 *
 * @param {string} dirty - The raw HTML string to sanitize.
 * @param {object} [options] - Additional DOMPurify configuration options.
 * @returns {Promise<string>} The safe, sanitized HTML string.
 */
export async function sanitizeHtml(dirty, options = {}) {
  if (typeof dirty !== 'string') return '';

  const DOMPurify = await loadDOMPurify();
  return DOMPurify.sanitize(dirty, {
    ALLOWED_TAGS: [...ALLOWED_ELEMENTS, '#text'],
    ALLOWED_ATTR: ALLOWED_ATTRIBUTES,
    ALLOW_ARIA_ATTR: false,
    ALLOW_DATA_ATTR: false,
    KEEP_CONTENT: false,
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
    safeSetHTML(el, binding.value || '');
  },
  updated(el, binding) {
    if (binding.value !== binding.oldValue) {
      safeSetHTML(el, binding.value || '');
    }
  },
};

export default sanitizeHtml;

