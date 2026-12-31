<template>
  <div class="internship-page">
    <div class="back-btn-wrapper">
      <button type="button" class="back-btn" @click="goHome" aria-label="Back to Year 4 Internship">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
          stroke="currentColor" class="back-icon" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
    </div>

    <FeedCalculatorTemplate
      :project="feedCalculatorData"
      @back="goHome"
      @contact="goToContact"
    />
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import FeedCalculatorTemplate from '@/components/internship/FeedCalculatorTemplate.vue';
import { feedCalculatorData } from '@/data/internship/FeedCalculator.js';
import { useScrollReveal } from '@/composables/useScrollReveal';

useScrollReveal();

const router = useRouter();

const goHome = () => {
  router.push({ path: '/', hash: '#internship' });
};

const goToContact = () => {
  router.push('/#contact');
};

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' });
});
</script>

<style scoped>
.internship-page {
  width: 100%;
  min-height: 100svh;
  padding: var(--navbar-height, 44px) var(--page-pad-x, 16px) 0;
  box-sizing: border-box;
  overflow-x: clip;
  background-color: var(--section-bg-gray, #f5f5f7);
}

.back-btn-wrapper {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  padding: 24px 0 0;
  box-sizing: border-box;
  display: flex;
  justify-content: flex-start;
}

.back-btn {
  width: 36px;
  height: 36px;
  padding: 0;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  color: #1f2937;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease;
  user-select: none;
}

.back-btn:hover {
  background: #ffffff;
  transform: scale(1.08);
}

.back-btn:active {
  transform: scale(0.95);
}

.back-btn:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.back-icon {
  width: 15px;
  height: 15px;
}

@media (max-width: 1024px) {
  .internship-page {
    padding-top: var(--navbar-height, 48px);
  }
}
</style>
