<template>
  <div 
    class="color-card" 
    :style="{ backgroundColor: bgColor, color: textColor }"
  >
    <span class="card-text">
      <slot>{{ text }}</slot>
    </span>
  </div>
</template>

<script setup>
defineProps({
  text: {
    type: String,
    default: ''
  },
  bgColor: {
    type: String,
    default: '#E8B5FF'
  },
  textColor: {
    type: String,
    default: '#1F2937'
  }
});
</script>

<style scoped>
.color-card {
  flex: 1 1 140px;
  min-height: 48px;
  padding: 0.85rem 1.5rem;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-weight: 600;
  font-size: 0.95rem;
  letter-spacing: 0.2px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.04);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  user-select: none;
}

.color-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.08);
  cursor: pointer;
}

.card-text {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
