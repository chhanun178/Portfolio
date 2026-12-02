import { onMounted, onUnmounted, nextTick } from 'vue';

/**
 * Apple-style scroll reveal: text and cards softly fade in while sliding up
 * as they enter the viewport. Elements reset once they leave through the
 * bottom of the screen, so the effect replays every time you scroll down
 * to them again (without flickering when scrolling back up).
 */

// Single elements that fade in on their own
const SINGLE_SELECTORS = [
  '.viewport-section .page-title',
  '.viewport-section .page-description',
  '.viewport-section .marquee-title',
  '.viewport-section .marquee-viewport',
  '.viewport-section .carousel-nav-row',
  '.viewport-section .carousel-nav-buttons',
  '.viewport-section .contact-form',
];

// Containers whose direct children (cards) fade in one after another
const GROUP_SELECTORS = [
  '.viewport-section .carousel-track',
  '.viewport-section .creative-grid',
  '.viewport-section .tools-grid',
];

const STAGGER_MS = 120;
const MAX_STAGGER_STEPS = 5;

export function useScrollReveal() {
  let observer = null;

  const reducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handleEntries = (entries) => {
    entries.forEach((entry) => {
      const el = entry.target;
      if (entry.isIntersecting) {
        el.classList.add('is-revealed');
      } else if (entry.boundingClientRect.top > window.innerHeight + 100) {
        // Well below the screen: reset invisibly so it animates again next time
        el.classList.remove('is-revealed');
      }
    });
  };

  const init = async () => {
    await nextTick();
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;
    if (reducedMotion()) return;

    observer = new IntersectionObserver(handleEntries, {
      root: null,
      rootMargin: '0px 0px -6% 0px',
      threshold: [0, 0.08],
    });

    document.querySelectorAll(SINGLE_SELECTORS.join(',')).forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    document.querySelectorAll(GROUP_SELECTORS.join(',')).forEach((group) => {
      group.classList.add('reveal-group');
      Array.from(group.children).forEach((child, index) => {
        const step = Math.min(index, MAX_STAGGER_STEPS);
        child.style.setProperty('--reveal-delay', `${step * STAGGER_MS}ms`);
      });
      observer.observe(group);
    });
  };

  onMounted(init);

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  });
}
