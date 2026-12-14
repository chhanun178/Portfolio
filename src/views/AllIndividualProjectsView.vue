<template>
  <section class="all-projects-page" aria-label="All Individual Projects">
    <div class="content-wrapper">
      <button type="button" class="back-btn" @click="goBack" aria-label="Back to Individual Projects">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5"
          stroke="currentColor" class="back-icon" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>
      <h1 class="page-title">{{ t.individualProjects.title }}</h1>
      <p class="page-description">
        {{ t.individualProjects.description }}
      </p>

      <div class="projects-grid">
        <div v-for="project in projects" :key="project.id" class="grid-cell">
          <div class="project-card-link">
            <ProjectCard
              :title="project.title"
              :description="project.description"
              :image="project.image"
              :app-link="project.appLink"
              :state="project.state"
              :platform="project.platform"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import ProjectCard from '@/components/ui/ProjectCard.vue';
import { useIndividualProjects } from '@/data/individualProjects';
import { useScrollReveal } from '@/composables/useScrollReveal';
import { t } from '@/composables/useLanguage';

useScrollReveal();

const router = useRouter();
const projects = useIndividualProjects();

const goBack = () => {
  router.push({ path: '/', hash: '#individualprojects' });
};

onMounted(() => {
  window.scrollTo({ top: 0, behavior: 'instant' });
});
</script>

<style scoped>
.all-projects-page {
  width: 100%;
  min-height: 100svh;
  padding: 40px 16px 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #e7dcff 0%, #faf7ff 100%);
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
}

.back-btn {
  width: 36px;
  height: 36px;
  padding: 0;
  margin-bottom: 18px;
  border-radius: 50%;
  border: none;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  color: #1f2937;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, background 0.2s ease;
  user-select: none;
}

.back-btn:hover {
  background: #ffffff;
  transform: scale(1.08);
}

.back-btn:active {
  transform: scale(0.95);
}

.back-btn:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.back-icon {
  width: 15px;
  height: 15px;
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
  color: var(--text-secondary-color);
  line-height: calc(1.6 * var(--line-height-scale));
  margin-top: 0;
  margin-bottom: 28px;
  text-align: left;
  max-width: 100%;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  width: 100%;
}

.grid-cell {
  display: flex;
  justify-content: center;
  padding: 43px 20px;
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
  box-sizing: border-box;
}

.grid-cell:nth-child(3n) {
  border-right: none;
}

.project-card-link {
  text-decoration: none;
  color: inherit;
  display: block;
  position: relative;
  border-radius: 15px;
  width: 100%;
  max-width: 280px;
  aspect-ratio: 3 / 4.35;
  user-select: none;
  -webkit-user-drag: none;
}

@media (max-width: 1024px) {
  .all-projects-page {
    padding: 32px var(--page-pad-x, 16px) 50px;
  }

  .projects-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .grid-cell {
    padding: 36px 20px;
  }

  .grid-cell:nth-child(3n) {
    border-right: 1px solid rgba(0, 0, 0, 0.1);
  }

  .grid-cell:nth-child(2n) {
    border-right: none;
  }
}

@media (max-width: 767px) {
  .all-projects-page {
    padding: 32px 16px 64px;
  }

  .projects-grid {
    grid-template-columns: 1fr;
  }

  .grid-cell,
  .grid-cell:nth-child(3n),
  .grid-cell:nth-child(2n) {
    border-right: none;
    padding: 24px 0;
  }
}
</style>
