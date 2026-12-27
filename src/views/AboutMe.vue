<template>
  <section id="about" class="hero-container" ref="aboutSection">
    <!-- Top-left content: Name and Description -->
    <div class="content-wrapper">
      <div class="hero-content">
        <!-- Name on top left -->
        <h1 class="title hero-title reveal" :class="{ 'is-revealed': isVisible && isImageLoaded }">
          {{ t.about.name }}
        </h1>

        <!-- Description on top left -->
        <p class="description hero-subtitle reveal" :class="{ 'is-revealed': isVisible && isImageLoaded }">
          {{ t.about.subtitle }}
        </p>
      </div>
    </div>

    <!-- Profile image aligned side-by-side on desktop, top-centered on mobile -->
    <div class="hero-image-wrapper reveal" :class="{ 'is-revealed': isVisible && isImageLoaded }">
      <img
        ref="profileImgRef"
        :src="profileImg"
        alt="Noy Chhanun"
        class="hero-profile-image"
        width="1200"
        height="800"
        fetchpriority="high"
        decoding="async"
        @load="onImageLoad"
        @error="onImageLoad"
      />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import profileImg from '@/assets/images/IMG_9650.AVIF';
import { t } from '@/composables/useLanguage';

const isVisible = ref(false);
const isImageLoaded = ref(false);
const aboutSection = ref(null);
const profileImgRef = ref(null);

const onImageLoad = () => {
  isImageLoaded.value = true;
};

onMounted(() => {
  isVisible.value = true;
  if (profileImgRef.value?.complete) {
    isImageLoaded.value = true;
  } else {
    setTimeout(() => {
      isImageLoaded.value = true;
    }, 1000);
  }
});
</script>

<style scoped>
.hero-container {
  position: relative;
  width: 100%;
  scroll-margin-top: 0;
  min-height: 100vh;
  min-height: 100lvh;
  overflow: hidden;
  box-sizing: border-box;
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: clamp(2rem, 4vw, 4rem);
  padding: calc(var(--navbar-height, 44px) + 2rem) 2rem 2rem;

  /* Light sky color gradient matching the soft pastel tone of other sections */
  background:
    radial-gradient(ellipse 80% 70% at 85% 85%, #c5d9f5 0%, #d7e6fa 45%, transparent 82%),
    linear-gradient(135deg, #f3f8ff 0%, #e4f0fd 38%, #d2e4fa 72%, #c2d7f5 100%);
}

/* Left text content aligned side-by-side with profile image on desktop */
.content-wrapper {
  margin: 0;
  flex: 1;
  max-width: 560px;
  width: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  z-index: 10;
  pointer-events: auto;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  max-width: 560px;
  width: 100%;
  margin-top: 0;
  margin-left: 0;
}

.title {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: clamp(2.8rem, 5.2vw, 4.8rem);
  font-weight: 700;
  line-height: calc(1.05 * var(--line-height-scale));
  color: #0f172a;
  margin: 0 0 1.25rem 0;
  text-align: left;
}

.description {
  color: var(--text-secondary-color);
  font-size: var(--section-desc-size, 1.05rem);
  font-weight: 450;
  line-height: calc(1.7 * var(--line-height-scale));
  margin: 0;
  text-align: left;
  max-width: 500px;
}

/* Profile image aligned side-by-side on the right on desktop */
.hero-image-wrapper {
  position: relative;
  right: auto;
  bottom: auto;
  flex: 1;
  max-width: 500px;
  width: auto;
  max-height: 74svh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
  pointer-events: none;
  line-height: 0;
}

.hero-profile-image {
  position: relative;
  z-index: 2;
  display: block;
  width: auto;
  max-width: 100%;
  height: auto;
  max-height: 74svh;
  object-fit: contain;
  object-position: center;
  border-radius: 10px;
}

/* Reveal animation is handled by global .reveal / .is-revealed in style.css */
.hero-title {
  --reveal-step: 0;
}

.hero-subtitle {
  --reveal-step: 1;
}

.hero-image-wrapper {
  --reveal-step: 2;
}

@media (max-width: 1024px) {
  .hero-container {
    --reveal-step-delay: 240ms;
  }
}

/* Responsive adjustments */
@media (min-width: 769px) and (max-width: 1024px) and (orientation: landscape) {
  .hero-container {
    padding: calc(var(--navbar-height, 48px) + 2rem) var(--page-pad-x, 32px) 2rem;
    gap: 2.5rem;
  }
}

@media (max-width: 1024px) and (orientation: portrait), (max-width: 768px) {
  .hero-container {
    padding: calc(var(--navbar-height, 48px) + 2rem) var(--page-pad-x, 16px) 1.5rem;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
    gap: 0;
  }

  .content-wrapper {
    flex: none;
    width: 100%;
    max-width: 1100px;
  }

  .hero-content {
    max-width: 100%;
    margin-top: 0.5rem;
    margin-left: 0;
  }

  .hero-image-wrapper {
    position: relative;
    right: auto;
    bottom: auto;
    flex: none;
    width: min(88vw, 560px);
    max-width: 100%;
    max-height: 54vh;
    margin-top: 2rem;
    justify-content: center;
    align-items: center;
  }

  .hero-profile-image {
    object-position: center;
  }
}

@media (max-width: 768px) {
  .hero-container {
    justify-content: center;
    padding: calc(var(--navbar-height, 48px) + 1.5rem) 16px 1.5rem;
  }

  .hero-image-wrapper {
    order: 1;
    --reveal-step: 0;
    margin-top: 0;
    margin-bottom: 2.75rem;
  }

  .content-wrapper {
    order: 2;
    align-items: center;
  }

  .hero-title {
    --reveal-step: 1;
  }

  .hero-subtitle {
    --reveal-step: 2;
  }

  .hero-content {
    align-items: center;
    text-align: center;
    margin-top: 0;
  }

  .title {
    margin-bottom: 1.75rem;
  }

  .title,
  .description {
    text-align: center;
  }

  .description {
    margin: 0 auto;
  }
}

@media (max-width: 600px) {
  .hero-container {
    padding: calc(var(--navbar-height, 48px) + 1.5rem) 16px 1.5rem;
  }

  .title {
    font-size: 2.5rem;
    margin-bottom: 1.6rem;
  }

  .description {
    font-size: var(--section-desc-size, 0.98rem);
    line-height: calc(1.6 * var(--line-height-scale));
  }

  .hero-image-wrapper {
    width: 100%;
    max-width: 420px;
    max-height: 48vh;
    margin-top: 0;
    margin-bottom: 2.5rem;
  }
}
</style>
