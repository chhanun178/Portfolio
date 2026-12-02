<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Creative Work</h1>
      <p class="page-description">
        Photography and digital design proving I care about aesthetics and user experience just as much as clean code.
      </p>

      <div class="creative-grid">
        <div class="creative-column">
          <div class="media-box">
            <Transition name="slide">
              <img :key="currentPhotoIndex" :src="photographyImages[currentPhotoIndex]" class="images"
                alt="Photography Showcase" />
            </Transition>
          </div>
          <p class="creative-card-desc">
            I love capturing natural light, quiet landscapes, and everyday moments through a lens—turning fleeting scenes into lasting stories.
          </p>
          <a href="https://galleryalbum.noychhanun.site/" target="_blank" rel="noopener noreferrer"
            class="see-more-link">
            <span>See more images</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
              stroke="currentColor" class="see-more-icon" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
            </svg>
          </a>
        </div>

        <div class="creative-column">
          <div class="media-box">
            <img :src="videographyImages[currentVideoIndex]" class="images" alt="Videography Showcase" />
          </div>
          <p class="creative-card-desc">
            I enjoy filming and editing short documentaries, blending pacing, sound, and color to bring travel memories to life.
          </p>
          <a href="https://youtu.be/13k95eMOuak?si=hyOwNX_zslKrgd8b" target="_blank" rel="noopener noreferrer"
            class="see-more-link">
            <span>See the video</span>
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

      <!-- Creative Tools Section (styled identically to Technical Skills) -->
      <div class="marquee-section">
        <div class="marquee-header">
          <span class="marquee-title">Creative Tools & Apps</span>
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
  background: linear-gradient(180deg, #fdcde8 0%, #FAF5FF 100%);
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

.creative-grid {
  display: flex;
  gap: 4rem;
}

.creative-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.media-box {
  width: 100%;
  aspect-ratio: 3 / 2;
  background-color: #f3f4f6;
  border-radius: 7.5px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.media-box img.images {
  position: absolute;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.see-more-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin-top: 0.35rem;
  font-family: 'Google Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.see-more-icon {
  width: 18px;
  height: 18px;
  flex-shrink: 0;
}

.see-more-link:hover {
  opacity: 0.7;
  text-decoration: underline;
}

.creative-card-desc {
  font-size: 0.9rem;
  line-height: 1.5;
  color: #4b5563;
  margin: 0.75rem 0 0;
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
  margin-top: 3rem;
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

@keyframes marquee-scroll {
  0% {
    transform: translateX(-33.333333%);
  }

  100% {
    transform: translateX(0);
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
}

.tech-role {
  font-size: 0.72rem;
  color: #6b7280;
  font-weight: 500;
  line-height: 1.2;
}

@media (min-width: 768px) and (max-width: 1024px) {
  .see-more-icon {
    display: none;
  }
}

@media (max-width: 1024px) {
  .viewport-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .creative-grid {
    gap: 24px;
  }
}

@media (max-width: 640px) {
  .creative-grid {
    flex-direction: column;
    align-items: center;
    gap: 2.5rem;
  }

  .creative-column {
    width: 518px;
    max-width: 100%;
    align-items: center;
    text-align: center;
  }
}

@media (max-width: 480px) {
  .viewport-section {
    padding: var(--section-padding-top, 24px) 16px 44px;
  }

  .marquee-section {
    margin-top: 2.25rem;
  }
}
</style>
