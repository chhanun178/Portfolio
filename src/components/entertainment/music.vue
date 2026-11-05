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
        aria-label="Previous milestone"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
        </svg>
      </button>

      <!-- Center Card -->
      <div class="stack-container" @click="nextItem">
        <div v-if="musicTracks.length > 0" class="stack-card active-card">
          <Transition :name="slideDirection">
            <img
              :key="musicTracks[0].id"
              :src="musicTracks[0].image"
              :alt="musicTracks[0].artist"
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
        aria-label="Next milestone"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>

    <!-- Section 2: Connected Description -->
    <div class="description-section">
      <Transition name="fade-title" mode="out-in">
        <h3 v-if="musicTracks.length > 0" :key="musicTracks[0].id" class="item-title">{{ musicTracks[0].artist }}</h3>
      </Transition>
    </div>

    <!-- Section 3: Logos Only -->
    <div class="tools-section">
      <div v-for="logo in musicLogos" :key="logo.name" class="tool-item">
        <img 
          :src="logo.src" 
          :alt="logo.name" 
          class="tool-logo"
          style="cursor: pointer;"
          @click="handleLogoClick(logo.name, $event)"
        />
      </div>
    </div>

    <MileStoneModal :isOpen="isModalOpen" :origin="originPos" @close="isModalOpen = false" />
  </div>
</template>

<script setup>
import { ref, onUnmounted } from 'vue';
import MileStoneModal from '../modal/MileStoneModal.vue';

import min2500Img from '@/assets/entertainment/music/2500_minutes.PNG';
import min5000Img from '@/assets/entertainment/music/5000_minutes.PNG';
import min7500Img from '@/assets/entertainment/music/7500_minutes.PNG';
import min10000Img from '@/assets/entertainment/music/10000_minutes.PNG';
import min25000Img from '@/assets/entertainment/music/25000_minutes.PNG';
import songs250Img from '@/assets/entertainment/music/250_songs.PNG';
import songs500Img from '@/assets/entertainment/music/500_songs.PNG';
import songs1000Img from '@/assets/entertainment/music/1000_songs.PNG';
import artists100Img from '@/assets/entertainment/music/100_artists.PNG';
import artists250Img from '@/assets/entertainment/music/250_artists.PNG';

import musicLogo from '@/assets/images/music.png';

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

const isModalOpen = ref(false);
const originPos = ref({ x: 0, y: 0 });

const handleLogoClick = (name, event) => {
  if (name === 'Apple Music' && event) {
    const rect = event.target.getBoundingClientRect();
    originPos.value = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    isModalOpen.value = true;
  }
};

const musicTracks = ref([
  {
    id: 1,
    artist: '2,500 Minutes Listened',
    image: min2500Img,
  },
  {
    id: 2,
    artist: '5,000 Minutes Listened',
    image: min5000Img,
  },
  {
    id: 3,
    artist: '7,500 Minutes Listened',
    image: min7500Img,
  },
  {
    id: 4,
    artist: '10,000 Minutes Listened',
    image: min10000Img,
  },
  {
    id: 5,
    artist: '25,000 Minutes Listened',
    image: min25000Img,
  },
  {
    id: 6,
    artist: '250 Songs Played',
    image: songs250Img,
  },
  {
    id: 7,
    artist: '500 Songs Played',
    image: songs500Img,
  },
  {
    id: 8,
    artist: '1000 Songs Played',
    image: songs1000Img,
  },
  {
    id: 9,
    artist: '100 Artists Played',
    image: artists100Img,
  },
  {
    id: 10,
    artist: '250 Artists Played',
    image: artists250Img,
  },
]);

const musicLogos = ref([
  {
    name: 'Apple Music',
    src: musicLogo,
  },
]);

const nextItem = () => {
  if (isTransitioning || musicTracks.value.length < 2) return;
  isTransitioning = true;
  slideDirection.value = 'slide-left';
  const topItem = musicTracks.value.shift();
  musicTracks.value.push(topItem);
  onCardHover();
  setTimeout(() => {
    isTransitioning = false;
  }, 430);
};

const prevItem = () => {
  if (isTransitioning || musicTracks.value.length < 2) return;
  isTransitioning = true;
  slideDirection.value = 'slide-right';
  const lastItem = musicTracks.value.pop();
  musicTracks.value.unshift(lastItem);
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
  margin: 8px 0 0 0;
  color: #111827;
}

.tools-section {
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 3.3rem;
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
