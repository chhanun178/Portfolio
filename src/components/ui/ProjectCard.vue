<template>
  <div class="project-card">
    <div class="card-image-area">
      <img v-if="image" :src="image" :alt="title" class="project-image" />
      <div v-else class="image-placeholder">{{ placeholderText || 'In Development' }}</div>
    </div>

    <div class="card-content">
      <h3 class="card-title">{{ title }}</h3>
      <p class="card-description">
        {{ description }}
      </p>

      <div v-if="tags && tags.length" class="tags-container">
        <span v-for="tag in tags" :key="tag" class="tag">
          {{ tag }}
        </span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
  tags: {
    type: Array,
    default: () => [],
  },
  placeholderText: {
    type: String,
    default: 'In Development',
  },
});
</script>

<style scoped>
.project-card {
  background-color: #ffffff;
  border-radius: 15px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03), 0 12px 32px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.28s ease;
}

.card-image-area {
  aspect-ratio: 16 / 9;
  height: auto;
  background-color: #d69eff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
}

.image-placeholder {
  color: #111827;
  font-family: 'Google Sans', sans-serif;
  font-weight: 600;
  font-size: 1.05rem;
  letter-spacing: 0.02em;
}

.project-image {
  width: 100%;
  height: 100%;

  object-fit: cover;
}

/* Content Section */
.card-content {
  padding: 15px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  /* Pushes tags to the bottom if descriptions vary in length */
  min-height: 0;
}

.card-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: #000;
  margin: 0 0 0.5rem 0;
}

.card-description {
  font-size: 0.9rem;
  color: #111;
  line-height: 1.5;
  margin: 0 0 12px 0;
}

/* Technologies Row separated by a dot */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  row-gap: 0.35rem;
  margin-top: auto;
  padding-top: 4px;
}

.tag {
  display: inline-flex;
  align-items: center;
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  font-variation-settings: "GRAD" 0;
  font-size: 0.9rem;
  font-weight: 500;
  color: #111827;
  line-height: 1.4;
}

.tag:not(:last-child)::after {
  content: '·';
  margin: 0 0.45rem;
  font-weight: 700;
  color: #111827;
}
</style>
