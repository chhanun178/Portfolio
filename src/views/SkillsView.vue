<template>
  <section id="skills" class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Technical Skills</h1>
      <p class="page-description">
        The actual tech stack I use to build robust apps, clean APIs, and code your senior engineers will enjoy
        reviewing.
      </p>

      <!-- Section 1: Top Feature Carousel Cards (Apple Style) -->
      <div class="carousel-container">
        <div ref="carouselRef" class="carousel-viewport" @mousedown="handleMouseDown" @mousemove="handleMouseMove"
          @mouseup="handleMouseUp" @mouseleave="handleMouseLeave" @touchstart="handleTouchStart"
          @touchmove="handleTouchMove" @touchend="handleTouchEnd" @scroll="onCarouselScroll">
          <div ref="carouselTrackRef" class="carousel-track">
            <div v-for="card in skillCards" :key="card.id" class="showcase-card">
              <!-- Card Visual Preview Area -->
              <div class="card-visual-frame" :style="{ background: card.bgGradient || '#ffffff' }">
                <img v-if="card.image" :src="card.image" :alt="card.title" class="skill-card-image" />
                <component v-else-if="card.visual" :is="card.visual" />
              </div>

              <!-- Card Caption Matching Apple Reference Image -->
              <div class="card-caption">
                <span class="caption-title">{{ card.title }}</span>
                <span class="caption-desc">{{ card.description }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Carousel Navigation Controls -->
        <div class="carousel-nav-row">
          <button class="nav-circle-btn" :disabled="isAtStart" @click="scrollPrev" aria-label="Previous skill card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
              stroke="currentColor" class="nav-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button class="nav-circle-btn" :disabled="isAtEnd" @click="scrollNext" aria-label="Next skill card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
              stroke="currentColor" class="nav-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Section 2: Seamless Infinite Marquee of All Programming Languages & Frameworks -->
      <div class="marquee-section">
        <div class="marquee-header">
          <span class="marquee-title">Core Languages & Frameworks</span>
        </div>

        <div class="marquee-viewport">
          <div class="marquee-track">
            <!-- Group 1 -->
            <div class="marquee-group">
              <div v-for="tech in techStack" :key="tech.name" class="tech-pill">
                <img :src="tech.logo" :alt="tech.name" class="tech-logo" />
                <div class="tech-text">
                  <span class="tech-name">{{ tech.name }}</span>
                  <span class="tech-role">{{ tech.role }}</span>
                </div>
              </div>
            </div>

            <!-- Group 2 (Duplicate for Seamless Infinite Loop) -->
            <div class="marquee-group" aria-hidden="true">
              <div v-for="tech in techStack" :key="tech.name + '-dup1'" class="tech-pill">
                <img :src="tech.logo" :alt="tech.name" class="tech-logo" />
                <div class="tech-text">
                  <span class="tech-name">{{ tech.name }}</span>
                  <span class="tech-role">{{ tech.role }}</span>
                </div>
              </div>
            </div>

            <!-- Group 3 (Duplicate for Wide Screens) -->
            <div class="marquee-group" aria-hidden="true">
              <div v-for="tech in techStack" :key="tech.name + '-dup2'" class="tech-pill">
                <img :src="tech.logo" :alt="tech.name" class="tech-logo" />
                <div class="tech-text">
                  <span class="tech-name">{{ tech.name }}</span>
                  <span class="tech-role">{{ tech.role }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

import dashboardImg from '@/assets/skills/dashboard.png';
import mobileImg from '@/assets/skills/mobile.png';
import uxUiDesignImg from '@/assets/skills/ux_ui_design.png';
import databaseImg from '@/assets/skills/database.png';
import apiTestingImg from '@/assets/skills/api_testing.png';

import javascriptLogo from '@/assets/images/javascript.PNG';
import typescriptLogo from '@/assets/images/typescript.PNG';
import vuejsLogo from '@/assets/images/vuejs.PNG';
import nodejsLogo from '@/assets/images/nodejs.PNG';
import nestjsLogo from '@/assets/images/nestjs.PNG';
import flutterLogo from '@/assets/images/flutter.PNG';
import dartLogo from '@/assets/images/dart.PNG';
import htmlLogo from '@/assets/images/html.PNG';
import cssLogo from '@/assets/images/css.PNG';
import figmaLogo from '@/assets/images/figma.PNG';

// 5 Specified Skill Fields as Apple-style Showcase Cards
const skillCards = ref([
  {
    id: 'web',
    title: 'Full-Stack Web Applications.',
    description: 'Developing web applications using Vue.js, Node.js, and TypeScript, connecting interactive user interfaces with organized backend logic and state management.',
    bgGradient: '#ffffff',
    image: dashboardImg,
  },
  {
    id: 'mobile',
    title: 'Full-Stack Mobile Applications.',
    description: 'Building cross-platform mobile applications for iOS and Android with Flutter and Dart, focusing on smooth navigation, responsive layouts, and local data storage.',
    bgGradient: '#ffffff',
    image: mobileImg,
  },
  {
    id: 'design',
    title: 'UI/UX Design & Implementation.',
    description: 'Designing user interfaces and prototypes in Figma, then translating wireframes and reusable components into responsive web and mobile layouts.',
    bgGradient: '#ffffff',
    image: uxUiDesignImg,
  },
  {
    id: 'database',
    title: 'Database Design & Management.',
    description: 'Structuring and managing application data using relational and NoSQL databases like PostgreSQL and MongoDB to keep records organized and easy to query.',
    bgGradient: '#ffffff',
    image: databaseImg,
  },
  {
    id: 'api',
    title: 'API Development & Integration.',
    description: 'Creating and connecting RESTful APIs with NestJS and Node.js to handle client-server communication, data validation, and user authentication.',
    bgGradient: '#ffffff',
    image: apiTestingImg,
  },
]);

// All Programming Languages and Frameworks (All Same Size)
const techStack = ref([
  { name: 'JavaScript', role: 'Language', logo: javascriptLogo },
  { name: 'TypeScript', role: 'Language', logo: typescriptLogo },
  { name: 'Vue.js', role: 'Frontend', logo: vuejsLogo },
  { name: 'Node.js', role: 'Runtime', logo: nodejsLogo },
  { name: 'NestJS', role: 'Backend', logo: nestjsLogo },
  { name: 'Flutter', role: 'Mobile', logo: flutterLogo },
  { name: 'Dart', role: 'Language', logo: dartLogo },
  { name: 'HTML5', role: 'Markup', logo: htmlLogo },
  { name: 'CSS3', role: 'Styling', logo: cssLogo },
  { name: 'Figma', role: 'UI/UX Design', logo: figmaLogo },
]);

// Carousel State & Methods
const carouselRef = ref(null);
const carouselTrackRef = ref(null);
const isAtStart = ref(true);
const isAtEnd = ref(false);

const getCards = () => {
  if (!carouselTrackRef.value) return [];
  return Array.from(carouselTrackRef.value.children);
};

const getCardOffset = (index) => {
  const cards = getCards();
  if (!cards.length) return 0;
  const clamped = Math.max(0, Math.min(index, cards.length - 1));
  return cards[clamped].offsetLeft - cards[0].offsetLeft;
};

const getCurrentCardIndex = (scrollPos) => {
  const cards = getCards();
  if (!cards.length) return 0;
  const baseOffset = cards[0].offsetLeft;
  let closestIndex = 0;
  let minDiff = Infinity;
  cards.forEach((card, idx) => {
    const offset = card.offsetLeft - baseOffset;
    const diff = Math.abs(scrollPos - offset);
    if (diff < minDiff) {
      minDiff = diff;
      closestIndex = idx;
    }
  });
  return closestIndex;
};

const scrollToCard = (index) => {
  const container = carouselRef.value;
  const cards = getCards();
  if (!container || !cards.length) return;
  const targetIndex = Math.max(0, Math.min(index, cards.length - 1));
  const targetLeft = getCardOffset(targetIndex);
  container.style.scrollBehavior = 'smooth';
  container.scrollTo({
    left: targetLeft,
    behavior: 'smooth',
  });
};

const updateScrollState = () => {
  if (!carouselRef.value) return;
  const { scrollLeft, scrollWidth, clientWidth } = carouselRef.value;
  isAtStart.value = scrollLeft <= 10;
  isAtEnd.value = scrollLeft + clientWidth >= scrollWidth - 15;
};

const onCarouselScroll = () => {
  updateScrollState();
};

const scrollPrev = () => {
  if (!carouselRef.value) return;
  const currentIndex = getCurrentCardIndex(carouselRef.value.scrollLeft);
  scrollToCard(currentIndex - 1);
};

const scrollNext = () => {
  if (!carouselRef.value) return;
  const currentIndex = getCurrentCardIndex(carouselRef.value.scrollLeft);
  scrollToCard(currentIndex + 1);
};

// Drag / Swipe to Scroll Handlers (One scroll = One card only)
let isDown = false;
let startX = 0;
let lastWalk = 0;
let scrollStartLeft = 0;
let dragStartIndex = 0;
let hasDragged = false;

const handleMouseDown = (e) => {
  if (!carouselRef.value) return;
  isDown = true;
  hasDragged = false;
  lastWalk = 0;
  startX = e.pageX - carouselRef.value.offsetLeft;
  scrollStartLeft = carouselRef.value.scrollLeft;
  dragStartIndex = getCurrentCardIndex(scrollStartLeft);
  carouselRef.value.style.scrollBehavior = 'auto';
};

const handleMouseMove = (e) => {
  if (!isDown || !carouselRef.value) return;
  e.preventDefault();
  const x = e.pageX - carouselRef.value.offsetLeft;
  const walk = x - startX;
  lastWalk = walk;
  if (Math.abs(walk) > 5) {
    hasDragged = true;
  }
  const minScroll = getCardOffset(dragStartIndex - 1);
  const maxScroll = getCardOffset(dragStartIndex + 1);
  const nextScroll = Math.max(minScroll, Math.min(maxScroll, scrollStartLeft - walk));
  carouselRef.value.scrollLeft = nextScroll;
};

const finishMouseDrag = () => {
  if (!isDown || !carouselRef.value) return;
  isDown = false;
  if (lastWalk < -35) {
    scrollToCard(dragStartIndex + 1);
  } else if (lastWalk > 35) {
    scrollToCard(dragStartIndex - 1);
  } else {
    scrollToCard(dragStartIndex);
  }
  updateScrollState();
};

const handleMouseUp = () => {
  finishMouseDrag();
};

const handleMouseLeave = () => {
  finishMouseDrag();
};

// Touch Handlers for Mobile Devices (One swipe = One card only)
let touchStartX = 0;
let touchStartY = 0;
let touchScrollLeft = 0;
let touchStartIndex = 0;
let lastTouchDiffX = 0;
let isHorizontalTouch = false;

const handleTouchStart = (e) => {
  if (!carouselRef.value) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchScrollLeft = carouselRef.value.scrollLeft;
  touchStartIndex = getCurrentCardIndex(touchScrollLeft);
  lastTouchDiffX = 0;
  isHorizontalTouch = false;
  carouselRef.value.style.scrollBehavior = 'auto';
};

const handleTouchMove = (e) => {
  if (!carouselRef.value) return;
  const touchCurrentX = e.touches[0].clientX;
  const touchCurrentY = e.touches[0].clientY;
  const diffX = touchStartX - touchCurrentX;
  const diffY = touchStartY - touchCurrentY;

  if (!isHorizontalTouch && Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 6) {
    isHorizontalTouch = true;
  }

  if (isHorizontalTouch) {
    if (e.cancelable) {
      e.preventDefault();
    }
    lastTouchDiffX = diffX;
    const minScroll = getCardOffset(touchStartIndex - 1);
    const maxScroll = getCardOffset(touchStartIndex + 1);
    const nextScroll = Math.max(minScroll, Math.min(maxScroll, touchScrollLeft + diffX));
    carouselRef.value.scrollLeft = nextScroll;
  }
};

const handleTouchEnd = () => {
  if (!carouselRef.value) return;
  if (isHorizontalTouch) {
    if (lastTouchDiffX > 35) {
      scrollToCard(touchStartIndex + 1);
    } else if (lastTouchDiffX < -35) {
      scrollToCard(touchStartIndex - 1);
    } else {
      scrollToCard(touchStartIndex);
    }
  } else {
    carouselRef.value.style.scrollBehavior = 'smooth';
  }
  isHorizontalTouch = false;
  lastTouchDiffX = 0;
  updateScrollState();
};

onMounted(() => {
  updateScrollState();
});
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 16px 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #e4cbff 0%, #FAF5FF 100%);
  overflow-x: clip;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 600;
  color: #000;
  margin-bottom: 0;
  padding-bottom: 8px;
  text-align: left;
  margin-top: 0;
}

.page-description {
  font-size: 1.05rem;
  color: #4b5563;
  line-height: 1.6;
  margin-top: 0;
  margin-bottom: 0;
  padding-bottom: 1.5rem;
  text-align: left;
  max-width: 100%;
}

/* =========================================================
   Section 1: Apple-style Showcase Carousel Cards
   ========================================================= */
.carousel-container {
  width: 100%;
  position: relative;
}

.carousel-viewport {
  width: calc(100% + 40px);
  margin: 0 -20px;
  padding: 10px 20px 2px 20px;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 20px;
  cursor: grab;
  scrollbar-width: none;
  -ms-overflow-style: none;
  box-sizing: border-box;
}

.carousel-viewport::-webkit-scrollbar {
  display: none;
}

.carousel-viewport:active {
  cursor: grabbing;
}

.carousel-track {
  display: flex;
  gap: 24px;
  width: max-content;
  box-sizing: border-box;
}

/* Individual Feature Card */
.showcase-card {
  width: 440px;
  max-width: 85vw;
  flex-shrink: 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
}

/* Visual Card Preview Container */
.card-visual-frame {
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 16.5px;
  overflow: hidden;
  position: relative;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.35);
}

