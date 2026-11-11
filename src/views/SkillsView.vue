<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Technical Skills</h1>
      <p class="page-description">
        The actual tech stack I use to build robust apps, clean APIs, and code your senior engineers will enjoy reviewing.
      </p>

      <div class="skills-columns-container">
        <!-- Front-end Knowledge Column -->
        <div class="knowledge-column">
          <h2 class="column-title">Front-end Knowledge</h2>

          <!-- Initial 4 Skills Grid -->
          <div class="skills-subgrid">
            <div v-for="skill in initialFrontendSkills" :key="skill.name" class="skill-item">
              <img :src="skill.logo" :alt="skill.name" class="skill-icon" />
              <h3 class="skill-name">{{ skill.name }}</h3>
              <p class="skill-desc">{{ skill.description }}</p>
            </div>
          </div>

          <!-- Expandable Extra Skills with smooth height & slow fade animation -->
          <div v-if="extraFrontendSkills.length > 0" class="expandable-wrapper"
            :class="{ 'is-expanded': showMoreFrontend }">
            <div class="expandable-inner">
              <div class="skills-subgrid extra-skills-grid">
                <div v-for="skill in extraFrontendSkills" :key="skill.name" class="skill-item">
                  <img :src="skill.logo" :alt="skill.name" class="skill-icon" />
                  <h3 class="skill-name">{{ skill.name }}</h3>
                  <p class="skill-desc">{{ skill.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div v-if="frontendSkills.length > 4" class="more-toggle-row">
            <button class="more-btn" type="button" @click="showMoreFrontend = !showMoreFrontend">
              <Transition name="fade-text" mode="out-in">
                <span :key="showMoreFrontend ? 'less' : 'more'" class="more-label">
                  {{ showMoreFrontend ? 'less' : 'more' }}
                </span>
              </Transition>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor" class="size-6 more-icon" :class="{ 'rotate-180': showMoreFrontend }">
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>
        </div>

        <!-- Back-end Knowledge Column -->
        <div class="knowledge-column">
          <h2 class="column-title">Back-end Knowledge</h2>

          <!-- Initial 4 Skills Grid -->
          <div class="skills-subgrid">
            <div v-for="skill in initialBackendSkills" :key="skill.name" class="skill-item">
              <img :src="skill.logo" :alt="skill.name" class="skill-icon" />
              <h3 class="skill-name">{{ skill.name }}</h3>
              <p class="skill-desc">{{ skill.description }}</p>
            </div>
          </div>

          <!-- Expandable Extra Skills with smooth height & slow fade animation -->
          <div v-if="extraBackendSkills.length > 0" class="expandable-wrapper"
            :class="{ 'is-expanded': showMoreBackend }">
            <div class="expandable-inner">
              <div class="skills-subgrid extra-skills-grid">
                <div v-for="skill in extraBackendSkills" :key="skill.name" class="skill-item">
                  <img :src="skill.logo" :alt="skill.name" class="skill-icon" />
                  <h3 class="skill-name">{{ skill.name }}</h3>
                  <p class="skill-desc">{{ skill.description }}</p>
                </div>
              </div>
            </div>
          </div>

          <div v-if="backendSkills.length > 4" class="more-toggle-row">
            <button class="more-btn" type="button" @click="showMoreBackend = !showMoreBackend">
              <Transition name="fade-text" mode="out-in">
                <span :key="showMoreBackend ? 'less' : 'more'" class="more-label">
                  {{ showMoreBackend ? 'less' : 'more' }}
                </span>
              </Transition>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                stroke="currentColor" class="size-6 more-icon" :class="{ 'rotate-180': showMoreBackend }">
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue';

// Front-end Skills
const frontendSkills = ref([
  {
    name: 'JavaScript',
    logo: new URL('@/assets/images/javascript.PNG', import.meta.url).href,
    description:
      'Core fundamentals, DOM manipulation, ES6+ features, and modern web apps.',
  },
  {
    name: 'TypeScript',
    logo: new URL('@/assets/images/typescript.PNG', import.meta.url).href,
    description:
      'Type-safe frontend code, interfaces, generics, and scalable apps.',
  },
  {
    name: 'HTML5',
    logo: new URL('@/assets/images/html.PNG', import.meta.url).href,
    description:
      'Semantic markup, accessible web standards, modern APIs, and clean structure.',
  },
  {
    name: 'CSS3',
    logo: new URL('@/assets/images/css.PNG', import.meta.url).href,
    description:
      'Responsive layouts, Flexbox, CSS Grid, animations, and modern UI styling.',
  },
  {
    name: 'Vue.js',
    logo: new URL('@/assets/images/vuejs.PNG', import.meta.url).href,
    description:
      'Single-file components, Composition API, reactive state management, and Vite.',
  },
  {
    name: 'Flutter',
    logo: new URL('@/assets/images/flutter.PNG', import.meta.url).href,
    description:
      'Cross-platform mobile apps, widget architecture, and responsive UI layouts.',
  },
]);

// Back-end Skills
const backendSkills = ref([
  {
    name: 'Node.js',
    logo: new URL('@/assets/images/nodejs.PNG', import.meta.url).href,
    description:
      'Server-side runtime, asynchronous event loops, and RESTful API endpoints.',
  },
  {
    name: 'NestJS',
    logo: new URL('@/assets/images/nestjs.PNG', import.meta.url).href,
    description:
      'Modular architecture, dependency injection, and scalable services.',
  },
  {
    name: 'TypeScript',
    logo: new URL('@/assets/images/typescript.PNG', import.meta.url).href,
    description:
      'Robust backend type safety, reusable interfaces, and clean design patterns.',
  },
  {
    name: 'Dart',
    logo: new URL('@/assets/images/dart.PNG', import.meta.url).href,
    description:
      'Object-oriented programming, async streams, and robust logic.',
  },
  {
    name: 'JavaScript',
    logo: new URL('@/assets/images/javascript.PNG', import.meta.url).href,
    description:
      'Event-driven backend scripting, promise pipelines, and API services.',
  },
]);

// Toggle states for expandable "more" button
const showMoreFrontend = ref(false);
const showMoreBackend = ref(false);

const initialFrontendSkills = computed(() => frontendSkills.value.slice(0, 4));
const extraFrontendSkills = computed(() => frontendSkills.value.slice(4));

const initialBackendSkills = computed(() => backendSkills.value.slice(0, 4));
const extraBackendSkills = computed(() => backendSkills.value.slice(4));
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100vh - var(--navbar-height, 44px));
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 64px 0.75rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #e4cbff 0%, #FAF5FF 100%);
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 600;
  color: #000;
  margin-bottom: 8px;
  text-align: left;
  margin-top: 0;
}

