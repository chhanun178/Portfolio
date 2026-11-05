<template>
  <section id="about" class="hero-container" ref="aboutSection">
    <div class="content-wrapper">
      <div class="hero-main">
        <div class="hero-content">
          <!-- Title -->
          <h1 class="title hero-title" :class="{ 'animate-reveal': isVisible }">
            NOY CHHANUN
          </h1>

          <!-- Main Bio -->
          <p class="description hero-subtitle" :class="{ 'animate-reveal': isVisible }">
            I am a Computer Science student aspiring to build premium Full-Stack Web Applications,
            sleek Mobile Apps, and clean User Interfaces. I focus on writing maintainable code
            and creating delightful user experiences.
          </p>
        </div>

        <!-- Profile Visual Stage -->
        <div class="hero-visual">
          <div class="hero-image-container" :class="{ 'animate-reveal': isVisible }">
            <ProfileCard :imageSrc="profileImg" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import ProfileCard from '@/components/ui/ProfileCard.vue';
import profileImg from '@/assets/images/profile.PNG';

const isVisible = ref(false);
const aboutSection = ref(null);

onMounted(() => {
  // Trigger via IntersectionObserver when scrolled into view
  if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value = true;
          }
        });
      },
      { threshold: 0.1 }
    );
    if (aboutSection.value) {
      observer.observe(aboutSection.value);
    }
  } else {
    isVisible.value = true;
  }

  // Fallback timer: guarantees trigger on fast page load
  setTimeout(() => {
    isVisible.value = true;
  }, 150);
});
</script>

<style scoped>
.hero-container {
  width: 100%;
  scroll-margin-top: 0;
  min-height: 100vh;
  min-height: 100dvh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 110px 0.75rem 60px;
  box-sizing: border-box;
  background: radial-gradient(circle at 10% 20%, rgba(225, 239, 252, 0.45) 0%, rgba(248, 250, 252, 1) 90%);
}

.content-wrapper {
  margin: 0;
  max-width: 1100px;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.hero-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3rem;
  width: 100%;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  max-width: 780px;
  width: 100%;
}

.title {
  font-family: 'Google Sans Flex', sans-serif;
  font-size: clamp(3rem, 5vw, 4.5rem);
  font-weight: 700;
  line-height: 1.05;
  color: #111827;
  margin: 0 0 1.5rem 0;
  letter-spacing: -1px;
  text-align: center;
}

.description {
  color: #4b5563;
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.7;
  margin: 0;
  text-align: center;
  max-width: 720px;
}

.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

/* ==========================================================================
   HEADLINE TITLE: 45-degree angle smooth reveal
   ========================================================================== */
.hero-title {
  display: inline-block;

  /* 135deg gradient mask creates the 45-degree angled wavefront from left to right */
  -webkit-mask-image: linear-gradient(
    135deg,
    #000 0%,
    #000 45%,
    rgba(0, 0, 0, 0.4) 54%,
    transparent 64%,
    transparent 100%
  );
  mask-image: linear-gradient(
    135deg,
    #000 0%,
    #000 45%,
    rgba(0, 0, 0, 0.4) 54%,
    transparent 64%,
    transparent 100%
  );
  -webkit-mask-size: 320% 320%;
  mask-size: 320% 320%;
  -webkit-mask-position: 100% 100%;
  mask-position: 100% 100%;
  opacity: 0;
  transform: translateX(-18px);
  will-change: mask-position, -webkit-mask-position, opacity, transform;
}

.hero-title.animate-reveal {
  /* 3.8s duration with Apple-like ease-out curve (cubic-bezier(0.16, 1, 0.3, 1)) */
  animation: revealTitle 3.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
}

@keyframes revealTitle {
  0% {
    -webkit-mask-position: 100% 100%;
    mask-position: 100% 100%;
    opacity: 0;
    transform: translateX(-18px);
  }
  12% {
    opacity: 1;
  }
  100% {
    -webkit-mask-position: 0% 0%;
    mask-position: 0% 0%;
    opacity: 1;
    transform: translateX(0);
  }
}

