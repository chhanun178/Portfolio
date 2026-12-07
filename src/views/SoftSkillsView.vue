<template>
  <section ref="sectionRef" class="viewport-section soft-skills-section" aria-label="Soft Skills">
    <div class="content-wrapper">
      <h1 class="page-title">{{ t.softSkills.title }}</h1>

      <div class="soft-skills-stage">
        <!-- Left Arrow -->
        <button type="button" class="nav-arrow nav-arrow-left" @click="prevSkill" aria-label="Previous soft skill">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <!-- Centered Editorial Slide -->
        <div class="soft-skills-content">
          <Transition :name="transitionName">
            <div :key="currentIndex" class="soft-skill-slide">
              <p class="skill-eyebrow">
                {{ currentSkill.eyebrow }}
              </p>
              <h2 class="skill-headline">
                {{ currentSkill.headline }}
              </h2>
              <p class="skill-body">
                {{ currentSkill.bodyBefore }}
                <strong class="skill-highlight">{{ currentSkill.highlight }}</strong>
                {{ currentSkill.bodyAfter }}
              </p>
            </div>
          </Transition>
        </div>

        <!-- Right Arrow -->
        <button type="button" class="nav-arrow nav-arrow-right" @click="nextSkill" aria-label="Next soft skill">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      <!-- Timing Indicator & Play/Pause Controls -->
      <div class="soft-skills-controls">
        <div class="timing-pill" role="tablist" aria-label="Soft skills slides">
          <button
            v-for="(skill, index) in softSkills"
            :key="skill.eyebrow"
            type="button"
            class="timing-dot"
            :class="{ 'is-active': index === currentIndex }"
            role="tab"
            :aria-selected="index === currentIndex"
            :aria-label="`Go to ${skill.eyebrow}`"
            @click="goToSkill(index)"
          >
            <span
              v-if="index === currentIndex"
              :key="timerKey"
              class="dot-progress"
              :class="{ 'is-paused': isPaused || !hasStarted }"
              :style="{
                animationDuration: `${SLIDE_DURATION_MS}ms`,
                animationDelay: `-${progressOffsetMs}ms`,
              }"
            ></span>
          </button>
        </div>

        <button
          type="button"
          class="play-pause-btn"
          @click="togglePlay"
          :aria-label="isPaused ? 'Play soft skills slideshow' : 'Pause soft skills slideshow'"
          :title="isPaused ? 'Play' : 'Pause'"
        >
          <!-- Play icon -->
          <svg v-if="isPaused" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <polygon points="7 5 19 12 7 19 7 5" />
          </svg>
          <!-- Pause icon -->
          <svg v-else viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <rect x="6" y="5" width="4" height="14" rx="1" />
            <rect x="14" y="5" width="4" height="14" rx="1" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { t } from '@/composables/useLanguage';

const softSkills = computed(() => t.value.softSkills.items);

const SLIDE_DURATION_MS = 11000;

const sectionRef = ref(null);
const currentIndex = ref(0);
const transitionName = ref('push-next');
const isPaused = ref(false);
const hasStarted = ref(false);
const timerKey = ref(0);
const progressOffsetMs = ref(0);

let timeoutId = null;
let slideStartedAt = 0;
let elapsedBeforePauseMs = 0;
let visibilityObserver = null;

const currentSkill = computed(() => softSkills.value[currentIndex.value]);

function disconnectObserver() {
  if (visibilityObserver) {
    visibilityObserver.disconnect();
    visibilityObserver = null;
  }
}

function startSlideshow() {
  if (hasStarted.value) return;
  hasStarted.value = true;
  disconnectObserver();
  elapsedBeforePauseMs = 0;
  slideStartedAt = Date.now();
  syncVisualBar(0);
  scheduleNextTick();
}

function clearSlideTimeout() {
  if (timeoutId !== null) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
}

function getCurrentElapsedMs() {
  if (!hasStarted.value || isPaused.value) {
    return elapsedBeforePauseMs;
  }
  return elapsedBeforePauseMs + (Date.now() - slideStartedAt);
}

