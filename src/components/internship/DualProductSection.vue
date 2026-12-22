<template>
  <div id="ecosystem" class="dual-product-section">
    <!-- Component 1: Classic Mobile & Desktop Device Frames -->
    <div class="product-image-stage">
      <div class="devices-composition" :class="{ 'is-stacked': stacked }">
        <DeviceFrame type="mobile" :image="mobileImage" alt="Mobile App Screen" class="composition-mobile" />
        <DeviceFrame type="desktop" :image="webImage" alt="Desktop Web App Screen" class="composition-desktop" />
      </div>
    </div>

    <!-- Component 2: The Tag -->
    <div v-if="tagText" class="product-tag-wrap">
      <span class="product-tag">{{ tagText }}</span>
    </div>

    <!-- Component 3: The Title -->
    <h2 class="product-title">{{ titleText }}</h2>

    <!-- Component 4: The Description -->
    <p class="product-description" v-html="descriptionHtml"></p>
  </div>
</template>

<script>
import { sanitizeHtml } from '@/utils/security.js';
import DeviceFrame from './DeviceFrame.vue';

export default {
  name: 'DualProductSection',
  components: {
    DeviceFrame,
  },
  props: {
    data: {
      type: Object,
      default: () => ({}),
    },
    stacked: {
      type: Boolean,
      default: false,
    },
  },
  computed: {
    tagText() {
      return this.data.tag || '';
    },
    titleText() {
      return this.data.title || 'Smart Feed Formulation Calculator';
    },
    descriptionHtml() {
      if (this.data.description) {
        return sanitizeHtml(this.data.description);
      }
      return sanitizeHtml(
        'Empowering farmers in the field and administrators in the office through a synchronized offline mobile app and web management system.'
      );
    },
    mobileImage() {
      return this.data.mobileImage || '';
    },
    webImage() {
      return this.data.webImage || '';
    },
  },
};
</script>

<style scoped>
.dual-product-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 8px 0 24px;
  position: relative;
  overflow: visible;
  scroll-margin-top: var(--ecosystem-scroll-margin-top, 52px);
}

.dual-product-section>* {
  position: relative;
  z-index: 2;
}

.product-tag-wrap {
  margin-bottom: 14px;
}

.product-tag {
  display: inline-block;
  font-size: 1.05rem;
  font-weight: 600;
  color: #1d1d1f;
  letter-spacing: -0.01em;
}

.product-title {
  font-size: 22.4px;
  font-weight: 600;
  line-height: calc(1.15 * var(--line-height-scale));
  margin: 0 auto 12px;
  max-width: 860px;
  color: #000;
}

.product-description {
  font-size: var(--section-desc-size, 1.05rem);
  font-weight: 400;
  line-height: calc(1.6 * var(--line-height-scale));
  color: var(--text-secondary-color, #475569);
  max-width: 960px;
  margin: 0 auto;
  padding: 0 16px;
}

.product-description :deep(strong) {
  font-weight: 600;
  color: #0f172a;
}

.product-image-stage {
  width: 100%;
  max-width: 1100px;
  margin: 0 auto 28px;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.devices-composition {
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(10px, 3vw, 40px);
  width: 100%;
  max-width: 960px;
  z-index: 2;
  box-sizing: border-box;
}

.devices-composition.is-stacked {
  flex-direction: column;
  align-items: center;
  gap: clamp(16px, 3vw, 28px);
}

.devices-composition.is-stacked :deep(.classic-device-frame.is-mobile) {
  width: clamp(75.4px, 18.85vw, 188.5px);
}

.devices-composition.is-stacked :deep(.classic-device-frame.is-desktop) {
  width: clamp(234px, 78vw, 832px);
}

@media (max-width: 1024px) {
  .devices-composition.is-stacked :deep(.classic-device-frame.is-mobile) {
    width: clamp(63.7px, 15.99vw, 159.9px);
  }

  .devices-composition.is-stacked :deep(.classic-device-frame.is-desktop) {
    width: clamp(198.9px, 66.3vw, 707.2px);
  }
}

@media (max-width: 900px) {
  .product-title {
    font-size: 1.33rem;
  }

  .product-description {
    font-size: var(--section-desc-size, 1.05rem);
    margin-bottom: 28px;
  }
}

@media (max-width: 768px) {
  .devices-composition.is-stacked :deep(.classic-device-frame.is-mobile) {
    width: clamp(140px, 42vw, 210px);
  }

  .devices-composition.is-stacked :deep(.classic-device-frame.is-desktop) {
    width: clamp(280px, 92vw, 560px);
  }
}

@media (max-width: 600px) {
  .product-tag {
    font-size: 0.95rem;
  }

  .product-title {
    font-size: 1.155rem;
    margin-bottom: 10px;
  }

  .product-description {
    font-size: var(--section-desc-size, 0.98rem);
    line-height: calc(1.5 * var(--line-height-scale));
    margin-bottom: 22px;
    padding: 0 4px;
  }

  .devices-composition {
    gap: clamp(8px, 2.5vw, 14px);
  }
}

@media (max-width: 360px) {
  .devices-composition {
    gap: 6px;
  }

  .devices-composition.is-stacked :deep(.classic-device-frame.is-mobile) {
    width: 140px;
  }

  .devices-composition.is-stacked :deep(.classic-device-frame.is-desktop) {
    width: min(100%, 320px);
  }
}
</style>
