<template>
  <section id="internship" class="viewport-section feed-preview-section">
    <div class="content-wrapper">
      <h1 class="page-title">{{ t.nav.internship }}</h1>

      <div class="feed-preview-container">
        <DualProductSection :data="feedCalculatorData.dualProductSection" />

        <div class="learn-more-wrap">
          <router-link to="/year-4-internship" class="learn-more-btn">
            <span>Learn More</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
              stroke="currentColor" class="learn-more-icon" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </router-link>
          <a href="https://presentation.noychhanun.site/" target="_blank" rel="noopener noreferrer"
            class="learn-more-btn">
            <span>Slide Presentation</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
              stroke="currentColor" class="learn-more-icon" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import DualProductSection from '@/components/internship/DualProductSection.vue';
import { feedCalculatorData } from '@/data/internship/FeedCalculator.js';
import { t } from '@/composables/useLanguage';
</script>

<style scoped>
.feed-preview-section {
  width: 100%;
  min-height: calc(100svh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 56px;
  background: linear-gradient(180deg, #dcf5e6 0%, #f6faf7 100%);
  box-sizing: border-box;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
}

.page-title {
  font-size: 40px;
  font-weight: 600;
  text-align: left;
  color: #000;
  margin-top: 0;
  margin-bottom: 16px;
}

.feed-preview-container {
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.learn-more-wrap {
  /* margin-top: 28px; */
  display: flex;
  justify-content: center;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.learn-more-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 22px;
  box-sizing: border-box;
  border-radius: 999px;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  color: #1f2937;
  font-size: 0.95rem;
  font-weight: 500;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease, box-shadow 0.2s ease;
  user-select: none;
}

.learn-more-btn:hover {
  background: #ffffff;
  transform: scale(1.025);
}

.learn-more-btn:active {
  transform: scale(0.96);
}

.learn-more-btn:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.learn-more-icon {
  width: 15px;
  height: 15px;
}

.feed-preview-container :deep(.classic-device-frame.is-mobile) {
  width: clamp(64.8px, 15.3vw, 157.5px);
}

.feed-preview-container :deep(.classic-device-frame.is-desktop) {
  width: clamp(198px, 57.6vw, 648px);
}

@media (max-width: 1024px) {
  .feed-preview-section {
    min-height: calc(100svh - var(--navbar-height, 48px));
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .feed-preview-container :deep(.classic-device-frame.is-mobile) {
    width: clamp(57.6px, 14.85vw, 144px);
  }

  .feed-preview-container :deep(.classic-device-frame.is-desktop) {
    width: clamp(184.5px, 59.4vw, 576px);
  }
}

@media (max-width: 768px) {
  .feed-preview-section {
    padding: 32px 16px 80px;
  }

  .page-title {
    font-size: 2.5rem;
    margin-bottom: 12px;
    padding-bottom: 128px;
  }

  .learn-more-wrap {
    margin-top: 72px;
  }
}

@media (max-width: 360px) {
  .feed-preview-container :deep(.classic-device-frame.is-mobile) {
    width: 52.2px;
  }

  .feed-preview-container :deep(.classic-device-frame.is-desktop) {
    width: 193.5px;
  }
}
</style>
