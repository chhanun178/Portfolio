<template>
  <header>
    <nav class="navbar" :class="{ 'is-menu-open': isMenuOpen }">
      <!-- Desktop Centered Navigation Links -->
      <div class="nav-links">
        <a v-for="item in navItems" :key="item.id" :href="`#${item.id}`" :data-text="item.label"
          :class="{ active: activeSection === item.id }" @click="selectNav(item.id, $event)">
          <span class="nav-text">{{ item.label }}</span>
        </a>
      </div>

      <!-- Top-Left Action: Theme Switcher (or Music Icon when hidden, or Back to Portfolio on internship page) -->
      <div class="nav-actions">
        <button v-if="!isInternshipPage && showGradientToggle" type="button" class="theme-toggle"
          :class="{ 'is-gray': isGrayTheme }" role="switch" :aria-checked="isGrayTheme" @click="handleToggleClick"
          :title="isGrayTheme ? 'Switch to gradient backgrounds' : 'Switch to white/gray background'"
          :aria-label="isGrayTheme ? 'Switch to gradient backgrounds' : 'Switch to white/gray background'">
          <span class="theme-knob" aria-hidden="true">
            <span class="theme-knob-gradient" :style="{ background: knobSectionBackground }"></span>
          </span>
        </button>
        <template v-else-if="!isInternshipPage">
          <span v-for="icon in activeLeftIcons" :key="icon.id" class="nav-back-btn nav-music-btn" aria-hidden="true">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" :viewBox="icon.viewBox || '0 0 24 24'"
              stroke-width="1.5" stroke="currentColor" class="nav-back-icon" aria-hidden="true">
              <path v-for="(pathItem, idx) in icon.paths" :key="idx" stroke-linecap="round" stroke-linejoin="round"
                :d="typeof pathItem === 'string' ? pathItem : pathItem.d"
                :stroke-width="typeof pathItem === 'string' ? undefined : pathItem.strokeWidth" />
            </svg>
          </span>
        </template>
        <button v-else type="button" class="nav-back-btn" @click="router.push('/')" aria-label="Back to Portfolio"
          title="Back to Portfolio">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="nav-back-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
          </svg>
        </button>
      </div>
      <!-- Top-Right Actions: Dark/Light Mode Toggle, Language Switcher & Mobile/Tablet Menu Icon -->
      <div class="nav-lang-actions">
        <button v-if="showDarkModeToggle" type="button" class="dark-mode-toggle" :class="{ 'is-dark': isDarkMode }"
          role="switch" :aria-checked="isDarkMode" @click="toggleDarkMode"
          :title="isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'"
          :aria-label="isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'">
          <!-- Sun icon (shown in Dark Mode to switch to Light) -->
          <svg v-if="isDarkMode" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
            stroke="currentColor" class="dark-mode-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
          </svg>
          <!-- Moon icon (shown in Light Mode to switch to Dark) -->
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
            stroke="currentColor" class="dark-mode-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
          </svg>
        </button>

        <button v-if="showLanguageToggle" type="button" class="lang-toggle" :class="{ 'is-kh': isKhmer }" role="switch"
          :aria-checked="isKhmer" @click="toggleLanguage" :title="isKhmer ? 'Switch to English' : 'ប្តូរទៅភាសាខ្មែរ'"
          :aria-label="isKhmer ? 'Switch to English' : 'Switch to Khmer'">
          <span class="lang-option" :class="{ active: !isKhmer }">EN</span>
          <span class="lang-option" :class="{ active: isKhmer }">KH</span>
          <span class="lang-slider" aria-hidden="true"></span>
        </button>

        <!-- Desktop View Right Icon (> 1024px) -->
        <span class="nav-back-btn nav-code-btn" aria-hidden="true">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="nav-back-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round"
              d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
          </svg>
        </span>

        <!-- Mobile & Tablet Menu Icon (<= 1024px) -->
        <button type="button" class="mobile-menu-btn" :class="{ 'is-open': isMenuOpen }" @click="toggleMenu"
          :aria-expanded="isMenuOpen" :aria-label="isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'">
          <svg v-if="!isMenuOpen" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
            stroke="currentColor" class="mobile-menu-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
            stroke="currentColor" class="mobile-menu-icon" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </nav>

    <!-- Mobile & Tablet Fade-Down Navigation Menu -->
    <div class="mobile-menu-overlay" :class="{ 'is-open': isMenuOpen }" :inert="!isMenuOpen"
      @click.self="closeMenu">
      <nav class="mobile-menu-nav" :style="{ '--item-count': navItems.length }" aria-label="Mobile Navigation">
        <a v-for="(item, index) in navItems" :key="item.id" :href="`#${item.id}`" class="mobile-menu-item"
          :class="{ active: activeSection === item.id }" :style="{ '--item-index': index }"
          @click="selectNav(item.id, $event)">
          {{ item.label }}
        </a>
      </nav>
    </div>
  </header>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { isGrayTheme, isDarkMode, toggleTheme, toggleDarkMode } from '@/composables/useTheme';
