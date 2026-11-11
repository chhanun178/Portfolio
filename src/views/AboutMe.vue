<template>
  <section id="about" class="hero-container" ref="aboutSection">
    <!-- Top-left content: Name and Description -->
    <div class="content-wrapper">
      <div class="hero-content">
        <!-- Name on top left -->
        <h1 class="title hero-title" :class="{ 'animate-reveal': isVisible }">
          NOY CHHANUN
        </h1>

        <!-- Description on top left -->
        <p class="description hero-subtitle" :class="{ 'animate-reveal': isVisible }">
          I am a Computer Science student aspiring to build premium Full-Stack Web Applications,
          sleek Mobile Apps, and clean User Interfaces. I focus on writing maintainable code
          and creating delightful user experiences.
        </p>
      </div>
    </div>

    <!-- Profile image anchored to the bottom right -->
    <div class="hero-image-wrapper">
      <img :src="profileImg" alt="Noy Chhanun" class="hero-profile-image" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import profileImg from '@/assets/images/Profile_New_NoBG.png';

const isVisible = ref(false);
const aboutSection = ref(null);

onMounted(() => {
  isVisible.value = true;
});
</script>

<style scoped>
.hero-container {
  position: relative;
  width: 100%;
  scroll-margin-top: 0;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  padding: calc(var(--navbar-height, 44px) + var(--hero-padding-top, 1.5rem)) 0.75rem 2rem;

  /* Sky color gradient that matches the exact blue sky in the image */
  background:
    radial-gradient(ellipse 80% 70% at 85% 85%, #697aa6 0%, #768ebf 40%, transparent 80%),
    linear-gradient(135deg, #e4effc 0%, #bdd7f5 30%, #8bafe0 65%, #697aa6 100%);
}

/* Top-left text content aligned with the other sections */
.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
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
  max-width: 580px;
  width: 100%;
  margin-top: 1.75rem;
  margin-left: 2rem;
}

.title {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: clamp(2.8rem, 5.2vw, 4.8rem);
  font-weight: 700;
  line-height: 1.05;
  color: #0f172a;
  margin: 0 0 1.25rem 0;
  letter-spacing: -0.02em;
  text-align: left;
}

.description {
  color: #1e293b;
  font-size: clamp(1.05rem, 1.4vw, 1.22rem);
  font-weight: 450;
  line-height: 1.7;
  margin: 0;
  text-align: left;
  max-width: 520px;
}

/* Profile image anchored to the bottom right */
.hero-image-wrapper {
  position: absolute;
  right: 0;
  bottom: 0;
  width: min(74vw, 1150px);
  max-height: 78vh;
  display: flex;
  justify-content: flex-end;
  align-items: flex-end;
  z-index: 2;
  pointer-events: none;
  line-height: 0;
}

.hero-profile-image {
  position: relative;
  z-index: 2;
  display: block;
  width: 100%;
  height: 100%;
  max-height: 78vh;
  object-fit: contain;
  object-position: right bottom;
}

/* Smooth, clean text reveal */
.hero-title {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.hero-title.animate-reveal {
  opacity: 1;
  transform: translateY(0);
}

.hero-subtitle {
  opacity: 0;
  transform: translateY(14px);
  transition: opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s, transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s;
}

.hero-subtitle.animate-reveal {
  opacity: 1;
  transform: translateY(0);
}

/* Responsive adjustments */
@media (max-width: 900px) {
  .hero-container {
    padding: calc(var(--navbar-height, 52px) + 2rem) 0.75rem 1.5rem;
    flex-direction: column;
    justify-content: flex-start;
    align-items: center;
  }

  .hero-content {
    max-width: 100%;
    margin-top: 0.5rem;
    margin-left: 0;
  }

  .hero-image-wrapper {
    width: min(88vw, 560px);
    max-height: 54vh;
  }
}

@media (max-width: 600px) {
  .hero-container {
    padding: calc(var(--navbar-height, 52px) + 1.5rem) 0.75rem 1rem;
  }

  .title {
    font-size: 2.5rem;
    margin-bottom: 0.85rem;
  }

  .description {
    font-size: 0.98rem;
    line-height: 1.6;
  }

  .hero-image-wrapper {
    width: min(95vw, 420px);
    max-height: 48vh;
  }
}
</style>
