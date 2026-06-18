<template>
  <div class="profile-card">
    <div class="card-visual-stage">
      <img :src="imageSrc" alt="Profile avatar" class="card-avatar" />
    </div>
  </div>
</template>

<script setup>
defineProps({
  imageSrc: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.profile-card {
  border-radius: 10px;
  /* box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.08); */

  width: 100%;
  max-width: 460px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.card-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 16px;
}

.card-visual-stage {
  justify-content: center;
  align-items: center;
}
</style>
