<template>
  <section class="hero-container">
    <div class="hero-content">
      <h1 class="title">NOY CHHANUN</h1>
      <span class="subtitle">SOFTWARE ENGINEER & DESIGNER</span>

      <p class="description">
        I am a Computer Science student aspiring Frontend Web Developer
        passionate about blending clean code with creative design. I am looking
        for a professional environment where I can tackle real-world challenges
        and keep growing my technical skills.
      </p>
    </div>

    <div class="hero-visual">
      <ProfileCard :imageSrc="profileImg" />
    </div>
  </section>
</template>

<script setup>
import ProfileCard from '@/components/ui/ProfileCard.vue';
import profileImg from '@/assets/images/profile.PNG';
</script>

<style scoped>
.hero-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 100vh;
  gap: 4rem;
  /* Top padding ensures content starts down past your fixed navbar layout */
  padding: 7rem 4rem 4rem 4rem;
  box-sizing: border-box;
  background-color: #ffffff;
}

.hero-content {
  flex: 1;
  max-width: 550px;
}

.title {
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 4.2rem;
  font-weight: 700;
  line-height: 1.1;
  color: #111827;
  margin: 0 0 0.5rem 0;
}

.subtitle {
  color: #9333ea;
  font-weight: 700;
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1.5px;
  display: block;
  margin-bottom: 1.5rem;
}

.description {
  color: #4b5563;
  font-size: 1.15rem;
  font-weight: 400;
  line-height: 1.65;
  margin: 0;
}
.hero-visual {
  display: grid;
  justify-content: center;
  align-items: center;
}

.hero-visual img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 992px) {
  .hero-container {
    flex-direction: column;
    text-align: center;
    padding-top: 8rem;
    gap: 3rem;
  }

  .hero-content {
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .title {
    font-size: 3.2rem;
  }
}
</style>
