<template>
  <section class="viewport-section certificates-section" aria-label="Certificates">
    <div class="content-wrapper">
      <h1 class="page-title">{{ t.certificates.title }}</h1>
      <p class="page-description">{{ t.certificates.description }}</p>

      <!-- Desktop Spotlight Stage (> 1024px) -->
      <div class="certificates-stage">
        <!-- Left Arrow -->
        <button type="button" class="nav-arrow nav-arrow-left" :disabled="!canGoPrev" @click="prevCertificate"
          aria-label="Previous certificate">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <!-- Certificate Carousel Stage (Linear Start-to-End with Smooth Scale & Slide) -->
        <div class="certificates-viewport">
          <button v-for="(cert, index) in certificates" :key="cert.title" type="button" class="cert-card"
            :class="getCardSlotClass(index)" :aria-hidden="getRelativeOffset(index) !== 0"
            :tabindex="Math.abs(getRelativeOffset(index)) <= 1 ? 0 : -1"
            :aria-label="getRelativeOffset(index) === 0 ? cert.title : `View ${cert.title}`"
            @click="handleCardClick(index)">
            <img :src="cert.image" :alt="cert.title" class="cert-image" draggable="false" />
          </button>
        </div>

        <!-- Right Arrow -->
        <button type="button" class="nav-arrow nav-arrow-right" :disabled="!canGoNext" @click="nextCertificate"
          aria-label="Next certificate">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      <!-- Mobile & Tablet Carousel (<= 1024px, Matching Team Projects Scrolling Logic) -->
      <div class="mobile-carousel-wrap">
        <div ref="carouselContainerRef" class="carousel-viewport" :class="{ 'is-dragging': isDragging }"
          @mousedown="handleMouseDown" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave"
          @scroll.passive="updateScrollButtons">
          <div ref="carouselTrackRef" class="carousel-track">
            <div v-for="cert in certificates" :key="cert.title + '-mobile'" class="carousel-item">
              <div class="mobile-cert-card">
                <img :src="cert.image" :alt="cert.title" class="mobile-cert-image" draggable="false" />
              </div>
            </div>
          </div>
        </div>

        <div class="carousel-nav-buttons">
          <button class="nav-circle-btn" :disabled="!canScrollLeft" @click="prevSlide"
            aria-label="Previous certificate">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
              stroke="currentColor" class="nav-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button class="nav-circle-btn" :disabled="!canScrollRight" @click="nextSlide" aria-label="Next certificate">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
              stroke="currentColor" class="nav-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';
import { t } from '@/composables/useLanguage';
import { useCardCarousel } from '@/composables/useCardCarousel';
import aseanAheadImg from '@/assets/certificates/asean_ahead.png';
import internshipImg from '@/assets/certificates/internship.JPG';
import maxxwellLeadershipImg from '@/assets/certificates/maxxwell_leadership.JPG';

const certificates = [
  { title: 'ASEAN Ahead Certificate', image: aseanAheadImg },
  { title: 'Internship Certificate', image: internshipImg },
  { title: 'Maxwell Leadership Certificate', image: maxxwellLeadershipImg },
];
const currentIndex = ref(0);

const canGoPrev = computed(() => currentIndex.value > 0);
const canGoNext = computed(() => currentIndex.value < certificates.length - 1);

function getRelativeOffset(index) {
  return index - currentIndex.value;
}

function getCardSlotClass(index) {
  const offset = getRelativeOffset(index);
  if (offset === 0) return 'is-center';
  if (offset === -1) return 'is-prev';
  if (offset === 1) return 'is-next';
  if (offset < -1) return 'is-far-left';
  return 'is-far-right';
}

function handleCardClick(index) {
  const offset = getRelativeOffset(index);
  if (offset === -1) {
    prevCertificate();
  } else if (offset === 1) {
    nextCertificate();
  }
}

function nextCertificate() {
  if (!canGoNext.value) return;
  currentIndex.value += 1;
}

function prevCertificate() {
  if (!canGoPrev.value) return;
  currentIndex.value -= 1;
}

const {
  containerRef: carouselContainerRef,
  trackRef: carouselTrackRef,
  canScrollLeft,
  canScrollRight,
  isDragging,
  updateScrollButtons,
  prevSlide,
  nextSlide,
  handleMouseDown,
  handleMouseMove,
  handleMouseLeave,
} = useCardCarousel();
</script>

