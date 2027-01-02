<template>
  <section class="viewport-section certificates-section" aria-label="Certificates">
    <div class="content-wrapper">
      <h1 class="page-title">{{ t.certificates.title }}</h1>
      <p class="page-description">{{ t.certificates.description }}</p>

      <!-- Desktop Scrollable Spotlight Stage (> 1024px) -->
      <div class="certificates-stage">
        <!-- Left Arrow -->
        <button type="button" class="nav-arrow nav-arrow-left" :disabled="!canGoPrev" @click="prevCertificate"
          aria-label="Previous certificate">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <!-- Scrollable Native Snap Viewport (1 Certificate per Scroll) -->
        <div ref="desktopViewportRef" class="certificates-viewport" :class="{ 'is-dragging': isDesktopDragging }"
          @scroll.passive="onDesktopScroll" @mousedown="onDesktopMouseDown" @mousemove="onDesktopMouseMove"
          @mouseleave="onDesktopMouseUp">
          <div ref="desktopTrackRef" class="certificates-track">
            <button v-for="(cert, index) in certificates" :key="cert.title" type="button" class="desk-cert-slide"
              :class="{ 'is-active': index === activeDesktopIndex, 'is-framed': cert.framed }" :style="getSlideStyle(index)"
              :aria-label="index === activeDesktopIndex ? cert.title : `View ${cert.title}`"
              @click="handleDesktopCardClick(index)">
              <img :src="cert.image" :alt="cert.title" class="desk-cert-image" draggable="false" />
            </button>
          </div>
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

      <!-- Active Certificate Description (Desktop) -->
      <div class="desk-cert-caption">
        <Transition name="cert-fade">
          <p :key="activeDesktopIndex" class="cert-desc-text">
            {{ certificates[activeDesktopIndex].description }}
          </p>
        </Transition>
      </div>

      <!-- Mobile & Tablet Carousel (<= 1024px, Matching Team Projects Scrolling Logic) -->
      <div class="mobile-carousel-wrap">
        <div ref="carouselContainerRef" class="carousel-viewport" :class="{ 'is-dragging': isDragging }"
          @mousedown="handleMouseDown" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave"
          @scroll.passive="updateScrollButtons">
          <div ref="carouselTrackRef" class="carousel-track">
            <div v-for="cert in certificates" :key="cert.title + '-mobile'" class="carousel-item">
              <div class="mobile-cert-card" :class="{ 'is-framed': cert.framed }">
                <img :src="cert.image" :alt="cert.title" class="mobile-cert-image" draggable="false" />
              </div>
              <p class="mobile-cert-desc">{{ cert.description }}</p>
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
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { t } from '@/composables/useLanguage';
import { useCardCarousel } from '@/composables/useCardCarousel';
import aseanAheadImg from '@/assets/certificates/asean_ahead.png';
import internshipImg from '@/assets/certificates/internship.JPG';
import maxxwellLeadershipImg from '@/assets/certificates/maxxwell_leadership.JPG';
import javascriptImg from '@/assets/certificates/javascript.jpg';
import vuejsImg from '@/assets/certificates/vuejs.jpg';
import flutterDartImg from '@/assets/certificates/flutter-dart.jpg';
import englishImg from '@/assets/certificates/english.AVIF';

const certificates = [
  {
    title: 'Flutter & Dart The Complete Guide',
    image: flutterDartImg,
    description:
      'Completed this course to learn cross-platform mobile development with Flutter and Dart, covering layouts, state management, and working with device features.',
  },
  {
    title: 'Vue.js Certificate',
    image: vuejsImg,
    description:
      'Followed this course to understand Vue.js fundamentals, component structure, routing, and state management for building web interfaces.',
  },
  {
    title: 'JavaScript Certificate',
    image: javascriptImg,
    description:
      'Learned the basics of responsive web design, semantic HTML, and modern CSS layouts through hands-on practice.',
  },
  {
    title: 'ASEAN Ahead Certificate',
    image: aseanAheadImg,
    description:
      'Participated in the AI Career Readiness Training program to build foundational AI awareness and workplace readiness skills.',
  },
  {
    title: 'Internship Certificate',
    image: internshipImg,
    description:
      'Received after completing my Year 4 internship, where I gained practical experience working on real web and mobile applications.',
  },
  {
    title: 'Maxwell Leadership Certificate',
    image: maxxwellLeadershipImg,
    framed: true,
    description:
      'Attended this leadership program to practice communication, teamwork, and personal responsibility alongside peers.',
  },
  {
    title: 'English for Everyone Level 4 Certificate',
    image: englishImg,
    description:
      'Completed the English for Everyone Level 4 program at Feynman Cambodia to strengthen grammar, reading, and everyday communication skills.',
  },
];

