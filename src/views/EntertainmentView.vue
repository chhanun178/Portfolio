<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Entertainment</h1>

      <div class="creative-grid">
        <div class="creative-column">
          <Movies />
        </div>

        <div class="creative-column">
          <Music />
        </div>

        <div class="creative-column">
          <Games />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import Music from '../components/entertainment/music.vue';
import Movies from '../components/entertainment/movies.vue';
import Games from '../components/entertainment/games.vue';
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
  background: linear-gradient(180deg, #fdf1c0 0%, #FFFBEB 100%);
}

.content-wrapper {
  max-width: 1000px;
  width: 100%;
}

.page-title {
  font-size: 40px;
  font-weight: 700;
  text-align: center;
  margin-top: 0;
  margin-bottom: 24px;
}

.creative-grid {
  display: flex;
  gap: 4rem;
}

.creative-column {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@media (max-width: 992px) {
  .creative-grid {
    flex-direction: column;
    gap: 4rem;
  }
}
</style>
