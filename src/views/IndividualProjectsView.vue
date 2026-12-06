<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Individual Projects</h1>
      <p class="page-description">
        Personal web applications and interactive projects built independently to practice interface design, application
        logic, and responsive layouts.
      </p>

      <div ref="carouselContainerRef" class="carousel-viewport" :class="{ 'is-dragging': isDragging }"
        @mousedown="handleMouseDown" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave"
        @scroll.passive="updateScrollButtons">
        <div ref="carouselTrackRef" class="carousel-track">
          <div v-for="project in teamProjects" :key="project.id" class="carousel-item">
            <div class="project-card-link">
              <ProjectCard :title="project.title" :description="project.description" :image="project.image"
                :app-link="project.appLink" :state="project.state" />
            </div>
          </div>
        </div>
      </div>

      <div class="carousel-nav-buttons">
        <button class="nav-circle-btn" :disabled="!canScrollLeft" @click="prevSlide" aria-label="Previous project">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" class="nav-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button class="nav-circle-btn" :disabled="!canScrollRight" @click="nextSlide" aria-label="Next project">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
            stroke="currentColor" class="nav-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import ProjectCard from '../components/ui/ProjectCard.vue';
import { useCardCarousel } from '@/composables/useCardCarousel';

const teamProjects = ref([
  {
    id: 10,
    title: 'Gallery Album',
    description:
      'A curated photography gallery web app featuring themed albums, an interactive lightbox viewer, and camera EXIF metadata.',
    tags: ['Vue.js', 'Nuxt', 'TypeScript', 'Tailwind CSS'],
    githubLink: '#',
    appLink: 'https://galleryalbum.noychhanun.site/album/golden-hour',
    state: 'preview',
    image: new URL('../assets/images/gallery_album.png', import.meta.url).href,
  },
  {
    id: 1,
    title: 'Omnifood',
    description:
      'An automated food subscription website dedicated to delivering healthy, personalized meals every single day.',
    tags: ['JavaScript', 'CSS', 'HTML'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/omnifood-project.png', import.meta.url)
      .href,
  },
  {
    id: 5,
    title: 'Guess My Number',
    description:
      'A classic logic-based browser game challenging players to deduce a secret mystery number with real-time score tracking.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: '#',
    appLink: '#',
    state: 'upcoming',
    image: new URL('../assets/images/guess-my-number.jpg', import.meta.url).href,
  },
  {
    id: 6,
    title: 'Dice Rolling',
    description:
      'A dynamic two-player dice rolling game featuring interactive score tracking, turn switching, and responsive controls.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/dice-rolling.PNG', import.meta.url).href,
  },
  {
    id: 8,
    title: 'Bankist Web',
    description:
      'A modern digital banking landing page featuring smooth scrolling, tabbed operations, lazy-loaded visuals, and interactive testimonials.',
    tags: ['JavaScript', 'CSS', 'HTML'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/bankist_app.png', import.meta.url).href,
  },
  {
    id: 11,
    title: 'Bankist App',
    description:
      'An interactive banking dashboard featuring balance summaries, transaction history, money transfers, loan requests, and account login.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/bankist.png', import.meta.url).href,
  },
  {
    id: 9,
    title: 'Learning English',
    description:
      'An interactive English learning website featuring step-by-step grammar lessons, reading exercises, and dark mode support.',
    tags: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
    githubLink: '#',
    appLink: 'https://www.englishforfun.site/',
    state: 'preview',
    image: new URL('../assets/images/english_for_fun.png', import.meta.url).href,
  },
  {
    id: 3,
    title: 'Coach Finder',
    description:
      'A web application built to connect expert tutors with students seeking personalized one-on-one learning sessions.',
    tags: ['Vue.js', 'JavaScript', 'Vuex', 'Vue Router', 'Firebase'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/coach-finder.PNG', import.meta.url).href,
  },
  {
    id: 4,
    title: 'Monster Slayer',
    description:
      'An interactive browser game where players engage in turn-based combat against a formidable virtual monster.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: '#',
    appLink: 'https://monsterslayer.noychhanun.site/',
    appLinkLabel: 'Play the game',
    state: 'preview',
    image: new URL('../assets/images/monster-slayer.PNG', import.meta.url).href,
  },
  {
    id: 2,
    title: 'Learning Resource App',
    description:
      'A web application designed for students and educators to organize, store, and share learning resources online.',
    tags: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/learning-resource-app.png', import.meta.url)
      .href,
  },
  {
    id: 7,
    title: 'Apple Store (Building)',
    description:
      'An e-commerce storefront prototype designed for browsing and exploring official Apple devices with a sleek interface.',
    tags: ['Vue.js', 'Firebase', 'HTML', 'CSS'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/apple-store.png', import.meta.url).href,
  },

]);

const {
  containerRef: carouselContainerRef,
  trackRef: carouselTrackRef,
  canScrollLeft,
  canScrollRight,
  isDragging,
  updateScrollButtons,
  prevSlide,
  nextSlide,
  handleMouseDown,
  handleMouseMove,
  handleMouseLeave,
} = useCardCarousel();
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100svh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 16px 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #ddd7ff 0%, #F8FAFC 100%);
  overflow-x: clip;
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
  margin-top: 0;
  margin-bottom: 8px;
}

.page-description {
  font-size: 1.05rem;
  color: #4b5563;
  line-height: 1.6;
  margin-top: 0;
  margin-bottom: 24px;
  text-align: left;
  max-width: 100%;
}

.carousel-viewport {
  width: calc(100% + 80px);
  margin: -24px -40px -16px -40px;
  padding: 24px 0 36px 0;
  overflow-x: auto;
  overflow-y: hidden;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 40px;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
  cursor: grab;
}

.carousel-viewport::-webkit-scrollbar {
  display: none;
}

.carousel-viewport.is-dragging {
  cursor: grabbing;
  scroll-behavior: auto;
  scroll-snap-type: none;
  user-select: none;
}

.carousel-track {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  gap: 2rem;
  width: max-content;
  padding: 0 40px;
}

.carousel-item {
  flex-shrink: 0;
  width: 280px;
  max-width: 100%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  position: relative;
}

/* --- Card Link & Apple Hover Styles --- */
.project-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
  border-radius: 15px;
  width: 100%;
  aspect-ratio: 3 / 4;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
  user-select: none;
  -webkit-user-drag: none;
}

