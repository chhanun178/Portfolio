<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Individual Projects</h1>
      <p class="page-description">
        A collection of personal projects and applications exploring modern frontend techniques, responsive design,
        and interactive web experiences.
      </p>

      <div
        ref="carouselContainerRef"
        class="carousel-viewport"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
      >
        <div
          ref="carouselTrackRef"
          class="carousel-track"
          :style="{ transform: `translateX(-${translateX}px)` }"
        >
          <a
            v-for="project in teamProjects"
            :key="project.id"
            :href="project.githubLink"
            target="_blank"
            rel="noopener noreferrer"
            class="project-card-link"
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

      <div class="carousel-nav-buttons">
        <button
          class="nav-circle-btn"
          :disabled="currentIndex === 0"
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
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M15.75 19.5L8.25 12l7.5-7.5"
            />
          </svg>
        </button>
        <button
          class="nav-circle-btn"
          :disabled="currentIndex >= maxIndex"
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
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M8.25 4.5l7.5 7.5-7.5 7.5"
            />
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
    description: 'The meal app designed for selling healthy foods.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubLink: 'https://github.com/chhanun178/Omnifood-Project',
    image: new URL('@/assets/images/omnifood-project.png', import.meta.url)
      .href,
  },
  {
    id: 2,
    title: 'Learning Resource App',
    description: 'An application for sharing learning resource online.',
    tags: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
    githubLink: 'https://github.com/chhanun178/Learning-Resource-App',
    image: new URL('@/assets/images/learning-resource-app.png', import.meta.url)
      .href,
  },
  {
    id: 3,
    title: 'Coach Finder',
    description:
      'A web application built for helping tutors and students for a perfect class.',
    tags: ['Vue.js', 'JavaScript', 'Vuex', 'Vue Router', 'Firebase'],
    githubLink: 'https://github.com/chhanun178/coach-finder',
    image: new URL('@/assets/images/coach-finder.png', import.meta.url).href,
  },
  {
    id: 4,
    title: 'Monster Slayer',
    description: 'Player fights with the monster.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Monster-Slayer-Game',
    image: new URL('@/assets/images/monster-slayer.png', import.meta.url).href,
  },
  {
    id: 5,
    title: 'Guess My Number',
    description: 'This is a game.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Guess-My-Number-Game',
    image: new URL('@/assets/images/guess-my-number.jpg', import.meta.url).href,
  },
  {
    id: 6,
    title: 'Dice Rolling',
    description: 'This is a dice rolling game. It is fun to play. Invite you friend to paly it with you.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Dice-Rolling-Game',
    image: new URL('@/assets/images/dice-rolling.png', import.meta.url).href,
  },
  {
    id: 7,
    title: 'Apple Store (Building)',
    description: 'The best place to buy Apple devices in Cambodia',
    tags: ['Vue.js', 'Firebase', 'HTML', 'CSS'],
    githubLink: '#', // <-- Add your link here
    image: new URL('@/assets/images/apple-store.png', import.meta.url).href,
  },
  {
    id: 8,
    title: 'Bankist App',
    description:
      'Frontend implementation for a campus event management system focusing on user accessibility.',
    tags: ['JavaScript', 'CSS', 'HTML', 'Vue.js'],
    githubLink: '#', // <-- Add your link here
  },
]);

const currentIndex = ref(0);
const maxIndex = ref(0);
const translateX = ref(0);
const carouselContainerRef = ref(null);

const CARD_WIDTH = 280;
const CARD_GAP = 32; // 2rem gap

const updateMaxIndex = () => {
  if (!carouselContainerRef.value) return;
  const containerWidth = carouselContainerRef.value.clientWidth;
  const totalCards = teamProjects.value.length;
  const totalWidth = totalCards * CARD_WIDTH + (totalCards - 1) * CARD_GAP;
  const maxOffset = Math.max(0, totalWidth - containerWidth);
  const step = CARD_WIDTH + CARD_GAP;
  maxIndex.value = Math.ceil(maxOffset / step);
  if (currentIndex.value > maxIndex.value) {
    currentIndex.value = maxIndex.value;
  }
  calculateTranslate();
};

const calculateTranslate = () => {
  if (!carouselContainerRef.value) return;
  const containerWidth = carouselContainerRef.value.clientWidth;
  const totalCards = teamProjects.value.length;
  const totalWidth = totalCards * CARD_WIDTH + (totalCards - 1) * CARD_GAP;
  const maxOffset = Math.max(0, totalWidth - containerWidth);
  const step = CARD_WIDTH + CARD_GAP;
  const desiredOffset = currentIndex.value * step;
  translateX.value = Math.min(desiredOffset, maxOffset);
};

const nextSlide = () => {
  if (currentIndex.value < maxIndex.value) {
    currentIndex.value++;
    calculateTranslate();
  }
};

const prevSlide = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--;
    calculateTranslate();
  }
};

let touchStartX = 0;
let touchEndX = 0;

const handleTouchStart = (e) => {
  touchStartX = e.changedTouches[0].screenX;
};

const handleTouchEnd = (e) => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  }
};

let resizeObserver = null;

onMounted(() => {
  nextTick(() => {
    updateMaxIndex();
    if (typeof ResizeObserver !== 'undefined' && carouselContainerRef.value) {
      resizeObserver = new ResizeObserver(() => {
        updateMaxIndex();
      });
      resizeObserver.observe(carouselContainerRef.value);
    }
  });
  window.addEventListener('resize', updateMaxIndex);
});

onUnmounted(() => {
  window.removeEventListener('resize', updateMaxIndex);
  if (resizeObserver) {
    resizeObserver.disconnect();
  }
});
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100vh - var(--navbar-height, 44px));
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 64px 0.75rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #ddd7ff 0%, #F8FAFC 100%);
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
  max-width: 680px;
}

.carousel-viewport {
  width: 100%;
  overflow: hidden;
  padding: 14px 4px;
  margin: -14px -4px;
}

.carousel-track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 2rem;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
}

/* --- Card Link & Apple Hover Styles --- */
.project-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
  border-radius: 20px;
  width: 280px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  flex-shrink: 0;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
}

.project-card-link:hover {
  z-index: 10;
  transform: scale(1.03);
}

.project-card-link:active {
  transform: scale(0.98);
  transition-duration: 0.15s;
}

.carousel-nav-buttons {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 16px;
  margin-top: 1.5rem;
}

.nav-circle-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: none;
  background-color: #e5e7eb;
  color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.15s ease, opacity 0.2s ease;
  user-select: none;
}

.nav-circle-btn:hover:not(:disabled) {
  background-color: #d1d5db;
  transform: scale(1.05);
}

.nav-circle-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.nav-circle-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.nav-icon {
  width: 18px;
  height: 18px;
}

@media (max-width: 640px) {
  .content-wrapper {
    margin-top: 0;
  }
}
</style>
