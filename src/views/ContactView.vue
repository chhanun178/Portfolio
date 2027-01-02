<template>
  <section class="viewport-section">
    <div class="contact-container">
      <h1 class="page-title">{{ t.contact.title }}</h1>
      <p class="description page-description">
        {{ t.contact.description }}
      </p>

      <form class="contact-form" @submit.prevent="submitForm">
        <!-- Anti-bot honeypot field (hidden from legitimate users) -->
        <div style="display: none;" aria-hidden="true">
          <input id="company_title" v-model="honeypot" type="text" name="company_title" tabindex="-1" autocomplete="off" />
        </div>

        <input id="contact-name" v-model="form.name" type="text" name="name" autocomplete="name"
          :placeholder="t.contact.namePlaceholder" class="form-input" maxlength="100" required />
        <input id="contact-email" v-model="form.email" type="email" name="email" autocomplete="email"
          :placeholder="t.contact.emailPlaceholder" class="form-input" maxlength="150" required />
        <textarea id="contact-message" v-model="form.message" name="message"
          :placeholder="t.contact.messagePlaceholder" rows="5" class="form-input" maxlength="2000" required></textarea>

        <button type="submit" class="btn-green full-width" :disabled="isSubmitting">
          {{ isSubmitting ? t.contact.sendingButton : t.contact.sendButton }}
        </button>
      </form>

      <div class="social-links" aria-label="Social accounts">
        <template v-for="social in socialLinks" :key="social.name">
          <span v-if="social.disabled" class="social-link-btn is-disabled" aria-disabled="true"
            :aria-label="`${social.name} (unavailable)`" :title="social.name">
            <img :src="social.icon" :alt="social.name" class="social-link-icon" :class="social.iconClass" />
          </span>
          <a v-else :href="social.url" target="_blank" rel="noopener noreferrer" class="social-link-btn"
            :aria-label="social.name" :title="social.name">
            <img :src="social.icon" :alt="social.name" class="social-link-icon" :class="social.iconClass" />
          </a>
        </template>
      </div>
    </div>

    <SuccessModal :show="showModal" />
  </section>
</template>

<script setup>
import { ref } from 'vue';
import SuccessModal from '@/components/modal/SuccessModal.vue';
import { t } from '@/composables/useLanguage';
import linkedinIcon from '@/assets/logos/linkedin.png';
import youtubeIcon from '@/assets/logos/youtube.png';
import facebookIcon from '@/assets/logos/facebook.png';
import githubIcon from '@/assets/images/github.png';
import telegramIcon from '@/assets/logos/telegram.png';

const socialLinks = [
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/noy-chhanun-35b960345/', icon: linkedinIcon, iconClass: '' },
  { name: 'GitHub', url: 'https://github.com/chhanun178', icon: githubIcon, iconClass: 'is-github' },
  { name: 'Telegram', url: 'https://t.me/monachhanun', icon: telegramIcon, iconClass: 'is-telegram' },
  { name: 'YouTube', url: 'https://www.youtube.com/@Chhanun2', icon: youtubeIcon, iconClass: 'is-youtube' },
  { name: 'Facebook', url: 'https://web.facebook.com/Chhanun.cn', icon: facebookIcon, iconClass: 'is-facebook', disabled: true },
];

// Reactive state for the form inputs
const form = ref({
  name: '',
  email: '',
  message: '',
});

const honeypot = ref('');
const isSubmitting = ref(false);
const showModal = ref(false);
let lastSubmitTime = 0;

