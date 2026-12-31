<template>
  <section class="section-block webapp-section">
    <!-- Section Header with Title -->
    <div class="webapp-header-row">
      <div class="section-heading">
        <span class="section-kicker">{{ kickerText }}</span>
        <h2 class="section-title">{{ titleText }}</h2>
        <p v-if="subtitleText" class="section-subtitle-text">{{ subtitleText }}</p>
      </div>
    </div>

    <!-- Scrollable Cards Row -->
    <div class="cards-scroll-wrapper">
      <div class="cards-scroll-container" ref="scrollRow" @pointerdown="handlePointerDown" @pointerup="handlePointerUp"
        @pointerleave="handlePointerUp">
        <div v-for="(card, index) in cardList" :key="card.id || index" class="desc-card"
          @click="handleCardClick(card, index)">
          <!-- Card Image (Matching Technical Skills Card Styling) -->
          <div class="desc-card-img-box">
            <img :src="card.image" :alt="card.title" class="desc-card-img" draggable="false" />
          </div>

          <!-- Bottom Text Content Section directly below image -->
          <div class="desc-card-content">
            <p class="desc-text-row">
              <strong class="desc-card-title">{{ card.title }}.</strong>
              <span class="desc-card-body">{{ card.description }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Control Arrow Buttons Below Cards (Aligned Right / Same X Direction) -->
    <div class="scroll-controls-container">
      <div class="scroll-controls">
        <button class="control-btn" :class="{ disabled: !canScrollLeft }" :disabled="!canScrollLeft" @click="scrollLeft"
          aria-label="Scroll left">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <button class="control-btn" :class="{ disabled: !canScrollRight }" :disabled="!canScrollRight"
          @click="scrollRight" aria-label="Scroll right">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>

    <!-- Modal Popup for Enlarged Card -->
    <teleport to="body">
      <transition name="popup-fade">
        <div v-if="activeModalCard" class="card-popup-backdrop" @click.self="closeModal">
          <div class="card-popup-container" role="dialog" aria-modal="true">
            <!-- Close Button -->
            <button type="button" class="popup-close-btn" @click="closeModal" aria-label="Close popup">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="close-svg">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <!-- Navigation Arrows in modal -->
            <button v-if="cardList.length > 1" type="button" class="popup-nav-btn prev-btn" @click.stop="prevModalCard"
              aria-label="Previous card">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button v-if="cardList.length > 1" type="button" class="popup-nav-btn next-btn" @click.stop="nextModalCard"
              aria-label="Next card">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>

            <!-- Enlarged Card Content -->
            <div class="popup-card-card">
              <div class="popup-slider-container">
                <transition :name="'slide-' + slideDirection">
                  <div :key="activeModalIndex" class="popup-card-slide">
                    <!-- Enlarged Image Container with Classic Desktop Frame -->
                    <div class="popup-img-box">
                      <DeviceFrame
                        type="desktop"
                        :image="activeModalCard.image"
                        :alt="activeModalCard.title"
                        large
                        class="modal-desktop-frame"
                      />
                    </div>

                    <!-- Content below image -->
                    <div class="popup-text-content">
                      <h3 class="popup-title">{{ activeModalCard.title }}</h3>
                      <p class="popup-desc">{{ activeModalCard.description }}</p>
                      <div class="popup-counter">
                        {{ activeModalIndex + 1 }} of {{ cardList.length }}
                      </div>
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
  name: 'CardDescription',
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
      default: 'Web Application'
    },
    title: {
      type: String,
      default: 'Intuitive. Accurate. Field-Ready.'
    },
    subtitle: {
      type: String,
      default: ''
    },
    cards: {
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
      return (this.data && this.data.kicker) || this.kicker || 'Web Application';
    },
    titleText() {
      return (this.data && this.data.title) || this.title || 'Intuitive. Accurate. Field-Ready.';
    },
    subtitleText() {
      return (this.data && this.data.subtitle) || this.subtitle || '';
    },
    cardList() {
      if (this.data && Array.isArray(this.data.cards) && this.data.cards.length) {
        return this.data.cards;
      }
      return this.cards && this.cards.length ? this.cards : [];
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
      this.canScrollLeft = el.scrollLeft > 5;
      this.canScrollRight = el.scrollLeft < maxScroll - 5;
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
      const palette = ['silver', 'blush', 'citrus', 'indigo'];
      return palette[index % palette.length];
    }
  }
};
</script>

<style scoped>
.webapp-section {
  display: flex;
  flex-direction: column;
  gap: 16px;
  scroll-margin-top: var(--scroll-margin-top, 70px);
}

/* Header Row with Controls on the right */
.webapp-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
}

/* Section Heading (Left-aligned) */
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

