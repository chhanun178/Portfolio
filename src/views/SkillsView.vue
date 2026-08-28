<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Technical & Creative Skills</h1>

      <div class="skills-grid">
        <div class="skill-column theme-purple">
          <h2 class="pill-header">Programming & Backend</h2>
          <ul class="skill-list">
            <li>JavaScript & TypeScript</li>
            <li>Dart</li>
            <li>NestJS & Node.js</li>

            <li>Database</li>
          </ul>
        </div>

        <div class="skill-column theme-blue">
          <h2 class="pill-header">Frontend & Mobile</h2>
          <ul class="skill-list">
            <li>Vue.js</li>
            <li>Flutter</li>
            <li>HTML5 / CSS3</li>
            <li>Figma Design</li>
          </ul>
        </div>

        <div class="skill-column theme-green">
          <h2 class="pill-header">Creative Skills</h2>
          <ul class="skill-list">
            <li>Procreate</li>
            <li>Procreate Dreams</li>
            <li>Photomator & Pixelmator</li>
            <li>Lumafusion</li>
          </ul>
        </div>
      </div>
      <div class="tools-section">
        <div v-for="tool in dailyTools" :key="tool.id" class="tool-item">
          <img
            v-if="tool.logo"
            :src="tool.logo"
            :alt="tool.name"
            class="tool-logo"
          />

          <div v-else class="tool-placeholder"></div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue';

// Here are your 7 tool slots.
// When you are ready, replace the empty string with your Vite image URL:
// logo: new URL('@/assets/images/vscode-logo.png', import.meta.url).href
const dailyTools = ref([
  {
    id: 1,
    name: 'JavaScript',
    logo: new URL('@/assets/images/javascript.png', import.meta.url).href,
  },
  {
    id: 2,
    name: 'TypeScript',
    logo: new URL('@/assets/images/typescript.png', import.meta.url).href,
  },
  {
    id: 3,
    name: 'Dart',
    logo: new URL('@/assets/images/dart.png', import.meta.url).href,
  },
  {
    id: 4,
    name: 'Nest',
    logo: new URL('@/assets/images/nestjs.png', import.meta.url).href,
  },
  {
    id: 5,
    name: 'Node.js',
    logo: new URL('@/assets/images/nodejs.png', import.meta.url).href,
  },
  {
    id: 6,
    name: 'Vue',
    logo: new URL('@/assets/images/vuejs.png', import.meta.url).href,
  },
  {
    id: 7,
    name: 'Flutter',
    logo: new URL('@/assets/images/flutter.png', import.meta.url).href,
  },
  {
    id: 8,
    name: 'HTML',
    logo: new URL('@/assets/images/html.png', import.meta.url).href,
  },
  {
    id: 9,
    name: 'CSS',
    logo: new URL('@/assets/images/css.png', import.meta.url).href,
  },
  {
    id: 10,
    name: 'Procreate',
    logo: new URL('@/assets/images/procreate.png', import.meta.url).href,
  },
  {
    id: 11,
    name: 'Procreate Dream',
    logo: new URL('@/assets/images/procreateDreams.png', import.meta.url).href,
  },
  {
    id: 12,
    name: 'Figma',
    logo: new URL('@/assets/images/figma.png', import.meta.url).href,
  },
  {
    id: 13,
    name: 'Photomator',
    logo: new URL('@/assets/images/photomator.png', import.meta.url).href,
  },
  {
    id: 14,
    name: 'Pixelmator',
    logo: new URL('@/assets/images/pixelmator.png', import.meta.url).href,
  },
  {
    id: 15,
    name: 'LumaFusion',
    logo: new URL('@/assets/images/lumafusion.png', import.meta.url).href,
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
  background: linear-gradient(180deg, #e4cbff 0%, #FAF5FF 100%);
}

.content-wrapper {
  max-width: 1000px;
  width: 100%;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #000;
  margin-bottom: 2rem;
  text-align: center;
  margin-top: 0;
}

.skills-grid {
  display: grid;
  gap: 2.5rem;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}

.skill-column {
  flex: 1;
  min-width: 250px;
  padding: 3rem 2rem 2rem;
  border-radius: 16px;
  position: relative;
}

.pill-header {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translate(-50%, -50%);

  color: #ffffff;
  padding: 0.6rem 2.5rem;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 600;
  white-space: nowrap;
  margin: 0;
}

.skill-list {
  list-style: none;
  padding: 0;
  margin: 0;
  font-weight: 500;
}

.skill-list li {
  font-size: 1rem;
  color: #333;
  margin-bottom: 1rem;
  line-height: 1.5;
  border-left: 3px solid;
  padding-left: 1rem;
}

.skill-list li:last-child {
  margin-bottom: 0;
}

.theme-purple {
  background-color: #fae8ff;
}
.theme-purple .pill-header {
  background-color: #df9fff;
}
.theme-purple .skill-list li {
  border-left-color: #df9fff;
}

.theme-blue {
  background-color: #e3edff;
}
.theme-blue .pill-header {
  background-color: #8fb4ff;
}
.theme-blue .skill-list li {
  border-left-color: #8fb4ff;
}

.theme-green {
  background-color: #dcffd9;
}
.theme-green .pill-header {
  background-color: #88fa94;
}
.theme-green .skill-list li {
  border-left-color: #88fa94;
}

.tools-section {
  display: flex;
  justify-content: center;
  align-items: center;
  /* gap: 3.3rem; */
  margin-top: 28px;
  flex-wrap: wrap;
  row-gap: 2rem;
  column-gap: 3.3rem;
}

.tool-item {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* The grey rounded boxes from your design */
.tool-placeholder {
  width: 55px;
  height: 55px;
  background-color: #e4e4e4;
  border-radius: 8px;
}

/* Styling for when you actually put the real logos in */
.tool-logo {
  width: 55px;
  height: 55px;
  object-fit: contain;
  border-radius: 14px;
  transition: transform 0.2s ease;
}

.tool-logo:hover {
  transform: translateY(-5px); /* Adds a nice little hover bounce */
}

/* Responsive Stacking */
@media (max-width: 768px) {
  .skills-grid {
    gap: 3.5rem; /* More gap on mobile so stacked pills don't hit the card above them */
  }
  .tools-section {
    column-gap: 1.5rem;
    row-gap: 1.5rem;
  }
}
</style>
