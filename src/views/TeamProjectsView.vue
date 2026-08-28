<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Team Projects</h1>

      <div class="projects-grid">
        <a
          v-for="project in teamProjects"
          :key="project.id"
          :href="project.githubLink"
          target="_blank"
          rel="noopener noreferrer"
          class="project-card-link"
        >
          <ProjectCard
            :title="project.title"
            :description="project.description"
            :tags="project.tags"
            :image="project.image"
          />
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
    description: 'A mobile app for browsing souvenirs as gift.',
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
      'A web application for managing student internship at university.',
    tags: ['Spring Boot', 'MySQL', 'Java'],
    githubLink: 'https://github.com/GitheTrunk/SIMS', // <-- Add your link here
  },
]);
</script>

<style scoped>
.viewport-section {
  width: 100%;
  min-height: 85vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 25px 1.5rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #d3e6ff 0%, #F8FAFC 100%);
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
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

/* --- New Hover & Link Styles --- */
.project-card-link {
  text-decoration: none; /* Removes the default underline from links */
  color: inherit; /* Ensures text color doesn't change to blue */
  display: block;
  border-radius: 8px; /* Adjust to match your ProjectCard's border-radius if needed */
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease; /* Smooth animation */
}

/* The hover effect */
.project-card-link:hover {
  transform: translateY(-4px); /* Lifts the card up slightly */
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15); /* Adds a soft shadow underneath */
}
</style>