/* Card: fixed width sizing matching Technical Skills */
.desc-card {
  flex: 0 0 440px;
  width: 440px;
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

/* Top Image Container (Matching Technical Skills .card-visual-frame) */
.desc-card-img-box {
  position: relative;
  width: 100%;
  background: #ffffff;
  border-radius: 16.5px;
  overflow: hidden;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08);
  padding: 0;
  box-sizing: border-box;
}

.desc-card-img {
  width: 100%;
  height: auto;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

/* MacBook Neo Mockup Wrapper */
.card-desktop-frame {
  width: 100%;
}

.modal-desktop-frame {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

.macbook-neo {
  position: relative;
  width: 100%;
  max-width: 340px;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* MacBook Screen Lid */
.macbook-lid {
  position: relative;
  width: 95%;
  height: auto;
  background: #0d0d11;
  border-radius: 12px 12px 2px 2px;
  border: 3px solid #deb6b0;
  box-shadow:
    0 0 0 1px #cf9f98,
    inset 0 0 0 1px rgba(255, 255, 255, 0.25),
    0 4px 18px rgba(0, 0, 0, 0.12);
  padding: 5px 6px 10px 6px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
}

/* Webcam Camera Dot */
.macbook-camera {
  width: 4px;
  height: 4px;
  background: #1a1a20;
  border: 0.8px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  margin: 0 auto 3px auto;
  box-shadow: inset 0 0 1px #9ca4a3;
  flex-shrink: 0;
}

/* Display Screen */
.macbook-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background: #ffffff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
  flex: none;
}

.desc-card-img {
  width: 100%;
  height: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: center top;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

/* Base Deck */
.macbook-base {
  position: relative;
  width: 100%;
  height: 9px;
  background: linear-gradient(180deg, #eed5cf 0%, #deb4ad 40%, #c4968e 100%);
  border-radius: 2px 2px 8px 8px;
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.08),
    0 4px 12px rgba(0, 0, 0, 0.15);
  display: flex;
  justify-content: center;
  align-items: flex-start;
  margin-top: -1px;
  z-index: 2;
}

/* Center Thumb Opening Groove */
.macbook-notch {
  width: 52px;
  height: 3.5px;
  background: linear-gradient(180deg, #8a635d 0%, #6d4b45 100%);
  border-radius: 0 0 4px 4px;
}

/* Feet */
.macbook-base::before,
.macbook-base::after {
  content: '';
  position: absolute;
  bottom: -1px;
  width: 14px;
  height: 2px;
  background: #73504a;
  border-radius: 0 0 3px 3px;
}

.macbook-base::before {
  left: 20px;
}

.macbook-base::after {
  right: 20px;
}

/* Drop Shadow */
.macbook-shadow {
  width: 95%;
  height: 8px;
  background: radial-gradient(ellipse at center, rgba(30, 15, 20, 0.38) 0%, rgba(30, 15, 20, 0) 75%);
  margin-top: 1px;
  filter: blur(2.5px);
}

/* =========================================
   MacBook Neo Color Themes
   (Silver -> Citrus -> Indigo)
   ========================================= */

/* --- 1. Silver Theme --- */
.theme-silver .macbook-lid {
  border-color: #c6c7ca;
  box-shadow:
    0 0 0 1px #b1b3b6,
    inset 0 0 0 1px rgba(255, 255, 255, 0.4),
    0 4px 18px rgba(0, 0, 0, 0.12);
}

.theme-silver .macbook-base {
  background: linear-gradient(180deg, #f2f3f5 0%, #dbdde0 40%, #c1c3c7 100%);
}

.theme-silver .macbook-notch {
  background: linear-gradient(180deg, #7c7e83 0%, #5e6065 100%);
}

.theme-silver .macbook-base::before,
.theme-silver .macbook-base::after {
  background: #626468;
}

.theme-silver .macbook-shadow {
  background: radial-gradient(ellipse at center, rgba(15, 20, 25, 0.35) 0%, rgba(15, 20, 25, 0) 75%);
}

/* --- 2. Blush Theme --- */
.theme-blush .macbook-lid {
  border-color: #deb6b0;
  box-shadow:
    0 0 0 1px #cf9f98,
    inset 0 0 0 1px rgba(255, 255, 255, 0.25),
    0 4px 18px rgba(0, 0, 0, 0.12);
}

.theme-blush .macbook-base {
  background: linear-gradient(180deg, #eed5cf 0%, #deb4ad 40%, #c4968e 100%);
}

.theme-blush .macbook-notch {
  background: linear-gradient(180deg, #8a635d 0%, #6d4b45 100%);
}

.theme-blush .macbook-base::before,
.theme-blush .macbook-base::after {
  background: #73504a;
}

.theme-blush .macbook-shadow {
  background: radial-gradient(ellipse at center, rgba(40, 20, 25, 0.38) 0%, rgba(40, 20, 25, 0) 75%);
}

/* --- 2. Citrus Theme --- */
.theme-citrus .macbook-lid {
  border-color: #d1d872;
  box-shadow:
    0 0 0 1px #bcc358,
    inset 0 0 0 1px rgba(255, 255, 255, 0.35),
    0 4px 18px rgba(0, 0, 0, 0.12);
}

.theme-citrus .macbook-base {
  background: linear-gradient(180deg, #eff3a5 0%, #d8df74 40%, #bcc553 100%);
}

.theme-citrus .macbook-notch {
  background: linear-gradient(180deg, #7d852a 0%, #60681a 100%);
}

.theme-citrus .macbook-base::before,
.theme-citrus .macbook-base::after {
  background: #60681c;
}

.theme-citrus .macbook-shadow {
  background: radial-gradient(ellipse at center, rgba(35, 40, 15, 0.38) 0%, rgba(35, 40, 15, 0) 75%);
}

/* --- 3. Indigo Theme --- */
.theme-indigo .macbook-lid {
  border-color: #49586d;
  box-shadow:
    0 0 0 1px #384556,
    inset 0 0 0 1px rgba(255, 255, 255, 0.15),
    0 4px 18px rgba(0, 0, 0, 0.22);
}

.theme-indigo .macbook-base {
  background: linear-gradient(180deg, #5b6c82 0%, #46556b 40%, #344052 100%);
}

.theme-indigo .macbook-notch {
  background: linear-gradient(180deg, #222c3a 0%, #151c26 100%);
}

.theme-indigo .macbook-base::before,
.theme-indigo .macbook-base::after {
  background: #1c2430;
}

.theme-indigo .macbook-shadow {
  background: radial-gradient(ellipse at center, rgba(10, 18, 30, 0.48) 0%, rgba(10, 18, 30, 0) 75%);
}

/* Content below image */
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



/* Scroll Control Buttons (Placed below cards, right-aligned) */
.scroll-controls-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

/* Scroll Controls */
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
  opacity: 0.9;
  cursor: not-allowed;
  pointer-events: none;
  background: #e5e5ea;
  color: #a1a1a6;
  transform: none !important;
}

.arrow-icon {
  width: 20px;
  height: 20px;
}

/* =========================================
   Modal Popup Styles for Enlarged Card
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
  max-width: 1260px;
  max-height: 96vh;
  display: flex;
  flex-direction: column;
  align-items: center;
}

/* Close Button */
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

.popup-close-btn:active {
  transform: scale(0.95);
}

.close-svg {
  width: 18px;
  height: 18px;
}

/* Modal Nav Buttons */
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

.popup-nav-btn:active {
  transform: translateY(-50%) scale(0.95);
}

/* Enlarged Card Body */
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
  transform-origin: center center;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Popup Card Slider Viewport & Slides */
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

/* Enlarged MacBook Image Box */
.popup-img-box {
  position: relative;
  width: 100%;
  height: auto;
  background: linear-gradient(180deg, #f8fafc 0%, #edf2f7 100%);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  padding: 24px 22px 18px 22px;
  box-sizing: border-box;
  flex-shrink: 0;
  border-bottom: 1px solid rgba(15, 76, 129, 0.06);
}

.macbook-neo-large {
  width: 100%;
  max-width: min(940px, calc((92vh - 225px) * 1.86));
  display: flex;
  flex-direction: column;
  align-items: center;
}

.macbook-neo-large .macbook-lid {
  width: 95%;
  height: auto;
  border-width: 4px;
  border-radius: 20px 20px 3px 3px;
  padding: 8px 10px 14px 10px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.15),
    inset 0 0 0 1px rgba(255, 255, 255, 0.25),
    0 8px 28px rgba(0, 0, 0, 0.18);
}

.macbook-neo-large .macbook-camera {
  width: 5px;
  height: 5px;
  margin: 0 auto 5px auto;
  flex-shrink: 0;
}

.macbook-neo-large .macbook-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  flex: none;
  border-radius: 7px;
  background: #ffffff;
  overflow: hidden;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.1);
}

.macbook-neo-large .desc-card-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
}

.macbook-neo-large .macbook-base {
  height: 13px;
  border-radius: 2px 2px 10px 10px;
  box-shadow:
    0 2px 4px rgba(0, 0, 0, 0.1),
    0 8px 20px rgba(0, 0, 0, 0.2);
}

.macbook-neo-large .macbook-notch {
  width: 78px;
  height: 5px;
  border-radius: 0 0 5px 5px;
}

.macbook-neo-large .macbook-base::before,
.macbook-neo-large .macbook-base::after {
  width: 22px;
  height: 3px;
  bottom: -2px;
}

.macbook-neo-large .macbook-base::before {
  left: 32px;
}

.macbook-neo-large .macbook-base::after {
  right: 32px;
}

.macbook-neo-large .macbook-shadow {
  height: 14px;
  margin-top: 2px;
  filter: blur(4px);
}

/* Modal Text Content */
.popup-text-content {
  padding: 16px 28px 18px 28px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;
  background: #ffffff;
  box-sizing: border-box;
}

.popup-text-content::-webkit-scrollbar {
  display: none;
}

.popup-title {
  font-size: 1.55rem;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
  letter-spacing: -0.3px;
}

.popup-desc {
  font-size: 1.08rem;
  line-height: calc(1.55 * var(--line-height-scale));
  color: var(--text-desc, #475569);
  margin: 0;
}

.popup-counter {
  font-size: 0.82rem;
  font-weight: 500;
  color: #94a3b8;
  align-self: flex-end;
  margin-top: 2px;
}

/* Transition Animations */
.popup-fade-enter-active {
  transition: opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1);
}

.popup-fade-leave-active {
  transition: opacity 0.25s cubic-bezier(0.25, 0.1, 0.25, 1);
}

.popup-fade-enter-active .popup-card-card {
  transition: transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.36s cubic-bezier(0.16, 1, 0.3, 1);
  will-change: transform, opacity;
}

.popup-fade-leave-active .popup-card-card {
  transition: transform 0.25s cubic-bezier(0.25, 0.1, 0.25, 1), opacity 0.2s ease-in;
}

.popup-fade-enter-from,
.popup-fade-leave-to {
  opacity: 0;
}

.popup-fade-enter-from .popup-card-card {
  transform: scale(0.92) translateY(18px);
  opacity: 0;
}

.popup-fade-leave-to .popup-card-card {
  transform: scale(0.95) translateY(10px);
  opacity: 0;
}

/* Smooth transitions for laptop finishes and image swap */
.popup-card-card .macbook-lid,
.popup-card-card .macbook-base,
.popup-card-card .macbook-notch,
.popup-card-card .macbook-shadow {
  transition: border-color 0.32s ease, background 0.32s ease, box-shadow 0.32s ease;
}

.popup-card-card .desc-card-img {
  transition: opacity 0.22s ease;
}

/* =========================================
   Modal Slide Animations (Next & Prev)
   Smooth gliding slide for image and text
   ========================================= */

.slide-next-enter-active,
.slide-next-leave-active,
.slide-prev-enter-active,
.slide-prev-leave-active {
  transition: transform 0.52s cubic-bezier(0.25, 1, 0.35, 1);
}

/* Right arrow clicked (next):
   Outgoing card slides to the left (-100%)
   Incoming card slides in from the right (+100% -> 0) */
.slide-next-enter-from {
  transform: translateX(100%);
}

.slide-next-leave-to {
  transform: translateX(-100%);
}

/* Left arrow clicked (prev):
   Outgoing card slides to the right (+100%)
   Incoming card slides in from the left (-100% -> 0) */
.slide-prev-enter-from {
  transform: translateX(-100%);
}

.slide-prev-leave-to {
  transform: translateX(100%);
}

/* Responsive */
@media (max-width: 900px) {
  .desc-card {
    flex: 0 0 340px;
    width: 340px;
    max-width: 340px;
    min-width: 340px;
  }

  .desc-card-img-box {
    height: 228px;
    border-radius: 18px;
    padding: 10px 12px;
  }

  .card-desktop-frame {
  width: 100%;
}

.modal-desktop-frame {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

.macbook-neo {
    max-width: 310px;
  }

  /* Modal popup responsive */
  .popup-img-box {
    padding: 14px 16px 12px 16px;
  }

  .macbook-neo-large .macbook-lid {
    border-radius: 16px 16px 2px 2px;
    padding: 6px 8px 12px 8px;
  }

  .popup-nav-btn.prev-btn {
    left: 8px;
  }

  .popup-nav-btn.next-btn {
    right: 8px;
  }
}

@media (max-width: 600px) {
  .webapp-header-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .section-title {
    font-size: 30px;
  }

  .desc-card {
    flex: 0 0 440px;
    width: 440px;
    max-width: 85vw;
    min-width: 0;
  }

  .desc-card-img-box {
    height: auto;
    border-radius: 16.5px;
    padding: 0;
  }

  .card-desktop-frame {
  width: 100%;
}

.modal-desktop-frame {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
}

.macbook-neo {
    max-width: 280px;
  }

  .desc-text-row {
    font-size: 0.9875rem;
  }

  /* Modal popup responsive */
  .card-popup-backdrop {
    padding: 10px;
  }

  .popup-card-card {
    border-radius: 20px;
  }

  .popup-img-box {
    padding: 10px 10px 8px 10px;
  }

  .macbook-neo-large .macbook-lid {
    border-width: 3px;
    border-radius: 12px 12px 2px 2px;
    padding: 5px 6px 10px 6px;
  }

  .macbook-neo-large .macbook-base {
    height: 9px;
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
