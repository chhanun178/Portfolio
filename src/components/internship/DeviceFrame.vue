<template>
  <div class="classic-device-frame" :class="[`is-${type}`, { 'is-large': large }]">
    <img v-if="image" :src="image" :alt="alt" class="classic-device-img" draggable="false" />
    <div v-else class="classic-device-placeholder">
      <span>{{ type === 'mobile' ? 'Mobile App' : 'Web App' }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  type: {
    type: String,
    default: 'desktop',
    validator: (val) => ['mobile', 'desktop'].includes(val),
  },
  image: {
    type: String,
    default: '',
  },
  alt: {
    type: String,
    default: '',
  },
  large: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
.classic-device-frame {
  position: relative;
  border: 2.5px solid #1d1d1f;
  background-color: #ffffff;
  overflow: hidden;
  box-sizing: border-box;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  flex-shrink: 0;
}

.classic-device-frame.is-mobile {
  width: clamp(58px, 14.5vw, 145px);
  border-radius: 22px;
}

.classic-device-frame.is-desktop {
  width: clamp(180px, 60vw, 640px);
  max-width: 100%;
  border-radius: 14px;
}

.classic-device-img {
  width: 100%;
  height: auto;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.classic-device-placeholder {
  width: 100%;
  aspect-ratio: 16 / 10;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6e6e73;
  font-size: 0.85rem;
  font-weight: 500;
}

.classic-device-frame.is-mobile .classic-device-placeholder {
  aspect-ratio: 9 / 19;
}

@media (max-width: 1024px) {
  .classic-device-frame.is-mobile {
    width: clamp(49px, 12.3vw, 123px);
  }

  .classic-device-frame.is-desktop {
    width: clamp(153px, 51vw, 544px);
  }
}

@media (max-width: 600px) {
  .classic-device-frame {
    border-width: 1px;
  }

  .classic-device-frame.is-mobile {
    border-radius: 7px;
  }

  .classic-device-frame.is-desktop {
    border-radius: 5px;
  }
}

@media (max-width: 360px) {
  .classic-device-frame.is-mobile {
    width: 46px;
  }

  .classic-device-frame.is-desktop {
    width: 153px;
  }
}
</style>
