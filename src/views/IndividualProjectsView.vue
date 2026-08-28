<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Individual Projects</h1>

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
    title: 'Omnifood',
    description: 'The meal app designed for selling healthy foods.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    githubLink: 'https://github.com/chhanun178/Omnifood-Project',
    image: new URL('@/assets/images/omnifood-project.png', import.meta.url)
      .href,
  },
  {
    id: 2,
    title: 'Learning Resource App',
    description: 'An application for sharing learning resource online.',
    tags: ['Vue.js', 'JavaScript', 'CSS', 'HTML'],
    githubLink: 'https://github.com/chhanun178/Learning-Resource-App',
    image: new URL('@/assets/images/learning-resource-app.png', import.meta.url)
      .href,
  },
  {
    id: 3,
    title: 'Coach Finder',
    description:
      'A web application built for helping tutors and students for a perfect class.',
    tags: ['Vue.js', 'JavaScript', 'Vuex', 'Vue Router', 'Firebase'],
    githubLink: 'https://github.com/chhanun178/coach-finder',
    image: new URL('@/assets/images/coach-finder.png', import.meta.url).href,
  },
  {
    id: 4,
    title: 'Monster Slayer',
    description: 'Player fights with the monster.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Monster-Slayer-Game',
    image: new URL('@/assets/images/monster-slayer.png', import.meta.url).href,
  },
  {
    id: 5,
    title: 'Guess My Number',
    description: 'This is a game.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Guess-My-Number-Game',
    image: new URL('@/assets/images/guess-my-number.jpg', import.meta.url).href,
  },
  {
    id: 6,
    title: 'Dice Rolling',
    description: 'This is a dice rolling game. It is fun to play. Invite you friend to paly it with you.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    githubLink: 'https://github.com/chhanun178/Dice-Rolling-Game',
    image: new URL('@/assets/images/dice-rolling.png', import.meta.url).href,
  },
  {
    id: 7,
    title: 'Apple Store (Building)',
    description: 'The best place to buy Apple devices in Cambodia',
    tags: ['Vue.js', 'Firebase', 'HTML', 'CSS'],
    githubLink: '#', // <-- Add your link here
    image: new URL('@/assets/images/apple-store.png', import.meta.url).href,
  },
  {
    id: 8,
    title: 'Bankist App',
    description:
      'Frontend implementation for a campus event management system focusing on user accessibility.',
    tags: ['JavaScript', 'CSS', 'HTML', 'Vue.js'],
    githubLink: '#', // <-- Add your link here
  },
]);
</script>

<style scoped>
.viewport-section {
  width: 100%;
  min-height: 85vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px 1.5rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #ddd7ff 0%, #F8FAFC 100%);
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
  text-decoration: none;
  color: inherit;
  display: block;
  border-radius: 8px;
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
}

.project-card-link:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
}
</style>
