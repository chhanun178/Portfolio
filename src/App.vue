<script setup>
import { onMounted, onUnmounted, nextTick } from 'vue';
import { RouterView } from 'vue-router';
import NavBar from './components/layout/NavBar.vue';
import { isGrayTheme } from './composables/useTheme';
import { Analytics } from '@vercel/analytics/vue';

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
  <Analytics />
  <NavBar />

  <main class="main-content" :class="{ 'theme-gray': isGrayTheme }">
    <RouterView />
  </main>
</template>

<style>
/* Smooth fade transition between light gray background and gradient colours */
.hero-container,
.viewport-section,
.main-content section {
  box-shadow: inset 0 0 0 5000px rgba(245, 245, 247, 0);
  transition:
    box-shadow 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.65s cubic-bezier(0.22, 1, 0.36, 1);
}

/* Global theme-gray override for all section backgrounds */
html.theme-gray .hero-container,
html.theme-gray .viewport-section,
body.theme-gray .hero-container,
body.theme-gray .viewport-section,
.main-content.theme-gray .hero-container,
.main-content.theme-gray .viewport-section,
.theme-gray section {
  box-shadow: inset 0 0 0 5000px rgba(245, 245, 247, 1) !important;
}
</style>

<style scoped>
.main-content {
  width: 100%;
  overflow-x: hidden;
}
</style>
