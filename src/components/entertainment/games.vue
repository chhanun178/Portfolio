<template>
  <div class="entertainment-block">
    <!-- Section 1: Stacked Photos -->
    <div class="stack-container" @click="sendToBack">
      <div
        v-for="(game, index) in games"
        :key="game.id"
        class="stack-card"
        :style="getCardStyle(index)"
      >
        <img :src="game.image" :alt="game.title" class="images" />
      </div>
    </div>

    <!-- Section 2: Connected Description -->
    <div class="description-section">
      <h3 class="item-title">{{ games[0].title }}</h3>
    </div>

    <!-- Section 3: Logos Only -->
    <div class="tools-section">
      <div v-for="logo in gameLogos" :key="logo.name" class="tool-item">
        <img :src="logo.src" :alt="logo.name" class="tool-logo" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

// Placeholder data - update with your actual game assets
const games = ref([
  {
    id: 1,
    title: 'Hay Day',
    platform: 'iPad',
    image: new URL('@/assets/entertainment/games/hayday.png', import.meta.url).href,
  },
  {
    id: 2,
    title: 'Subway Surfers',
    platform: 'iPhone',
    image: new URL('@/assets/entertainment/games/subway-surfers.png', import.meta.url).href,
  },
  {
    id: 3,
    title: 'Candy Crush Saga',
    platform: 'iPhone',
    image: new URL('@/assets/entertainment/games/candy-crush.png', import.meta.url).href,
  },
]);

const gameLogos = ref([
  {
    name: 'Hay Day',
    src: new URL('@/assets/images/hayday.png', import.meta.url).href,
  },
  {
    name: 'Subway Surfers',
    src: new URL('@/assets/images/subway-surfers.png', import.meta.url).href,
  },
  {
    name: 'Candy Crush Saga',
    src: new URL('@/assets/images/candy-crush.png', import.meta.url).href,
  },
]);

const sendToBack = () => {
  const topItem = games.value.shift();
  games.value.push(topItem);
};

const getCardStyle = (index) => {
  if (index >= 3) {
    return { opacity: 0, zIndex: -1, transform: 'translateY(40px) scale(0.8)' };
  }
  return {
    zIndex: 10 - index,
    transform: `translateY(${index * 15}px) scale(${1 - index * 0.05})`,
    opacity: 1 - index * 0.15,
  };
};
</script>

<style scoped>
.entertainment-block {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.stack-container {
  width: 75%; /* or 70%, 60%, etc. */
  max-width: 220px;
  aspect-ratio: 3 / 4;
  position: relative;
  cursor: pointer;
  margin: 0 auto;
  margin-bottom: 20px;
}

.stack-card {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: #f3f4f6;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  transition: all 0.8s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.stack-card img.images {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.description-section {
  text-align: center;
  min-height: 54px;
}

.item-title {
  font-size: 20px;
  font-weight: 600;
  margin: 8px 0 4px 0;
  color: #111827;
}

.tools-section {
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 3rem;
  /* margin-top: 0.8rem; */
}

.tool-item {
  display: flex;
  justify-content: center;
  align-items: center;
}

.tool-logo {
  width: 50px;
  height: 50px;
  object-fit: contain;
  border-radius: 12px;
  transition: transform 0.2s ease;
}

.tool-logo:hover {
  transform: translateY(-5px);
}
</style>
