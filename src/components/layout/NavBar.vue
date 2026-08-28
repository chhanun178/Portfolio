<template>
  <header>
    <nav class="navbar">
      <button
        class="hamburger"
        @click="toggleMenu"
        aria-label="Toggle navigation"
      >
        <svg
          v-if="!isMenuOpen"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="icon"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
        <svg
          v-else
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          stroke-width="2"
          stroke="currentColor"
          class="icon"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>

      <div class="nav-links" :class="{ 'nav-links-mobile': isMenuOpen }">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          :class="{ active: activeSection === item.id }"
          @click="selectNav(item.id)"
        >
          {{ item.label }}
        </a>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const isMenuOpen = ref(false);
const activeSection = ref('about');

const navItems = [
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'teamprojects', label: 'Team Projects' },
  { id: 'individualprojects', label: 'Individual Projects' },
  { id: 'creative', label: 'Creative Work' },
  { id: 'entertainment', label: 'Entertainment' },
  { id: 'movie', label: 'Movies' },
  { id: 'travelling', label: 'Travelling' },
  { id: 'contact', label: 'Contact' },
];

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const selectNav = (id) => {
  activeSection.value = id;
  isMenuOpen.value = false;
};

const sections = [];
let scrollHandler = null;

const updateActiveSection = () => {
  const scrollPosition = window.scrollY + window.innerHeight * 0.4;
  let newActive = activeSection.value;

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    const top = window.scrollY + rect.top;
    const bottom = top + rect.height;
    if (scrollPosition >= top && scrollPosition < bottom) {
      newActive = section.id;
      break;
    }
  }

  if (newActive !== activeSection.value) {
    activeSection.value = newActive;
  }
};

onMounted(() => {
  const hash = window.location.hash.replace('#', '');
  if (hash && navItems.some((item) => item.id === hash)) {
    activeSection.value = hash;
  }

  sections.push(
    ...navItems
      .map((item) => document.getElementById(item.id))
      .filter((el) => el),
  );

  if (sections.length > 0) {
    scrollHandler = () => updateActiveSection();
    window.addEventListener('scroll', scrollHandler, { passive: true });
    window.addEventListener('resize', scrollHandler, { passive: true });
    updateActiveSection();
  }
});

onUnmounted(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler);
    window.removeEventListener('resize', scrollHandler);
  }
});
</script>

<style scoped>
.navbar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  padding: 0.7rem 1.5rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #eee;

  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
}

.hamburger {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #333;
}

.icon {
  width: 28px;
  height: 28px;
}

.nav-links {
  display: flex;
  gap: 3rem;
}

.nav-links a {
  font-family: 'Google Sans Flex', sans-serif;
  text-decoration: none;
  color: #555;
  font-weight: 400;
  font-size: 0.85rem;
  position: relative;
  transition:
    color 0.3s cubic-bezier(0.4, 0, 0.2, 1),
    font-weight 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-links a::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background-color: #000;
  transform: scaleX(0);
  transform-origin: center;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-links a:hover {
  color: #000;
}

.nav-links a:hover::after,
.nav-links a.active::after {
  transform: scaleX(1);
}

.nav-links a.active {
  color: #000;
  font-weight: 700;
}

@media (max-width: 900px) {
  .navbar {
    justify-content: flex-end;
  }
  .hamburger {
    display: block;
  }
  .nav-links {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background-color: #f8f9fa;
    padding: 1rem 0;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    gap: 1.5rem;
    align-items: center;
  }
  .nav-links-mobile {
    display: flex;
  }
}
</style>
