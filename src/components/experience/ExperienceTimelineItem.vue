<template>
  <article class="experience-item">
    <span class="experience-tag">{{ item.tag }}</span>
    <h3 class="experience-title">{{ item.title }}</h3>
    <p class="experience-desc">{{ item.description }}</p>
  </article>
</template>

<script setup>
defineProps({
  item: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.experience-item {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  gap: 6px;
}

.experience-tag {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #4b5563;
  line-height: calc(1.4 * var(--line-height-scale, 1.15));
}

.experience-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 700;
  color: #1d1d1f;
  line-height: calc(1.3 * var(--line-height-scale, 1.15));
  letter-spacing: -0.015em;
}

.experience-desc {
  margin: 0;
  font-size: 0.9875rem;
  color: var(--text-secondary-color);
  line-height: calc(1.5 * var(--line-height-scale, 1.15));
}

:global(html.theme-dark) .experience-tag {
  color: #a1a1a6;
}

:global(html.theme-dark) .experience-title {
  color: #f5f5f7;
}

:global(html.theme-dark) .experience-desc {
  color: rgba(245, 245, 247, 0.72);
}

@media (max-width: 1024px) {
  .experience-title {
    font-size: 0.98rem;
  }
}

@media (max-width: 768px) {
  .experience-tag {
    font-size: 0.8rem;
  }

  .experience-title {
    font-size: 1.02rem;
  }
}
</style>
