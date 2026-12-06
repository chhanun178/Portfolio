<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Team Projects</h1>
      <p class="page-description">
        Collaborative web and mobile applications built alongside teammates, focusing on shared architecture, clear
        workflows, and reliable delivery.
      </p>

      <div ref="carouselContainerRef" class="carousel-viewport" :class="{ 'is-dragging': isDragging }"
        @mousedown="handleMouseDown" @mousemove="handleMouseMove" @mouseleave="handleMouseLeave"
        @scroll.passive="updateScrollButtons">
        <div ref="carouselTrackRef" class="carousel-track">
          <div v-for="project in teamProjects" :key="project.id" class="carousel-item">
            <div class="project-card-link" :class="{ 'in-development': !project.image }">
              <ProjectCard :title="project.title" :description="project.description" :image="project.image"
                :app-link="project.appLink" :state="project.state" placeholderText="In Development" />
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
    id: 1,
    title: 'Gift Souvenirs Store (Mobile Application)',
    description:
      'A mobile app designed for browsing and purchasing unique souvenirs, handcrafted gifts, and local treasures.',
    tags: ['Flutter', 'Dart', 'NestJS', 'MongoDB', 'MongoDB Compass'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/gift_souvenir.png', import.meta.url).href,
  },
  {
    id: 2,
    title: 'Smart Travel Discovery Trip Planner (Web Application)',
    description:
      'A web application built for people who love travelling for sharing experiences and tips.',
    tags: ['Vue.js', 'NestJS', 'PostgreSQL'],
    githubLink: '#',
    appLink: '#',
    state: 'coming-soon',
    image: new URL('../assets/images/smart_travel.png', import.meta.url).href,
  },
  {
    id: 3,
    title: 'Internship Management System (Web Application)',
    description:
      'A web application designed for universities to manage student internships, mentor evaluations, and progress reports.',
    tags: ['Spring Boot', 'MySQL', 'Java'],
    githubLink: '#',
    appLink: '#',
    state: 'closed',
    image: new URL(
      '@/assets/images/internship_management_system.png',
      import.meta.url,
    ).href,
  },
  {
    id: 4,
    title: 'Pet Mall (Web Application)',
    description:
      'A multi-vendor marketplace web platform connecting pet owners and stores, featuring store management and direct messaging.',
    tags: ['Vue.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Socket.io'],
    githubLink: '#',
    appLink: '#',
    state: 'in-development',
  },
  {
    id: 5,
    title: 'The Tiger, Kid, and Elephant (Mobile App)',
    description:
      'An educational mobile adventure game teaching Khmer vocabulary and word formation through interactive character-matching puzzles.',
    tags: ['Flutter', 'Dart', 'NestJS'],
    githubLink: '#',
    appLink: '#',
    state: 'in-development',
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
  background: linear-gradient(180deg, #d3e6ff 0%, #F8FAFC 100%);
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
  aspect-ratio: 3 / 4;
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
  height: 100%;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
  user-select: none;
  -webkit-user-drag: none;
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
