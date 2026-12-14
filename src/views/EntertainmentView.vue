<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <h1 class="page-title">Entertainment</h1>
      <p class="page-description">
        The movies, music, and games that recharge my creativity—because well-rested developers write noticeably fewer bugs.
      </p>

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
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: var(--section-padding-top, 32px) 16px 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #fdf1c0 0%, #FFFBEB 100%);
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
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
  margin-bottom: 24px;
  text-align: left;
  max-width: 100%;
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

@media (max-width: 1024px) {
  .viewport-section {
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) 50px;
  }

  .creative-grid {
    flex-wrap: wrap;
    justify-content: center;
    gap: 3rem 2rem;
  }

  .creative-column {
    flex: 0 0 324px;
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: var(--section-padding-top, 24px) 16px 44px;
  }

  .creative-grid {
    flex-direction: column;
    align-items: center;
    gap: 3rem;
  }

  .creative-column {
    flex: 0 0 auto;
    width: 324px;
    max-width: 100%;
  }
}
</style>
