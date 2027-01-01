import { onMounted, onUnmounted, nextTick } from 'vue';

/**
 * Consistent top-to-bottom scroll reveal across all sections.
 * Elements entering the viewport together are sorted vertically (top -> bottom,
 * then left -> right) and assigned sequential `--reveal-step` indices so every
 * block cascades smoothly in visual reading order.
 */

// Individual elements observed directly
const SINGLE_SELECTORS = [
  '.viewport-section .page-title',
  '.viewport-section .show-all-link',
  '.viewport-section .page-description',
  '.viewport-section .product-tag-wrap',
  '.viewport-section .product-title',
  '.viewport-section .product-description',
  '.viewport-section .product-image-stage',
  '.viewport-section .learn-more-wrap',
  '.viewport-section .marquee-title',
  '.viewport-section .marquee-viewport',
  '.viewport-section .carousel-nav-row',
  '.viewport-section .carousel-nav-buttons',
  '.viewport-section .soft-skills-stage',
  '.viewport-section .soft-skills-controls',
  '.viewport-section .experience-desktop-timeline',
  '.viewport-section .experience-mobile-timeline',
  '.viewport-section .certificates-stage',
  '.viewport-section .desk-cert-caption',
  '.viewport-section .contact-form > .form-input',
  '.viewport-section .contact-form > button',
  '.viewport-section .social-links',
  '.internship-page .product-tag-wrap',
  '.internship-page .product-title',
  '.internship-page .product-description',
  '.internship-page .product-image-stage',
  '.internship-page .section-kicker',
  '.internship-page .section-title',
  '.internship-page .section-subtitle-text',
  '.internship-page .overview-text',
  '.internship-page .scroll-controls-container',
  '.all-projects-page .back-btn',
  '.all-projects-page .page-title',
  '.all-projects-page .page-description',
  '.all-projects-page .grid-cell',
];

// Horizontal track containers whose children cascade left-to-right when the track enters
const GROUP_SELECTORS = [
  '.viewport-section .carousel-track',
  '.viewport-section .tools-grid',
  '.internship-page .grid-two-col',
  '.internship-page .features-scroll-container',
  '.internship-page .cards-scroll-container',
  '.internship-page .beneficiaries-scroll-container',
  '.internship-page .workflow-steps-grid',
  '.internship-page .portfolio-scroll-container',
];

const MAX_GROUP_STAGGER = 5;
const MAX_BATCH_STEPS = 8;
const ROW_TOLERANCE_PX = 8;

export function useScrollReveal() {
  let observer = null;

  const prefersNoReducedMotion = () =>
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  const revealElement = (el, step) => {
    const clampedStep = Math.min(step, MAX_BATCH_STEPS);
    if (el.classList.contains('reveal-group')) {
      Array.from(el.children).forEach((child, index) => {
        const childStep = Math.min(clampedStep + Math.min(index, MAX_GROUP_STAGGER), MAX_BATCH_STEPS);
        child.style.setProperty('--reveal-step', String(childStep));
      });
    } else {
      el.style.setProperty('--reveal-step', String(clampedStep));
    }
    el.classList.add('is-revealed');
  };

  const handleEntries = (entries) => {
    const aboveViewport = [];
    const inViewport = [];

    entries.forEach((entry) => {
      const rect = entry.boundingClientRect;
      // Ignore display:none responsive elements so they don't consume stagger steps or prematurely reveal
      if (rect.width === 0 && rect.height === 0) return;

      if (rect.bottom < 0) {
        aboveViewport.push(entry);
      } else if (entry.isIntersecting || rect.top < window.innerHeight) {
        inViewport.push(entry);
      }
    });

    aboveViewport.forEach((entry) => {
      revealElement(entry.target, 0);
      observer.unobserve(entry.target);
    });

    if (!inViewport.length) return;

    // Sort strictly top-to-bottom, then left-to-right for items on the same row
    inViewport.sort((a, b) => {
      const topDiff = a.boundingClientRect.top - b.boundingClientRect.top;
      if (Math.abs(topDiff) > ROW_TOLERANCE_PX) return topDiff;
      return a.boundingClientRect.left - b.boundingClientRect.left;
    });

    inViewport.forEach((entry, index) => {
      revealElement(entry.target, index);
      observer.unobserve(entry.target);

      // Reveal Soft Skills timing pill right after the stage so it appears before Team Projects
      if (entry.target.classList.contains('soft-skills-stage')) {
        const controls = entry.target.parentElement?.querySelector('.soft-skills-controls');
        if (controls && !controls.classList.contains('is-revealed')) {
          revealElement(controls, index + 1);
          observer.unobserve(controls);
        }
      }

      // Reveal Contact social icons immediately after the Send Message button
      if (entry.target.matches('.contact-form > button')) {
        const socialLinks = entry.target
          .closest('.viewport-section')
          ?.querySelector('.social-links');
        if (socialLinks && !socialLinks.classList.contains('is-revealed')) {
          revealElement(socialLinks, index + 1);
          observer.unobserve(socialLinks);
        }
      }

      // On mobile & tablet, reveal Year 4 Internship buttons at the same time as the content
      if (
        window.innerWidth <= 1024 &&
        (entry.target.classList.contains('product-image-stage') ||
          entry.target.classList.contains('product-description'))
      ) {
        const learnMoreWrap = entry.target
          .closest('.feed-preview-section')
          ?.querySelector('.learn-more-wrap');
        if (learnMoreWrap && !learnMoreWrap.classList.contains('is-revealed')) {
          revealElement(learnMoreWrap, index);
          observer.unobserve(learnMoreWrap);
        }
      }
    });
  };

  const init = async () => {
    await nextTick();
    if (typeof window === 'undefined' || !prefersNoReducedMotion()) return;
    if (!('IntersectionObserver' in window)) return;

    const singleEls = Array.from(document.querySelectorAll(SINGLE_SELECTORS.join(',')));
    const groupEls = Array.from(document.querySelectorAll(GROUP_SELECTORS.join(',')));

    observer = new IntersectionObserver(handleEntries, {
      root: null,
      rootMargin: '0px 0px -24px 0px',
      threshold: 0.01,
    });

    singleEls.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });

    groupEls.forEach((group) => {
      group.classList.add('reveal-group');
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
