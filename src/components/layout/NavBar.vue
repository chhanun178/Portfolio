<script setup>
// We no longer need to import RouterLink
</script>

<template>
  <header>
    <nav class="navbar">
      <div class="nav-links">
        <a href="#about">About Me</a>
        <a href="#skills">Skills</a>
        <a href="#teamprojects">Team Projects</a>
        <a href="#individualprojects">Individual Projects</a>
        <a href="#creative">Creative Work</a>
        <a href="#contact">Contact</a>
      </div>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 3rem;
  padding: 1rem 1.5rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #eee;

  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
}

.nav-links {
  display: flex;
  gap: 3rem;
}

.nav-links a {
  font-family: 'Manrope', sans-serif;
  text-decoration: none;
  color: #555;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: #000;
  border-bottom: 2px solid #000;
}
</style>
