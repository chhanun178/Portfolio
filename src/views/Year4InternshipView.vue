<template>
  <div class="internship-page">
    <div class="internship-top-bar">
      <button type="button" class="back-home-btn" @click="goHome">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor"
          class="back-icon" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
        <span>Back to Portfolio</span>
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
  router.push('/');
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
  background-color: var(--section-bg-gray, #f5f5f7);
}

.internship-top-bar {
  max-width: 1100px;
  margin: 0 auto;
  padding: calc(var(--navbar-height, 44px) + 20px) var(--page-pad-x, 16px) 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  box-sizing: border-box;
}

.back-home-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  background-color: #ffffff;
  color: #1d1d1f;
  font-family: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.back-home-btn:hover {
  background-color: #f0f0f3;
  transform: translateY(-1px);
}

.back-icon {
  width: 16px;
  height: 16px;
}

@media (max-width: 768px) {
  .internship-top-bar {
    padding-top: calc(var(--navbar-height, 48px) + 16px);
  }
}
</style>
