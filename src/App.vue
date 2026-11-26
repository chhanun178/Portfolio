<script setup>
import { onMounted, onUnmounted, nextTick } from 'vue';
import { RouterView } from 'vue-router';
import NavBar from './components/layout/NavBar.vue';
import { isGrayTheme } from './composables/useTheme';

let sectionObserver = null;

const initSectionFade = async () => {
  await nextTick();

  const sections = document.querySelectorAll('section');

  if (!sections.length) {
    return;
  }

  sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('section-visible');
          sectionObserver.unobserve(entry.target);
        }
      });
    },
    {
      root: null,
      rootMargin: '0px 0px -15% 0px',
      threshold: 0.15,
    },
  );

  sections.forEach((section) => sectionObserver.observe(section));
};

onMounted(() => {
  initSectionFade();
});

onUnmounted(() => {
  if (sectionObserver) {
    sectionObserver.disconnect();
  }
});
</script>

<template>
  <NavBar />

  <main class="main-content" :class="{ 'theme-gray': isGrayTheme }">
    <RouterView />
  </main>
</template>

<style>
/* Global theme-gray override for all section backgrounds */
html.theme-gray .hero-container,
html.theme-gray .viewport-section,
body.theme-gray .hero-container,
body.theme-gray .viewport-section,
.main-content.theme-gray .hero-container,
.main-content.theme-gray .viewport-section,
.theme-gray section {
  background: #f5f5f7 !important;
  background-image: none !important;
  background-color: #f5f5f7 !important;
}
</style>

<style scoped>
.main-content {
  width: 100%;
  overflow-x: hidden;
}
</style>
