<!--
  Smooth Reveal Animation Reference Component
  Saved for later use / reference.
  Features a 45-degree angle smooth mask wavefront reveal (Apple-style ease-out curve)
  for Headline Title, Subtitle Description, and Hero Image.
-->
<template>
  <section id="about" class="hero-section" ref="aboutSection">
    <div class="hero-container">
      <!-- Headline Title -->
      <h1 class="hero-title" :class="{ 'animate-reveal': isVisible }">
        J &amp; JP Global Co. Ltd
      </h1>

      <!-- Subtitle Description -->
      <p class="hero-subtitle" :class="{ 'animate-reveal': isVisible }">
        We are a values-driven, multi-faceted global enterprise dedicated to delivering transformative solutions across
        Leadership Development, Digital Innovation, Healthcare Technologies, and Veterinary Services for our partners
        worldwide.
      </p>

      <!-- Hero Image / Visual -->
      <div class="hero-image-container" :class="{ 'animate-reveal': isVisible }">
        <img src="https://via.placeholder.com/460x300" alt="Hero visual" class="hero-img" />
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutUs',
  data() {
    return {
      isVisible: false
    };
  },
  mounted() {
    // Trigger via IntersectionObserver when scrolled into view
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true;
            }
          });
        },
        { threshold: 0.1 }
      );
      if (this.$refs.aboutSection) {
        observer.observe(this.$refs.aboutSection);
      }
    } else {
      this.isVisible = true;
    }

    // Fallback timer: guarantees trigger on fast page load
    setTimeout(() => {
      this.isVisible = true;
    }, 150);
  }
};
</script>

<style scoped>
/* ==========================================================================
   HEADLINE TITLE: 45-degree angle smooth reveal
   ========================================================================== */
.hero-title {
  font-size: 3.8rem;
  font-weight: 700;
  color: #0f172a;
  line-height: 1.15;
  margin-bottom: 32px;
  letter-spacing: -0.5px;
  display: inline-block;

  /* 135deg gradient mask creates the 45-degree angled wavefront from left to right */
  -webkit-mask-image: linear-gradient(135deg,
      #000 0%,
      #000 45%,
      rgba(0, 0, 0, 0.4) 54%,
      transparent 64%,
      transparent 100%);
  mask-image: linear-gradient(135deg,
      #000 0%,
      #000 45%,
      rgba(0, 0, 0, 0.4) 54%,
      transparent 64%,
      transparent 100%);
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
  font-size: 1.05rem;
  color: #334155;
  line-height: 1.6;
  max-width: 680px;
  margin: 0 auto;
  font-weight: 400;

  /* 45-degree angled mask */
  -webkit-mask-image: linear-gradient(135deg,
      #000 0%,
      #000 45%,
      rgba(0, 0, 0, 0.4) 54%,
      transparent 64%,
      transparent 100%);
  mask-image: linear-gradient(135deg,
      #000 0%,
      #000 45%,
      rgba(0, 0, 0, 0.4) 54%,
      transparent 64%,
      transparent 100%);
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
  margin: 2rem auto 0;
  border-radius: 16px;

  /* 45-degree angled mask */
  -webkit-mask-image: linear-gradient(135deg,
      #000 0%,
      #000 45%,
      rgba(0, 0, 0, 0.4) 54%,
      transparent 64%,
      transparent 100%);
  mask-image: linear-gradient(135deg,
      #000 0%,
      #000 45%,
      rgba(0, 0, 0, 0.4) 54%,
      transparent 64%,
      transparent 100%);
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

.hero-img {
  width: 100%;
  border-radius: 16px;
  display: block;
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
</style>
