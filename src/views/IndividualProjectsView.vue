<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Individual Projects</h1>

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
    title: 'Omnifood',
    description: 'The meal app designed for selling healthy foods.',
    tags: ['HTML', 'CSS', 'JavaScript'],

    image: new URL('@/assets/images/omnifood-project.png', import.meta.url)
      .href,
  },
  {
    id: 2,
    title: 'Learning Resource App',
    description: 'An application for sharing learning resource online.',
    tags: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],

    // Add this line right here:
    image: new URL('@/assets/images/learning-resource-app.png', import.meta.url)
      .href,
  },
  {
    id: 3,
    title: 'Coach Finder',
    description:
      'A web application built for helping tutors and students for a perfect class.',
    tags: ['Vue.js', 'JavaScript', 'Vuex', 'Vue Router', 'Firebase'],

    image: new URL('@/assets/images/coach-finder.png', import.meta.url).href,
  },
  {
    id: 1,
    title: 'Smart Travel Discovery & Trip Planner',
    description: 'Designing the prototype, frontend developer using Vue.js.',
    tags: ['Vue.js', 'NestJS', 'Trello', 'HTML/CSS'],
  },
  {
    id: 2,
    title: 'University Event Portal',
    description:
      'Frontend implementation for a campus event management system focusing on user accessibility.',
    tags: ['JavaScript', 'CSS', 'HTML', 'Vue.js'],
  },
  {
    id: 3,
    title: 'Network Dashboard UI',
    description:
      'Interface for monitoring Linux process metrics and network configurations.',
    tags: ['Vue.js', 'Figma', 'CSS', 'Linux'],
  },
  {
    id: 2,
    title: 'University Event Portal',
    description:
      'Frontend implementation for a campus event management system focusing on user accessibility.',
    tags: ['JavaScript', 'CSS', 'HTML', 'Vue.js'],
  },
  {
    id: 3,
    title: 'Network Dashboard UI',
    description:
      'Interface for monitoring Linux process metrics and network configurations.',
    tags: ['Vue.js', 'Figma', 'CSS', 'Linux'],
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
