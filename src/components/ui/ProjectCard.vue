<template>
  <div class="project-card">
    <div class="card-image-area">
      <img :src="image || inDevelopmentImg" :alt="title" class="project-image" />
    </div>

    <div class="card-content">
      <span v-if="platform" class="card-platform-tag">{{ platform }}</span>
      <h3 class="card-title">{{ title }}</h3>
      <p class="card-description">
        {{ description }}
      </p>

      <a v-if="resolvedState === 'preview'" :href="hasValidLink ? appLink : '#'"
        :target="hasValidLink ? '_blank' : '_self'" rel="noopener noreferrer" class="card-action-btn preview-btn"
        @click="(e) => { e.stopPropagation(); if (!hasValidLink) e.preventDefault(); }">
        {{ stateMeta.label }}
      </a>
      <span v-else-if="resolvedState !== 'none'" class="card-action-btn" :class="stateMeta.className" aria-disabled="true">
        {{ stateMeta.label }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import inDevelopmentImg from '@/assets/images/in_development.png';
import { t } from '@/composables/useLanguage';

const normalizeState = (val) =>
  String(val || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');

const props = defineProps({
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
  appLink: {
    type: String,
    default: '',
  },
  state: {
    type: String,
    default: '',
    validator: (val) =>
      ['', 'none', 'preview', 'coming-soon', 'closed', 'in-development', 'upcoming', 'personal-use'].includes(
        String(val || '')
          .trim()
          .toLowerCase()
          .replace(/\s+/g, '-'),
      ),
  },
  tags: {
    type: Array,
    default: () => [],
  },
  platform: {
    type: String,
    default: '',
  },
  placeholderText: {
    type: String,
    default: 'In Development',
  },
});

const STATE_CONFIG = computed(() => ({
  preview: { label: t.value.projectStates.preview, className: 'preview-btn' },
  'coming-soon': { label: t.value.projectStates['coming-soon'], className: 'coming-soon-btn' },
  'in-development': { label: t.value.projectStates['in-development'], className: 'in-development-btn' },
  upcoming: { label: t.value.projectStates.upcoming, className: 'upcoming-btn' },
  'personal-use': { label: t.value.projectStates['personal-use'], className: 'coming-soon-btn' },
  closed: { label: t.value.projectStates.closed, className: 'closed-btn' },
}));

const hasValidLink = computed(() => Boolean(props.appLink && props.appLink !== '#'));
const resolvedState = computed(() => {
  const normalized = normalizeState(props.state);
  if (normalized === 'none') return 'none';
  if (normalized && STATE_CONFIG.value[normalized]) return normalized;
  return hasValidLink.value ? 'preview' : 'coming-soon';
});
const stateMeta = computed(() => STATE_CONFIG.value[resolvedState.value]);
</script>

<style scoped>
.project-card {
  background-color: #ffffff;
  border-radius: 11.25px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;

  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03), 0 12px 32px rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.42s ease;
}

.card-image-area {
  position: relative;
  aspect-ratio: 16 / 9;
  height: auto;
  background-color: #f2f3f5;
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
}

.project-image {
  width: 100%;
  height: 100%;

  object-fit: cover;
}

/* Content Section */
.card-content {
  padding: 7.5px 15px 15px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  /* Pushes tags to the bottom if descriptions vary in length */
  min-height: 0;
}

.card-platform-tag {
  display: inline-block;
  align-self: flex-start;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #4b5563;
  /*background-color: #f3f4f6; */
  padding: 1px 0px;
  border-radius: 999px;
  /* margin-bottom: 3px; */
  line-height: calc(1.4 * var(--line-height-scale));
}

.card-title {
  font-size: 1.05rem;
  font-weight: 600;
  color: #000;
  margin: 0 0 0.5rem 0;
}

.card-description {
  font-size: 0.9875rem;
  color: #111;
  line-height: calc(1.5 * var(--line-height-scale));
  margin: 0 0 12px 0;
}

/* Action Button anchored to the bottom of the card */
.card-action-btn {
  margin-top: auto;
  width: 100%;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-family: 'Google Sans', sans-serif;
  font-size: 0.9rem;
  font-weight: 500;
  line-height: 1.2;
  text-align: center;
  text-decoration: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  user-select: none;
  transition: background-color 0.2s ease, transform 0.15s ease;
}

.preview-btn {
  background-color: #1e90ff;
  color: #0f172a;
  cursor: pointer;
}

.preview-btn:hover {
  background-color: #187de0;
}

.preview-btn:active {
  transform: scale(0.99);
}

.coming-soon-btn {
  background-color: #e5e7eb;
  color: #4b5563;
  cursor: default;
}

.in-development-btn {
  background-color: #e9d5ff;
  color: #0f172a;
  cursor: default;
}

.upcoming-btn {
  background-color: #c7d2fe;
  color: #0f172a;
  cursor: default;
}

.closed-btn {
  background-color: #e5e7eb;
  color: #4b5563;
  cursor: default;
}

@media (max-width: 768px) {
  .card-platform-tag {
    font-size: 0.8rem;
  }
}
</style>
