<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Movies</h1>
      <p class="page-description">
        Cinematic stories that inspire my visual composition, pacing, and detail—essential ingredients for great UI.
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
          <!-- Iterate over each year group instead of individual movies -->
          <div
            v-for="(yearGroup, index) in moviesByYear"
            :key="yearGroup.year"
            class="year-container"
          >
            <!-- Pass the currently active movie to the MovieCard -->
            <MovieCard
              v-if="yearGroup.movies.length > 0"
              :year="yearGroup.year"
              :title="yearGroup.movies[yearGroup.currentIndex].title"
              :date="yearGroup.movies[yearGroup.currentIndex].date"
              :location="yearGroup.movies[yearGroup.currentIndex].location"
              :image="yearGroup.movies[yearGroup.currentIndex].image"
              @prev="prevMovie(index)"
              @next="nextMovie(index)"
            />

            <div v-else class="no-movies">No movies available.</div>
          </div>
        </div>
      </div>

      <div class="carousel-nav-buttons">
        <button
          class="nav-circle-btn"
          :disabled="!canScrollLeft"
          @click="prevSlide"
          aria-label="Previous movies"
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
          :disabled="!canScrollRight"
          @click="nextSlide"
          aria-label="Next movies"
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
import MovieCard from '../components/ui/MovieCard.vue';

// Restructured data to group movies by year
const moviesByYear = ref([
  {
    year: '2023',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'AntMan 3',
        date: 'Oct 12, 2023',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_23/antman.PNG', import.meta.url)
          .href,
      },
      {
        id: 2,
        title: 'The Marvel',
        date: 'Nov 05, 2023',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_23/the-marvels.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
  {
    year: '2024',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'Inside Out 2',
        date: 'Feb 24, 2024',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_24/inside-out-2.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 2,
        title: 'Moana 2',
        date: 'Feb 24, 2024',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_24/moana-2.PNG', import.meta.url)
          .href,
      },
    ],
  },
  {
    year: '2025',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'The Lion King',
        date: 'Jul 05, 2025',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_25/the-lion-king.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 2,
        title: 'Elio',
        date: 'Jul 05, 2025',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_25/elio.PNG', import.meta.url)
          .href,
      },
      {
        id: 3,
        title: 'Brand New Day',
        date: 'Jul 05, 2025',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_25/brand-new-day.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
  {
    year: '2026',
    currentIndex: 0,
    movies: [
      {
        id: 1,
        title: 'Mercy',
        date: 'January 23, 2026',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_26/mercy.PNG', import.meta.url)
          .href,
      },
      {
        id: 2,
        title: 'GOAT',
        date: 'February 15, 2026',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_26/goat.PNG', import.meta.url)
          .href,
      },
      {
        id: 3,
        title: 'Hoppers',
        date: 'March 5, 2026',
        location: 'Prime Cineplex',
        image: new URL('../assets/movies/year_26/hoppers.PNG', import.meta.url)
          .href,
      },
      {
        id: 4,
        title: 'Project Hail Mary',
        date: 'March 19, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_26/project-hail-marry.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 5,
        title: 'The Super Mario Galaxy Movie',
        date: 'January 4, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_26/super-mario.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 6,
        title: 'Master of the Universe',
        date: 'June 6, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/master-of-the-universe.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 7,
        title: 'Toy Story 5',
        date: 'June 18, 2026',
        location: 'Prime Cineplex',
        image: new URL(
          '../assets/movies/year_26/toy-story.PNG',
          import.meta.url,
        ).href,
      },
      {
        id: 8,
        title: 'Supergirl',
        date: 'June 18, 2026',
        location: 'Legend Cinema',
        image: new URL(
          '../assets/movies/year_26/supergirl.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
  {
    year: 'Upcoming',
    currentIndex: 0,
    movies: [
      {
        id: 4,
        title: 'Not Alone',
        date: '2027',
        location: 'TBA',
        image: new URL(
          '../assets/movies/upcoming/not-alone.PNG',
          import.meta.url,
        ).href,
      },
    ],
  },
]);

// Navigate to the previous movie in the specific year's array
const prevMovie = (yearIndex) => {
  const group = moviesByYear.value[yearIndex];
  if (group.movies.length > 0) {
    group.currentIndex =
      (group.currentIndex - 1 + group.movies.length) % group.movies.length;
  }
};

// Navigate to the next movie in the specific year's array
const nextMovie = (yearIndex) => {
  const group = moviesByYear.value[yearIndex];
  if (group.movies.length > 0) {
    group.currentIndex = (group.currentIndex + 1) % group.movies.length;
  }
};

const carouselContainerRef = ref(null);
const carouselTrackRef = ref(null);
const canScrollLeft = ref(false);
const canScrollRight = ref(true);

const isMouseDown = ref(false);
const isDragging = ref(false);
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
/* Existing Styles */
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 16px 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #c0ceff 0%, #F8FAFC 100%);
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
  color: var(--text-secondary-color);
  line-height: calc(1.6 * var(--line-height-scale));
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

.year-container {
  flex-shrink: 0;
  width: calc((1100px - 4rem) / 3);
  max-width: 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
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

.no-movies {
  text-align: center;
  padding: 2rem;
  background: #f9f9f9;
  border-radius: 8px;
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
</style>
