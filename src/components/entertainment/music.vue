<template>
  <div class="entertainment-block">
    <!-- Section 1: Stacked Photos -->
    <div class="stack-container" @click="sendToBack">
      <div
        v-for="(track, index) in musicTracks"
        :key="track.id"
        class="stack-card"
        :style="getCardStyle(index)"
      >
        <img :src="track.image" :alt="track.artist" class="images" />
      </div>
    </div>

    <!-- Section 2: Connected Description -->
    <div class="description-section">
      <h3 class="item-title">{{ musicTracks[0].artist }}</h3>
    </div>

    <!-- Section 3: Logos Only -->
    <div class="tools-section">
      <div v-for="logo in musicLogos" :key="logo.name" class="tool-item">
        <img 
          :src="logo.src" 
          :alt="logo.name" 
          class="tool-logo"
          style="cursor: pointer;"
          @click="handleLogoClick(logo.name, $event)"
        />
      </div>
    </div>

    <MileStoneModal :isOpen="isModalOpen" :origin="originPos" @close="isModalOpen = false" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import MileStoneModal from '../modal/MileStoneModal.vue';

const isModalOpen = ref(false);
const originPos = ref({ x: 0, y: 0 });

const handleLogoClick = (name, event) => {
  if (name === 'Apple Music' && event) {
    const rect = event.target.getBoundingClientRect();
    originPos.value = {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
    isModalOpen.value = true;
  }
};

const musicTracks = ref([
  {
    id: 1,
    artist: '2,500 Minutes Listened',
    image: new URL('@/assets/entertainment/music/2500_minutes.png', import.meta.url).href,
  },
  {
    id: 2,
    artist: '5,000 Minutes Listened',
    image: new URL('@/assets/entertainment/music/5000_minutes.png', import.meta.url).href,
  },
  {
    id: 3,
    artist: '7,500 Minutes Listened',
    image: new URL('@/assets/entertainment/music/7500_minutes.png', import.meta.url).href,
  },
  {
    id: 4,
    artist: '10,000 Minutes Listened',
    image: new URL('@/assets/entertainment/music/10000_minutes.png', import.meta.url).href,
  },
  {
    id: 5,
    artist: '25,000 Minutes Listened',
    image: new URL('@/assets/entertainment/music/25000_minutes.png', import.meta.url).href,
  },
  {
    id: 6,
    artist: '250 Songs Played',
    image: new URL('@/assets/entertainment/music/250_songs.png', import.meta.url).href,
  },
  {
    id: 7,
    artist: '500 Songs Played',
    image: new URL('@/assets/entertainment/music/500_songs.png', import.meta.url).href,
  },
  {
    id: 8,
    artist: '1000 Songs Played',
    image: new URL('@/assets/entertainment/music/1000_songs.png', import.meta.url).href,
  },
  {
    id: 9,
    artist: '100 Artists Played',
    image: new URL('@/assets/entertainment/music/100_artists.png', import.meta.url).href,
  },
  {
    id: 10,
    artist: '250 Artists Played',
    image: new URL('@/assets/entertainment/music/250_artists.png', import.meta.url).href,
  },

]);

const musicLogos = ref([
  {
    name: 'Apple Music',
    src: new URL('@/assets/images/music.png', import.meta.url).href,
  },
  // {
  //   name: 'YouTube Premium',
  //   src: new URL('@/assets/images/youtube.png', import.meta.url).href,
  // },
]);

const sendToBack = () => {
  const topItem = musicTracks.value.shift();
  musicTracks.value.push(topItem);
};

// Calculates the stacked layout dynamically based on array index
const getCardStyle = (index) => {
  // Hide items that are too far back in the stack to maintain performance and clean visuals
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
  margin: 8px 0 0 0;
  color: #111827;
}

.tools-section {
  display: flex;
  justify-content: center;
  align-items: center;
  column-gap: 3.3rem;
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
