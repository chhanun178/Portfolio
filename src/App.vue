<script setup>
import { RouterView } from 'vue-router';
import NavBar from './components/layout/NavBar.vue';
import { isGrayTheme } from './composables/useTheme';
import { Analytics } from '@vercel/analytics/vue';
</script>

<template>
  <Analytics />
  <NavBar />

  <main class="main-content" :class="{ 'theme-gray': isGrayTheme }">
    <RouterView />
  </main>
</template>

<style scoped>
.main-content {
  width: 100%;
  overflow-x: clip;
}
</style>
