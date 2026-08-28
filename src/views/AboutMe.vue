<template>
  <section class="hero-container">
    <div class="content-wrapper">
      <div class="hero-main">
        <div class="hero-content">
          <!-- Small tag -->
          <div class="intro-tag">Aspiring Developer & Designer</div>

          <!-- Title -->
          <h1 class="title">NOY CHHANUN</h1>
          
          <!-- Subtitle / Major -->
          <div class="subtitle-container">
            <span class="subtitle">Computer Science</span>
          </div>

          <!-- Main Bio -->
          <p class="description">
            I am a Computer Science student aspiring to build premium Full-Stack Web Applications, 
            sleek Mobile Apps, and clean User Interfaces. I focus on writing maintainable code 
            and creating delightful user experiences.
          </p>

          <!-- Honest Human Quote Highlight Card -->
          <div class="honest-quote-card">
            <div class="quote-icon">💡</div>
            <div class="quote-text">
              <span class="label">Fun Fact:</span>
              <span class="quote">"I can't work under pressure."</span>
            </div>
          </div>

          <!-- Focus Tags Grid -->
          <div class="tags-container">
            <span class="focus-pill pill-purple">💻 Frontend Web</span>
            <span class="focus-pill pill-blue">📱 Mobile App Dev</span>
            <span class="focus-pill pill-green">🎨 UI/UX Design</span>
            <span class="focus-pill pill-pink">🚀 Clean Code</span>
          </div>

          <!-- Floating Image Return Button -->
          <div v-if="isFlying" class="reset-prompt" @click="resetPhoto">
            🔄 Click to put the photo back in its frame
          </div>

          <!-- Signature Sign-off -->
          <div class="sign-off-wrapper">
            <span class="thank-you">Thank you!</span>
          </div>
        </div>

        <!-- Profile Visual Stage -->
        <div class="hero-visual">
          <div 
            ref="cardPlaceholderRef" 
            class="avatar-frame-wrapper"
            :class="{ 'has-detached': isFlying }"
          >
            <!-- Decorative colored back-plate / outline -->
            <div class="visual-backplate" @click="resetPhoto">
              <div v-if="isFlying" class="placeholder-tip">
                ✨ Click to reset
              </div>
            </div>
            
            <!-- Physics-controlled Avatar container -->
            <div
              ref="cardRef"
              class="profile-card-container"
              :class="{ 'is-flying': isFlying }"
              :style="flyingStyle"
              @click="triggerJump"
            >
              <ProfileCard :imageSrc="profileImg" class="profile-card-custom" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, computed, onUnmounted } from 'vue';
import ProfileCard from '@/components/ui/ProfileCard.vue';
import profileImg from '@/assets/images/profile.PNG';

// Reference elements
const cardRef = ref(null);
const cardPlaceholderRef = ref(null);

// Simulation States
const isFlying = ref(false);
const isReturning = ref(false);

const x = ref(0);
const y = ref(0);
const vx = ref(0);
const vy = ref(0);
const width = ref(0);
const height = ref(0);
const rotation = ref(0);
const vrot = ref(0);

const originalX = ref(0);
const originalY = ref(0);

let restingTimer = null;
let animationFrameId = null;

// Physics coefficients
const gravity = 0.55;
const bounce = 0.72;
const friction = 0.99;
const groundFriction = 0.93;

// Compute flying styles to apply absolute physical placement when detached
const flyingStyle = computed(() => {
  if (!isFlying.value) return {};
  return {
    position: 'fixed',
    left: '0px',
    top: '0px',
    width: `${width.value}px`,
    height: `${height.value}px`,
    transform: `translate3d(${x.value}px, ${y.value}px, 0) rotate(${rotation.value}deg)`,
    zIndex: 9999,
    cursor: 'pointer',
    pointerEvents: 'auto',
    transition: 'none' // Crucial for fluid animation frames
  };
});

