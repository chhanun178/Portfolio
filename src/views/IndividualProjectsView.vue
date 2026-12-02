<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Individual Projects</h1>
      <p class="page-description">
        Solo builds where I acted as developer, designer, and QA tester—and everyone surprisingly agreed on the
        deadlines.
      </p>

      <div
        ref="carouselContainerRef"
        class="carousel-viewport"
        :class="{ 'is-dragging': isDragging }"
        @mousedown="handleMouseDown"
        @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave"
        @touchstart="handleTouchStart"
        @touchmove="handleTouchMove"
        @touchend="handleTouchEnd"
        @scroll.passive="updateScrollButtons"
      >
        <div ref="carouselTrackRef" class="carousel-track">
          <div
            v-for="project in teamProjects"
            :key="project.id"
            class="carousel-item"
          >
            <a
              :href="project.githubLink"
              target="_blank"
              rel="noopener noreferrer"
              class="project-card-link"
              @click="(e) => handleCardClick(e, project.githubLink)"
            >
              <ProjectCard
                :title="project.title"
                :description="project.description"
                :tags="project.tags"
                :image="project.image"
              />
            </a>
          </div>
        </div>
      </div>

      <div class="carousel-nav-buttons">
        <button
          class="nav-circle-btn"
          :disabled="!canScrollLeft"
          @click="prevSlide"
          aria-label="Previous project"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="nav-icon"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button
          class="nav-circle-btn"
          :disabled="!canScrollRight"
          @click="nextSlide"
          aria-label="Next project"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2.5"
            stroke="currentColor"
            class="nav-icon"
          >
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import ProjectCard from '../components/ui/ProjectCard.vue';

const teamProjects = ref([
  {
    id: 1,
    title: 'Omnifood',
    description:
      'An automated food subscription website dedicated to delivering healthy, personalized meals every single day.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubLink: 'https://github.com/chhanun178/Omnifood-Project',
    image: new URL('../assets/images/omnifood-project.png', import.meta.url)
      .href,
  },
  {
    id: 5,
    title: 'Guess My Number',
    description:
      'A classic logic-based browser game challenging players to deduce a secret mystery number with real-time score tracking.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Guess-My-Number-Game',
    image: new URL('../assets/images/guess-my-number.jpg', import.meta.url).href,
  },
  {
    id: 6,
    title: 'Dice Rolling',
    description:
      'A dynamic two-player dice rolling game featuring interactive score tracking, turn switching, and responsive controls.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Dice-Rolling-Game',
    image: new URL('../assets/images/dice-rolling.PNG', import.meta.url).href,
  },
  {
    id: 2,
    title: 'Learning Resource App',
    description:
      'A web application designed for students and educators to organize, store, and share learning resources online.',
    tags: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
    githubLink: 'https://github.com/chhanun178/Learning-Resource-App',
    image: new URL('../assets/images/learning-resource-app.png', import.meta.url)
      .href,
  },
  {
    id: 3,
    title: 'Coach Finder',
    description:
      'A web application built to connect expert tutors with students seeking personalized one-on-one learning sessions.',
    tags: ['Vue.js', 'JavaScript', 'Vuex', 'Vue Router', 'Firebase'],
    githubLink: 'https://github.com/chhanun178/coach-finder',
    image: new URL('../assets/images/coach-finder.PNG', import.meta.url).href,
  },
  {
    id: 4,
    title: 'Monster Slayer',
    description:
      'An interactive browser game where players engage in turn-based combat against a formidable virtual monster.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Monster-Slayer-Game',
    image: new URL('../assets/images/monster-slayer.PNG', import.meta.url).href,
  },
  {
    id: 7,
    title: 'Apple Store (Building)',
    description:
      'An e-commerce storefront prototype designed for browsing and exploring official Apple devices with a sleek interface.',
    tags: ['Vue.js', 'Firebase', 'HTML', 'CSS'],
    githubLink: '#', // <-- Add your link here
    image: new URL('../assets/images/apple-store.png', import.meta.url).href,
  },
  {
    id: 8,
    title: 'Bankist App',
    description:
      'A modern banking application interface featuring simulated fund transfers, loan requests, and account activity tracking.',
    tags: ['JavaScript', 'CSS', 'HTML', 'Vue.js'],
    githubLink: '#', // <-- Add your link here
  },
]);

