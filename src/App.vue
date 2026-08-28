<script setup>
import { onMounted, onUnmounted, nextTick } from 'vue';
import { RouterView } from 'vue-router';
import NavBar from './components/layout/NavBar.vue';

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

  <main class="main-content">
    <RouterView />
  </main>
</template>

<style scoped>
.main-content {
  width: 100%;
  overflow-x: hidden;
}
</style>