.page-description {
  font-size: 1.05rem;
  color: #4b5563;
  line-height: 1.6;
  margin-top: 0;
  margin-bottom: 2rem;
  text-align: left;
  max-width: 100%;
}

/* Two Column Layout */
.skills-columns-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  width: 100%;
  margin-top: 1rem;
}

.knowledge-column {
  display: flex;
  flex-direction: column;
}

.knowledge-column:first-child {
  padding-right: 3.5rem;
  border-right: 1.5px solid #d1d5db;
}

.knowledge-column:last-child {
  padding-left: 3.5rem;
}

.column-title {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 1.7rem;
  font-weight: 600;
  color: #111827;
  text-align: center;
  margin: 0 0 2.8rem 0;
}

/* 2-column Grid of skills within each knowledge column */
.skills-subgrid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  column-gap: 2.2rem;
  row-gap: 2.8rem;
  align-items: start;
}

.skill-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
}

.skill-icon {
  width: 48px;
  height: 48px;
  object-fit: contain;
  margin-bottom: 0.75rem;
  border-radius: 8px;
}

.skill-name {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 1.2rem;
  font-weight: 700;
  color: #111827;
  margin: 0 0 0.4rem 0;
}

.skill-desc {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 1.05rem;
  line-height: 1.6;
  color: #4b5563;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Smooth Expandable Wrapper using CSS Grid */
.expandable-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  margin-top: 0;
  transition:
    grid-template-rows 0.75s cubic-bezier(0.16, 1, 0.3, 1),
    margin-top 0.75s cubic-bezier(0.16, 1, 0.3, 1);
}

.expandable-wrapper.is-expanded {
  grid-template-rows: 1fr;
  margin-top: 2.8rem;
}

.expandable-wrapper:not(.is-expanded) {
  transition:
    grid-template-rows 0.6s cubic-bezier(0.25, 1, 0.5, 1),
    margin-top 0.6s cubic-bezier(0.25, 1, 0.5, 1);
}

.expandable-inner {
  overflow: hidden;
  min-height: 0;
}

/* Extra skills fade in / out smoothly with the expanding / collapsing height */
.expandable-inner .skill-item {
  opacity: 0;
  transform: translateY(-10px);
  transition:
    opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1),
    transform 0.75s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: opacity, transform;
}

.expandable-wrapper.is-expanded .expandable-inner .skill-item {
  opacity: 1;
  transform: translateY(0);
}

.expandable-wrapper:not(.is-expanded) .expandable-inner .skill-item {
  opacity: 0;
  transform: translateY(-10px);
  transition:
    opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1),
    transform 0.5s cubic-bezier(0.25, 1, 0.5, 1);
}

/* More / Less Toggle Row: moves slowly and smoothly with height */
.more-toggle-row {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 2.5rem;
}

.more-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: none;
  border: none;
  padding: 4px 8px;
  cursor: pointer;
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: #1f2937;
  transition: color 0.2s ease, transform 0.2s ease;
}

.more-btn:hover {
  color: #000;
  transform: translateY(1px);
}

/* Text transition for "more" / "less" */
.fade-text-enter-active,
.fade-text-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-text-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.fade-text-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

.more-icon,
.size-6 {
  width: 18px;
  height: 18px;
  display: inline-block;
  vertical-align: middle;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.more-icon.rotate-180 {
  transform: rotate(180deg);
}

/* Responsive Stacking */
@media (max-width: 860px) {
  .skills-columns-container {
    grid-template-columns: 1fr;
    gap: 3.5rem;
  }

  .knowledge-column:first-child {
    padding-right: 0;
    border-right: none;
    border-bottom: 1.5px solid #d1d5db;
    padding-bottom: 3.5rem;
  }

  .knowledge-column:last-child {
    padding-left: 0;
  }
}

@media (max-width: 480px) {
  .skills-subgrid {
    grid-template-columns: 1fr;
    row-gap: 2rem;
  }

  .expandable-wrapper.is-expanded {
    margin-top: 2rem;
  }
}

@media (prefers-reduced-motion: reduce) {

  .expandable-wrapper,
  .expandable-inner .skill-item,
  .more-icon,
  .fade-text-enter-active,
  .fade-text-leave-active {
    transition: none !important;
  }
}
</style>
