<template>
  <header>
    <nav class="navbar">
      <!-- Left Hamburger Button (Mobile & Tablet) -->
      <button class="hamburger" @click="toggleMenu" aria-label="Open navigation menu">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.75"
          stroke="currentColor" class="icon">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
        </svg>
      </button>

      <!-- Desktop Centered Navigation Links -->
      <div class="nav-links">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" :data-text="item.label"
          :class="{ active: activeSection === item.id }" @click="selectNav(item.id, $event)">
          <span class="nav-text">{{ item.label }}</span>
        </a>
      </div>

      <!-- Top-Right Action: Theme Switcher -->
      <div class="nav-actions">
        <!-- Visual Modern Capsule Theme Switch (Without Text) -->
        <button
          type="button"
          class="theme-toggle"
          :class="{ 'is-gray': isGrayTheme }"
          role="switch"
          :aria-checked="isGrayTheme"
          @click="handleToggleClick"
          :title="isGrayTheme ? 'Switch to gradient backgrounds' : 'Switch to gray background'"
          :aria-label="isGrayTheme ? 'Switch to gradient backgrounds' : 'Switch to gray background'"
        >
          <!-- Notch Indicators inside the Track -->
          <span class="toggle-notch notch-left" aria-hidden="true"></span>
          <span class="toggle-notch notch-right" aria-hidden="true"></span>

          <!-- Sliding Thumb Capsule -->
          <span class="toggle-thumb" aria-hidden="true">
            <span class="thumb-solid"></span>
            <span class="thumb-gradient"></span>
          </span>
        </button>
      </div>
    </nav>

    <!-- Mobile & Tablet Slide-Out Left Drawer + Blurred Backdrop -->
    <div
      class="drawer-backdrop"
      :class="{ 'is-open': isMenuOpen }"
      @click="closeMenu"
      aria-hidden="true"
    ></div>

    <aside class="mobile-drawer" :class="{ 'is-open': isMenuOpen }" aria-label="Mobile Navigation">
      <div class="drawer-header">
        <span class="drawer-title">Noy Chhanun</span>
        <button type="button" class="drawer-close-btn" @click="closeMenu" aria-label="Close navigation menu">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.75"
            stroke="currentColor" class="close-icon">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div class="drawer-nav-list">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="drawer-nav-item"
          :class="{ active: activeSection === item.id }"
          @click="selectNav(item.id, $event)"
        >
          <span class="drawer-nav-label">{{ item.label }}</span>
        </a>
      </div>
    </aside>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { isGrayTheme, toggleTheme } from '@/composables/useTheme';

const isMenuOpen = ref(false);
const activeSection = ref('about');

const handleToggleClick = () => {
  toggleTheme();
};

const navItems = [
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'teamprojects', label: 'Team Projects' },
  { id: 'individualprojects', label: 'Individual Projects' },
  { id: 'creative', label: 'Creative Work' },
  // { id: 'entertainment', label: 'Entertainment' },
  // { id: 'movie', label: 'Movies' },
  { id: 'contact', label: 'Contact' },
];

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

let isNavClicking = false;
let navClickTimer = null;

const scrollToSection = (id) => {
  if (id === 'about') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const targetEl = document.getElementById(id);
  if (targetEl) {
    const navEl = document.querySelector('.navbar');
    const navHeight = navEl ? navEl.offsetHeight : (window.innerWidth <= 1024 ? 48 : 44);
    const targetTop =
      targetEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - navHeight;
    window.scrollTo({ top: Math.ceil(targetTop), behavior: 'smooth' });
  }
};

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

  scrollToSection(id);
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
      const offset = Math.round((height - 22) / 2);
      document.documentElement.style.setProperty('--toggle-offset', `${offset}px`);
    }
  }
};

const handleFullscreenChange = () => {
  updateNavbarHeight();
  const isFs = updateFullscreenState();

  if (isFs !== lastIsFullscreen) {
    lastIsFullscreen = isFs;
    if (activeSection.value) {
      isNavClicking = true;
      clearTimeout(navClickTimer);
      navClickTimer = setTimeout(() => {
        isNavClicking = false;
      }, 600);
      setTimeout(() => {
        scrollToSection(activeSection.value);
      }, 50);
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
  updateNavbarHeight();

  setTimeout(() => {
    updateActiveSection();
    updateNavbarHeight();
  }, 150);
  setTimeout(() => {
    updateActiveSection();
    updateNavbarHeight();
  }, 500);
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
  padding: 0 1.5rem;
  height: var(--navbar-height, 44px);
  background-color: rgba(255, 255, 255, 0.55);
  backdrop-filter: saturate(180%) blur(20px);
  -webkit-backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.45);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.05);
  box-sizing: border-box;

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
  color: #171717;
  padding: 0;
  margin: 0;
  align-items: center;
  justify-content: center;
}

.icon {
  width: 22px;
  height: 22px;
}

/* Mobile & Tablet Slide-Out Drawer (Hidden on Desktop) */
.drawer-backdrop {
  display: none;
}

