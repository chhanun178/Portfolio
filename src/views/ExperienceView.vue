<template>
  <section class="viewport-section experience-section">
    <div class="section-content">
      <h1 class="page-title">{{ t.experience.title }}</h1>
      <p class="page-description">
        {{ t.experience.description }}
      </p>

      <!-- Desktop & Tablet View: Alternating Horizontal Timeline (3 visible at a time) -->
      <div class="experience-desktop-wrapper">
        <div ref="timelineViewport" class="experience-timeline-viewport" aria-label="Experience timeline"
          @scroll="updateScrollButtons">
          <div class="experience-desktop-timeline" :style="{ '--item-count': experiences.length }">
            <div class="timeline-track-line" aria-hidden="true"></div>

            <template v-for="(item, index) in experiences" :key="item.id">
              <div class="timeline-slot" :class="index % 2 === 0 ? 'is-top' : 'is-bottom'"
                :style="{ gridColumn: index + 1 }">
                <ExperienceTimelineItem :item="item" />
              </div>

              <div class="timeline-dot-cell" :style="{ gridColumn: index + 1 }" aria-hidden="true">
                <span class="timeline-dot"></span>
              </div>
            </template>
          </div>
        </div>

        <div v-if="experiences.length > 3" class="carousel-nav-buttons">
          <button type="button" class="nav-circle-btn" :disabled="!canScrollLeft" aria-label="Previous experience"
            @click="scrollTimeline(-1)">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
              stroke="currentColor" class="nav-icon" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button type="button" class="nav-circle-btn" :disabled="!canScrollRight" aria-label="Next experience"
            @click="scrollTimeline(1)">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
              stroke="currentColor" class="nav-icon" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile View: Vertical Timeline -->
      <div class="experience-mobile-timeline" aria-label="Experience timeline">
        <div class="mobile-timeline-line" aria-hidden="true"></div>

        <div v-for="item in experiences" :key="`mobile-${item.id}`" class="mobile-timeline-row">
          <span class="mobile-timeline-dot" aria-hidden="true"></span>
          <div class="mobile-timeline-card">
            <ExperienceTimelineItem :item="item" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { EXPERIENCES } from '@/data/experience/experiences';
import ExperienceTimelineItem from '@/components/experience/ExperienceTimelineItem.vue';
import { t } from '@/composables/useLanguage';

const experiences = EXPERIENCES;
const timelineViewport = ref(null);
const canScrollLeft = ref(false);
const canScrollRight = ref(experiences.length > 3);

const updateScrollButtons = () => {
  const el = timelineViewport.value;
  if (!el) return;
  const maxScroll = el.scrollWidth - el.clientWidth;
  canScrollLeft.value = el.scrollLeft > 4;
  canScrollRight.value = maxScroll > 4 && el.scrollLeft < maxScroll - 4;
};

const scrollTimeline = (direction) => {
  const el = timelineViewport.value;
  if (!el) return;
  const track = el.querySelector('.experience-desktop-timeline');
  const firstSlot = el.querySelector('.timeline-slot');
  if (!track || !firstSlot) return;

  const gap = parseFloat(getComputedStyle(track).columnGap) || 24;
  const step = firstSlot.getBoundingClientRect().width + gap;
  el.scrollBy({
    left: direction * step,
    behavior: 'smooth',
  });
};

onMounted(() => {
  updateScrollButtons();
  window.addEventListener('resize', updateScrollButtons, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener('resize', updateScrollButtons);
});
</script>

<style scoped>
.viewport-section {
  min-height: 100vh;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: var(--section-padding-top, 32px) 16px 60px;
  box-sizing: border-box;
  position: relative;
  overflow-x: clip;
  background: var(--section-bg-gray);
}

.viewport-section::before {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 85% 65% at 50% 45%,
      rgba(224, 242, 254, 0.55) 0%,
      rgba(245, 250, 255, 0.25) 60%,
      transparent 100%);
  pointer-events: none;
  z-index: 0;
}

.section-content {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  position: relative;
  z-index: 1;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.025em;
  color: #1d1d1f;
  margin: 0;
  padding-bottom: 8px;
  text-align: left;
}

.page-description {
  font-size: var(--section-desc-size, 1.05rem);
  color: var(--text-secondary-color);
  line-height: calc(1.6 * var(--line-height-scale));
  margin: 0;
  padding-bottom: 1.25rem;
  text-align: left;
  max-width: 100%;
}