/* ==========================================================================
   SUBTITLE DESCRIPTION: Staggered 45-degree angle smooth reveal
   ========================================================================== */
.hero-subtitle {
  /* 45-degree angled mask */
  -webkit-mask-image: linear-gradient(
    135deg,
    #000 0%,
    #000 45%,
    rgba(0, 0, 0, 0.4) 54%,
    transparent 64%,
    transparent 100%
  );
  mask-image: linear-gradient(
    135deg,
    #000 0%,
    #000 45%,
    rgba(0, 0, 0, 0.4) 54%,
    transparent 64%,
    transparent 100%
  );
  -webkit-mask-size: 320% 320%;
  mask-size: 320% 320%;
  -webkit-mask-position: 100% 100%;
  mask-position: 100% 100%;
  opacity: 0;
  transform: translateX(-14px);
  will-change: mask-position, -webkit-mask-position, opacity, transform;
}

.hero-subtitle.animate-reveal {
  /* Staggered delay (0.5s) so description smoothly trails behind the title */
  animation: revealSubtitle 3.8s cubic-bezier(0.16, 1, 0.3, 1) 0.5s forwards;
}

@keyframes revealSubtitle {
  0% {
    -webkit-mask-position: 100% 100%;
    mask-position: 100% 100%;
    opacity: 0;
    transform: translateX(-14px);
  }
  12% {
    opacity: 1;
  }
  100% {
    -webkit-mask-position: 0% 0%;
    mask-position: 0% 0%;
    opacity: 1;
    transform: translateX(0);
  }
}

/* ==========================================================================
   IMAGE CONTAINER: Staggered 45-degree angle smooth reveal
   ========================================================================== */
.hero-image-container {
  display: flex;
  justify-content: center;
  width: 100%;
  max-width: 460px;
  border-radius: 16px;

  /* 45-degree angled mask */
  -webkit-mask-image: linear-gradient(
    135deg,
    #000 0%,
    #000 45%,
    rgba(0, 0, 0, 0.4) 54%,
    transparent 64%,
    transparent 100%
  );
  mask-image: linear-gradient(
    135deg,
    #000 0%,
    #000 45%,
    rgba(0, 0, 0, 0.4) 54%,
    transparent 64%,
    transparent 100%
  );
  -webkit-mask-size: 320% 320%;
  mask-size: 320% 320%;
  -webkit-mask-position: 100% 100%;
  mask-position: 100% 100%;
  opacity: 0;
  transform: translateX(-14px);
  will-change: mask-position, -webkit-mask-position, opacity, transform;
}

.hero-image-container.animate-reveal {
  /* Staggered delay (0.8s) so image smoothly trails after the subtitle */
  animation: revealImage 3.8s cubic-bezier(0.16, 1, 0.3, 1) 0.8s forwards;
}

@keyframes revealImage {
  0% {
    -webkit-mask-position: 100% 100%;
    mask-position: 100% 100%;
    opacity: 0;
    transform: translateX(-14px);
  }
  12% {
    opacity: 1;
  }
  100% {
    -webkit-mask-position: 0% 0%;
    mask-position: 0% 0%;
    opacity: 1;
    transform: translateX(0);
  }
}

/* ==========================================================================
   FALLBACKS & ACCESSIBILITY
   ========================================================================== */
/* Browsers without mask-image support */
@supports not ((-webkit-mask-image: linear-gradient(135deg, black, transparent)) or (mask-image: linear-gradient(135deg, black, transparent))) {
  .hero-title,
  .hero-subtitle,
  .hero-image-container {
    opacity: 1 !important;
    transform: none !important;
  }
}

/* Reduced motion preference */
@media (prefers-reduced-motion: reduce) {
  .hero-title,
  .hero-subtitle,
  .hero-image-container {
    -webkit-mask-image: none !important;
    mask-image: none !important;
    opacity: 1 !important;
    transform: none !important;
    animation: none !important;
  }
}

@media (max-width: 992px) {
  .hero-main {
    gap: 2.5rem;
  }
}
</style>