import { isKhmer, toggleLanguage, setLanguage, t } from '@/composables/useLanguage';
import { NAV_LEFT_ICONS } from '@/data/navLeftIcons';

const activeLeftIcons = computed(() => NAV_LEFT_ICONS.filter((icon) => icon.enabled));

const route = useRoute();
const router = useRouter();
const showGradientToggle = false; // Set to true to display or false to hide the gradient color toggle button
const showDarkModeToggle = false; // Set to true to display or false to hide the dark/light mode toggle button
const showLanguageToggle = false;
if (!showLanguageToggle) {
  setLanguage('en');
}
const isMenuOpen = ref(false);

const setBodyScrollLocked = (locked) => {
  if (typeof document === 'undefined') return;
  const value = locked ? 'hidden' : '';
  document.documentElement.style.overflow = value;
  document.body.style.overflow = value;
};

watch(isMenuOpen, (open) => {
  setBodyScrollLocked(open);
}, { flush: 'sync' });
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
  experience: ['#e0f2fe', '#f5faff'],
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

const handleToggleClick = (event) => {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (
    typeof document === 'undefined' ||
    !document.startViewTransition ||
    prefersReducedMotion
  ) {
    toggleTheme();
    return;
  }

  const rect = event?.currentTarget?.getBoundingClientRect();
  const x = rect ? rect.left + rect.width / 2 : 24;
  const y = rect ? rect.top + rect.height / 2 : 22;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  document.documentElement.classList.add('theme-spread-transition');

  const transition = document.startViewTransition(async () => {
    toggleTheme();
    await nextTick();
  });

  transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 1125,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => { });

  transition.finished.finally(() => {
    document.documentElement.classList.remove('theme-spread-transition');
  });
};

const navItems = computed(() => [
  { id: 'about', label: t.value.nav.about },
  { id: 'skills', label: t.value.nav.skills },
  { id: 'softskills', label: t.value.nav.softskills },
  { id: 'teamprojects', label: t.value.nav.teamprojects },
  { id: 'individualprojects', label: t.value.nav.individualprojects },
  { id: 'internship', label: t.value.nav.internship },
  { id: 'experience', label: t.value.nav.experience },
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

let scrollAnimId = null;

const cancelSmoothScroll = () => {
  if (scrollAnimId !== null) {
    cancelAnimationFrame(scrollAnimId);
    scrollAnimId = null;
  }
};

const animateScrollTo = (targetY) => {
  cancelSmoothScroll();
  const startY = window.scrollY || window.pageYOffset || 0;
  const clampedTarget = Math.max(0, Math.ceil(targetY));
  const delta = clampedTarget - startY;

  if (Math.abs(delta) < 2) {
    isNavClicking = false;
    return 0;
  }

  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    window.scrollTo({ top: clampedTarget, behavior: 'auto' });
    isNavClicking = false;
    return 0;
  }

  const duration = Math.min(1800, Math.max(950, Math.abs(delta) * 0.45));
  const startTime = performance.now();

  const easeInOutCubic = (t) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / duration);
    const currentY = startY + delta * easeInOutCubic(progress);
    window.scrollTo({ top: currentY, behavior: 'instant' });

    if (progress < 1) {
      scrollAnimId = requestAnimationFrame(step);
    } else {
      scrollAnimId = null;
      clearTimeout(navClickTimer);
      navClickTimer = setTimeout(() => {
        isNavClicking = false;
      }, 120);
    }
  };

  scrollAnimId = requestAnimationFrame(step);
  return duration;
};

