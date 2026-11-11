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
        </div>

        <div class="creative-column">
          <div class="media-box">
            <img :src="videographyImages[currentVideoIndex]" class="images" alt="Videography Showcase" />
          </div>
        </div>
      </div>

      <!-- Creative Tools Section (styled identically to Technical Skills) -->
      <div class="tools-grid">
        <div v-for="tool in creativeTools" :key="tool.name" class="tool-item">
          <img :src="tool.logo" :alt="tool.name" class="tool-icon" />
          <h3 class="tool-name">{{ tool.name }}</h3>
          <p class="tool-desc">{{ tool.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const photographyImages = ref([
  new URL('@/assets/photography/sunrise.png', import.meta.url).href,
  new URL('@/assets/photography/water.png', import.meta.url).href,
  new URL('@/assets/photography/small-flower.png', import.meta.url).href,
  new URL('@/assets/photography/stars.png', import.meta.url).href,
  new URL('@/assets/photography/royal-palace.png', import.meta.url).href,
  new URL('@/assets/photography/dack.png', import.meta.url).href,
  new URL('@/assets/photography/nature.png', import.meta.url).href,
  new URL('@/assets/photography/sunset.png', import.meta.url).href,
  new URL('@/assets/photography/speaker.png', import.meta.url).href,
  new URL('@/assets/photography/flower.png', import.meta.url).href,
  new URL('@/assets/photography/small-water.png', import.meta.url).href,
  new URL('@/assets/photography/big-water.png', import.meta.url).href,
  new URL('@/assets/photography/buffalo.png', import.meta.url).href,
  new URL('@/assets/photography/boat.png', import.meta.url).href,
  new URL('@/assets/photography/animal.png', import.meta.url).href,
]);

const videographyImages = ref([
  new URL('@/assets/videography/editing1.png', import.meta.url).href,
]);

const creativeTools = ref([
  {
    name: 'Photomator',
    description: 'Advanced photo editing, machine-learning enhancements, and color grading.',
    logo: new URL('@/assets/images/photomator.png', import.meta.url).href,
  },
  {
    name: 'Pixelmator',
    description: 'Layer-based image editing, graphic design, and precise vector illustration.',
    logo: new URL('@/assets/images/pixelmator.png', import.meta.url).href,
  },
  {
    name: 'Adobe Lightroom for iPad',
    description: 'Professional RAW processing, tone curve management, and color calibration.',
    logo: new URL('@/assets/images/lightroom.png', import.meta.url).href,
  },
  {
    name: 'Moment Camera',
    description: 'Manual camera controls, custom profiles, and computational photography.',
    logo: new URL('@/assets/images/moment1.png', import.meta.url).href,
  },
  {
    name: 'Moment Camera Pro 2',
    description: 'Pro cinematic video capture, bitrate control, and audio monitoring.',
    logo: new URL('@/assets/images/moment2.png', import.meta.url).href,
  },
  {
    name: 'LumaFusion',
    description: 'Multitrack mobile video editing, motion graphics, and audio mastering.',
    logo: new URL('@/assets/images/lumafusion.png', import.meta.url).href,
  },
  {
    name: 'Procreate',
    description: 'Digital illustration, concept sketching, and expressive digital painting.',
    logo: new URL('@/assets/images/procreate.PNG', import.meta.url).href,
  },
  {
    name: 'Procreate Dreams',
    description: '2D animation, motion graphics, and frame-by-frame visual storytelling.',
    logo: new URL('@/assets/images/procreateDreams.PNG', import.meta.url).href,
  },
]);

// Maintain photoTools as an alias
const photoTools = creativeTools;

const currentPhotoIndex = ref(0);
const currentVideoIndex = ref(0);

const prevPhoto = () => {
  currentPhotoIndex.value =
    currentPhotoIndex.value === 0
      ? photographyImages.value.length - 1
      : currentPhotoIndex.value - 1;
};

const nextPhoto = () => {
  currentPhotoIndex.value =
    currentPhotoIndex.value === photographyImages.value.length - 1
      ? 0
      : currentPhotoIndex.value + 1;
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

let photoInterval;

onMounted(() => {
  photoInterval = setInterval(() => {
    nextPhoto();
  }, 3000);
});

onUnmounted(() => {
  clearInterval(photoInterval);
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
  border-radius: 10px;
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

/* --- Creative Tools Grid (Styled Identically to Technical Skills) --- */
.tools-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  column-gap: 2.2rem;
  row-gap: 2.8rem;
  margin-top: 3.5rem;
  width: 100%;
}

.tool-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.tool-icon {
  width: 48px;
  height: 48px;
  object-fit: contain;
  margin-bottom: 0.75rem;
  border-radius: 8px;
}

.tool-name {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 0.4rem 0;
}

.tool-desc {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #4b5563;
  margin: 0;
}

@media (max-width: 992px) {
  .creative-grid {
    flex-direction: column;
    gap: 4rem;
  }

  .creative-column {
    align-items: center;
    text-align: center;
  }
}

@media (max-width: 860px) {
  .tools-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .tools-grid {
    grid-template-columns: 1fr;
    row-gap: 2rem;
  }
}
</style>