const carouselContainerRef = ref(null);
const carouselTrackRef = ref(null);
const canScrollLeft = ref(false);
const canScrollRight = ref(true);

const isMouseDown = ref(false);
const isDragging = ref(false);
const hasDragged = ref(false);
let startX = 0;
let lastWalk = 0;
let startScrollLeft = 0;
let dragStartIndex = 0;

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
  const container = carouselContainerRef.value;
  const cards = getCards();
  if (!container || !cards.length) return;
  const targetIndex = Math.max(0, Math.min(index, cards.length - 1));
  const targetLeft = getCardOffset(targetIndex);
  container.scrollTo({
    left: targetLeft,
    behavior: 'smooth',
  });
};

const updateScrollButtons = () => {
  if (!carouselContainerRef.value) return;
  const el = carouselContainerRef.value;
  const maxScrollLeft = el.scrollWidth - el.clientWidth;
  canScrollLeft.value = el.scrollLeft > 5;
  canScrollRight.value = maxScrollLeft > 0 && el.scrollLeft < maxScrollLeft - 5;
};

const nextSlide = () => {
  if (!carouselContainerRef.value) return;
  const currentIndex = getCurrentCardIndex(carouselContainerRef.value.scrollLeft);
  scrollToCard(currentIndex + 1);
};

const prevSlide = () => {
  if (!carouselContainerRef.value) return;
  const currentIndex = getCurrentCardIndex(carouselContainerRef.value.scrollLeft);
  scrollToCard(currentIndex - 1);
};

const handleMouseDown = (e) => {
  if (e.button !== 0 || !carouselContainerRef.value) return;
  isMouseDown.value = true;
  hasDragged.value = false;
  lastWalk = 0;
  startX = e.pageX - carouselContainerRef.value.offsetLeft;
  startScrollLeft = carouselContainerRef.value.scrollLeft;
  dragStartIndex = getCurrentCardIndex(startScrollLeft);
};

const handleMouseMove = (e) => {
  if (!isMouseDown.value || !carouselContainerRef.value) return;
  const x = e.pageX - carouselContainerRef.value.offsetLeft;
  const walk = x - startX;
  lastWalk = walk;
  if (Math.abs(walk) > 5) {
    isDragging.value = true;
    hasDragged.value = true;
    const minScroll = getCardOffset(dragStartIndex - 1);
    const maxScroll = getCardOffset(dragStartIndex + 1);
    const nextScroll = Math.max(minScroll, Math.min(maxScroll, startScrollLeft - walk));
    carouselContainerRef.value.scrollLeft = nextScroll;
  }
};

const handleMouseUp = () => {
  if (!isMouseDown.value) return;
  isMouseDown.value = false;
  const wasDragging = isDragging.value;
  const walk = lastWalk;
  isDragging.value = false;
  lastWalk = 0;
  if (wasDragging) {
    if (walk < -35) {
      scrollToCard(dragStartIndex + 1);
    } else if (walk > 35) {
      scrollToCard(dragStartIndex - 1);
    } else {
      scrollToCard(dragStartIndex);
    }
  }
  setTimeout(() => {
    hasDragged.value = false;
  }, 60);
};

const handleMouseLeave = () => {
  if (isMouseDown.value) {
    handleMouseUp();
  }
};

// Touch Handlers (One swipe = One card only)
let touchStartX = 0;
let touchStartY = 0;
let touchScrollLeft = 0;
let touchStartIndex = 0;
let lastTouchDiffX = 0;
let isHorizontalTouch = false;

const handleTouchStart = (e) => {
  if (!carouselContainerRef.value) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchScrollLeft = carouselContainerRef.value.scrollLeft;
  touchStartIndex = getCurrentCardIndex(touchScrollLeft);
  lastTouchDiffX = 0;
  isHorizontalTouch = false;
};

