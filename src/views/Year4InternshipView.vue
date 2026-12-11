<template>
  <div class="internship-page">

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

useScrollReveal({ preferNativeScrollDriven: true });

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
  padding-top: var(--navbar-height, 44px);
  background-color: var(--section-bg-gray, #f5f5f7);
}

@media (max-width: 1024px) {
  .internship-page {
    padding-top: var(--navbar-height, 48px);
  }
}
</style>
