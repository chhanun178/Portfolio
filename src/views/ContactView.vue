<script setup></script>

<template>
  <section class="viewport-section">
    <div class="contact-container">
      <h1 class="page-title">Get In Touch</h1>
      <p class="description">
        Currently based in Phnom Penh, Cambodia. I am actively looking for a
        professional environment where I can tackle real-world challenges. Let's
        build something together.
      </p>

      <form class="contact-form" @submit.prevent>
        <input type="text" placeholder="Your Name" class="form-input" />
        <input type="email" placeholder="Your Email" class="form-input" />
        <textarea
          placeholder="Your Message"
          rows="5"
          class="form-input"
        ></textarea>

        <button type="submit" class="btn-green full-width">Send Message</button>
      </form>
    </div>
  </section>
</template>

<style scoped>
.viewport-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
  padding: 2rem;
  box-sizing: border-box;
}

.contact-container {
  max-width: 600px;
  width: 100%;
  text-align: center;
}

.page-title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #000;
  margin-bottom: 1rem;
}

.description {
  font-size: 1rem;
  line-height: 1.6;
  color: #000;
  margin-bottom: 3rem;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-input {
  width: 100%;
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-family: inherit;
  font-size: 1rem;
  background-color: #f9f9f9;
  box-sizing: border-box;
}

.form-input:focus {
  outline: none;
  border-color: #2db82d;
}

.btn-green {
  background-color: #2db82d;
  color: #ffffff;
  border: none;
  border-radius: 50px;
  padding: 1rem 1.5rem;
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
