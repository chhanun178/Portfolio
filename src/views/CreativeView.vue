<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Creative Work</h1>

      <div class="creative-grid">
        <div class="creative-column">
          <div class="media-box">
            <Transition name="slide">
              <img
                :key="currentPhotoIndex"
                :src="photographyImages[currentPhotoIndex]"
                class="images"
                alt="Photography Showcase"
              />
            </Transition>
          </div>
        </div>

        <div class="creative-column">
          <div class="media-box">
            <img
              :src="videographyImages[currentVideoIndex]"
              class="images"
              alt="Videography Showcase"
            />
          </div>

          <div class="tools-section">
            <div v-for="tool in videoTools" :key="tool.name" class="tool-item">
              <img :src="tool.logo" :alt="tool.name" class="tool-logo" />
            </div>
          </div>
        </div>
      </div>
      <div class="tools-section">
        <div v-for="tool in photoTools" :key="tool.name" class="tool-item">
          <img :src="tool.logo" :alt="tool.name" class="tool-logo" />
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
  // new URL('@/assets/images/video-thumb2.jpg', import.meta.url).href,
  // new URL('@/assets/images/video-thumb3.jpg', import.meta.url).href,
]);

// const videoTools = ref([
//   {
//     name: 'LumaFusion',
//     logo: new URL('@/assets/images/lumafusion.png', import.meta.url).href,
//   },
// ]);

const photoTools = ref([
  {
    name: 'Photomator',
    logo: new URL('@/assets/images/photomator.png', import.meta.url).href,
  },
  {
    name: 'Pixelmator',
    logo: new URL('@/assets/images/pixelmator.png', import.meta.url).href,
  },
  {
    name: 'Lightroom',
    logo: new URL('@/assets/images/lightroom.png', import.meta.url).href,
  },
  {
    name: 'Moment Camera',
    logo: new URL('@/assets/images/moment1.png', import.meta.url).href,
  },
  {
    name: 'Moment Camera Pro 2',
    logo: new URL('@/assets/images/moment2.png', import.meta.url).href,
  },
  {
    name: 'LumaFusion',
    logo: new URL('@/assets/images/lumafusion.png', import.meta.url).href,
  },
]);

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
    currentVideoIndex.value === 0
      ? videographyImages.value.length - 1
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
  min-height: 85vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 25px 1.5rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #fdcde8 0%, #FAF5FF 100%);
}

.content-wrapper {
  max-width: 1000px;
  width: 100%;
  height: 30%;
}

.page-title {
  font-size: 40px;
  font-weight: 700;
  text-align: center;
  margin-top: 0;
  margin-bottom: 24px;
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

/* Tool Icon Styles Brought Over from SkillsView */
.tools-section {
  display: flex;
  justify-content: center;
  align-items: center;

  margin-top: 0.8rem;

  margin-bottom: 0;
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

/* .section-title {
  font-size: 28px;
  text-align: center;
  color: #111827;
  margin: 0;
} */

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
</style>
