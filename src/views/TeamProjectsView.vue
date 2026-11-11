<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Team Projects</h1>
      <p class="page-description">
        Proof that I thrive in team environments, communicate like a pro, and resolve git merge conflicts peacefully.
      </p>

      <div class="projects-grid">
        <a v-for="project in teamProjects" :key="project.id" :href="project.githubLink" target="_blank"
          rel="noopener noreferrer" class="project-card-link">
          <ProjectCard :title="project.title" :description="project.description" :tags="project.tags"
            :image="project.image" />
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';
import ProjectCard from '../components/ui/ProjectCard.vue';

const teamProjects = ref([
  {
    id: 1,
    title: 'Gift Souvenirs Store (Mobile Application)',
    description:
      'A mobile app designed for browsing and purchasing unique souvenirs, handcrafted gifts, and local treasures.',
    tags: ['Flutter', 'Dart', 'NestJS', 'MongoDB', 'MongoDB Compass'],
    githubLink: 'https://github.com/mocha2222/Gift-Store', // <-- Add your link here
    image: new URL('@/assets/images/gift-souvenirs-store.png', import.meta.url)
      .href,
  },
  {
    id: 2,
    title: 'Smart Travel Discovery Trip Planner (Web Application)',
    description:
      'A web application built for people who love travelling for sharing experiences and tips.',
    tags: ['Vue.js', 'NestJS', 'PostgreSQL'],
    githubLink: 'https://github.com/Smart-Travel-Discovery-Trip-Planner/', // <-- Add your link here
    image: new URL('@/assets/images/trip-planner.png', import.meta.url).href,
  },
  {
    id: 3,
    title: 'Internship Management System (Web Application)',
    description:
      'A web application designed for universities to manage student internships, mentor evaluations, and progress reports.',
    tags: ['Spring Boot', 'MySQL', 'Java'],
    githubLink: 'https://github.com/GitheTrunk/SIMS', // <-- Add your link here
  },
]);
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
  padding: var(--section-padding-top, 32px) 0.75rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #d3e6ff 0%, #F8FAFC 100%);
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

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, 280px);
  gap: 2rem;
}

/* --- Card Link & Apple Hover Styles --- */
.project-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
  border-radius: 20px;
  width: 280px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: transform;
}

/* Smooth Apple-style popup hover */
.project-card-link:hover {
  z-index: 10;
  transform: scale(1.03);
}

.project-card-link:active {
  transform: scale(0.98);
  transition-duration: 0.15s;
}

@media (max-width: 640px) {
  .content-wrapper {
    margin-top: 0;
  }

  .projects-grid {
    grid-template-columns: 1fr;
    justify-items: center;
  }
}
</style>
