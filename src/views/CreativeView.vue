<script setup></script>

<template>
  <section class="viewport-section">
    <div class="split-layout reverse">
      <div class="visual-content">
        <div class="grey-placeholder">
          <span>Photography Portfolio</span>
        </div>
      </div>

      <div class="text-content">
        <h1 class="page-title">Creative Work</h1>
        <h2 class="project-name">Digital Imagery & Editing</h2>
        <p class="description">
          A collection showcasing the intersection of technical precision and
          visual aesthetics. Featuring color noise reduction, luminance
          adjustments, and advanced grading executed within Adobe Lightroom.
        </p>

        <div class="button-grid">
          <button class="btn-green">View Gallery</button>
          <button class="btn-green">Before & Afters</button>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.viewport-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  padding: 2rem;
  box-sizing: border-box;
}
.split-layout {
  display: flex;
  align-items: center;
  justify-content: space-between;
  max-width: 1200px;
  width: 100%;
  gap: 4rem;
}
/* Flips the order for this specific page */
.reverse {
  flex-direction: row-reverse;
}
.text-content {
  flex: 1;
  max-width: 500px;
}
.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #000;
  margin-bottom: 1rem;
}
.project-name {
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 1.5rem;
}
.description {
  font-size: 1rem;
  line-height: 1.6;
  color: #000;
  margin-bottom: 2.5rem;
}
.button-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  max-width: 400px;
}
.btn-green {
  background-color: #2db82d;
  color: #ffffff;
  border: none;
  border-radius: 50px;
  padding: 0.8rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
}
.visual-content {
  flex: 1;
  display: flex;
  justify-content: flex-start;
}
.grey-placeholder {
  width: 100%;
  max-width: 450px;
  aspect-ratio: 1 / 1;
  background-color: #cccccc;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #000;
}
@media (max-width: 768px) {
  .split-layout {
    flex-direction: column;
    text-align: center;
  }
  .visual-content {
    justify-content: center;
  }
}
</style>
