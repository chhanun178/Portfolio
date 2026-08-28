<template>
  <div class="entertainment-block">
    <!-- Section 1: Stacked Photos -->
    <div class="stack-container" @click="sendToBack">
      <div
        v-for="(movie, index) in movies"
        :key="movie.id"
        class="stack-card"
        :style="getCardStyle(index)"
      >
        <img :src="movie.image" :alt="movie.title" class="images" />
      </div>
    </div>

    <!-- Section 2: Connected Description -->
    <div class="description-section">
      <h3 class="item-title">{{ movies[0].title }}</h3>
    </div>

    <!-- Section 3: Logos Only -->
    <div class="tools-section">
      <div v-for="logo in cinemaLogos" :key="logo.name" class="tool-item">
        <img :src="logo.src" :alt="logo.name" class="tool-logo" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const movies = ref([
  {
    id: 1,
    title: 'Luck',
    genre: 'Animated',
    image: new URL('@/assets/entertainment/movies/luck.png', import.meta.url).href,
  },
  {
    id: 2,
    title: 'Wondla',
    genre: 'Animation / Adventure',
    image: new URL('@/assets/entertainment/movies/wondla.png', import.meta.url).href,
  },
  {
    id: 3,
    title: 'Prime Target',
    genre: 'Action',
    image: new URL('@/assets/entertainment/movies/prime-target.png', import.meta.url).href,
  },
  {
    id: 4,
    title: 'Monarch',
    genre: 'Action',
    image: new URL('@/assets/entertainment/movies/monarch.png', import.meta.url).href,
  },
]);

const cinemaLogos = ref([
  {
    name: 'Prime Cineplex',
    src: new URL('@/assets/images/prime-cineplex.png', import.meta.url).href,
  },
  {
    name: 'Legend Cinema',
    src: new URL('@/assets/images/legend-cinema.png', import.meta.url).href,
  },
  {
    name: 'Apple TV',
    src: new URL('@/assets/images/apple-tv.png', import.meta.url).href,
  },
]);

const sendToBack = () => {
  const topItem = movies.value.shift();
  movies.value.push(topItem);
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
/* Maintains exact structural parity with music.vue */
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
