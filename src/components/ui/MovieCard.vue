<template>
  <div class="movie-card-wrapper">
    <div class="project-card">
      <div
        class="card-image-area"
        @touchstart="handleTouchStart"
        @touchend="handleTouchEnd"
        @mousedown="handleMouseDown"
        @mouseup="handleMouseUp"
      >
        <Transition name="fade-ambient">
          <img
            v-if="image"
            :key="image"
            :src="image"
            alt=""
            class="ambient-reflection"
            aria-hidden="true"
          />
        </Transition>

        <div class="side-space left-side">
          <button
            class="nav-btn left-btn"
            @click.stop="prevImage"
            aria-label="Previous movie"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </button>
        </div>

        <div class="image-stage">
          <Transition :name="slideDirection">
            <img
              v-if="image"
              :key="image"
              :src="image"
              :alt="title"
              class="project-image"
            />
            <div v-else :key="'placeholder'" class="image-placeholder">No Image</div>
          </Transition>
        </div>

        <div class="side-space right-side">
          <button
            class="nav-btn right-btn"
            @click.stop="nextImage"
            aria-label="Next movie"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>
      </div>

      <div class="card-content">
        <Transition name="fade-title" mode="out-in">
          <div :key="title" class="details-inner">
            <h3 class="card-title">{{ title }}</h3>
            <p class="card-detail">{{ date }}</p>
            <p class="card-detail">{{ location }}</p>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

defineProps({
  year: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
});

const emit = defineEmits(['prev', 'next']);

const slideDirection = ref('slide-left');
let isTransitioning = false;

const prevImage = () => {
  if (isTransitioning) return;
  isTransitioning = true;
  slideDirection.value = 'slide-right';
  emit('prev');
  setTimeout(() => {
    isTransitioning = false;
  }, 430);
};

const nextImage = () => {
  if (isTransitioning) return;
  isTransitioning = true;
  slideDirection.value = 'slide-left';
  emit('next');
  setTimeout(() => {
    isTransitioning = false;
  }, 430);
};

let touchStartX = 0;
let touchStartY = 0;

const handleTouchStart = (e) => {
  touchStartX = e.changedTouches[0].clientX;
  touchStartY = e.changedTouches[0].clientY;
};

const handleTouchEnd = (e) => {
  const diffX = touchStartX - e.changedTouches[0].clientX;
  const diffY = touchStartY - e.changedTouches[0].clientY;
  if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
    if (diffX > 0) {
      nextImage();
    } else {
      prevImage();
    }
  }
};

let mouseStartX = 0;
let mouseStartY = 0;
let isMouseDown = false;

const handleMouseDown = (e) => {
  if (e.button !== 0) return;
  isMouseDown = true;
  mouseStartX = e.clientX;
  mouseStartY = e.clientY;
};

const handleMouseUp = (e) => {
  if (!isMouseDown) return;
  isMouseDown = false;
  const diffX = mouseStartX - e.clientX;
  const diffY = mouseStartY - e.clientY;
  if (Math.abs(diffX) > 35 && Math.abs(diffX) > Math.abs(diffY)) {
    if (diffX > 0) {
      nextImage();
    } else {
      prevImage();
    }
  }
};
</script>

<style scoped>
.movie-card-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.movie-year {
  font-size: 1.5rem;
  font-weight: bold;
  margin: 1rem 0 1rem 0;
  text-align: center;
}

.project-card {
  background-color: #ffffff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 14px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  position: relative;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06), 0 1px 3px rgba(0, 0, 0, 0.03);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card-image-area {
  aspect-ratio: 3 / 4;
  max-height: 330px;
  background-color: #1a1a1e;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
  cursor: grab;
}

.card-image-area:active {
  cursor: grabbing;
}

.ambient-reflection {
  position: absolute;
  top: -15%;
  left: -15%;
  width: 130%;
  height: 130%;
  object-fit: cover;
  filter: blur(28px) brightness(1.15) saturate(1.6);
  opacity: 0.65;
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.4s ease, filter 0.4s ease;
}

.side-space {
  flex: 1;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  z-index: 3;
  pointer-events: none;
}

.image-stage {
  height: 100%;
  aspect-ratio: 2 / 3;
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  z-index: 1;
}

.image-placeholder {
  color: #fff;
  font-weight: 500;
  position: relative;
  z-index: 1;
  flex: 1;
  text-align: center;
}

.project-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  flex-shrink: 0;
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.35));
  user-select: none;
  -webkit-user-drag: none;
}

/* Horizontal slide transition for switching images (matches Entertainment) */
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

/* Slide Left (Next movie: new enters from right, old leaves to left) */
.slide-left-enter-from {
  transform: translateX(100%);
  opacity: 0.7;
}

.slide-left-leave-to {
  transform: translateX(-100%);
  opacity: 0.3;
}

/* Slide Right (Prev movie: new enters from left, old leaves to right) */
.slide-right-enter-from {
  transform: translateX(-100%);
  opacity: 0.7;
}

.slide-right-leave-to {
  transform: translateX(100%);
  opacity: 0.3;
}

/* Ambient reflection fade */
.fade-ambient-enter-active,
.fade-ambient-leave-active {
  transition: opacity 0.42s ease;
}

.fade-ambient-enter-from,
.fade-ambient-leave-to {
  opacity: 0;
}

.nav-btn {
  width: 32px;
  height: 32px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 50%;

  background: rgba(0, 0, 0, 0.28);
  color: rgba(255, 255, 255, 0.9);

  cursor: pointer;
  pointer-events: auto;
  z-index: 3;
  opacity: 0;

  transition:
    background 0.25s,
    transform 0.25s,
    opacity 0.25s;
}

.project-card:hover .nav-btn {
  opacity: 1;
}

.nav-btn svg {
  width: 18px;
  height: 18px;
}

.nav-btn:hover {
  background: #df9fff;
  transform: scale(1.08);
}

.card-content {
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  min-height: 72px;
  justify-content: center;
  background-color: #ffffff;
}

.details-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  width: 100%;
}

.fade-title-enter-active,
.fade-title-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.fade-title-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.fade-title-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.card-title {
  font-size: 1.15rem;
  font-weight: 600;
  color: #000;
  margin: 0 0 2px 0;
}

.card-detail {
  font-size: 0.85rem;
  color: #111;
  line-height: 1.35;
  margin: 0 0 2px 0;
}
</style>