// Desktop scrollable spotlight stage
const desktopViewportRef = ref(null);
const desktopTrackRef = ref(null);
const activeDesktopIndex = ref(0);
const slideDistances = ref(certificates.map((_, i) => i));

const canGoPrev = computed(() => activeDesktopIndex.value > 0);
const canGoNext = computed(() => activeDesktopIndex.value < certificates.length - 1);

let scrollRafId = null;
let isDesktopMouseDown = false;
const isDesktopDragging = ref(false);
let desktopStartX = 0;
let desktopStartScrollLeft = 0;
let desktopDragMoved = false;

function updateDesktopMetrics() {
  const viewport = desktopViewportRef.value;
  const track = desktopTrackRef.value;
  if (!viewport || !track) return;

  const slides = Array.from(track.children);
  if (!slides.length) return;

  const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
  const stepWidth = slides.length > 1
    ? Math.max(1, slides[1].offsetLeft - slides[0].offsetLeft)
    : Math.max(1, slides[0].offsetWidth);

  let closestIdx = 0;
  let minDiff = Infinity;
  const distances = [];

  slides.forEach((slide, idx) => {
    const slideCenter = slide.offsetLeft + slide.offsetWidth / 2;
    const rawDist = Math.abs(slideCenter - viewportCenter) / stepWidth;
    distances.push(rawDist);
    if (rawDist < minDiff) {
      minDiff = rawDist;
      closestIdx = idx;
    }
  });

  slideDistances.value = distances;
  activeDesktopIndex.value = closestIdx;
}

function onDesktopScroll() {
  if (scrollRafId !== null) return;
  scrollRafId = requestAnimationFrame(() => {
    scrollRafId = null;
    updateDesktopMetrics();
  });
}

function getSlideStyle(index) {
  const dist = Math.min(1.5, slideDistances.value[index] ?? Math.abs(index - activeDesktopIndex.value));
  const clamped = Math.min(1, dist);
  const scale = 1 - clamped * 0.42;
  const opacity = 1 - clamped * 0.34;
  const blur = clamped * 1.3;
  const zIndex = dist < 0.45 ? 3 : 2;
  return {
    transform: `scale(${scale.toFixed(4)})`,
    opacity: opacity.toFixed(3),
    filter: `blur(${blur.toFixed(2)}px)`,
    zIndex,
  };
}

function scrollDesktopToIndex(index) {
  const viewport = desktopViewportRef.value;
  const track = desktopTrackRef.value;
  if (!viewport || !track) return;

  const clampedIdx = Math.max(0, Math.min(index, certificates.length - 1));
  const targetSlide = track.children[clampedIdx];
  if (!targetSlide) return;

  const targetLeft = targetSlide.offsetLeft + targetSlide.offsetWidth / 2 - viewport.clientWidth / 2;
  viewport.scrollTo({
    left: Math.max(0, targetLeft),
    behavior: 'smooth',
  });
}

function prevCertificate() {
  if (!canGoPrev.value) return;
  scrollDesktopToIndex(activeDesktopIndex.value - 1);
}

function nextCertificate() {
  if (!canGoNext.value) return;
  scrollDesktopToIndex(activeDesktopIndex.value + 1);
}

function handleDesktopCardClick(index) {
  if (desktopDragMoved) return;
  if (index !== activeDesktopIndex.value) {
    scrollDesktopToIndex(index);
  }
}

function onDesktopMouseDown(e) {
  if (e.button !== 0 || !desktopViewportRef.value) return;
  isDesktopMouseDown = true;
  desktopDragMoved = false;
  desktopStartX = e.pageX - desktopViewportRef.value.offsetLeft;
  desktopStartScrollLeft = desktopViewportRef.value.scrollLeft;
}

function onDesktopMouseMove(e) {
  if (!isDesktopMouseDown || !desktopViewportRef.value) return;
  const x = e.pageX - desktopViewportRef.value.offsetLeft;
  const walk = x - desktopStartX;
  if (Math.abs(walk) > 6) {
    desktopDragMoved = true;
    isDesktopDragging.value = true;
    desktopViewportRef.value.scrollLeft = desktopStartScrollLeft - walk;
  }
}

function onDesktopMouseUp() {
  if (!isDesktopMouseDown) return;
  isDesktopMouseDown = false;
  if (isDesktopDragging.value) {
    isDesktopDragging.value = false;
    scrollDesktopToIndex(activeDesktopIndex.value);
  }
  setTimeout(() => {
    desktopDragMoved = false;
  }, 60);
}

onMounted(() => {
  nextTick(() => {
    updateDesktopMetrics();
  });
  window.addEventListener('mouseup', onDesktopMouseUp);
  window.addEventListener('resize', updateDesktopMetrics, { passive: true });
});