.mobile-drawer {
  display: none;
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

/* Top-Right Action Area */
.nav-actions {
  position: absolute;
  right: var(--toggle-offset, calc((var(--navbar-height, 40px) - 22px) / 2));
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  z-index: 102;
}

/* Visual Modern Capsule Theme Toggle (without text) - Compact Size */
.theme-toggle {
  position: relative;
  width: 44px;
  height: 22px;
  background-color: #49b350;
  border: none;
  border-radius: 9999px;
  padding: 0;
  margin: 0;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.15), 0 1px 2px rgba(0, 0, 0, 0.06);
  user-select: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  flex-shrink: 0;
}

.theme-toggle:focus-visible {
  box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #49b350;
}

/* Vertical Notch Indicators inside Track */
.toggle-notch {
  position: absolute;
  top: 50%;
  width: 2px;
  height: 8.5px;
  background-color: rgba(255, 255, 255, 0.95);
  border-radius: 999px;
  transform: translateY(-50%);
  pointer-events: none;
  z-index: 1;
}

.notch-left {
  left: 8px;
}

.notch-right {
  right: 8px;
}

/* Sliding Thumb Capsule */
.toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 24px;
  height: 18px;
  border-radius: 9999px;
  z-index: 2;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2), 0 2px 4px rgba(0, 0, 0, 0.08);
  transition: transform 0.32s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform;
  overflow: hidden;
  transform: translate3d(0, 0, 0);
}

/* When in Gray Mode: Thumb slides to the right */
.theme-toggle.is-gray .toggle-thumb {
  transform: translate3d(16px, 0, 0);
}

/* Thumb Solid Layer (underneath) */
.thumb-solid {
  position: absolute;
  inset: 0;
  background-color: #fdf6f6;
  border-radius: inherit;
}

/* Thumb Gradient Layer (soft pastel gradient from peach to lavender) */
.thumb-gradient {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #ffd1c1 0%, #ffc2d4 45%, #dec2fc 100%);
  border-radius: inherit;
  opacity: 1;
  transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
}

/* When in Gray Mode: Fade out the gradient to reveal solid off-white */
.theme-toggle.is-gray .thumb-gradient {
  opacity: 0;
}

/* Medium Desktop View - Adjust link gap so it never collides with top-right switcher */
@media (max-width: 1180px) and (min-width: 1025px) {
  .nav-links {
    gap: 1.25rem;
  }
}

/* Mobile & Tablet View (<= 1024px): Sidebar drawer and hamburger removed; right-aligned theme switch */
@media (max-width: 1024px) {
  .navbar {
    justify-content: flex-end;
    padding: 0 max(var(--page-pad-x, 16px), env(safe-area-inset-right, 0px)) 0 max(var(--page-pad-x, 16px), env(safe-area-inset-left, 0px));
    height: var(--navbar-height, 48px);
  }

  .hamburger {
    display: none;
  }

  .nav-links {
    display: none;
  }

  .nav-actions {
    position: static;
    transform: none;
    gap: 0.6rem;
  }

  .drawer-backdrop {
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(6px);
    -webkit-backdrop-filter: blur(6px);
    z-index: 190;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .drawer-backdrop.is-open {
    opacity: 1;
    pointer-events: auto;
  }

  .mobile-drawer {
    display: none;
    flex-direction: column;
    position: fixed;
    top: 0;
    left: 0;
    bottom: 0;
    width: 270px;
    max-width: 80vw;
    height: 100dvh;
    background-color: #ffffff;
    z-index: 200;
    box-shadow: 4px 0 24px rgba(0, 0, 0, 0.08);
    transform: translateX(-100%);
    transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .mobile-drawer.is-open {
    transform: translateX(0);
  }

  .drawer-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 16px 20px;
    border-bottom: 1px solid #f0f0f0;
  }

  .drawer-title {
    font-family: 'Google Sans', sans-serif;
    font-size: 0.92rem;
    font-weight: 600;
    color: #171717;
    letter-spacing: -0.01em;
  }

  .drawer-close-btn {
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    width: 26px;
    height: 26px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #171717;
    cursor: pointer;
    border-radius: 6px;
    transition: background-color 0.2s ease;
  }

  .drawer-close-btn:hover {
    background-color: #f5f5f5;
  }

  .close-icon {
    width: 18px;
    height: 18px;
  }

  .drawer-nav-list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 16px 12px;
    overflow-y: auto;
  }

  .drawer-nav-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    border-radius: 6px;
    font-family: 'Google Sans', sans-serif;
    font-size: 0.85rem;
    font-weight: 500;
    color: #171717;
    text-decoration: none;
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
  }

  .drawer-nav-item:hover:not(.active) {
    background-color: #f5f5f5;
  }

  .drawer-nav-item.active {
    background-color: #0a0a0a;
    color: #ffffff;
    font-weight: 600;
  }
}

@media (max-width: 440px) {
  .theme-toggle {
    width: 38px;
    height: 19px;
  }

  .toggle-thumb {
    width: 20px;
    height: 15px;
    top: 2px;
    left: 2px;
  }

  .theme-toggle.is-gray .toggle-thumb {
    transform: translate3d(14px, 0, 0);
  }

  .toggle-notch {
    height: 7px;
    width: 1.8px;
  }

  .notch-left {
    left: 7px;
  }

  .notch-right {
    right: 7px;
  }
}
</style>