// Physics Engine frame loop
const startPhysicsLoop = () => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }

  const updatePhysics = () => {
    if (!isFlying.value) return;

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (isReturning.value) {
      // Direct spring back to the layout placeholder
      if (cardPlaceholderRef.value) {
        const rect = cardPlaceholderRef.value.getBoundingClientRect();
        const targetX = rect.left;
        const targetY = rect.top;

        const dx = targetX - x.value;
        const dy = targetY - y.value;

        x.value += dx * 0.15;
        y.value += dy * 0.15;
        rotation.value += (0 - rotation.value) * 0.15;

        // Snapping thresholds
        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5 && Math.abs(rotation.value) < 0.5) {
          isFlying.value = false;
          isReturning.value = false;
          return; // Snap completed, stop loop
        }
      }
    } else {
      // Physics calculations
      vy.value += gravity;

      vx.value *= friction;
      vy.value *= friction;
      vrot.value *= friction;

      x.value += vx.value;
      y.value += vy.value;
      rotation.value += vrot.value;

      // Floor bounce & friction
      if (y.value + height.value >= vh) {
        y.value = vh - height.value;
        vy.value = -vy.value * bounce;
        vx.value *= groundFriction;
        vrot.value = -vrot.value * bounce + (vx.value * 0.05);

        // Check if item has come to rest at bottom
        if (Math.abs(vy.value) < 0.8 && Math.abs(vx.value) < 0.8) {
          vy.value = 0;
          vx.value = 0;
          vrot.value = 0;

          if (!restingTimer) {
            restingTimer = setTimeout(() => {
              isReturning.value = true;
            }, 3000); // Glide back after 3 seconds of rest
          }
        }
      } else {
        if (restingTimer) {
          clearTimeout(restingTimer);
          restingTimer = null;
        }
      }

      // Ceiling bounce
      if (y.value <= 0) {
        y.value = 0;
        vy.value = -vy.value * bounce;
        vrot.value = -vrot.value * bounce;
      }

      // Left wall bounce
      if (x.value <= 0) {
        x.value = 0;
        vx.value = -vx.value * bounce;
        vrot.value = -vrot.value * bounce;
      }

      // Right wall bounce
      if (x.value + width.value >= vw) {
        x.value = vw - width.value;
        vx.value = -vx.value * bounce;
        vrot.value = -vrot.value * bounce;
      }
    }

    animationFrameId = requestAnimationFrame(updatePhysics);
  };

  animationFrameId = requestAnimationFrame(updatePhysics);
};

// Launch or Juggling click trigger
const triggerJump = () => {
  if (!isFlying.value) {
    if (cardRef.value) {
      const rect = cardRef.value.getBoundingClientRect();
      originalX.value = rect.left;
      originalY.value = rect.top + window.scrollY;

      // Match visual layout bounds exactly
      x.value = rect.left;
      y.value = rect.top;
      width.value = rect.width;
      height.value = rect.height;

      isFlying.value = true;
      isReturning.value = false;

      // Dynamic physics velocities
      vx.value = (Math.random() - 0.5) * 16;
      vy.value = -16 - Math.random() * 6; // Boost upwards
      vrot.value = (Math.random() - 0.5) * 12; // Spin angle
      rotation.value = 0;

      startPhysicsLoop();
    }
  } else {
    // Juggle boost if clicked during flight
    if (isReturning.value) {
      isReturning.value = false;
    }
    vy.value = -16 - Math.random() * 6;
    vx.value += (Math.random() - 0.5) * 14;
    vrot.value += (Math.random() - 0.5) * 10;
  }
};

const resetPhoto = () => {
  if (isFlying.value) {
    isReturning.value = true;
  }
};

onUnmounted(() => {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
  }
  if (restingTimer) {
    clearTimeout(restingTimer);
  }
});
</script>

<style scoped>
.hero-container {
  width: 100%;
  min-height: 90vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 110px 1.5rem 60px;
  box-sizing: border-box;
  background: radial-gradient(circle at 10% 20%, rgba(225, 239, 252, 0.45) 0%, rgba(248, 250, 252, 1) 90%);
}

.content-wrapper {
  max-width: 1100px;
  width: 100%;
  display: flex;
  flex-direction: column;
}

.hero-main {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  align-items: center;
  gap: 5rem;
  width: 100%;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  max-width: 620px;
  width: 100%;
}

.intro-tag {
  font-size: 0.85rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  color: #9333ea;
  background-color: rgba(147, 51, 234, 0.08);
  padding: 6px 14px;
  border-radius: 50px;
  margin-bottom: 1rem;
}

.title {
  font-family: 'Google Sans Flex', sans-serif;
  font-size: clamp(3rem, 5vw, 4.5rem);
  font-weight: 900;
  line-height: 1.05;
  color: #111827;
  margin: 0 0 0.5rem 0;
  letter-spacing: -1px;
}

.subtitle-container {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 1.5rem;
}

.subtitle {
  color: #4b5563;
  font-weight: 500;
  font-size: 1.15rem;
  letter-spacing: 0.5px;
}

