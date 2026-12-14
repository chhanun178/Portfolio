<script setup>
import { computed } from 'vue';
import { RouterView, useRoute } from 'vue-router';
import NavBar from './components/layout/NavBar.vue';
import WatercolorFloralBackground from './components/background/WatercolorFloralBackground.vue';
import { ENABLE_WATERCOLOR_BACKGROUND } from './components/background/backgroundConfig';
import { isGrayTheme, isDarkMode } from './composables/useTheme';
import { Analytics } from '@vercel/analytics/vue';
import { SpeedInsights } from '@vercel/speed-insights/vue';

const route = useRoute();
const hideNavBar = computed(
  () => route.path === '/individual-projects' || route.name === 'individual-projects',
);
</script>

<template>
  <Analytics />
  <SpeedInsights />
  <NavBar v-if="!hideNavBar" />

  <main
    class="main-content"
    :class="{
      'theme-gray': isGrayTheme,
      'theme-dark': isDarkMode && isGrayTheme,
      'has-watercolor-bg': ENABLE_WATERCOLOR_BACKGROUND,
    }"
  >
    <!-- <WatercolorFloralBackground v-if="ENABLE_WATERCOLOR_BACKGROUND" /> -->
    <RouterView />
  </main>
</template>

<style scoped>
.main-content {
  width: 100%;
  overflow-x: clip;
}
</style>
