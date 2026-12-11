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

      <!-- Top-Left Action: Theme Switcher (or Back to Portfolio on internship page) -->
      <div class="nav-actions">
        <button v-if="!isInternshipPage" type="button" class="theme-toggle" :class="{ 'is-gray': isGrayTheme }" role="switch"
          :aria-checked="isGrayTheme" @click="handleToggleClick"
          :title="isGrayTheme ? 'Switch to gradient backgrounds' : 'Switch to white/gray background'"
          :aria-label="isGrayTheme ? 'Switch to gradient backgrounds' : 'Switch to white/gray background'">
          <span class="theme-knob" aria-hidden="true">
            <span class="theme-knob-gradient" :style="{ background: knobSectionBackground }"></span>
          </span>
        </button>
        <button v-else type="button" class="nav-back-btn" @click="router.push('/')" aria-label="Back to Portfolio"
          title="Back to Portfolio">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="nav-back-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        </button>
      </div>
      <!-- Top-Right Action: Language Switcher (EN / KH) -->
      <div v-if="showLanguageToggle" class="nav-lang-actions">
        <button type="button" class="lang-toggle" :class="{ 'is-kh': isKhmer }" role="switch" :aria-checked="isKhmer"
          @click="toggleLanguage" :title="isKhmer ? 'Switch to English' : 'ប្តូរទៅភាសាខ្មែរ'"
          :aria-label="isKhmer ? 'Switch to English' : 'Switch to Khmer'">
          <span class="lang-option" :class="{ active: !isKhmer }">EN</span>
          <span class="lang-option" :class="{ active: isKhmer }">KH</span>
          <span class="lang-slider" aria-hidden="true"></span>
        </button>
      </div>
    </nav>

    <!-- Mobile & Tablet Slide-Out Left Drawer + Blurred Backdrop -->
    <div class="drawer-backdrop" :class="{ 'is-open': isMenuOpen }" @click="closeMenu" aria-hidden="true"></div>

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
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" class="drawer-nav-item"
          :class="{ active: activeSection === item.id }" @click="selectNav(item.id, $event)">
          <span class="drawer-nav-label">{{ item.label }}</span>
        </a>
      </div>
    </aside>
  </header>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { isGrayTheme, toggleTheme } from '@/composables/useTheme';
import { isKhmer, toggleLanguage, setLanguage, t } from '@/composables/useLanguage';

const route = useRoute();
const router = useRouter();
const showLanguageToggle = false;
if (!showLanguageToggle) {
  setLanguage('en');
}
const isMenuOpen = ref(false);
const activeSection = ref('about');
const isInternshipPage = computed(
  () => route.path === '/year-4-internship' || route.name === 'year-4-internship',
);

const SECTION_COLOR_STOPS = {
  about: ['#edf4fe', '#c5d9f5'],
  internship: ['#dcf5e6', '#f6faf7'],
  skills: ['#d6ecff', '#f4f9ff'],
  softskills: ['#ffe4d6', '#fff8f4'],
  teamprojects: ['#d4f5ee', '#f4fbf9'],
  individualprojects: ['#e7dcff', '#faf7ff'],
  certificates: ['#d8e8ff', '#f3f7ff'],
  creative: ['#ffe0eb', '#fff8fa'],
  contact: ['#f3dcff', '#fcf6ff'],
};

const hexToRgb = (hex) => {
  const clean = hex.replace('#', '');
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
};

const lerpColor = (startHex, endHex, ratio) => {
  const tVal = Math.max(0, Math.min(1, ratio));
  const [r1, g1, b1] = hexToRgb(startHex);
  const [r2, g2, b2] = hexToRgb(endHex);
  const r = Math.round(r1 + (r2 - r1) * tVal);
  const g = Math.round(g1 + (g2 - g1) * tVal);
  const b = Math.round(b1 + (b2 - b1) * tVal);
  return `rgb(${r}, ${g}, ${b})`;
};

const scrolledBgColor = ref(SECTION_COLOR_STOPS.about[0]);

const knobSectionBackground = computed(() => {
  if (route.path === '/year-4-internship') {
    return SECTION_COLOR_STOPS.internship[0];
  }
  return scrolledBgColor.value;
});

const updateKnobColor = () => {
  if (typeof document === 'undefined') return;
  const navEl = document.querySelector('.navbar');
  const probeY = navEl ? navEl.offsetHeight / 2 : 22;
  const sections = getSections();
  if (!sections.length) return;

  for (let i = sections.length - 1; i >= 0; i--) {
    const section = sections[i];
    const rect = section.getBoundingClientRect();
    if (rect.top <= probeY && rect.bottom > probeY) {
      const stops = SECTION_COLOR_STOPS[section.id] || SECTION_COLOR_STOPS.about;
      const ratio = rect.height > 0 ? (probeY - rect.top) / rect.height : 0;
      scrolledBgColor.value = lerpColor(stops[0], stops[1], ratio);
      return;
    }
  }

  scrolledBgColor.value = SECTION_COLOR_STOPS.about[0];
};

const handleToggleClick = () => {
  toggleTheme();
};

