/**
 * Global Slow Image Loading Handler
 *
 * Automatically attaches a smooth shimmer skeleton placeholder to every <img>
 * across the entire application while it is loading:
 *   - Day mode (light): bright soft-white shimmer
 *   - Night mode (dark): calm charcoal-gray shimmer
 *
 * Once the image finishes loading, the skeleton clears and the image fades in smoothly.
 */

const DEDICATED_WRAPPER_SELECTOR = [
  '.card-image-area',
  '.mobile-cert-card',
  '.desk-cert-slide',
  '.card-visual-frame',
  '.hero-image-wrapper',
  '.desc-card-img-box',
  '.classic-device-screen',
  '.beneficiary-image-box',
  '.image-box',
  '.popup-img-box',
].join(',');

const boundImages = new WeakSet();

function getSkeletonHost(img) {
  const parent = img.parentElement;
  if (!parent || parent === document.body || parent === document.documentElement) {
    return null;
  }
  if (parent.matches(DEDICATED_WRAPPER_SELECTOR) || parent.children.length === 1) {
    return parent;
  }
  return null;
}

function markLoaded(img) {
  img.classList.remove('is-img-loading', 'is-img-skeleton-self');
  img.classList.add('is-img-loaded');

  const host = getSkeletonHost(img);
  if (host && !host.querySelector('img.is-img-loading')) {
    host.classList.remove('has-img-skeleton');
  }
}

function markLoading(img) {
  // Already loaded from cache
  if (img.complete && img.naturalWidth > 0) {
    markLoaded(img);
    return;
  }

  // Ensure async decoding for smoother scrolling on mobile
  if (!img.getAttribute('decoding')) {
    img.setAttribute('decoding', 'async');
  }

  img.classList.remove('is-img-loaded');
  img.classList.add('is-img-loading');

  const host = getSkeletonHost(img);
  if (host) {
    // Avoid flashing a skeleton over an already-visible image during crossfade transitions
    const hasVisibleSiblingImg = Array.from(host.querySelectorAll('img')).some(
      (other) => other !== img && other.complete && other.naturalWidth > 0,
    );
    if (!hasVisibleSiblingImg) {
      host.classList.add('has-img-skeleton');
    }
  } else {
    img.classList.add('is-img-skeleton-self');
  }
}

function bindImage(img) {
  if (!(img instanceof HTMLImageElement)) return;

  if (!boundImages.has(img)) {
    boundImages.add(img);

    const handleDone = () => {
      if (typeof img.decode === 'function') {
        img.decode().catch(() => {}).finally(() => markLoaded(img));
      } else {
        markLoaded(img);
      }
    };

    img.addEventListener('load', handleDone);
    img.addEventListener('error', () => markLoaded(img));
  }

  markLoading(img);
}

function scanNode(node) {
  if (node instanceof HTMLImageElement) {
    bindImage(node);
    return;
  }
  if (node && typeof node.querySelectorAll === 'function') {
    node.querySelectorAll('img').forEach(bindImage);
  }
}

let observerStarted = false;

export function initGlobalImageLoading() {
  if (typeof window === 'undefined' || typeof document === 'undefined' || observerStarted) {
    return;
  }
  observerStarted = true;

  const start = () => {
    scanNode(document.body);

    if (typeof MutationObserver === 'undefined') return;
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          mutation.addedNodes.forEach(scanNode);
        } else if (
          mutation.type === 'attributes' &&
          mutation.attributeName === 'src' &&
          mutation.target instanceof HTMLImageElement
        ) {
          bindImage(mutation.target);
        }
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src'],
    });
  };

  if (document.body) {
    start();
  } else {
    window.addEventListener('DOMContentLoaded', start, { once: true });
  }
}
