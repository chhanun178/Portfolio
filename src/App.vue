<script setup>
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <NavBar></NavBar>

  <main class="content-wrapper">
    <RouterView />
  </main>
</template>

<script>
import NavBar from './components/layout/NavBar.vue';
</script>