function syncVisualBar(offsetMs = 0) {
  progressOffsetMs.value = Math.max(0, Math.min(SLIDE_DURATION_MS, offsetMs));
  timerKey.value += 1;
}

function scheduleNextTick() {
  clearSlideTimeout();
  if (!hasStarted.value || isPaused.value) return;

  const remaining = Math.max(0, SLIDE_DURATION_MS - getCurrentElapsedMs());
  timeoutId = setTimeout(handleTimerTick, remaining);
}

function handleTimerTick() {
  if (!hasStarted.value || isPaused.value) return;

  const totalElapsed = getCurrentElapsedMs();
  const steps = Math.max(1, Math.floor(totalElapsed / SLIDE_DURATION_MS));
  const remainder = totalElapsed % SLIDE_DURATION_MS;

  transitionName.value = 'push-next';
  currentIndex.value = (currentIndex.value + steps) % softSkills.value.length;
  elapsedBeforePauseMs = 0;
  slideStartedAt = Date.now() - remainder;
  syncVisualBar(remainder);
  scheduleNextTick();
}

function resetTimer() {
  if (!hasStarted.value) {
    hasStarted.value = true;
    disconnectObserver();
  }
  elapsedBeforePauseMs = 0;
  slideStartedAt = Date.now();
  syncVisualBar(0);
  scheduleNextTick();
}

function nextSkill() {
  transitionName.value = 'push-next';
  currentIndex.value = (currentIndex.value + 1) % softSkills.value.length;
  resetTimer();
}

function prevSkill() {
  transitionName.value = 'push-prev';
  currentIndex.value = (currentIndex.value - 1 + softSkills.value.length) % softSkills.value.length;
  resetTimer();
}

function goToSkill(index) {
  if (index === currentIndex.value) {
    resetTimer();
    return;
  }
  transitionName.value = index > currentIndex.value ? 'push-next' : 'push-prev';
  currentIndex.value = index;
  resetTimer();
}

function togglePlay() {
  if (!hasStarted.value) {
    startSlideshow();
    return;
  }
  if (isPaused.value) {
    isPaused.value = false;
    slideStartedAt = Date.now();
    scheduleNextTick();
  } else {
    elapsedBeforePauseMs = Math.min(SLIDE_DURATION_MS, getCurrentElapsedMs());
    isPaused.value = true;
    clearSlideTimeout();
  }
}

function handleVisibilityChange() {
  if (document.visibilityState !== 'visible' || !hasStarted.value || isPaused.value) return;

  const totalElapsed = getCurrentElapsedMs();
  if (totalElapsed >= SLIDE_DURATION_MS) {
    handleTimerTick();
  } else {
    syncVisualBar(totalElapsed);
    scheduleNextTick();
  }
}

onMounted(() => {
  document.addEventListener('visibilitychange', handleVisibilityChange);

  if (typeof IntersectionObserver !== 'undefined' && sectionRef.value) {
    visibilityObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startSlideshow();
        }
      },
      { threshold: 0.25 }
    );
    visibilityObserver.observe(sectionRef.value);
  } else {
    startSlideshow();
  }
});

onUnmounted(() => {
  disconnectObserver();
  clearSlideTimeout();
  document.removeEventListener('visibilitychange', handleVisibilityChange);
});
</script>

