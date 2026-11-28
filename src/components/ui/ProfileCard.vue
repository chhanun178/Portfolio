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
  border-radius: 12px;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 460px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.card-avatar {
  width: 100%;
  height: auto;
  object-fit: cover;
  border-radius: 12px;
  display: block;
}

.card-visual-stage {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
