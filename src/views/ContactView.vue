<template>
  <section class="viewport-section">
    <div class="contact-container">
      <h1 class="page-title">Get In Touch</h1>
      <p class="description">
        Please hire me! I need part-time jobs because I want the money.<br />
        I have subscriptions to pay.
      </p>

      <form class="contact-form" @submit.prevent="submitForm">
        <input
          v-model="form.name"
          type="text"
          placeholder="Name"
          class="form-input"
          required
        />
        <input
          v-model="form.email"
          type="email"
          placeholder="Email"
          class="form-input"
          required
        />
        <textarea
          v-model="form.message"
          placeholder="Message"
          rows="5"
          class="form-input"
          required
        ></textarea>

        <button
          type="submit"
          class="btn-green full-width"
          :disabled="isSubmitting"
        >
          {{ isSubmitting ? 'Sending...' : 'Send Message' }}
        </button>
      </form>
    </div>

    <SuccessModal :show="showModal" />
  </section>
</template>

<script setup>
import { ref } from 'vue';
import SuccessModal from '@/components/modal/SuccessModal.vue';

// Reactive state for the form inputs
const form = ref({
  name: '',
  email: '',
  message: '',
});

const isSubmitting = ref(false);
const showModal = ref(false);

const submitForm = async () => {
  isSubmitting.value = true;

  try {
    const response = await fetch('http://localhost:3000/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(form.value),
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
    alert('Something went wrong. Please try again.');
  } finally {
    isSubmitting.value = false;
  }
};
</script>

<style scoped>
.viewport-section {
  width: 100%;
  min-height: 85vh;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 25px 1.5rem 60px;
  box-sizing: border-box;
  background: linear-gradient(180deg, #efafff 0%, #FDF4FF 100%);
}

.contact-container {
  max-width: 1000px;
  width: 100%;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #000;
  margin-bottom: 1rem;
  margin-top: 0;
}

.description {
  font-size: 1rem;
  text-align: center;
  width: 620px;
  line-height: 1.6;
  color: #000;
  margin: 0 auto 2rem;
}

.contact-form {
  display: grid;
  justify-content: center;
  flex-direction: column;
  gap: 1rem;
}

.form-input {
  width: 520px;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-family: inherit;
  font-size: 1rem;
  background-color: #f9f9f9;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #eac5ff;
}

.btn-green {
  background-color: #df9fff;
  color: #ffffff;
  border: none;
  border-radius: 50px;
  padding: 0.7rem 1rem;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn-green.full-width {
  width: 100%;
  margin-top: 1rem;
}

.btn-green:hover {
  opacity: 0.9;
}
</style>
