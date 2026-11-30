<template>
  <Transition name="modal-pop">
    <div
      v-if="isOpen"
      class="modal-overlay"
      @click.self="closeModal"
      :style="modalStyle"
    >
      <div class="modal-content">
        <button class="close-btn" @click="closeModal" aria-label="Close">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke-width="2"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              d="M6 18 18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div class="image-holder">
          <button
            class="nav-btn left-btn"
            @click="prevImage"
            aria-label="Previous"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M15.75 19.5 8.25 12l7.5-7.5"
              />
            </svg>
          </button>
          <Transition :name="slideDirection">
            <img
              :key="currentMilestone.id"
              :src="currentMilestone.image"
              :alt="currentMilestone.title"
              class="milestone-image"
            />
          </Transition>

          <button
            class="nav-btn right-btn"
            @click="nextImage"
            aria-label="Next"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="m8.25 4.5 7.5 7.5-7.5 7.5"
              />
            </svg>
          </button>
        </div>

        <div class="title-container">
          <h3 class="milestone-title">{{ currentMilestone.title }}</h3>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { ref, computed, watch, onUnmounted } from 'vue';

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  origin: {
    type: Object,
    default: () => ({ x: 0, y: 0 }),
  },
});

const modalStyle = computed(() => {
  return {
    '--origin-x': `${props.origin.x}px`,
    '--origin-y': `${props.origin.y}px`,
  };
});

const emit = defineEmits(['close']);

const milestones = ref([
  {
    id: 1,
    title: 'A Memorable Moment',
    image: new URL('@/assets/images/moment1.PNG', import.meta.url).href,
  },
  {
    id: 2,
    title: 'Another Great Memory',
    image: new URL('@/assets/images/moment2.PNG', import.meta.url).href,
  },
]);

const currentIndex = ref(0);
const slideDirection = ref('slide-left');

const currentMilestone = computed(() => {
  return milestones.value[currentIndex.value];
});

watch(() => props.isOpen, (newVal) => {
  if (newVal) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
});

onUnmounted(() => {
  document.body.style.overflow = '';
});

const prevImage = () => {
  slideDirection.value = 'slide-right';
  if (currentIndex.value > 0) {
    currentIndex.value--;
  } else {
    currentIndex.value = milestones.value.length - 1; // loop back
  }
};

const nextImage = () => {
  slideDirection.value = 'slide-left';
  if (currentIndex.value < milestones.value.length - 1) {
    currentIndex.value++;
  } else {
    currentIndex.value = 0; // loop back
  }
};

const closeModal = () => {
  emit('close');
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100dvh;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  backdrop-filter: blur(5px);
}

.modal-content {
  width: 500px;
  height: 420px;
  background-color: #f4f4f4;
  border-radius: 20px;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0, 0, 0, 0.5);
  border: none;
  border-radius: 50%;
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  cursor: pointer;
  z-index: 10;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(0, 0, 0, 0.8);
}

.close-btn svg {
  width: 18px;
  height: 18px;
}

.image-holder {
  flex: 1;
  width: 100%;
  position: relative;
  background-color: #cbcbcb;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.milestone-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.slide-left-enter-active,
.slide-left-leave-active,
.slide-right-enter-active,
.slide-right-leave-active {
  transition: transform 0.4s ease-in-out;
}

.slide-left-enter-from {
  transform: translateX(100%);
}
.slide-left-leave-to {
  transform: translateX(-100%);
}

.slide-right-enter-from {
  transform: translateX(-100%);
}
.slide-right-leave-to {
  transform: translateX(100%);
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 32px;
  height: 32px;
  background: rgba(0, 0, 0, 0.192);
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
  color: rgba(255, 255, 255, 0.815);
  transition:
    background 0.25s,
    transform 0.25s;
}

.nav-btn:hover {
  background: #df9fff;
  transform: translateY(-50%) scale(1.08);
}

.nav-btn svg {
  width: 18px;
  height: 18px;
}

.left-btn {
  left: 12px;
}

.right-btn {
  right: 12px;
}

.title-container {
  padding: 8px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.milestone-title {
  margin: 0 0 4px 0;
  font-size: 1.25rem;
  font-weight: 700;
  color: #000;
}

.modal-pop-enter-active,
.modal-pop-leave-active {
  transition: opacity 0.4s ease;
}

.modal-pop-enter-active .modal-content,
.modal-pop-leave-active .modal-content {
  transition:
    transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275),
    opacity 0.4s ease;
}

.modal-pop-enter-from,
.modal-pop-leave-to {
  opacity: 0;
}

.modal-pop-enter-from .modal-content,
.modal-pop-leave-to .modal-content {
  transform: translate(
      calc(var(--origin-x) - 50vw),
      calc(var(--origin-y) - 50vh)
    )
    scale(0);
  opacity: 0;
}

@media (max-width: 600px) {
  .modal-content {
    max-width: calc(100vw - 1.5rem);
  }
}
</style>
