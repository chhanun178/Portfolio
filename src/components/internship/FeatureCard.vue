<template>
  <div class="apple-card" @click="$emit('click')">
    <div class="card-inner">
      <!-- Top Image Section -->
      <div class="card-img-box">
        <img :src="image" :alt="title" class="card-img" />
      </div>

      <!-- Bottom Text Content Section -->
      <div class="card-text-group">
        <h3 class="card-title">{{ title }}</h3>
        <p v-if="description" class="card-desc">{{ description }}</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Card',
  props: {
    image: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    category: {
      type: String,
      default: ''
    },
    description: {
      type: String,
      default: ''
    }
  }
};
</script>

<style scoped>
.apple-card {
  position: relative;
  flex: 0 0 280px;
  width: 280px;
  max-width: 100%;
  aspect-ratio: 3 / 4;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  padding: 0;
  box-sizing: border-box;
  cursor: pointer;
}

.card-inner {
  width: 100%;
  height: 100%;
  background: #ffffff;
  border-radius: 15px;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  border: none;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03), 0 12px 32px rgba(0, 0, 0, 0.06);
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1);
  overflow: hidden;
  will-change: transform;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform-origin: center center;
}

@media (min-width: 1025px) and (hover: hover) {
  .apple-card:hover {
    z-index: 10;
  }

  .apple-card:hover .card-inner {
    transform: scale(1.015);
  }

  .apple-card:active .card-inner {
    transform: scale(0.99);
    transition-duration: 0.15s;
  }
}

.card-img-box {
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #f5f5f7;
  overflow: hidden;
  border-radius: 15px 15px 0 0;
  flex-shrink: 0;
}

.card-img {
  width: 100%;
  height: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.card-text-group {
  padding: 15px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: #000;
  line-height: calc(1.3 * var(--line-height-scale));
  margin: 0 0 0.5rem 0;
}

.card-desc {
  font-size: 0.9rem;
  line-height: calc(1.5 * var(--line-height-scale));
  color: #111;
  margin: 0;
}

@media (max-width: 640px) {
  .card-title {
    font-size: 1rem;
  }

  .card-desc {
    font-size: 0.8rem;
    line-height: calc(1.35 * var(--line-height-scale));
  }
}
</style>