onUnmounted(() => {
  if (scrollRafId !== null) {
    cancelAnimationFrame(scrollRafId);
  }
  window.removeEventListener('mouseup', onDesktopMouseUp);
  window.removeEventListener('resize', updateDesktopMetrics);
});

// Mobile & Tablet Carousel (<= 1024px)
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
  background: linear-gradient(180deg, #d8e8ff 0%, #f3f7ff 100%);
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100svh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 16px 40px;
  box-sizing: border-box;
  overflow-x: clip;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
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
  line-height: calc(1.6 * var(--line-height-scale));
  margin-top: 0;
  margin-bottom: 8px;
  text-align: left;
  max-width: 100%;
}

/* Desktop Scrollable Spotlight Stage (> 1024px) */
.certificates-stage {
  position: relative;
  width: min(calc(100vw - 48px), 1360px);
  align-self: center;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(12px, 2vw, 24px);
  padding: 0;
}

.certificates-viewport {
  position: relative;
  flex: 1;
  min-width: 0;
  overflow-x: auto;
  overflow-y: visible;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
  -webkit-mask-image: linear-gradient(to right,
      transparent 0%,
      rgba(0, 0, 0, 0.4) 3%,
      #000 8%,
      #000 92%,
      rgba(0, 0, 0, 0.4) 97%,
      transparent 100%);
  mask-image: linear-gradient(to right,
      transparent 0%,
      rgba(0, 0, 0, 0.4) 3%,
      #000 8%,
      #000 92%,
      rgba(0, 0, 0, 0.4) 97%,
      transparent 100%);
}

.certificates-viewport::-webkit-scrollbar {
  display: none;
}

.certificates-viewport.is-dragging {
  cursor: grabbing;
  scroll-behavior: auto;
  scroll-snap-type: none;
  user-select: none;
}

.certificates-track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  align-items: flex-start;
  gap: 24px;
  width: max-content;
  min-width: 100%;
  padding: 8px calc(50% - min(270px, 34%)) 44px;
  box-sizing: border-box;
}

.desk-cert-slide {
  position: relative;
  flex: 0 0 auto;
  width: clamp(420px, 49vw, 540px);
  padding: 0;
  margin: 0;
  border: none;
  background: transparent;
  border-radius: 16.5px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
  scroll-snap-align: center;
  scroll-snap-stop: always;
  cursor: pointer;
  transform-origin: center center;
  will-change: transform, opacity, filter;
  user-select: none;
  -webkit-user-drag: none;
}

.desk-cert-slide.is-active {
  cursor: default;
}

.desk-cert-slide.is-framed {
  background: #ffffff;
  aspect-ratio: 3086 / 2183;
  display: flex;
  align-items: center;
  justify-content: center;
}

.desk-cert-image {
  width: 100%;
  height: auto;
  display: block;
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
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

.desk-cert-caption {
  position: relative;
  width: 100%;
  max-width: 620px;
  margin: -18px auto 0;
  text-align: center;
  min-height: 54px;
}

.cert-desc-text {
  margin: 0;
  font-size: 0.98rem;
  line-height: calc(1.55 * var(--line-height-scale));
  color: var(--text-secondary-color);
}

.cert-fade-enter-active,
.cert-fade-leave-active {
  transition:
    opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, filter, transform;
}

.cert-fade-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  pointer-events: none;
}

.cert-fade-enter-from {
  opacity: 0;
  filter: blur(4px);
  transform: translate3d(0, 6px, 0);
}

.cert-fade-leave-to {
  opacity: 0;
  filter: blur(4px);
  transform: translate3d(0, -6px, 0);
}

@media (prefers-reduced-motion: reduce) {
  .cert-fade-enter-active,
  .cert-fade-leave-active {
    transition: none;
  }
}

/* Mobile & Tablet Carousel (<= 1024px, Matching TeamProjectsView.vue) */
.mobile-carousel-wrap {
  display: none;
  width: 100%;
  margin-top: 8px;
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
  align-items: flex-start;
}

.carousel-item {
  flex-shrink: 0;
  width: 440px;
  max-width: 85vw;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
}

.mobile-cert-card {
  position: relative;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03), 0 12px 32px rgba(0, 0, 0, 0.06);
  background: #ffffff;
  aspect-ratio: 1600 / 1190;
  display: flex;
  align-items: center;
  justify-content: center;
}

.mobile-cert-image {
  width: 100%;
  height: auto;
  max-height: 100%;
  object-fit: contain;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.mobile-cert-desc {
  margin: 12px 2px 0;
  font-size: 0.9425rem;
  line-height: calc(1.5 * var(--line-height-scale));
  color: var(--text-secondary-color);
  text-align: left;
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

  .certificates-stage,
  .desk-cert-caption {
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
    padding: 32px 16px 80px;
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
