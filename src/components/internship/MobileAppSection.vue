<template>
  <section id="mobile-app" class="section-block mobileapp-section">
    <!-- Section Header with Title & Subtitle -->
    <div class="mobileapp-header-row">
      <div class="section-heading">
        <span class="section-kicker">{{ kickerText }}</span>
        <h2 class="section-title">{{ titleText }}</h2>
        <p v-if="subtitleText" class="section-subtitle-text">{{ subtitleText }}</p>
      </div>
    </div>

    <!-- Scrollable Cards Row -->
    <div class="cards-scroll-wrapper">
      <div
        class="cards-scroll-container"
        ref="scrollRow"
        @pointerdown="handlePointerDown"
        @pointerup="handlePointerUp"
        @pointerleave="handlePointerUp"
      >
        <div
          v-for="(card, index) in cardList"
          :key="card.id || index"
          class="desc-card"
          @click="handleCardClick(card, index)"
        >
          <!-- Card Image inside Classic Mobile Frame -->
          <div class="desc-card-img-box">
            <DeviceFrame
              type="mobile"
              :image="card.image"
              :alt="card.title || card.label"
              class="card-mobile-frame"
            />
          </div>

          <!-- Bottom Text Content Section directly below image -->
          <div class="desc-card-content">
            <p class="desc-text-row">
              <strong class="desc-card-title">{{ card.title || card.label }}.</strong>
              <span class="desc-card-body">{{ card.description }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Control Arrow Buttons Below Cards (Aligned Right / Same X Direction) -->
    <div class="scroll-controls-container">
      <div class="scroll-controls">
        <button
          class="control-btn"
          :class="{ disabled: !canScrollLeft }"
          :disabled="!canScrollLeft"
          @click="scrollLeft"
          aria-label="Scroll left"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="arrow-icon"
          >
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          class="control-btn"
          :class="{ disabled: !canScrollRight }"
          :disabled="!canScrollRight"
          @click="scrollRight"
          aria-label="Scroll right"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            stroke-linecap="round"
            stroke-linejoin="round"
            class="arrow-icon"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Modal Popup for Enlarged Card (Matching Desktop Card Styling) -->
    <teleport to="body">
      <transition name="popup-fade">
        <div v-if="activeModalCard" class="card-popup-backdrop" @click.self="closeModal">
          <div class="card-popup-container" role="dialog" aria-modal="true">
            <!-- Close Button -->
            <button type="button" class="popup-close-btn" @click="closeModal" aria-label="Close popup">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="close-svg"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <!-- Navigation Arrows in modal -->
            <button
              v-if="cardList.length > 1"
              type="button"
              class="popup-nav-btn prev-btn"
              @click.stop="prevModalCard"
              aria-label="Previous card"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              v-if="cardList.length > 1"
              type="button"
              class="popup-nav-btn next-btn"
              @click.stop="nextModalCard"
              aria-label="Next card"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            <!-- Enlarged Card Content -->
            <div class="popup-card-card">
              <div class="popup-slider-container">
                <transition :name="'slide-' + slideDirection">
                  <div :key="activeModalIndex" class="popup-card-slide">
                    <!-- Enlarged Image Container with Classic Mobile Frame -->
                    <div class="popup-img-box">
                      <DeviceFrame
                        type="mobile"
                        :image="activeModalCard.image"
                        :alt="activeModalCard.title || activeModalCard.label"
                        large
                        class="modal-mobile-frame"
                      />
                    </div>

                    <!-- Enlarged Text Details -->
                    <div class="popup-text-content">
                      <div class="popup-text-header">
                        <span v-if="activeModalCard.category" class="popup-category">{{ activeModalCard.category }}</span>
                        <h3 class="popup-title">{{ activeModalCard.title || activeModalCard.label }}</h3>
                      </div>
                      <p class="popup-desc">{{ activeModalCard.description }}</p>
                    </div>
                  </div>
                </transition>
              </div>
            </div>
          </div>
        </div>
      </transition>
    </teleport>
  </section>
</template>

<script>
import DeviceFrame from './DeviceFrame.vue';

export default {
  name: 'MobileAppSection',
  components: {
    DeviceFrame,
  },
  props: {
    data: {
      type: Object,
      default: () => null
    },
    kicker: {
      type: String,
      default: 'Mobile Application'
    },
    title: {
      type: String,
      default: 'Farm in Your Pocket. Offline & On-the-Go.'
    },
    subtitle: {
      type: String,
      default: ''
    },
    cards: {
      type: Array,
      default: () => []
    },
    tabs: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      canScrollLeft: false,
      canScrollRight: true,
      isDragging: false,
      dragMoved: false,
      startX: 0,
      dragStartIndex: 0,
      activeModalCard: null,
      activeModalIndex: null,
      slideDirection: 'next',
      isSliding: false
    };
  },
  computed: {
    kickerText() {
      return (this.data && this.data.kicker) || this.kicker || 'Mobile Application';
    },
    titleText() {
      return (this.data && this.data.title) || this.title || 'Farm in Your Pocket. Offline & On-the-Go.';
    },
    subtitleText() {
      return (this.data && this.data.subtitle) || this.subtitle || '';
    },
    cardList() {
      if (this.data && Array.isArray(this.data.cards) && this.data.cards.length) {
        return this.data.cards;
      }
      if (this.data && Array.isArray(this.data.tabs) && this.data.tabs.length) {
        return this.data.tabs;
      }
      if (this.cards && this.cards.length) {
        return this.cards;
      }
      if (this.tabs && this.tabs.length) {
        return this.tabs;
      }
      return [];
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.checkScroll();
    });
    if (this.$refs.scrollRow) {
      this.$refs.scrollRow.addEventListener('scroll', this.checkScroll, { passive: true });
    }
    window.addEventListener('resize', this.checkScroll);
  },
  beforeUnmount() {
    if (this.$refs.scrollRow) {
      this.$refs.scrollRow.removeEventListener('scroll', this.checkScroll);
    }
    window.removeEventListener('resize', this.checkScroll);
    window.removeEventListener('keydown', this.handleKeyDown);
  },
  methods: {
    checkScroll() {
      if (!this.$refs.scrollRow) return;
      const el = this.$refs.scrollRow;
      const maxScroll = el.scrollWidth - el.clientWidth;
      this.canScrollLeft = el.scrollLeft > 4;
      this.canScrollRight = el.scrollLeft < maxScroll - 4;
    },
    getCurrentIndex() {
      if (!this.$refs.scrollRow) return 0;
      const container = this.$refs.scrollRow;
      const cards = container.querySelectorAll('.desc-card');
      if (!cards.length) return 0;
      const scrollLeft = container.scrollLeft;
      let closestIdx = 0;
      let minDiff = Infinity;
      cards.forEach((card, idx) => {
        const diff = Math.abs((card.offsetLeft - container.offsetLeft) - scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closestIdx = idx;
        }
      });
      return closestIdx;
    },
    scrollToCard(index) {
      if (!this.$refs.scrollRow) return;
      const container = this.$refs.scrollRow;
      const cards = container.querySelectorAll('.desc-card');
      if (!cards.length) return;
      const targetIdx = Math.max(0, Math.min(index, cards.length - 1));
      const targetCard = cards[targetIdx];
      if (targetCard) {
        const targetScrollLeft = targetCard.offsetLeft - container.offsetLeft;
        container.scrollTo({
          left: targetScrollLeft,
          behavior: 'smooth'
        });
      }
    },
    scrollLeft() {
      if (!this.canScrollLeft) return;
      const currentIdx = this.getCurrentIndex();
      this.scrollToCard(currentIdx - 1);
    },
    scrollRight() {
      if (!this.canScrollRight) return;
      const currentIdx = this.getCurrentIndex();
      this.scrollToCard(currentIdx + 1);
    },
    handlePointerDown(e) {
      if (e.pointerType !== 'mouse') return;
      this.isDragging = true;
      this.dragMoved = false;
      this.startX = e.clientX;
      this.dragStartIndex = this.getCurrentIndex();
    },
    handlePointerUp(e) {
      if (!this.isDragging) return;
      this.isDragging = false;
      const diffX = e.clientX - this.startX;
      if (Math.abs(diffX) > 6) {
        this.dragMoved = true;
      }
      const threshold = 40;
      if (diffX < -threshold) {
        this.scrollToCard(this.dragStartIndex + 1);
      } else if (diffX > threshold) {
        this.scrollToCard(this.dragStartIndex - 1);
      } else {
        this.scrollToCard(this.dragStartIndex);
      }
    },
    handleCardClick(card, index) {
      if (this.dragMoved) {
        this.dragMoved = false;
        return;
      }
      this.openModal(card, index);
    },
    openModal(card, index) {
      this.activeModalCard = card;
      this.activeModalIndex = index;
      this.slideDirection = 'next';
      this.isSliding = false;
      window.addEventListener('keydown', this.handleKeyDown);
    },
    closeModal() {
      this.activeModalCard = null;
      this.activeModalIndex = null;
      this.isSliding = false;
      window.removeEventListener('keydown', this.handleKeyDown);
    },
    nextModalCard() {
      if (this.activeModalIndex === null || this.isSliding) return;
      this.isSliding = true;
      this.slideDirection = 'next';
      const nextIdx = (this.activeModalIndex + 1) % this.cardList.length;
      this.activeModalIndex = nextIdx;
      this.activeModalCard = this.cardList[nextIdx];
      setTimeout(() => {
        this.isSliding = false;
      }, 520);
    },
    prevModalCard() {
      if (this.activeModalIndex === null || this.isSliding) return;
      this.isSliding = true;
      this.slideDirection = 'prev';
      const prevIdx = (this.activeModalIndex - 1 + this.cardList.length) % this.cardList.length;
      this.activeModalIndex = prevIdx;
      this.activeModalCard = this.cardList[prevIdx];
      setTimeout(() => {
        this.isSliding = false;
      }, 520);
    },
    handleKeyDown(e) {
      if (e.key === 'Escape') {
        this.closeModal();
      } else if (e.key === 'ArrowRight') {
        this.nextModalCard();
      } else if (e.key === 'ArrowLeft') {
        this.prevModalCard();
      }
    },
    getCardColor(card, index) {
      if (card && card.color) {
        return card.color;
      }
      const palette = ['natural', 'desert', 'white', 'black'];
      return palette[index % palette.length];
    }
  }
};
</script>