const handleTouchMove = (e) => {
  if (!carouselContainerRef.value) return;
  const touchCurrentX = e.touches[0].clientX;
  const touchCurrentY = e.touches[0].clientY;
  const diffX = touchStartX - touchCurrentX;
  const diffY = touchStartY - touchCurrentY;

  if (!isHorizontalTouch && Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 6) {
    isHorizontalTouch = true;
    isDragging.value = true;
  }

  if (isHorizontalTouch) {
    if (e.cancelable) {
      e.preventDefault();
    }
    lastTouchDiffX = diffX;
    const minScroll = getCardOffset(touchStartIndex - 1);
    const maxScroll = getCardOffset(touchStartIndex + 1);
    const nextScroll = Math.max(minScroll, Math.min(maxScroll, touchScrollLeft + diffX));
    carouselContainerRef.value.scrollLeft = nextScroll;
  }
};

const handleTouchEnd = () => {
  if (!carouselContainerRef.value) return;
  const wasHorizontal = isHorizontalTouch;
  const diffX = lastTouchDiffX;
  isDragging.value = false;
  isHorizontalTouch = false;
  lastTouchDiffX = 0;
  if (wasHorizontal) {
    if (diffX > 35) {
      scrollToCard(touchStartIndex + 1);
    } else if (diffX < -35) {
      scrollToCard(touchStartIndex - 1);
    } else {
      scrollToCard(touchStartIndex);
    }
  }
  updateScrollButtons();
};

const handleCardClick = (e, link) => {
  if (hasDragged.value || link === '#' || !link) {
    e.preventDefault();
    if (hasDragged.value) {
      e.stopPropagation();
    }
  }
};

let resizeObserver = null;

onMounted(() => {
  nextTick(() => {
    updateScrollButtons();
    if (typeof ResizeObserver !== 'undefined' && carouselContainerRef.value) {
      resizeObserver = new ResizeObserver(() => {
        updateScrollButtons();
      });
      resizeObserver.observe(carouselContainerRef.value);
    }
  });
  window.addEventListener('mouseup', handleMouseUp);
  window.addEventListener('resize', updateScrollButtons);
});

onUnmounted(() => {
  window.removeEventListener('mouseup', handleMouseUp);
  window.removeEventListener('resize', updateScrollButtons);
  if (resizeObserver) {
    resizeObserver.disconnect();
  }
});
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100svh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 16px 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #ddd7ff 0%, #F8FAFC 100%);
  overflow-x: clip;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
}

.page-title {
  font-size: 40px;
  font-weight: 600;
  text-align: left;
  margin-top: 0;
  margin-bottom: 8px;
}

.page-description {
  font-size: 1.05rem;
  color: #4b5563;
  line-height: 1.6;
  margin-top: 0;
  margin-bottom: 24px;
  text-align: left;
  max-width: 100%;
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
  gap: 2rem;
  width: max-content;
  padding: 0 40px;
}

.carousel-item {
  flex-shrink: 0;
  width: 280px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
}

/* --- Card Link & Apple Hover Styles --- */
.project-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
  border-radius: 15px;
  width: 100%;
  height: 100%;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
  user-select: none;
  -webkit-user-drag: none;
}

.project-card-link img {
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}

.carousel-viewport.is-dragging .project-card-link {
  pointer-events: none;
  cursor: grabbing;
}

/* Smooth Apple-style popup hover (desktop only; disabled on mobile & tablet) */
@media (min-width: 1025px) and (hover: hover) {
  .project-card-link:hover {
    z-index: 10;
    transform: scale(1.03);
  }

  .project-card-link:active {
    transform: scale(0.98);
    transition-duration: 0.15s;
  }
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
  .viewport-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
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
  .viewport-section {
    padding: var(--section-padding-top, 24px) 16px 44px;
  }

  .carousel-viewport {
    width: calc(100% + 32px);
    margin: -24px -16px -16px -16px;
    scroll-padding: 0 16px;
  }

  .carousel-track {
    padding: 0 16px;
  }
}

@media (max-width: 640px) {
  .content-wrapper {
    margin-top: 0;
  }
}
</style>
