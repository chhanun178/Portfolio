import DOMPurify from 'dompurify';

/**
 * Validates whether a given URL is safe to use in href or src bindings.
 * Protects against XSS via malicious URI schemes like javascript:, data:, vbscript:.
 */
export function isSafeUrl(url) {
  if (!url || typeof url !== 'string') return false;

  const trimmed = url.trim();

  if (
    trimmed.startsWith('#') ||
    trimmed.startsWith('/') ||
    trimmed.startsWith('./') ||
    trimmed.startsWith('../')
  ) {
    return true;
  }

  const lower = trimmed.toLowerCase();
  if (
    lower.startsWith('javascript:') ||
    lower.startsWith('data:') ||
    lower.startsWith('vbscript:') ||
    lower.startsWith('file:')
  ) {
    return false;
  }

  try {
    const parsed = new URL(trimmed, window?.location?.origin || 'https://localhost');
    const allowedProtocols = ['http:', 'https:', 'mailto:', 'tel:'];
    return allowedProtocols.includes(parsed.protocol);
  } catch {
    return false;
  }
}

export function sanitizeUrl(url, fallback = '#') {
  return isSafeUrl(url) ? url.trim() : fallback;
}

export function sanitizeHtml(rawHtml, customConfig = {}) {
  if (!rawHtml || typeof rawHtml !== 'string') return '';

  const defaultConfig = {
    ALLOWED_TAGS: [
      'strong', 'b', 'em', 'i', 'span', 'p', 'br', 'a',
      'svg', 'path', 'rect', 'line', 'polyline', 'circle', 'g'
    ],
    ALLOWED_ATTR: [
      'class', 'id', 'href', 'target', 'rel',
      'xmlns', 'viewBox', 'width', 'height', 'fill', 'stroke',
      'stroke-width', 'stroke-linecap', 'stroke-linejoin',
      'x', 'y', 'x1', 'x2', 'y1', 'y2', 'rx', 'd', 'points'
    ],
    ALLOW_DATA_ATTR: false
  };

  const config = { ...defaultConfig, ...customConfig };
  return DOMPurify.sanitize(rawHtml, config);
}
