<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">{{ t.creative.title }}</h1>
      <p class="page-description">
        {{ t.creative.description }}
      </p>

      <div class="carousel-container">
        <div ref="carouselRef" class="carousel-viewport" :class="{ 'is-dragging': isDragging }"
          @mousedown="handleMouseDown" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave"
          @scroll.passive="onCarouselScroll">
          <div ref="carouselTrackRef" class="carousel-track">
            <!-- Photography Card -->
            <div class="showcase-card">
              <div class="card-visual-frame">
                <Transition name="slide">
                  <img :key="currentPhotoIndex" :src="photographyImages[currentPhotoIndex]" class="creative-card-image"
                    alt="Photography Showcase" />
                </Transition>
              </div>
              <div class="card-caption">
                <span class="caption-title">Photography.</span>
                <span class="caption-desc">{{ t.creative.photoDesc }}</span>
              </div>
              <a href="https://galleryalbum.noychhanun.site/" target="_blank" rel="noopener noreferrer"
                class="see-more-link">
                <span>{{ t.creative.seeMoreImages }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="see-more-icon" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
                </svg>
              </a>
            </div>

            <!-- Videography Card -->
            <div class="showcase-card">
              <div class="card-visual-frame">
                <img :src="videographyImages[currentVideoIndex]" class="creative-card-image" alt="Videography Showcase" />
              </div>
              <div class="card-caption">
                <span class="caption-title">Videography.</span>
                <span class="caption-desc">{{ t.creative.videoDesc }}</span>
              </div>
              <a href="https://youtu.be/13k95eMOuak?si=hyOwNX_zslKrgd8b" target="_blank" rel="noopener noreferrer"
                class="see-more-link">
                <span>{{ t.creative.seeVideo }}</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="see-more-icon" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Carousel Navigation Controls -->
        <div class="carousel-nav-row">
          <button class="nav-circle-btn" :disabled="!canScrollLeft" @click="scrollPrev"
            aria-label="Previous creative card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
              stroke="currentColor" class="nav-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button class="nav-circle-btn" :disabled="!canScrollRight" @click="scrollNext"
            aria-label="Next creative card">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
              stroke="currentColor" class="nav-icon">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Creative Tools Section (styled identically to Technical Skills) -->
      <div class="marquee-section">
        <div class="marquee-header">
          <span class="marquee-title">{{ t.creative.marqueeTitle }}</span>
        </div>

        <div class="marquee-viewport">
          <div class="marquee-track">
            <!-- Group 1 -->
            <div class="marquee-group">
              <div v-for="tool in creativeTools" :key="tool.name" class="tech-pill">
                <img :src="tool.logo" :alt="tool.name" class="tech-logo" />
                <div class="tech-text">
                  <span class="tech-name">{{ tool.name }}</span>
                  <span class="tech-role">{{ tool.role }}</span>
                </div>
              </div>
            </div>

            <!-- Group 2 (Duplicate for Seamless Infinite Loop) -->
            <div class="marquee-group" aria-hidden="true">
              <div v-for="tool in creativeTools" :key="tool.name + '-dup1'" class="tech-pill">
                <img :src="tool.logo" :alt="tool.name" class="tech-logo" />
                <div class="tech-text">
                  <span class="tech-name">{{ tool.name }}</span>
                  <span class="tech-role">{{ tool.role }}</span>
                </div>
              </div>
            </div>

            <!-- Group 3 (Duplicate for Wide Screens) -->
            <div class="marquee-group" aria-hidden="true">
              <div v-for="tool in creativeTools" :key="tool.name + '-dup2'" class="tech-pill">
                <img :src="tool.logo" :alt="tool.name" class="tech-logo" />
                <div class="tech-text">
                  <span class="tech-name">{{ tool.name }}</span>
                  <span class="tech-role">{{ tool.role }}</span>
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
import { ref, onMounted, onUnmounted } from 'vue';
import { useCardCarousel } from '@/composables/useCardCarousel';
import { t } from '@/composables/useLanguage';

const photographyImages = ref([
  new URL('../assets/photography/sunrise.PNG', import.meta.url).href,
  new URL('../assets/photography/water.PNG', import.meta.url).href,
  new URL('../assets/photography/small-flower.PNG', import.meta.url).href,
  new URL('../assets/photography/stars.PNG', import.meta.url).href,
  new URL('../assets/photography/royal-palace.PNG', import.meta.url).href,
  new URL('../assets/photography/dack.PNG', import.meta.url).href,
  new URL('../assets/photography/nature.PNG', import.meta.url).href,
  new URL('../assets/photography/sunset.PNG', import.meta.url).href,
  new URL('../assets/photography/speaker.PNG', import.meta.url).href,
  new URL('../assets/photography/flower.PNG', import.meta.url).href,
  new URL('../assets/photography/small-water.PNG', import.meta.url).href,
  new URL('../assets/photography/big-water.PNG', import.meta.url).href,
  new URL('../assets/photography/buffalo.PNG', import.meta.url).href,
  new URL('../assets/photography/boat.PNG', import.meta.url).href,
  new URL('../assets/photography/animal.PNG', import.meta.url).href,
]);

const videographyImages = ref([
  new URL('../assets/videography/editing1.PNG', import.meta.url).href,
]);

const creativeTools = ref([
  {
    name: 'Photomator',
    role: 'Photo Editor',
    logo: new URL('../assets/images/photomator.PNG', import.meta.url).href,
  },
  {
    name: 'Pixelmator',
    role: 'Image & Vector',
    logo: new URL('../assets/images/pixelmator.PNG', import.meta.url).href,
  },
  {
    name: 'Lightroom for iPad',
    role: 'RAW Editor',
    logo: new URL('../assets/images/lightroom.PNG', import.meta.url).href,
  },
  {
    name: 'Moment Camera',
    role: 'Photography',
    logo: new URL('../assets/images/moment1.PNG', import.meta.url).href,
  },
  {
    name: 'Moment Camera Pro 2',
    role: 'Cinema Video',
    logo: new URL('../assets/images/moment2.PNG', import.meta.url).href,
  },
  {
    name: 'Lightroom Desktop',
    role: 'RAW Workflow',
    logo: new URL('../assets/images/lightroom.PNG', import.meta.url).href,
  },
  {
    name: 'Procreate',
    role: 'Illustration',
    logo: new URL('../assets/images/procreate.PNG', import.meta.url).href,
  },
  {
    name: 'Procreate Dreams',
    role: '2D Animation',
    logo: new URL('../assets/images/procreateDreams.PNG', import.meta.url).href,
  },
  {
    name: 'LumaFusion',
    role: 'Video Editor',
    logo: new URL('../assets/images/lumafusion.PNG', import.meta.url).href,
  },
]);

// Maintain photoTools as an alias
const photoTools = creativeTools;

const currentPhotoIndex = ref(0);
const currentVideoIndex = ref(0);

const {
  containerRef: carouselRef,
  trackRef: carouselTrackRef,
  canScrollLeft,
  canScrollRight,
  isDragging,
  updateScrollButtons: onCarouselScroll,
  prevSlide: scrollPrev,
  nextSlide: scrollNext,
  handleMouseDown,
  handleMouseMove,
  handleMouseLeave,
} = useCardCarousel();

const INTERVAL_MS = 3000;
let startTime = Date.now();
let worker = null;
let fallbackInterval = null;

const syncPhotoToTime = () => {
  const total = photographyImages.value.length;
  if (!total) return;
  const elapsed = Date.now() - startTime;
  currentPhotoIndex.value = Math.floor(elapsed / INTERVAL_MS) % total;
};

const prevPhoto = () => {
  const total = photographyImages.value.length;
  if (!total) return;
  currentPhotoIndex.value =
    currentPhotoIndex.value === 0
      ? total - 1
      : currentPhotoIndex.value - 1;
  startTime = Date.now() - currentPhotoIndex.value * INTERVAL_MS;
};

const nextPhoto = () => {
  const total = photographyImages.value.length;
  if (!total) return;
  currentPhotoIndex.value =
    currentPhotoIndex.value === total - 1
      ? 0
      : currentPhotoIndex.value + 1;
  startTime = Date.now() - currentPhotoIndex.value * INTERVAL_MS;
};

const prevVideo = () => {
  currentVideoIndex.value =
    currentVideoIndex.value === videographyImages.value.length - 1
      ? 0
      : currentVideoIndex.value - 1;
};

const nextVideo = () => {
  currentVideoIndex.value =
    currentVideoIndex.value === videographyImages.value.length - 1
      ? 0
      : currentVideoIndex.value + 1;
};

const startAutoScroll = () => {
  // Use a dedicated Web Worker timer so background tab throttling doesn't freeze the auto-scroll
  try {
    const workerScript = `
      let timer = null;
      self.onmessage = function(e) {
        if (e.data === 'start') {
          clearInterval(timer);
          timer = setInterval(() => {
            self.postMessage('tick');
          }, ${INTERVAL_MS});
        } else if (e.data === 'stop') {
          clearInterval(timer);
        }
      };
    `;
    const blob = new Blob([workerScript], { type: 'application/javascript' });
    const workerUrl = URL.createObjectURL(blob);
    worker = new Worker(workerUrl);

    worker.onmessage = () => {
      syncPhotoToTime();
    };

    worker.postMessage('start');
  } catch (err) {
    fallbackInterval = setInterval(syncPhotoToTime, INTERVAL_MS);
  }
};

const stopAutoScroll = () => {
  if (worker) {
    worker.postMessage('stop');
    worker.terminate();
    worker = null;
  }
  if (fallbackInterval) {
    clearInterval(fallbackInterval);
    fallbackInterval = null;
  }
};

const handleVisibilityChange = () => {
  syncPhotoToTime();
};

const preloadImages = () => {
  photographyImages.value.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
};

onMounted(() => {
  preloadImages();
  startAutoScroll();
  document.addEventListener('visibilitychange', handleVisibilityChange);
  window.addEventListener('pageshow', handleVisibilityChange);
  window.addEventListener('focus', handleVisibilityChange);
});

onUnmounted(() => {
  stopAutoScroll();
  document.removeEventListener('visibilitychange', handleVisibilityChange);
  window.removeEventListener('pageshow', handleVisibilityChange);
  window.removeEventListener('focus', handleVisibilityChange);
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
  background: linear-gradient(180deg, #ffe0eb 0%, #fff8fa 100%);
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
  color: var(--text-secondary-color);
  line-height: calc(1.6 * var(--line-height-scale));
  margin-top: 0;
  margin-bottom: 0;
  padding-bottom: 1.5rem;
  text-align: left;
  max-width: 100%;
}

/* Showcase Carousel Cards (Matching Technical Skills) */
.carousel-container {
  width: 100%;
  position: relative;
}

.carousel-viewport {
  width: calc(100% + 80px);
  margin: -24px -40px -16px -40px;
  padding: 24px 0 24px 0;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 40px;
  -webkit-overflow-scrolling: touch;
  cursor: grab;
  scrollbar-width: none;
  -ms-overflow-style: none;
  box-sizing: border-box;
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
  gap: 24px;
  width: max-content;
  padding: 0 40px;
  box-sizing: border-box;
}

.showcase-card {
  width: 440px;
  max-width: 85vw;
  flex-shrink: 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  display: flex;
  flex-direction: column;
  position: relative;
  user-select: none;
  -webkit-user-drag: none;
}

.carousel-viewport.is-dragging .showcase-card {
  pointer-events: none;
  cursor: grabbing;
}

.card-visual-frame {
  width: 100%;
  aspect-ratio: 3 / 2;
  border-radius: 16.5px;
  overflow: hidden;
  position: relative;
  background-color: #f3f4f6;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
}

.creative-card-image {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.card-caption {
  margin-top: 14px;
  line-height: calc(1.5 * var(--line-height-scale));
  font-size: 0.9875rem;
}

.caption-title {
  font-weight: 600;
  color: #111827;
  margin-right: 4px;
}

.caption-desc {
  font-weight: 400;
  color: var(--text-secondary-color);
}

.see-more-link {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 0.4rem;
  margin-top: 0.5rem;
  font-family: 'Google Sans', sans-serif;
  font-size: 0.92rem;
  font-weight: 600;
  color: #111827;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.see-more-icon {
  width: 17px;
  height: 17px;
  flex-shrink: 0;
}

.see-more-link:hover {
  opacity: 0.7;
  text-decoration: underline;
}

.carousel-nav-row {
  display: none;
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

.slide-enter-active,
.slide-leave-active {
  transition: all 1.1s ease;
}

.slide-enter-from {
  transform: translateX(100%);
}

.slide-enter-to {
  transform: translateX(0);
}

.slide-leave-from {
  transform: translateX(0);
}

.slide-leave-to {
  transform: translateX(-100%);
}

/* --- Creative Tools Marquee (Styled Identically to Technical Skills) --- */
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
  color: var(--text-secondary-color);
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

@keyframes marquee-scroll {
  0% {
    transform: translateX(0);
  }

  100% {
    transform: translateX(-33.333333%);
  }
}

.tech-pill {
  min-width: 184px;
  height: 66px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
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
  line-height: calc(1.2 * var(--line-height-scale));
  white-space: nowrap;
}

.tech-role {
  font-size: 0.72rem;
  color: var(--text-secondary-color);
  font-weight: 500;
  line-height: calc(1.2 * var(--line-height-scale));
}

@media (max-width: 1024px) {
  .viewport-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .carousel-viewport {
    width: calc(100% + var(--page-pad-x, 16px) * 2);
    margin: -24px calc(var(--page-pad-x, 16px) * -1) -16px calc(var(--page-pad-x, 16px) * -1);
    padding: 24px 0 24px 0;
    scroll-padding: 0 var(--page-pad-x, 16px);
  }

  .carousel-track {
    padding: 0 var(--page-pad-x, 16px);
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: 32px 16px 80px;
  }

  .carousel-viewport {
    width: calc(100% + 32px);
    margin: -24px -16px -16px -16px;
    padding: 24px 0 24px 0;
    scroll-padding: 0 16px;
  }

  .carousel-track {
    padding: 0 16px;
  }
}
</style>
