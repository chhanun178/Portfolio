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
          <input v-model="honeypot" type="text" name="company_title" tabindex="-1" autocomplete="off" />
        </div>

        <input v-model="form.name" type="text" :placeholder="t.contact.namePlaceholder" class="form-input" maxlength="100" required />
        <input v-model="form.email" type="email" :placeholder="t.contact.emailPlaceholder" class="form-input" maxlength="150" required />
        <textarea v-model="form.message" :placeholder="t.contact.messagePlaceholder" rows="5" class="form-input" maxlength="2000"
          required></textarea>

        <button type="submit" class="btn-green full-width" :disabled="isSubmitting">
          {{ isSubmitting ? t.contact.sendingButton : t.contact.sendButton }}
        </button>
      </form>
    </div>

    <SuccessModal :show="showModal" />
  </section>
</template>

<script setup>
import { ref } from 'vue';
import SuccessModal from '@/components/modal/SuccessModal.vue';
import { t } from '@/composables/useLanguage';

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
  background: linear-gradient(180deg, #efafff 0%, #FDF4FF 100%);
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
  font-size: 1.05rem;
  text-align: center;
  line-height: 1.6;
  color: var(--text-secondary-color);
  margin: 8px auto 2rem;
  max-width: 100%;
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
  padding: 0.5rem;
  border: none;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  background-color: #f9f9f9;
  box-sizing: border-box;
  resize: none;
}

.form-input:focus {
  outline: none;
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

@media (max-width: 1024px) {
  .viewport-section {
    min-height: calc(100dvh - var(--navbar-height, 48px));
    padding: var(--section-padding-top, 32px) var(--page-pad-x, 16px) calc(50px + env(safe-area-inset-bottom, 0px));
  }
}

@media (max-width: 768px) {
  .viewport-section {
    padding: var(--section-padding-top, 24px) 16px calc(80px + env(safe-area-inset-bottom, 0px));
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