const navItems = computed(() => [
  { id: 'about', label: t.value.nav.about },
  { id: 'internship', label: t.value.nav.internship },
  { id: 'skills', label: t.value.nav.skills },
  { id: 'softskills', label: t.value.nav.softskills },
  { id: 'teamprojects', label: t.value.nav.teamprojects },
  { id: 'individualprojects', label: t.value.nav.individualprojects },
  { id: 'certificates', label: t.value.nav.certificates },
  { id: 'creative', label: t.value.nav.creative },
  // { id: 'entertainment', label: 'Entertainment' },
  // { id: 'movie', label: 'Movies' },
  { id: 'contact', label: t.value.nav.contact },
]);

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

  if (route.path !== '/') {
    router.push({ path: '/', hash: `#${id}` });
    return;
  }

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
  return navItems.value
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
      updateKnobColor();
    });
  };

  updateNavbarHeight();
  updateFullscreenState();
  updateKnobColor();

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
  if (hash && currentScroll > 120 && navItems.value.some((item) => item.id === hash)) {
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
  height: 44px;
  min-height: 44px;
  max-height: 44px;
  background-color: rgba(251, 251, 253, 0.8);
  backdrop-filter: saturate(180%) blur(24px);
  -webkit-backdrop-filter: saturate(180%) blur(24px);
  box-sizing: border-box;
  overflow: hidden;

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

/* Top-Left Action Area */
.nav-actions {
  position: absolute;
  left: var(--toggle-offset, calc((var(--navbar-height, 44px) - 22px) / 2));
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  z-index: 102;
}

/* Top-Right Language Switcher */
.nav-lang-actions {
  position: absolute;
  right: var(--toggle-offset, calc((var(--navbar-height, 44px) - 22px) / 2));
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  z-index: 102;
}

.lang-toggle {
  position: relative;
  display: inline-grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  width: 70.4px;
  height: 26.4px;
  padding: 2.2px;
  border: none;
  border-radius: 9999px;
  background-color: rgba(0, 0, 0, 0.06);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  user-select: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
  flex-shrink: 0;
}

.lang-toggle:focus-visible {
  box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #1d1d1f;
}

.lang-option {
  position: relative;
  z-index: 2;
  font-family: 'Google Sans', sans-serif;
  font-size: 12.1px;
  font-weight: 600;
  line-height: 1;
  text-align: center;
  color: #555;
  transition: color 0.25s ease;
}

.lang-option.active {
  color: #111;
}

.lang-slider {
  position: absolute;
  top: 2.2px;
  left: 2.2px;
  width: calc(50% - 2.2px);
  height: calc(100% - 4.4px);
  border-radius: 9999px;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
  z-index: 1;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.lang-toggle.is-kh .lang-slider {
  transform: translateX(100%);
}

/* Color / White Theme Toggle (matching EN/KH toggle pill style) */
.theme-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  width: 50.6px;
  height: 26.4px;
  padding: 2.2px;
  border: none;
  border-radius: 9999px;
  background-color: rgba(0, 0, 0, 0.06);
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.08), 0 1px 2px rgba(0, 0, 0, 0.06);
  cursor: pointer;
  user-select: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
  box-sizing: border-box;
  flex-shrink: 0;
}

.theme-toggle:focus-visible {
  box-shadow: 0 0 0 2px #ffffff, 0 0 0 4px #1d1d1f;
}

.theme-knob {
  position: relative;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background-color: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
  overflow: hidden;
  transform: translate3d(0, 0, 0);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.theme-knob-gradient {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, #ff7078 0%, #d86aa3 55%, #b26bb8 100%);
  opacity: 1;
  transition: opacity 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}

.theme-toggle.is-gray .theme-knob {
  transform: translate3d(24.2px, 0, 0);
}

.theme-toggle.is-gray .theme-knob-gradient {
  opacity: 0;
}

.nav-back-btn {
  width: 28px;
  height: 28px;
  padding: 0;
  border-radius: 6px;
  border: none;
  background: transparent;
  color: #1f2937;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, opacity 0.2s ease;
  user-select: none;
}

.nav-back-btn:hover {
  opacity: 0.72;
  transform: scale(1.08);
}

.nav-back-btn:active {
  transform: scale(0.95);
}

.nav-back-btn:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.nav-back-icon {
  width: 19px;
  height: 19px;
}

@media (min-width: 769px) {
  .theme-toggle {
    width: 36.6px;
    height: 19px;
    padding: 1.6px;
  }

  .theme-knob {
    width: 15.9px;
    height: 15.9px;
  }

  .theme-toggle.is-gray .theme-knob {
    transform: translate3d(17.5px, 0, 0);
  }
}

/* Medium Desktop View - Adjust link gap so it never collides with top-right switcher */
@media (min-width: 1025px) {
  .navbar {
    background-color: rgba(255, 255, 255, 0.55);
    backdrop-filter: saturate(180%) blur(24px);
    -webkit-backdrop-filter: saturate(180%) blur(24px);
  }
}

@media (max-width: 1280px) and (min-width: 1025px) {
  .nav-links {
    gap: 1.15rem;
  }
}

/* Mobile & Tablet View (<= 1024px): Sidebar drawer and hamburger removed; theme switch left, language switch right */
@media (max-width: 1024px) {
  .navbar {
    justify-content: space-between;
    padding: 0 max(var(--page-pad-x, 16px), env(safe-area-inset-right, 0px)) 0 max(var(--page-pad-x, 16px), env(safe-area-inset-left, 0px));
    height: 48px;
    min-height: 48px;
    max-height: 48px;
  }

  .hamburger {
    display: none;
  }

  .nav-links {
    display: none;
  }

  .nav-actions,
  .nav-lang-actions {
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

/* Mobile View (<= 768px): Decrease top two toggles by 25% */
@media (max-width: 768px) {
  .lang-toggle {
    width: 52.8px;
    height: 19.8px;
    padding: 1.65px;
  }

  .lang-option {
    font-size: 9.075px;
  }

  .lang-slider {
    top: 1.65px;
    left: 1.65px;
    width: calc(50% - 1.65px);
    height: calc(100% - 3.3px);
  }

  .theme-toggle {
    width: 37.95px;
    height: 19.8px;
    padding: 1.65px;
  }

  .theme-knob {
    width: 16.5px;
    height: 16.5px;
  }

  .theme-toggle.is-gray .theme-knob {
    transform: translate3d(18.15px, 0, 0);
  }
}
</style>
