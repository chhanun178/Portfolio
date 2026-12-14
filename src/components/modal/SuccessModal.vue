<template>
  <Transition name="fade">
    <div v-if="show" class="modal-overlay">
      <div class="modal-content">
        <div class="success-icon">✓</div>
        <h2>Message Sent!</h2>
        <p>Thanks for reaching out. I'll get back to you soon!</p>
      </div>
    </div>
  </Transition>
</template>

<script setup>
defineProps({
  show: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
/* Vue Transition Classes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100dvh;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  /* Notice the manual animation property is removed from here */
}

.modal-content {
  background: white;
  padding: 2.5rem 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  max-width: 400px;
  width: 90%;
}

.success-icon {
  background-color: #df9fff;
  color: white;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 2rem;
  font-weight: bold;
  margin: 0 auto 1.5rem;
}

h2 {
  margin: 0 0 0.5rem;
  color: #000;
  font-size: 1.5rem;
}

p {
  margin: 0;
  color: #555;
  line-height: calc(1.5 * var(--line-height-scale));
}
</style>