const scrollToSection = (id) => {
  if (id === 'about') {
    return animateScrollTo(0);
  }
  const targetEl = document.getElementById(id);
  if (targetEl) {
    const navEl = document.querySelector('.navbar');
    const navHeight = navEl ? navEl.offsetHeight : (window.innerWidth <= 1024 ? 48 : 44);
    const targetTop =
      targetEl.getBoundingClientRect().top + (window.scrollY || window.pageYOffset || 0) - navHeight;
    return animateScrollTo(targetTop);
  }
  return 0;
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

  if (window.location.hash && window.history.replaceState) {
    window.history.replaceState(null, '', window.location.pathname);
  }

  const duration = scrollToSection(id);
  navClickTimer = setTimeout(() => {
    isNavClicking = false;
  }, Math.max(1000, duration + 150));
};

let scrollHandler = null;
let rafId = null;

const getSections = () => {
  return navItems.value
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);
};

const cancelNavClick = () => {
  cancelSmoothScroll();
  if (isNavClicking) {
    isNavClicking = false;
    clearTimeout(navClickTimer);
  }
};

const onScrollEnd = () => {
  if (scrollAnimId !== null) return;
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

  if ('scrollRestoration' in window.history) {
    window.history.scrollRestoration = 'manual';
  }

  if (route.path === '/') {
    if (window.location.hash && window.history.replaceState) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    activeSection.value = 'about';
    window.scrollTo({ top: 0, behavior: 'auto' });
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
  cancelSmoothScroll();
  setBodyScrollLocked(false);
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
  font-size: 0.79475rem;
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

.nav-back-btn:active {
  transform: scale(0.95);
}

.nav-music-btn,
.nav-code-btn {
  cursor: default;
  pointer-events: none;
}

.nav-music-btn:active,
.nav-code-btn:active {
  transform: none;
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

.mobile-menu-btn {
  display: none;
}

.mobile-menu-overlay {
  display: none;
}

/* Mobile & Tablet View (<= 1024px): Menu icon on right with smooth fade-down overlay */
@media (max-width: 1024px) {
  .navbar {
    justify-content: space-between;
    padding: 0 max(var(--toggle-offset, 14px), env(safe-area-inset-right, 0px)) 0 max(var(--toggle-offset, 14px), env(safe-area-inset-left, 0px));
    height: 48px;
    min-height: 48px;
    max-height: 48px;
    transition: background-color 0.25s ease 0.43s, border-color 0.25s ease 0.43s;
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

  .nav-code-btn {
    display: none;
  }

  .mobile-menu-btn {
    width: 22px;
    height: 22px;
    padding: 0;
    margin-right: -2px;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: #1d1d1f;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
  }

  .mobile-menu-btn:focus-visible {
    outline: 2px solid #0071e3;
    outline-offset: 2px;
  }

  .mobile-menu-icon {
    width: 20px;
    height: 20px;
    display: block;
  }

  .mobile-menu-overlay {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    width: 100%;
    height: 100vh;
    height: 100lvh;
    min-height: 100lvh;
    z-index: 95;
    padding: calc(var(--navbar-height, 48px) + 24px) max(var(--toggle-offset, 14px), env(safe-area-inset-right, 0px)) calc(40px + env(safe-area-inset-bottom, 0px)) max(var(--toggle-offset, 14px), env(safe-area-inset-left, 0px));
    background: var(--section-bg-gray, #f5f5f7);
    overflow-y: auto;
    overscroll-behavior: contain;
    opacity: 0;
    visibility: hidden;
    clip-path: inset(0 0 100% 0);
    pointer-events: none;
    transition:
      clip-path 0.58s cubic-bezier(0.32, 0.72, 0, 1) 0.1s,
      opacity 0.25s ease 0.43s,
      visibility 0s linear 0.68s;
  }

  .navbar.is-menu-open {
    background-color: var(--section-bg-gray, #f5f5f7) !important;
    border-bottom-color: transparent !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    transition: background-color 0.25s ease 0s, border-color 0.25s ease 0s;
  }

  .navbar.is-menu-open .nav-actions {
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease 0s;
  }

  .nav-actions {
    transition: opacity 0.2s ease 0.45s;
  }

  .mobile-menu-overlay.is-open {
    opacity: 1;
    visibility: visible;
    clip-path: inset(0 0 0 0);
    pointer-events: auto;
    transition:
      clip-path 0.58s cubic-bezier(0.32, 0.72, 0, 1),
      opacity 0.25s ease,
      visibility 0s;
  }

  .mobile-menu-nav {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    margin: 0;
  }

  .mobile-menu-item {
    display: block;
    padding: 8px 4.5px;
    font-family: 'Google Sans', sans-serif;
    font-size: 1.55rem;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: rgba(29, 29, 31, 0.72);
    text-decoration: none;
    opacity: 0;
    transform: translate3d(0, -10px, 0);
    transition:
      opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
      color 0.2s ease;
    transition-delay:
      calc((var(--item-count, 9) - 1 - var(--item-index, 0)) * 22ms),
      calc((var(--item-count, 9) - 1 - var(--item-index, 0)) * 22ms),
      0ms;
  }

  .mobile-menu-overlay.is-open .mobile-menu-item {
    opacity: 1;
    transform: translate3d(0, 0, 0);
    transition:
      opacity 0.35s cubic-bezier(0.22, 1, 0.36, 1),
      transform 0.4s cubic-bezier(0.16, 1, 0.3, 1),
      color 0.2s ease;
    transition-delay: calc(var(--item-index, 0) * 32ms + 100ms), calc(var(--item-index, 0) * 32ms + 100ms), 0ms;
  }

  .mobile-menu-item:hover,
  .mobile-menu-item.active {
    color: #1d1d1f;
  }
}

/* Mobile View (<= 768px): Decrease top two toggles by 25% */
@media (max-width: 768px) {
  .mobile-menu-nav {
    gap: 7.5px;
  }

  .mobile-menu-item {
    padding: 6px 4.5px;
  }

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

.dark-mode-toggle {
  width: 28px;
  height: 28px;
  padding: 0;
  border: none;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.06);
  color: #1d1d1f;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
  user-select: none;
}

.dark-mode-toggle:active {
  transform: scale(0.95);
}

.dark-mode-toggle:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.dark-mode-icon {
  width: 15px;
  height: 15px;
  display: block;
}
</style>

<style>
html.theme-dark .navbar {
  background-color: #161617 !important;
  border-bottom: 1px solid rgba(255, 255, 255, 0.14) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

html.theme-dark .nav-links a {
  color: rgba(245, 245, 247, 0.88) !important;
}

html.theme-dark .nav-links a:hover,
html.theme-dark .nav-links a.active {
  color: #ffffff !important;
}

html.theme-dark .nav-back-btn {
  color: #f5f5f7 !important;
}

html.theme-dark .theme-toggle {
  background-color: rgba(255, 255, 255, 0.2) !important;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.35);
}

html.theme-dark .theme-knob {
  background-color: rgba(245, 245, 247, 0.58) !important;
}

html.theme-dark .dark-mode-toggle {
  background-color: rgba(255, 255, 255, 0.16) !important;
  color: #f5f5f7 !important;
}

html.theme-dark .mobile-menu-btn {
  color: #f5f5f7 !important;
}

html.theme-dark .navbar.is-menu-open,
html.theme-dark .mobile-menu-overlay {
  background: #000000 !important;
  background-color: #000000 !important;
}

html.theme-dark .mobile-menu-item {
  color: rgba(245, 245, 247, 0.85) !important;
}

html.theme-dark .mobile-menu-item:hover,
html.theme-dark .mobile-menu-item.active {
  color: #ffffff !important;
}
</style>