<style scoped>
.mobileapp-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  scroll-margin-top: var(--scroll-margin-top, 70px);
}

/* Header Row */
.mobileapp-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
}

/* Section Heading (Matching site design system) */
.section-heading {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.section-kicker {
  font-size: 0.78rem;
  font-weight: 600;
  color: #4b5563;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  line-height: calc(1.4 * var(--line-height-scale));
}

.section-title {
  font-size: 40px;
  font-weight: 600;
  color: #000;
  margin: 0;
}

.section-subtitle-text {
  font-size: var(--section-desc-size, 1.05rem);
  color: var(--text-secondary-color);
  max-width: 750px;
  line-height: calc(1.6 * var(--line-height-scale));
  margin: 0;
}

/* Cards Scroll Wrapper */
.cards-scroll-wrapper {
  position: relative;
  width: 100%;
}

.cards-scroll-container {
  display: flex;
  gap: 24px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  padding: 12px 2px 16px 2px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.cards-scroll-container::-webkit-scrollbar {
  display: none;
}

/* Card: fixed width sizing for cardless mobile device showcase */
.desc-card {
  flex: 0 0 240px;
  width: 240px;
  max-width: 85vw;
  min-width: 0;
  scroll-snap-align: start;
  scroll-snap-stop: always;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  user-select: none;
  -webkit-user-select: none;
  cursor: pointer;
}

.desc-card:active {
  cursor: grabbing;
}

/* Top Image Container (Cardless - device sits directly on page) */
.desc-card-img-box {
  position: relative;
  width: 100%;
  height: auto;
  background: transparent;
  border-radius: 0;
  overflow: visible;
  box-shadow: none;
  border: none;
  display: flex;
  justify-content: flex-start;
  align-items: center;
  padding: 0;
  box-sizing: border-box;
}

/* Classic Mobile Frame directly on page (reduced 25%) */
.desc-card-img-box :deep(.classic-device-frame.is-mobile),
.card-mobile-frame {
  width: 180px;
  margin: 0;
}

.modal-mobile-frame {
  width: 220px;
  margin: 0 auto;
}

.iphone-card-stage {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

/* 1. iPhone 16 Pro Frame in Card */
.iphone-16-pro-wrapper {
  position: relative;
  width: 104px;
  height: 218px;
  z-index: 10;
  flex-shrink: 0;
  margin: 0 auto;
}

/* Physical Hardware Buttons */
.chassis-btn {
  position: absolute;
  background: #374151;
  border-radius: 1.5px;
  z-index: 0;
  box-shadow: inset 0 0 1px rgba(255, 255, 255, 0.2);
}

.btn-action {
  left: -2px;
  top: 32px;
  width: 2.2px;
  height: 9px;
  border-radius: 1.5px 0 0 1.5px;
}

.btn-vol-up {
  left: -2px;
  top: 47px;
  width: 2.2px;
  height: 17px;
  border-radius: 1.5px 0 0 1.5px;
}

.btn-vol-down {
  left: -2px;
  top: 69px;
  width: 2.2px;
  height: 17px;
  border-radius: 1.5px 0 0 1.5px;
}

.btn-power {
  right: -2px;
  top: 52px;
  width: 2.2px;
  height: 25px;
  border-radius: 0 1.5px 1.5px 0;
}

.btn-camera-control {
  right: -2px;
  top: 92px;
  width: 2.2px;
  height: 16px;
  border-radius: 0 1.5px 1.5px 0;
  background: #4b5563;
}

/* Titanium Outer Body */
.iphone-body {
  width: 100%;
  height: 100%;
  background: #1c1d21;
  border-radius: 22px;
  padding: 3.5px;
  box-sizing: border-box;
  box-shadow:
    0 0 0 1px #40444d,
    0 0 0 2px #18191d,
    0 16px 36px -8px rgba(15, 23, 42, 0.35),
    0 6px 14px -4px rgba(0, 0, 0, 0.25);
  position: relative;
  z-index: 1;
}

/* Screen Bezel */
.iphone-bezel {
  width: 100%;
  height: 100%;
  background: #000000;
  border-radius: 19px;
  overflow: hidden;
  position: relative;
  display: flex;
  flex-direction: column;
}

/* Dynamic Island */
.dynamic-island {
  position: absolute;
  top: 4.5px;
  left: 50%;
  transform: translateX(-50%);
  width: 32px;
  height: 8.5px;
  background: #000000;
  border-radius: 6px;
  z-index: 25;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
  box-sizing: border-box;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.6);
}

.island-camera {
  width: 3.2px;
  height: 3.2px;
  border-radius: 50%;
  background: #0b0c10;
  box-shadow: inset 0 0 1px rgba(255, 255, 255, 0.3);
}

.island-sensor {
  width: 2.2px;
  height: 2.2px;
  border-radius: 50%;
  background: #08090b;
}

.phone-speaker-slit {
  position: absolute;
  top: 1.5px;
  left: 50%;
  transform: translateX(-50%);
  width: 18px;
  height: 1px;
  background: #2a2b30;
  border-radius: 1px;
  z-index: 26;
}

/* iOS Status Bar */
.phone-status-bar {
  height: 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 7px;
  color: #0f172a;
  font-size: 0.45rem;
  font-weight: 600;
  z-index: 20;
  background: transparent;
  pointer-events: none;
}

.status-icons {
  display: flex;
  align-items: center;
  gap: 2.5px;
}

.status-svg {
  width: 6.5px;
  height: 6.5px;
}

.battery-pill {
  width: 10px;
  height: 4.5px;
  border: 0.8px solid currentColor;
  border-radius: 1.5px;
  padding: 0.4px;
  display: flex;
  align-items: center;
  position: relative;
}

.battery-level {
  width: 80%;
  height: 100%;
  background: currentColor;
  border-radius: 0.8px;
}

.battery-tip {
  position: absolute;
  right: -1.8px;
  top: 1px;
  width: 0.8px;
  height: 2.5px;
  background: currentColor;
  border-radius: 0 0.8px 0.8px 0;
}

/* Screen Viewport */
.phone-screen-viewport {
  position: relative;
  width: 100%;
  flex: 1;
  background: #ffffff;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.desc-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

.phone-blank-canvas {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #f1f5f9;
  color: #64748b;
  font-size: 0.65rem;
  text-align: center;
  padding: 8px;
}

.home-indicator-bar {
  position: absolute;
  bottom: 3px;
  left: 50%;
  transform: translateX(-50%);
  width: 34px;
  height: 2px;
  background: #0f172a;
  border-radius: 2px;
  opacity: 0.6;
  z-index: 22;
}

/* Ambient Ground Shadow */
.phone-ambient-shadow {
  width: 90px;
  height: 14px;
  margin-top: -6px;
  background: radial-gradient(ellipse at center, rgba(15, 23, 42, 0.32) 0%, rgba(15, 23, 42, 0) 75%);
  border-radius: 50%;
  filter: blur(5px);
  z-index: 1;
}

/* Titanium Color Theme Variants */
.theme-natural .iphone-body {
  box-shadow:
    0 0 0 1px #59554e,
    0 0 0 2px #262420,
    0 16px 36px -8px rgba(15, 23, 42, 0.35);
}

.theme-desert .iphone-body {
  box-shadow:
    0 0 0 1px #6b5c4f,
    0 0 0 2px #2c251f,
    0 16px 36px -8px rgba(15, 23, 42, 0.35);
}

.theme-white .iphone-body {
  box-shadow:
    0 0 0 1px #64748b,
    0 0 0 2px #334155,
    0 16px 36px -8px rgba(15, 23, 42, 0.35);
}

.theme-black .iphone-body {
  box-shadow:
    0 0 0 1px #33363f,
    0 0 0 2px #101114,
    0 16px 36px -8px rgba(15, 23, 42, 0.45);
}

/* Bottom Content Area (Matching CardDescription.vue) */
.desc-card-content {
  padding: 16px 2px 0 2px;
  display: flex;
  flex-direction: column;
}

.desc-text-row {
  font-size: 0.9875rem;
  line-height: calc(1.5 * var(--line-height-scale));
  color: var(--text-secondary-color);
  margin: 0;
}

.desc-card-title {
  font-weight: 600;
  color: #111827;
  margin-right: 4px;
}

.desc-card-body {
  color: var(--text-secondary-color);
}

/* Scroll Control Buttons */
.scroll-controls-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.scroll-controls {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-shrink: 0;
}

.control-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e8e8ed;
  border: none;
  color: #1d1d1f;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s ease;
}

.control-btn:hover:not(:disabled) {
  background: #d1d1d6;
  transform: scale(1.05);
}

.control-btn:active:not(:disabled) {
  transform: scale(0.95);
}

.control-btn:disabled,
.control-btn.disabled {
  opacity: 0.45;
  cursor: not-allowed;
  pointer-events: none;
  background: #e5e5ea;
  color: #a1a1a6;
  transform: none !important;
}

.arrow-icon {
  width: 18px;
  height: 18px;
}

/* =========================================
   MODAL POPUP (Matching Desktop Card Styling)
   ========================================= */
.card-popup-backdrop {
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(78, 78, 78, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  overflow-y: auto;
}

.card-popup-container {
  position: relative;
  width: 96%;
  max-width: 680px;
  max-height: 96vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.popup-close-btn {
  position: absolute;
  top: 14px;
  right: 14px;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #1e293b;
  z-index: 20;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.popup-close-btn:hover {
  background: #ffffff;
  color: #0f172a;
  transform: scale(1.08);
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
}

.close-svg {
  width: 18px;
  height: 18px;
}

.popup-nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(0, 0, 0, 0.08);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.18);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #1e293b;
  z-index: 15;
  transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

.popup-nav-btn svg {
  width: 20px;
  height: 20px;
}

.popup-nav-btn.prev-btn {
  left: -22px;
}

.popup-nav-btn.next-btn {
  right: -22px;
}

.popup-nav-btn:hover {
  background: #ffffff;
  color: #0f172a;
  transform: translateY(-50%) scale(1.1);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.popup-card-card {
  width: 100%;
  background: #ffffff;
  border-radius: 28px;
  overflow: hidden;
  box-shadow: 0 25px 65px -10px rgba(0, 0, 0, 0.35), 0 10px 25px -5px rgba(0, 0, 0, 0.15);
  display: flex;
  flex-direction: column;
  max-height: 96vh;
  box-sizing: border-box;
}

.popup-slider-container {
  position: relative;
  width: 100%;
  overflow: hidden;
  display: grid;
  grid-template-rows: 1fr;
  grid-template-columns: 1fr;
}

.popup-card-slide {
  grid-row: 1 / 2;
  grid-column: 1 / 2;
  width: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

/* Enlarged iPhone Stage */
.popup-img-box {
  position: relative;
  width: 100%;
  background: linear-gradient(180deg, #f8fafc 0%, #edf2f7 100%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 32px 24px 28px 24px;
  box-sizing: border-box;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(15, 76, 129, 0.06);
}

.iphone-large-stage {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.iphone-16-pro-large {
  width: 190px;
  height: 398px;
  max-height: calc(85vh - 200px);
}

.iphone-16-pro-large .iphone-body {
  border-radius: 36px;
  padding: 5.5px;
  box-shadow:
    0 0 0 1.5px #40444d,
    0 0 0 3px #18191d,
    0 25px 65px -15px rgba(15, 23, 42, 0.45);
}

.iphone-16-pro-large .iphone-bezel {
  border-radius: 32px;
}

.iphone-16-pro-large .dynamic-island {
  top: 7px;
  width: 58px;
  height: 15px;
  border-radius: 10px;
  padding: 0 7px;
}

.iphone-16-pro-large .island-camera {
  width: 6px;
  height: 6px;
}

.iphone-16-pro-large .island-sensor {
  width: 4px;
  height: 4px;
}

.iphone-16-pro-large .phone-status-bar {
  height: 24px;
  padding: 0 14px;
  font-size: 0.72rem;
}

.iphone-16-pro-large .status-svg {
  width: 11px;
  height: 11px;
}

.iphone-16-pro-large .battery-pill {
  width: 16px;
  height: 8px;
}

.iphone-16-pro-large .home-indicator-bar {
  bottom: 6px;
  width: 64px;
  height: 3px;
}

.iphone-16-pro-large .btn-action {
  left: -3px;
  top: 58px;
  width: 3.5px;
  height: 16px;
}

.iphone-16-pro-large .btn-vol-up {
  left: -3px;
  top: 85px;
  width: 3.5px;
  height: 30px;
}

.iphone-16-pro-large .btn-vol-down {
  left: -3px;
  top: 122px;
  width: 3.5px;
  height: 30px;
}

.iphone-16-pro-large .btn-power {
  right: -3px;
  top: 94px;
  width: 3.5px;
  height: 42px;
}

.iphone-16-pro-large .btn-camera-control {
  right: -3px;
  top: 164px;
  width: 3.5px;
  height: 28px;
}

.phone-ambient-shadow-large {
  width: 160px;
  height: 20px;
  margin-top: -10px;
  filter: blur(8px);
}

/* Modal Text Details */
.popup-text-content {
  padding: 22px 28px 26px 28px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  background: #ffffff;
}

.popup-text-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.popup-category {
  font-size: 0.8rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #0F4C81;
}

.popup-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #0f172a;
  letter-spacing: -0.02em;
  margin: 0;
}

.popup-desc {
  font-size: 1rem;
  line-height: calc(1.6 * var(--line-height-scale));
  color: var(--text-desc, #475569);
  margin: 0;
}

/* Modal Transitions */
.popup-fade-enter-active,
.popup-fade-leave-active {
  transition: opacity 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}

.popup-fade-enter-from,
.popup-fade-leave-to {
  opacity: 0;
}

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: transform 0.46s cubic-bezier(0.25, 1, 0.35, 1);
}

.slide-next-enter-from {
  transform: translateX(100%);
}

.slide-next-leave-to {
  transform: translateX(-100%);
}

.slide-prev-enter-from {
  transform: translateX(-100%);
}

.slide-prev-leave-to {
  transform: translateX(100%);
}

/* Responsive */
@media (max-width: 900px) {
  .desc-card-img-box {
    height: auto;
    padding: 0;
  }

  .desc-card-img-box :deep(.classic-device-frame.is-mobile),
  .card-mobile-frame {
    width: 161px;
  }

  .popup-nav-btn.prev-btn {
    left: 8px;
  }

  .popup-nav-btn.next-btn {
    right: 8px;
  }
}

@media (max-width: 600px) {
  .mobileapp-header-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .section-title {
    font-size: 30px;
  }

  .desc-card {
    flex: 0 0 210px;
    width: 210px;
    max-width: 85vw;
    min-width: 0;
  }

  .desc-card-img-box {
    height: auto;
    border-radius: 0;
    padding: 0;
  }

  .desc-card-img-box :deep(.classic-device-frame.is-mobile),
  .card-mobile-frame {
    width: 146px;
  }

  .desc-text-row {
    font-size: 0.9875rem;
  }

  .card-popup-backdrop {
    padding: 10px;
  }

  .popup-card-card {
    border-radius: 20px;
  }

  .popup-img-box {
    padding: 20px 16px;
  }

  .iphone-16-pro-large {
    width: 160px;
    height: 335px;
  }

  .popup-text-content {
    padding: 16px 18px 20px 18px;
  }

  .popup-title {
    font-size: 1.25rem;
  }

  .popup-desc {
    font-size: 0.95rem;
  }

  .popup-nav-btn {
    width: 36px;
    height: 36px;
  }

  .popup-nav-btn.prev-btn {
    left: 4px;
  }

  .popup-nav-btn.next-btn {
    right: 4px;
  }
}
</style>
