<template>
  <section class="viewport-section">
    <div class="content-wrapper">
      <!-- <div class="glass-card">
        <h1 class="page-title">Travelling</h1> -->
      </div>
    
  </section>
</template>

<script setup>
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100vh - var(--navbar-height, 44px));
  min-height: calc(100dvh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--section-padding-top, 32px) 0.75rem 60px;
  box-sizing: border-box;
  background-image: url('../assets/travelling/landscape/green-tree.PNG');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  position: relative;
}

.viewport-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.15);
  z-index: 1;
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 2;
}

.glass-card {
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  padding: 2.5rem 5rem;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  transition: transform 0.3s ease, background 0.3s ease;
}

.glass-card:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.25);
}

.page-title {
  font-size: 3rem;
  font-weight: 600;
  text-align: left;
  margin: 0;
  color: #ffffff;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  letter-spacing: 2px;
}

@media (max-width: 768px) {
  .glass-card {
    padding: 2rem 3.5rem;
  }
  .page-title {
    font-size: 2.2rem;
  }
}
</style>