.description {
  color: #4b5563;
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.7;
  margin: 0 0 2rem 0;
  text-align: left;
}

.honest-quote-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #ffffff;
  border-left: 4px solid #ef4444;
  padding: 1rem 1.5rem;
  border-radius: 4px 16px 16px 4px;
  box-shadow: 0 10px 25px -10px rgba(0, 0, 0, 0.08);
  margin-bottom: 2rem;
  width: 100%;
  box-sizing: border-box;
}

.quote-icon {
  font-size: 1.5rem;
}

.quote-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
}

.quote-text .label {
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
  color: #ef4444;
}

.quote-text .quote {
  font-size: 1.05rem;
  font-weight: 600;
  color: #1f2937;
  font-style: italic;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 2.2rem;
}

.focus-pill {
  font-size: 0.85rem;
  font-weight: 600;
  padding: 8px 16px;
  border-radius: 50px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.03);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.focus-pill:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 12px -1px rgba(0, 0, 0, 0.06);
}

.pill-purple {
  background-color: #fae8ff;
  color: #701a75;
}

.pill-blue {
  background-color: #e0f2fe;
  color: #0369a1;
}

.pill-green {
  background-color: #dcfce7;
  color: #15803d;
}

.pill-pink {
  background-color: #ffe4e6;
  color: #be123c;
}

.reset-prompt {
  font-size: 0.85rem;
  font-weight: 600;
  color: #4f46e5;
  background-color: rgba(79, 70, 229, 0.08);
  padding: 10px 18px;
  border-radius: 50px;
  cursor: pointer;
  margin-bottom: 1.5rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
  user-select: none;
  display: flex;
  align-items: center;
  gap: 6px;
}

.reset-prompt:hover {
  background-color: rgba(79, 70, 229, 0.15);
  transform: translateY(-2px);
}

.sign-off-wrapper {
  margin-top: 0.5rem;
}

.thank-you {
  font-family: 'Caveat', cursive;
  font-size: 2.2rem;
  color: #4f46e5;
  display: inline-block;
  transform: rotate(-3deg);
  transition: transform 0.3s ease;
}

.thank-you:hover {
  transform: rotate(0deg) scale(1.05);
}

/* Editorial Frame Visual Stage */
.hero-visual {
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  width: 100%;
}

.avatar-frame-wrapper {
  position: relative;
  width: 100%;
  max-width: 380px;
  aspect-ratio: 1;
}

/* Backplate visual frame style - turns into a dashed empty slot indicator when image detaches */
.visual-backplate {
  position: absolute;
  top: 15px;
  left: 15px;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #c0e2fa 0%, #d8b4fe 100%);
  border-radius: 24px;
  z-index: 1;
  transform: rotate(-3deg);
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275), background 0.3s, border 0.3s;
}

.avatar-frame-wrapper.has-detached .visual-backplate {
  background: rgba(241, 245, 249, 0.5);
  border: 3px dashed #cbd5e1;
  box-sizing: border-box;
  transform: rotate(0deg);
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
}

.placeholder-tip {
  font-size: 0.8rem;
  font-weight: 600;
  color: #64748b;
  user-select: none;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 0.6; }
  50% { opacity: 1; }
}

.profile-card-container {
  position: relative;
  z-index: 2;
  width: 100%;
  height: 100%;
  transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.profile-card-custom {
  border-radius: 24px;
  border: 8px solid #ffffff;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  transform: rotate(2deg);
  transition: box-shadow 0.3s ease;
  user-select: none;
  -webkit-user-drag: none;
}

/* Static hover effect when frame holds the image */
.avatar-frame-wrapper:not(.has-detached):hover .visual-backplate {
  transform: rotate(1deg) translate(-5px, -5px);
}

.avatar-frame-wrapper:not(.has-detached):hover .profile-card-container {
  transform: rotate(-1deg) scale(1.02);
}

.avatar-frame-wrapper:not(.has-detached):hover .profile-card-custom {
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

/* When image is flying, it is decoupled from the hover styles */
.profile-card-container.is-flying .profile-card-custom {
  transform: rotate(0deg); /* Managed dynamically via inline transform */
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
}

@media (max-width: 992px) {
  .hero-main {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 4rem;
  }

  .hero-content {
    align-items: center;
    max-width: 1000px;
  }

  .description {
    text-align: center;
  }

  .tags-container {
    justify-content: center;
  }

  .avatar-frame-wrapper {
    max-width: 300px;
  }
}
</style>