.see-app-link {
  display: inline-flex;
  align-items: center;
  align-self: center;
  gap: 0.4rem;
  margin-top: 0.75rem;
  font-family: 'Google Sans', sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
  color: #111827;
  text-decoration: none;
  transition: opacity 0.2s ease;
}

.see-app-link:hover {
  opacity: 0.7;
  text-decoration: underline;
}

.project-card-link img {
  pointer-events: none;
  user-select: none;
  -webkit-user-drag: none;
}

.carousel-viewport.is-dragging .project-card-link {
  pointer-events: none;
  cursor: grabbing;
}

/* Smooth Apple-style popup hover (desktop only; disabled on mobile & tablet) */
@media (min-width: 1025px) and (hover: hover) {
  .project-card-link:hover {
    z-index: 10;
    transform: scale(1.015);
  }

  .project-card-link:active {
    transform: scale(0.99);
    transition-duration: 0.15s;
  }
}

.carousel-nav-buttons {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 0;
}

.nav-circle-btn {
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
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease, opacity 0.2s ease;
  user-select: none;
}

.nav-circle-btn:hover:not(:disabled) {
  background: #ffffff;
  transform: scale(1.08);
}

.nav-circle-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.nav-circle-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}

.nav-icon {
  width: 15px;
  height: 15px;
}

@media (max-width: 1024px) {
  .viewport-section {
    min-height: calc(100dvh - var(--navbar-height, 48px));
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .carousel-viewport {
    width: calc(100% + var(--page-pad-x, 16px) * 2);
    margin: -24px calc(var(--page-pad-x, 16px) * -1) -16px calc(var(--page-pad-x, 16px) * -1);
    scroll-padding: 0 var(--page-pad-x, 16px);
  }

  .carousel-track {
    padding: 0 var(--page-pad-x, 16px);
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: var(--section-padding-top, 24px) 16px 44px;
  }

  .carousel-viewport {
    width: calc(100% + 32px);
    margin: -24px -16px -16px -16px;
    scroll-padding: 0 16px;
  }

  .carousel-track {
    padding: 0 16px;
  }
}

@media (max-width: 640px) {
  .content-wrapper {
    margin-top: 0;
  }
}
</style>
