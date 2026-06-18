<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Team Projects</h1>

      <div class="projects-grid">
        <ProjectCard
          v-for="project in teamProjects"
          :key="project.id"
          :title="project.title"
          :description="project.description"
          :tags="project.tags"
          :image="project.image"
        />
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
      'A mobile app for browsing souvenirs as gift. All products are man-made best for loved one.',
    tags: ['Flutter', 'Dart', 'NestJS', 'MongoDB'],

    image: new URL('@/assets/images/gift-souvenirs-store.png', import.meta.url)
      .href,
  },
  {
    id: 2,
    title: 'Smart Travel Discovery Trip Planner (Web Application)',
    description:
      'A web application built for people who love travelling for sharing experiences and tips.',
    tags: ['Vue.js', 'NestJS', 'PostgreSQL'],

    image: new URL('@/assets/images/trip-planner.png', import.meta.url).href,
  },
  {
    id: 3,
    title: 'Internship Management System (Web Application)',
    description:
      'A web application for managing student internship at university.',
    tags: ['Spring Boot', 'MySQL', 'Java'],
  },
]);
</script>

<style scoped>
.viewport-section {
  min-height: 100vh;
  padding: 1rem;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
}

.content-wrapper {
  max-width: 1000px;
  width: 100%;
  height: 30%;
}

.page-title {
  font-size: 40px;
  font-weight: 700;
  text-align: center;
  margin-top: 0;
  margin-bottom: 24px;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
}

@media (max-width: 992px) {
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>