/* Desktop & Tablet Alternating Horizontal Timeline (3 visible slots) */
.experience-desktop-wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
}

.experience-timeline-viewport {
  width: 100%;
  overflow-x: auto;
  scroll-snap-type: x proximity;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.experience-timeline-viewport::-webkit-scrollbar {
  display: none;
}

.experience-desktop-timeline {
  --timeline-gap: 24px;
  display: grid;
  grid-template-columns: repeat(var(--item-count, 4), calc((100% - 2 * var(--timeline-gap)) / 3));
  grid-template-rows: auto 24px auto;
  column-gap: var(--timeline-gap);
  align-items: center;
  position: relative;
  width: 100%;
  padding: 12px 0;
}

.timeline-track-line {
  grid-column: 1 / -1;
  grid-row: 2;
  justify-self: stretch;
  height: 3px;
  border-radius: 999px;
  background: #1d1d1f;
  z-index: 1;
}

.timeline-dot-cell {
  grid-row: 2;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding-inline-start: 28px;
  z-index: 2;
}

.timeline-dot {
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: #1d1d1f;
  box-shadow: 0 0 0 4px var(--section-bg-gray, #f5f5f7);
  flex-shrink: 0;
}

.timeline-slot {
  scroll-snap-align: start;
}

.timeline-slot.is-top {
  grid-row: 1;
  align-self: end;
  padding-bottom: 24px;
}

.timeline-slot.is-bottom {
  grid-row: 3;
  align-self: start;
  padding-top: 24px;
}

.carousel-nav-buttons {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 10px;
  margin-top: 18px;
}

.nav-circle-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
}

.nav-circle-btn:hover:not(:disabled) {
  background: #ffffff;
  transform: scale(1.08);
}

.nav-circle-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.nav-circle-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.nav-icon {
  width: 15px;
  height: 15px;
}

/* Mobile Vertical Timeline (hidden on desktop/tablet) */
.experience-mobile-timeline {
  display: none;
}

/* Dark Mode */
:global(html.theme-dark) .timeline-track-line,
:global(html.theme-dark) .timeline-dot,
:global(html.theme-dark) .mobile-timeline-line,
:global(html.theme-dark) .mobile-timeline-dot {
  background: #f5f5f7;
}

:global(html.theme-dark) .timeline-dot,
:global(html.theme-dark) .mobile-timeline-dot {
  box-shadow: 0 0 0 4px #000000;
}

@media (max-width: 1024px) {
  .viewport-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .page-title {
    font-size: 1.875rem;
  }

  .experience-desktop-timeline {
    --timeline-gap: 16px;
  }

  .timeline-dot-cell {
    padding-inline-start: 18px;
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: 32px 16px 64px;
  }

  .page-title {
    font-size: 1.875rem;
  }

  .page-description {
    padding-bottom: 1.75rem;
  }

  .experience-desktop-wrapper {
    display: none;
  }

  .experience-mobile-timeline {
    display: flex;
    flex-direction: column;
    gap: 28px;
    position: relative;
    padding-inline-start: 28px;
  }

  .mobile-timeline-line {
    position: absolute;
    inset-block: 8px;
    inset-inline-start: 6px;
    width: 2.5px;
    border-radius: 999px;
    background: #1d1d1f;
  }

  .mobile-timeline-row {
    position: relative;
    display: flex;
    align-items: flex-start;
  }

  .mobile-timeline-dot {
    position: absolute;
    inset-inline-start: -28px;
    top: 1.5px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: #1d1d1f;
    box-shadow: 0 0 0 4px var(--section-bg-gray, #f5f5f7);
    z-index: 2;
  }

  .mobile-timeline-card {
    width: 100%;
  }
}

/* Tablet Portrait Mode: increase vertical spacing between experience blocks */
@media (min-width: 601px) and (max-width: 768px) and (orientation: portrait) {
  .page-description {
    padding-bottom: 2.5rem;
  }

  .experience-mobile-timeline {
    gap: 56px;
  }
}

@media (min-width: 769px) and (max-width: 1024px) and (orientation: portrait) {
  .page-description {
    padding-bottom: 3rem;
  }

  .timeline-slot.is-top {
    padding-bottom: 44px;
  }

  .timeline-slot.is-bottom {
    padding-top: 44px;
  }
}
</style>