<style scoped>
.certificates-section {
  background: linear-gradient(180deg, #f8fafc 0%, #fdcde8 100%);
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100svh - var(--navbar-height, 44px));
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: var(--section-padding-top, 32px) 16px 40px;
  box-sizing: border-box;
  overflow-x: clip;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.page-title {
  font-size: 40px;
  font-weight: 600;
  text-align: left;
  color: #000;
  margin-top: 0;
  margin-bottom: 8px;
}

.page-description {
  font-size: 1.05rem;
  color: var(--text-secondary-color);
  line-height: 1.6;
  margin-top: 0;
  margin-bottom: 24px;
  text-align: left;
  max-width: 100%;
}

.certificates-stage {
  position: relative;
  width: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(12px, 2.5vw, 24px);
  padding: clamp(16px, 3vh, 32px) 0;
}

.certificates-viewport {
  position: relative;
  flex: 1;
  min-width: 0;
  height: clamp(260px, 42vw, 440px);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow-x: clip;
  overflow-y: visible;
  padding: 28px 0 44px;
  -webkit-mask-image: linear-gradient(to right,
      transparent 0%,
      rgba(0, 0, 0, 0.35) 5%,
      #000 14%,
      #000 86%,
      rgba(0, 0, 0, 0.35) 95%,
      transparent 100%);
  mask-image: linear-gradient(to right,
      transparent 0%,
      rgba(0, 0, 0, 0.35) 5%,
      #000 14%,
      #000 86%,
      rgba(0, 0, 0, 0.35) 95%,
      transparent 100%);
}

.cert-card {
  position: absolute;
  left: 50%;
  top: 50%;
  width: auto;
  max-width: min(580px, 74%);
  max-height: clamp(240px, 42vw, 430px);
  margin: 0;
  background: transparent;
  border-radius: 16.5px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: none;
  box-sizing: border-box;
  will-change: transform, opacity, filter;
  transition:
    transform 0.9s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.6s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.6s ease;
}

.cert-card.is-center {
  transform: translate3d(-50%, -50%, 0) scale(1);
  opacity: 1;
  filter: blur(0);
  z-index: 3;
  cursor: default;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
}

.cert-card.is-prev {
  transform: translate3d(calc(-50% - clamp(310px, 38vw, 490px)), -50%, 0) scale(0.54);
  opacity: 0.68;
  filter: blur(1.2px);
  z-index: 2;
  cursor: pointer;
}

.cert-card.is-next {
  transform: translate3d(calc(-50% + clamp(310px, 38vw, 490px)), -50%, 0) scale(0.54);
  opacity: 0.68;
  filter: blur(1.2px);
  z-index: 2;
  cursor: pointer;
}

.cert-card.is-prev:hover,
.cert-card.is-next:hover {
  opacity: 0.88;
  filter: blur(0.4px);
}

.cert-card.is-far-left {
  transform: translate3d(calc(-50% - clamp(470px, 54vw, 720px)), -50%, 0) scale(0.4);
  opacity: 0;
  filter: blur(2px);
  z-index: 1;
  pointer-events: none;
}

.cert-card.is-far-right {
  transform: translate3d(calc(-50% + clamp(470px, 54vw, 720px)), -50%, 0) scale(0.4);
  opacity: 0;
  filter: blur(2px);
  z-index: 1;
  pointer-events: none;
}

.cert-image {
  width: auto;
  max-width: 100%;
  max-height: clamp(240px, 42vw, 430px);
  height: auto;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.cert-placeholder {
  width: 100%;
  height: 100%;
  padding: clamp(20px, 4vw, 40px);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: linear-gradient(135deg, #ffffff 0%, #f8fafc 100%);
  gap: 10px;
}

.cert-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: #f1f5f9;
  color: #475569;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.cert-issuer {
  font-size: 0.92rem;
  font-weight: 600;
  color: #475569;
}

.cert-title {
  margin: 0;
  font-size: clamp(1.15rem, 2.2vw, 1.65rem);
  font-weight: 600;
  color: #0f172a;
  line-height: 1.25;
}

.cert-desc {
  margin: 4px 0 0;
  font-size: 0.95rem;
  line-height: 1.5;
  color: var(--text-secondary-color);
  max-width: 44ch;
}

.cert-date {
  margin-top: 4px;
  font-size: 0.85rem;
  font-weight: 500;
  color: #64748b;
}

.nav-arrow {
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
  flex-shrink: 0;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
  user-select: none;
  z-index: 4;
}

.nav-arrow:hover:not(:disabled) {
  background: #ffffff;
  transform: scale(1.08);
}

.nav-arrow:active:not(:disabled) {
  transform: scale(0.95);
}

.nav-arrow:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.nav-arrow:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.nav-arrow svg {
  width: 15px;
  height: 15px;
}

/* Mobile & Tablet Carousel (Matching TeamProjectsView.vue) */
.mobile-carousel-wrap {
  display: none;
  width: 100%;
  margin-top: 16px;
}

.carousel-viewport {
  width: calc(100% + 80px);
  margin: -24px -40px -16px -40px;
  padding: 24px 0 36px 0;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 40px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
}

.carousel-viewport::-webkit-scrollbar {
  display: none;
}

.carousel-viewport.is-dragging {
  cursor: grabbing;
  scroll-behavior: auto;
  scroll-snap-type: none;
  user-select: none;
}

.carousel-track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 1.5rem;
  width: max-content;
  padding: 0 40px;
  align-items: center;
}

.carousel-item {
  flex-shrink: 0;
  width: min(84vw, 820px);
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
}

.mobile-cert-card {
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03), 0 12px 32px rgba(0, 0, 0, 0.06);
  background: transparent;
}

.mobile-cert-image {
  width: 100%;
  height: auto;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.carousel-nav-buttons {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 0;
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
  user-select: none;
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

@media (max-width: 1024px) {
  .certificates-section {
    min-height: calc(100svh - var(--navbar-height, 48px));
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .certificates-stage {
    display: none;
  }

  .mobile-carousel-wrap {
    display: block;
  }

  .carousel-viewport {
    width: calc(100% + var(--page-pad-x, 16px) * 2);
    margin: -24px calc(var(--page-pad-x, 16px) * -1) -16px calc(var(--page-pad-x, 16px) * -1);
    scroll-padding: 0 var(--page-pad-x, 16px);
  }

  .carousel-track {
    padding: 0 var(--page-pad-x, 16px);
  }
}

@media (max-width: 768px) {
  .certificates-section {
    min-height: auto;
    padding: 64px 16px 80px;
  }

  .page-title {
    font-size: 1.75rem;
    margin-bottom: 12px;
  }

  .carousel-viewport {
    width: calc(100% + 32px);
    margin: -24px -16px -16px -16px;
    scroll-padding: 0 16px;
  }

  .carousel-track {
    padding: 0 16px;
    gap: 1rem;
  }
}
</style>