<style scoped>
.soft-skills-section {
  background: linear-gradient(180deg, #dcd9ff 0%, #f6f7ff 100%);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--section-padding-top, 32px) 16px 60px;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.page-title {
  font-size: 40px;
  font-weight: 600;
  text-align: left;
  margin-top: 0;
  margin-bottom: 8px;
}

.soft-skills-stage {
  position: relative;
  width: 100%;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: clamp(16px, 3vw, 48px);
  padding-bottom: clamp(32px, 6vh, 64px);
}

.soft-skills-content {
  position: relative;
  overflow: hidden;
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: clamp(260px, 38vh, 360px);
}

.soft-skill-slide {
  width: 100%;
  max-width: 820px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.skill-eyebrow {
  margin: 0 0 14px;
  font-size: clamp(16px, 1.5vw, 21px);
  font-weight: 500;
  letter-spacing: -0.01em;
  line-height: 1.3;
  color: #1d1d1f;
}

.skill-headline {
  margin: 0 0 clamp(18px, 2.8vh, 28px);
  font-size: clamp(34px, 5vw, 72px);
  font-weight: 600;
  line-height: 1.06;
  letter-spacing: -0.03em;
  color: #1d1d1f;
  max-width: 16ch;
}

.skill-body {
  margin: 0;
  font-size: clamp(15.5px, 1.45vw, 20px);
  font-weight: 400;
  line-height: 1.55;
  letter-spacing: -0.01em;
  color: var(--text-secondary-color);
  max-width: 680px;
}

.skill-highlight {
  color: #1d1d1f;
  font-weight: 600;
}

.nav-arrow {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  color: #1f2937;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
  user-select: none;
}

.nav-arrow:hover {
  background: #ffffff;
  transform: scale(1.08);
}

.nav-arrow:active {
  transform: scale(0.95);
}

.nav-arrow:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.nav-arrow svg {
  width: 15px;
  height: 15px;
}

/* Simultaneous left/right push transitions */
.push-next-enter-active,
.push-next-leave-active,
.push-prev-enter-active,
.push-prev-leave-active {
  will-change: transform, opacity;
  transition:
    transform 0.95s cubic-bezier(0.16, 1, 0.3, 1),
    opacity 0.8s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.push-next-leave-active,
.push-prev-leave-active {
  position: absolute;
  left: 0;
  right: 0;
  pointer-events: none;
}

.push-next-enter-from {
  opacity: 0;
  transform: translate3d(100%, 0, 0);
}

.push-next-leave-to {
  opacity: 0;
  transform: translate3d(-100%, 0, 0);
}

.push-prev-enter-from {
  opacity: 0;
  transform: translate3d(-100%, 0, 0);
}

.push-prev-leave-to {
  opacity: 0;
  transform: translate3d(100%, 0, 0);
}

/* Timing Indicator Pill & Play/Pause Button */
.soft-skills-controls {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-top: 12px;
}

.timing-pill {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  height: 36px;
  padding: 0 22px;
  border-radius: 999px;
  background-color: rgba(232, 232, 237, 0.9);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.timing-dot {
  position: relative;
  width: 8px;
  height: 8px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background-color: #6e6e73;
  cursor: pointer;
  overflow: hidden;
  transition:
    width 0.35s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.2s ease;
}

.timing-dot:hover {
  background-color: #515154;
}

.timing-dot.is-active {
  width: 48px;
  background-color: #6e6e73;
}

.dot-progress {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background-color: #1d1d1f;
  transform: translate3d(-100%, 0, 0);
  will-change: transform;
  animation-name: dot-fill;
  animation-timing-function: linear;
  animation-fill-mode: forwards;
}

.dot-progress.is-paused {
  animation-play-state: paused;
}

@keyframes dot-fill {
  from {
    transform: translate3d(-100%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

.play-pause-btn {
  width: 36px;
  height: 36px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: rgba(232, 232, 237, 0.85);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  color: #1d1d1f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.play-pause-btn:hover {
  background-color: rgba(220, 220, 226, 0.95);
  transform: scale(1.05);
}

.play-pause-btn:active {
  transform: scale(0.96);
}

.play-pause-btn:focus-visible,
.timing-dot:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.play-pause-btn svg {
  width: 14px;
  height: 14px;
}

@media (max-width: 1024px) {
  .soft-skills-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .skill-body {
    font-size: 1.05rem;
  }
}

@media (max-width: 768px) {
  .soft-skills-section {
    padding: var(--section-padding-top, 24px) 16px 44px;
  }

  .soft-skills-stage {
    justify-content: center;
    padding-bottom: 0;
  }

  .soft-skills-content {
    width: 100%;
    min-height: 260px;
  }

  .nav-arrow {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {

  .push-next-enter-active,
  .push-next-leave-active,
  .push-prev-enter-active,
  .push-prev-leave-active {
    transition: none;
  }
}
</style>
