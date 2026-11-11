<template>
  <header>
    <nav class="navbar">
      <button class="hamburger" @click="toggleMenu" aria-label="Toggle navigation">
        <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
          stroke="currentColor" class="icon">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
        <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2"
          stroke="currentColor" class="icon">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      <div class="nav-links" :class="{ 'nav-links-mobile': isMenuOpen }">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" :data-text="item.label"
          :class="{ active: activeSection === item.id }" @click="selectNav(item.id, $event)">
          <span class="nav-text">{{ item.label }}</span>
        </a>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';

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
  { id: 'contact', label: 'Contact' },
];

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

let isNavClicking = false;
let navClickTimer = null;

const selectNav = (id, event) => {
  if (event) {
    event.preventDefault();
  }
  activeSection.value = id;
  isMenuOpen.value = false;
  isNavClicking = true;
  clearTimeout(navClickTimer);
  navClickTimer = setTimeout(() => {
    isNavClicking = false;
  }, 1000);

  if (window.history.pushState) {
    window.history.pushState(null, '', `#${id}`);
  } else {
    window.location.hash = `#${id}`;
  }

  const targetEl = document.getElementById(id);
  if (targetEl) {
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

let scrollHandler = null;
let rafId = null;

const getSections = () => {
  return navItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);
};

const cancelNavClick = () => {
  if (isNavClicking) {
    isNavClicking = false;
    clearTimeout(navClickTimer);
  }
};

const onScrollEnd = () => {
  if (isNavClicking) {
    isNavClicking = false;
    clearTimeout(navClickTimer);
    updateActiveSection();
  }
};

const checkIsFullscreen = () => {
  if (typeof window === 'undefined') return false;
  return (
    !!document.fullscreenElement ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    Math.abs(window.innerHeight - screen.height) <= 3
  );
};

const updateFullscreenState = () => {
  const isFs = checkIsFullscreen();
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('is-fullscreen', isFs);
  }
  return isFs;
};

let lastIsFullscreen = checkIsFullscreen();

const updateNavbarHeight = () => {
  if (typeof document === 'undefined') return;
  const navEl = document.querySelector('.navbar');
  if (navEl) {
    const height = navEl.offsetHeight;
    if (height > 0) {
      document.documentElement.style.setProperty('--navbar-height', `${height}px`);
    }
  }
};

const handleFullscreenChange = () => {
  updateNavbarHeight();
  const isFs = updateFullscreenState();

  if (isFs !== lastIsFullscreen) {
    lastIsFullscreen = isFs;
    if (activeSection.value) {
      const targetEl = document.getElementById(activeSection.value);
      if (targetEl) {
        isNavClicking = true;
        clearTimeout(navClickTimer);
        navClickTimer = setTimeout(() => {
          isNavClicking = false;
        }, 600);
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 50);
      }
    }
  }
};

const updateActiveSection = () => {
  if (isNavClicking) return;
  const sections = getSections();
  if (!sections.length) return;

  const currentScroll = window.scrollY || document.documentElement.scrollTop || 0;

  // 1. Immediately activate first section when near the top
  if (currentScroll < 120) {
    activeSection.value = sections[0].id;
    return;
  }

  // 2. Immediately activate last section when at the bottom of the page
  const scrollHeight = Math.max(
    document.documentElement.scrollHeight,
    document.body.scrollHeight,
  );
  const clientHeight = document.documentElement.clientHeight || window.innerHeight;
  const atBottom = currentScroll + clientHeight >= scrollHeight - 60;

  if (atBottom) {
    activeSection.value = sections[sections.length - 1].id;
    return;
  }

  // 3. React immediately as soon as a section arrives near the navbar (~140px threshold)
  const navThreshold = 140;

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i];
    const rect = section.getBoundingClientRect();
    if (rect.top <= navThreshold) {
      activeSection.value = section.id;
      return;
    }
  }

  activeSection.value = sections[0].id;
};

onMounted(async () => {
  scrollHandler = () => {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(() => {
      updateActiveSection();
    });
  };

  updateNavbarHeight();
  updateFullscreenState();

  // Always bind scroll, resize and manual interaction listeners
  window.addEventListener('scroll', scrollHandler, { passive: true });
  window.addEventListener('resize', scrollHandler, { passive: true });
  window.addEventListener('resize', updateNavbarHeight, { passive: true });
  window.addEventListener('wheel', cancelNavClick, { passive: true });
  window.addEventListener('touchmove', cancelNavClick, { passive: true });
  window.addEventListener('scrollend', onScrollEnd, { passive: true });
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  window.addEventListener('resize', handleFullscreenChange);

  const hash = window.location.hash.replace('#', '');
  const currentScroll = window.scrollY || document.documentElement.scrollTop || 0;
  if (hash && currentScroll > 120 && navItems.some((item) => item.id === hash)) {
    activeSection.value = hash;
  } else {
    activeSection.value = 'about';
  }

  await nextTick();
  updateActiveSection();

  setTimeout(updateActiveSection, 150);
  setTimeout(updateActiveSection, 500);
});

onUnmounted(() => {
  if (scrollHandler) {
    window.removeEventListener('scroll', scrollHandler);
    window.removeEventListener('resize', scrollHandler);
  }
  window.removeEventListener('resize', updateNavbarHeight);
  window.removeEventListener('wheel', cancelNavClick);
  window.removeEventListener('touchmove', cancelNavClick);
  window.removeEventListener('scrollend', onScrollEnd);
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
  window.removeEventListener('resize', handleFullscreenChange);
  if (rafId) {
    cancelAnimationFrame(rafId);
  }
  if (navClickTimer) {
    clearTimeout(navClickTimer);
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
  gap: 2rem;
}

.nav-links a {
  font-family: 'Google Sans', sans-serif;
  font-optical-sizing: auto;
  font-style: normal;
  text-decoration: none;
  color: #555;
  font-weight: 400;
  font-variation-settings: 'wght' 400;
  font-size: 0.85rem;
  position: relative;
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  transition:
    color 0.25s cubic-bezier(0.25, 1, 0.5, 1),
    font-weight 0.25s cubic-bezier(0.25, 1, 0.5, 1),
    font-variation-settings 0.25s cubic-bezier(0.25, 1, 0.5, 1);
  will-change: font-variation-settings, font-weight;
}

/* Invisible bold placeholder reserves exact width so neighboring items don't shift */
.nav-links a::after {
  content: attr(data-text);
  content: attr(data-text) / '';
  height: 0;
  visibility: hidden;
  overflow: hidden;
  user-select: none;
  pointer-events: none;
  font-weight: 650;
  font-variation-settings: 'wght' 650;
}

.nav-links a:hover {
  color: #000;
}

.nav-links a.active {
  color: #000;
  font-weight: 650;
  font-variation-settings: 'wght' 650;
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