const submitForm = async () => {
  // 1. Bot check: if honeypot is populated, silently reject
  if (honeypot.value) {
    showModal.value = true;
    return;
  }

  // 2. Client-side rate-limit: 3 seconds cooldown between submissions
  const now = Date.now();
  if (now - lastSubmitTime < 3000) {
    return;
  }
  lastSubmitTime = now;

  // 3. Input sanitation & validation
  const sanitizedName = form.value.name.trim().slice(0, 100);
  const sanitizedEmail = form.value.email.trim().slice(0, 150);
  const sanitizedMessage = form.value.message.trim().slice(0, 2000);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!sanitizedName || !sanitizedEmail || !sanitizedMessage || !emailRegex.test(sanitizedEmail)) {
    alert(t.value.contact.validationError);
    return;
  }

  isSubmitting.value = true;

  try {
    const formData = {
      name: sanitizedName,
      email: sanitizedEmail,
      message: sanitizedMessage,
    };

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    const response = await fetch(`${apiUrl}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Failed to send message');
    }

    form.value = { name: '', email: '', message: '' };

    showModal.value = true;

    setTimeout(() => {
      showModal.value = false;
    }, 7000);
  } catch (error) {
    console.error('Submission error:', error);
    alert(t.value.contact.submitError);
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.viewport-section {
  width: 100%;
  scroll-margin-top: var(--navbar-height, 44px);
  min-height: calc(100svh - var(--navbar-height, 44px));
  display: flex;
  justify-content: center;
  align-items: center;
  padding: var(--section-padding-top, 32px) 16px 60px;
  /* Bottom-most section: keep content clear of the iOS home indicator / Safari toolbar */
  padding-bottom: calc(60px + env(safe-area-inset-bottom, 0px));
  box-sizing: border-box;
  background: linear-gradient(180deg, #f3dcff 0%, #fcf6ff 100%);
}

.contact-container {
  margin: 0;
  max-width: 1100px;
  width: 100%;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 600;
  text-align: center;
  color: #000;
  margin-bottom: 1rem;
  margin-top: 0;
}

.page-description,
.description {
  font-size: var(--section-desc-size, 1.05rem);
  text-align: center;
  line-height: calc(1.6 * var(--line-height-scale));
  color: var(--text-secondary-color);
  margin: 8px auto 2rem;
  max-width: 60%;
}

.contact-form {
  display: grid;
  justify-content: center;
  flex-direction: column;
  gap: 1rem;
}

.form-input {
  width: 520px;
  max-width: 100%;
  padding: 0.55rem 0.75rem;
  border: 1px solid rgba(17, 24, 39, 0.18);
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  color: #111827;
  background-color: rgba(255, 255, 255, 0.92);
  box-shadow: 0 2px 8px rgba(17, 24, 39, 0.05);
  box-sizing: border-box;
  resize: none;
  transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
}

.form-input::placeholder {
  color: #52525b;
}

.form-input:focus {
  outline: none;
  border-color: rgba(17, 24, 39, 0.45);
  background-color: #ffffff;
  box-shadow: 0 0 0 3px rgba(17, 24, 39, 0.08);
}

.form-input:-webkit-autofill,
.form-input:-webkit-autofill:hover,
.form-input:-webkit-autofill:focus,
.form-input:-webkit-autofill:active {
  -webkit-box-shadow: 0 0 0 1000px #e8f0fe inset;
  box-shadow: 0 0 0 1000px #e8f0fe inset;
  -webkit-text-fill-color: #111827;
  transition: background-color 5000s ease-in-out 0s;
}

.btn-green {
  background-color: #f671ff;
  color: #ffffff;
  border: none;
  border-radius: 50px;
  padding: 0.7rem 1rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, opacity 0.2s;
}

.btn-green.full-width {
  width: 100%;
  margin-top: 1rem;
}

.btn-green:hover {
  background-color: #931280;
}

.social-links {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 18px;
  margin-top: 28px;
}

.social-link-btn {
  position: relative;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(8px);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  transition: transform 0.45s cubic-bezier(0.25, 1, 0.5, 1), background 0.2s ease, box-shadow 0.2s ease;
  will-change: transform;
  user-select: none;
}

.social-link-btn.is-disabled {
  cursor: not-allowed;
  pointer-events: none;
}

.social-link-btn.is-disabled .social-link-icon {
  opacity: 0.5;
}

@media (min-width: 1025px) and (hover: hover) {
  .social-link-btn:not(.is-disabled):hover {
    z-index: 10;
    background: #ffffff;
    transform: scale(1.08);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  }

  .social-link-btn:not(.is-disabled):active {
    transform: scale(0.99);
    transition-duration: 0.15s;
  }
}

.social-link-btn:focus-visible {
  outline: 2px solid #0071e3;
  outline-offset: 2px;
}

.social-link-icon {
  width: 22px;
  height: 22px;
  object-fit: contain;
  display: block;
}

.social-link-icon.is-youtube,
.social-link-icon.is-facebook,
.social-link-icon.is-github,
.social-link-icon.is-telegram {
  width: 28px;
  height: 28px;
}

@media (max-width: 1024px) {
  .viewport-section {
    min-height: calc(100svh - var(--navbar-height, 48px));
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) calc(50px + env(safe-area-inset-bottom, 0px));
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: 32px 16px calc(32px + env(safe-area-inset-bottom, 0px));
  }

  .page-description,
  .description {
    max-width: 100%;
  }

  .contact-form {
    grid-template-columns: minmax(0, 520px);
    width: 100%;
  }

  .form-input {
    width: 100%;
  }
}
</style>
