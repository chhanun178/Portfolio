<template>
  <div class="entertainment-block">
    <!-- Section 1: Stacked Photos with Outside Navigation Arrows -->
    <div
      class="stack-outer-wrapper"
      @mouseenter="onCardHover"
      @mousemove="onCardHover"
      @mouseleave="onCardLeave"
    >
      <!-- Left Navigation Arrow (Outside Card) -->
      <button
        class="nav-btn left-btn"
        :class="{ visible: showArrows }"
        @click.stop="prevItem"
        aria-label="Previous movie"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      <!-- Center Card -->
      <div class="stack-container" @click="nextItem">
        <div v-if="movies.length > 0" class="stack-card active-card">
          <Transition :name="slideDirection">
            <img
              :key="movies[0].id"
              :src="movies[0].image"
              :alt="movies[0].title"
              class="images slide-img"
            />
          </Transition>
        </div>
      </div>

      <!-- Right Navigation Arrow (Outside Card) -->
      <button
        class="nav-btn right-btn"
        :class="{ visible: showArrows }"
        @click.stop="nextItem"
        aria-label="Next movie"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>

    <!-- Section 2: Connected Description -->
    <div class="description-section">
      <Transition name="fade-title" mode="out-in">
        <h3 v-if="movies.length > 0" :key="movies[0].id" class="item-title">{{ movies[0].title }}</h3>
      </Transition>
    </div>

    <!-- Section 3: Logos Only -->
    <div class="tools-section">
      <div v-for="logo in cinemaLogos" :key="logo.name" class="tool-item">
        <img :src="logo.src" :alt="logo.name" class="tool-logo" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';

import luckImg from '@/assets/entertainment/movies/luck.PNG';
import wondlaImg from '@/assets/entertainment/movies/wondla.PNG';
import primeTargetImg from '@/assets/entertainment/movies/prime-target.PNG';
import monarchImg from '@/assets/entertainment/movies/monarch.PNG';

import primeCineplexLogo from '@/assets/images/prime-cineplex.png';
import legendCinemaLogo from '@/assets/images/legend-cinema.png';
import appleTvLogo from '@/assets/images/apple-tv.png';

const showArrows = ref(false);
const slideDirection = ref('slide-left');
let arrowTimer = null;
let isTransitioning = false;

const onCardHover = () => {
  showArrows.value = true;
  clearTimeout(arrowTimer);
  arrowTimer = setTimeout(() => {
    showArrows.value = false;
  }, 3000);
};

const onCardLeave = () => {
  clearTimeout(arrowTimer);
  showArrows.value = false;
};

const movies = ref([
  {
    id: 1,
    title: 'Luck',
    genre: 'Animated',
    image: luckImg,
  },
  {
    id: 2,
    title: 'Wondla',
    genre: 'Animation / Adventure',
    image: wondlaImg,
  },
  {
    id: 3,
    title: 'Prime Target',
    genre: 'Action',
    image: primeTargetImg,
  },
  {
    id: 4,
    title: 'Monarch',
    genre: 'Action',
    image: monarchImg,
  },
]);

const cinemaLogos = ref([
  {
    name: 'Prime Cineplex',
    src: primeCineplexLogo,
  },
  {
    name: 'Legend Cinema',
    src: legendCinemaLogo,
  },
  {
    name: 'Apple TV',
    src: appleTvLogo,
  },
]);

const nextItem = () => {
  if (isTransitioning || movies.value.length < 2) return;
  isTransitioning = true;
  slideDirection.value = 'slide-left';
  const topItem = movies.value.shift();
  movies.value.push(topItem);
  onCardHover();
  setTimeout(() => {
    isTransitioning = false;
  }, 430);
};

const prevItem = () => {
  if (isTransitioning || movies.value.length < 2) return;
  isTransitioning = true;
  slideDirection.value = 'slide-right';
  const lastItem = movies.value.pop();
  movies.value.unshift(lastItem);
  onCardHover();
  setTimeout(() => {
    isTransitioning = false;
  }, 430);
};

onUnmounted(() => {
  if (arrowTimer) {
    clearTimeout(arrowTimer);
  }
});
</script>

<style scoped>
.entertainment-block {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.stack-outer-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  margin: 0 auto;
  margin-bottom: 20px;
}

.stack-container {
  width: 88%;
  max-width: 270px;
  aspect-ratio: 3 / 4;
  position: relative;
  cursor: pointer;
  margin: 0 auto;
  user-select: none;
}

.stack-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #f3f4f6;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.stack-card.active-card {
  z-index: 10;
  transform: translateY(0) scale(1);
  opacity: 1;
}

.slide-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* Horizontal slide transition for switching images */
.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: transform 0.42s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.42s ease;
}

/* Slide Left (Right arrow / Next: moves from right to left) */
.slide-left-enter-from {
  transform: translateX(100%);
  opacity: 0.7;
}
.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0.3;
}

/* Slide Right (Left arrow / Prev: moves from left to right) */
.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0.7;
}
.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0.3;
}

.stack-card img.images {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* --- Left & Right Navigation Arrows (Positioned OUTSIDE the image card) --- */
.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 34px;
  height: 34px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 50%;

  background: rgba(0, 0, 0, 0.32);
  color: rgba(255, 255, 255, 0.95);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);

  cursor: pointer;
  z-index: 20;

  opacity: 0;
  pointer-events: none;

  transition:
    opacity 0.6s ease,
    background 0.25s ease,
    transform 0.25s ease;
}

.nav-btn.visible {
  opacity: 1;
  pointer-events: auto;
  transition:
    opacity 0.3s ease,
    background 0.25s ease,
    transform 0.25s ease;
}

/* Positioned outside the 270px card boundaries */
.nav-btn.left-btn {
  left: calc(50% - 135px - 36px);
}

.nav-btn.right-btn {
  right: calc(50% - 135px - 36px);
}

@media (max-width: 600px) {
  .nav-btn.left-btn {
    left: 4px;
  }
  .nav-btn.right-btn {
    right: 4px;
  }
}

.nav-btn svg {
  width: 18px;
  height: 18px;
}

.nav-btn:hover {
  background: #df9fff;
  color: #ffffff;
  transform: translateY(-50%) scale(1.1);
}

.description-section {
  text-align: center;
  min-height: 54px;
}

.fade-title-enter-active,
.fade-title-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.fade-title-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
.fade-title-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.item-title {
  font-size: 20px;
  font-weight: 600;
  margin: 8px 0 4px 0;
  color: #111827;
}

.tools-section {
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 3rem;
}

.tool-item {
  display: flex;
  justify-content: center;
  align-items: center;
}

.tool-logo {
  width: 50px;
  height: 50px;
  object-fit: contain;
  border-radius: 12px;
  transition: transform 0.2s ease;
}

.tool-logo:hover {
  transform: translateY(-5px);
}
</style>