.skill-card-image {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background-color: #ffffff;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

/* Apple-style Caption Area */
.card-caption {
  margin-top: 14px;
  line-height: 1.5;
  font-size: 0.95rem;
}

.caption-title {
  font-weight: 600;
  color: #111827;
  margin-right: 4px;
}

.caption-desc {
  font-weight: 400;
  color: #4b5563;
}

/* Carousel Navigation Row */
.carousel-nav-row {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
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

/* =========================================================
   Section 2: Moving Marquee of Languages & Frameworks
   ========================================================= */
.marquee-section {
  margin-top: 2rem;
  width: 100%;
}

.marquee-header {
  margin-bottom: 0;
  padding-bottom: 12px;
}

.marquee-title {
  font-size: 0.82rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #6b7280;
}

.marquee-viewport {
  width: 100%;
  overflow: hidden;
  position: relative;
  padding: 4px 0 10px 0;
  mask-image: linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%);
  -webkit-mask-image: linear-gradient(to right, transparent 0%, black 5%, black 95%, transparent 100%);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 50s linear infinite;
  will-change: transform;
}

.marquee-group {
  display: flex;
  align-items: center;
  gap: 16px;
  padding-right: 16px;
}

/* Continuous smooth right-to-left animation */
@keyframes marquee-scroll {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-33.333333%);
  }
}

/* Uniform Size Tech Pill / Card */
.tech-pill {
  width: 184px;
  height: 66px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
  box-sizing: border-box;
  user-select: none;
}

.tech-logo {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: contain;
  flex-shrink: 0;
}

.tech-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.tech-name {
  font-size: 0.92rem;
  font-weight: 600;
  color: #111827;
  line-height: 1.2;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tech-role {
  font-size: 0.72rem;
  color: #6b7280;
  font-weight: 500;
  line-height: 1.2;
}

@media (max-width: 1024px) {
  .viewport-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .carousel-viewport {
    width: calc(100% + var(--page-pad-x, 16px) * 2);
    margin: 0 calc(var(--page-pad-x, 16px) * -1);
    padding: 10px var(--page-pad-x, 16px) 2px var(--page-pad-x, 16px);
    scroll-padding: 0 var(--page-pad-x, 16px);
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: var(--section-padding-top, 24px) 16px 44px;
  }

  .carousel-viewport {
    width: calc(100% + 32px);
    margin: 0 -16px;
    padding: 10px 16px 2px 16px;
    scroll-padding: 0 16px;
  }
}
</style>
