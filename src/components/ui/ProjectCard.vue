<template>
  <div class="project-card">
    <div class="card-image-area">
      <img v-if="image" :src="image" :alt="title" class="project-image" />
      <div v-else class="image-placeholder">demo unavailable</div>
    </div>

    <div class="card-content">
      <h3 class="card-title">{{ title }}</h3>
      <p class="card-description">
        <strong>Description:</strong> {{ description }}
      </p>

      <div class="tags-container">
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
});
</script>

<style scoped>
.project-card {
  background-color: #f4f4f4;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-image-area {
  aspect-ratio: 16 / 9;
  height: auto;
  background-color: #d69eff;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.image-placeholder {
  color: #000;
  font-weight: 500;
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
  flex-grow: 1; /* Pushes tags to the bottom if descriptions vary in length */
}

.card-title {
  font-size: 1.25rem;
  font-weight: 700;
  color: #000;
  margin: 0 0 0.5rem 0;
}

.card-description {
  font-size: 0.9rem;
  color: #111;
  line-height: 1.5;
  margin: 0 0 12px 0;
}

/* Tags Grid */
.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: auto; /* Keeps tags aligned at the bottom of the card */
}

.tag {
  background-color: #eac5ff; /* Lighter purple for tags */
  color: #000;
  padding: 0.4rem 1rem;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 500;
}
</style>
