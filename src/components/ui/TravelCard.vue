<template>
  <div class="movie-card-wrapper">
    <div class="project-card">
      <div class="card-image-area" @touchstart="handleTouchStart" @touchend="handleTouchEnd">
        <img
          v-if="image"
          :src="image"
          alt=""
          class="ambient-reflection"
          aria-hidden="true"
        />

        <div class="side-space left-side">
          <button
            class="nav-btn left-btn"
            @click.stop="prevImage"
            aria-label="Previous image"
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
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>
        </div>

        <img v-if="image" :src="image" :alt="title" class="project-image" />
        <div v-else class="image-placeholder">No Image</div>

        <div class="side-space right-side">
          <button
            class="nav-btn right-btn"
            @click.stop="nextImage"
            aria-label="Next image"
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
        <h3 class="card-title">{{ title }}</h3>
        <p class="card-detail">{{ date }}</p>
        <p class="card-detail">{{ location }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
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

const prevImage = () => {
  emit('prev');
};

const nextImage = () => {
  emit('next');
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
  if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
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
  background-color: #f4f4f4;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  position: relative;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
}

.project-card:hover {
  z-index: 10;
  transform: scale(1.03);
}

.project-card:active {
  transform: scale(0.98);
  transition-duration: 0.15s;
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
  z-index: 2;
  pointer-events: none;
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
  height: 100%;
  width: auto;
  aspect-ratio: 2 / 3;
  max-width: 100%;
  object-fit: contain;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
  filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.35));
}

.nav-btn {
  width: 32px;
  height: 32px;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  border-radius: 50%;

  background: rgba(0, 0, 0, 0.192);
  color: rgba(255, 255, 255, 0.815);

  cursor: pointer;
  pointer-events: auto;
  z-index: 2;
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
  padding: 6px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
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
