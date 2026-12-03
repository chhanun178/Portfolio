import { ref, onMounted, onUnmounted, nextTick } from 'vue';

/**
 * Unified Apple-style horizontal card carousel composable.
 * - Touch swipes & trackpad horizontal scrolling use native CSS scroll-snap-type: x mandatory
 *   + scroll-snap-stop: always for 120fps, 1-card-per-swipe physics without JS event fighting.
 * - Arrow buttons and desktop mouse drag glide smoothly along exact reachable card stops.
 */
export function useCardCarousel() {
  const containerRef = ref(null);
  const trackRef = ref(null);
  const canScrollLeft = ref(false);
  const canScrollRight = ref(true);

  const isMouseDown = ref(false);
  const isDragging = ref(false);
  const hasDragged = ref(false);

  let startX = 0;
  let lastWalk = 0;
  let startScrollLeft = 0;
  let dragStartStopIndex = 0;

  let animRafId = null;
  let animTargetStopIndex = null;
  let resizeObserver = null;

  const GLIDE_DURATION_MS = 460;
  const DRAG_THRESHOLD_PX = 35;

  const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

  const getCards = () => {
    if (!trackRef.value) return [];
    return Array.from(trackRef.value.children);
  };

  const getMaxScrollLeft = () => {
    const container = containerRef.value;
    if (!container) return 0;
    return Math.max(0, container.scrollWidth - container.clientWidth);
  };

  /**
   * Returns all reachable scrollLeft stop positions:
   * each card's start offset below maxScroll, followed by maxScroll itself.
   */
  const getScrollStops = () => {
    const cards = getCards();
    const maxScroll = getMaxScrollLeft();
    if (!cards.length || maxScroll <= 0) return [0];

    const baseOffset = cards[0].offsetLeft;
    const stops = [];

    for (let i = 0; i < cards.length; i++) {
      const offset = cards[i].offsetLeft - baseOffset;
      if (offset < maxScroll - 4) {
        stops.push(offset);
      } else {
        break;
      }
    }

    stops.push(maxScroll);
    return stops;
  };

  const getClosestStopIndex = (scrollPos, stops) => {
    let closest = 0;
    let minDiff = Infinity;
    for (let i = 0; i < stops.length; i++) {
      const diff = Math.abs(scrollPos - stops[i]);
      if (diff < minDiff) {
        minDiff = diff;
        closest = i;
      }
    }
    return closest;
  };

  const updateScrollButtons = () => {
    const container = containerRef.value;
    if (!container) return;
    const { scrollLeft, scrollWidth, clientWidth } = container;
    canScrollLeft.value = scrollLeft > 6;
    canScrollRight.value = scrollLeft + clientWidth < scrollWidth - 6;
  };

  const cancelAnimation = () => {
    if (animRafId !== null) {
      cancelAnimationFrame(animRafId);
      animRafId = null;
    }
    animTargetStopIndex = null;
  };

  const restoreNativeSnap = (container) => {
    if (!container) return;
    container.style.scrollSnapType = '';
    container.style.scrollBehavior = '';
  };

  const scrollToStop = (stopIndex) => {
    const container = containerRef.value;
    const stops = getScrollStops();
    if (!container || !stops.length) return;

    const clampedStop = Math.max(0, Math.min(stopIndex, stops.length - 1));
    const targetLeft = stops[clampedStop];
    const fromLeft = container.scrollLeft;

    cancelAnimation();
    animTargetStopIndex = clampedStop;

    if (Math.abs(targetLeft - fromLeft) < 1) {
      container.scrollLeft = targetLeft;
      animTargetStopIndex = null;
      restoreNativeSnap(container);
      updateScrollButtons();
      return;
    }

    container.style.scrollSnapType = 'none';
    container.style.scrollBehavior = 'auto';

    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / GLIDE_DURATION_MS);
      const eased = easeOutQuart(progress);
      container.scrollLeft = fromLeft + (targetLeft - fromLeft) * eased;
      updateScrollButtons();

      if (progress < 1) {
        animRafId = requestAnimationFrame(step);
      } else {
        container.scrollLeft = targetLeft;
        animRafId = null;
        animTargetStopIndex = null;
        restoreNativeSnap(container);
        updateScrollButtons();
      }
    };

    animRafId = requestAnimationFrame(step);
  };

  const stepBy = (delta) => {
    const container = containerRef.value;
    if (!container) return;
    const stops = getScrollStops();
    const baseStop =
      animTargetStopIndex !== null
        ? animTargetStopIndex
        : getClosestStopIndex(container.scrollLeft, stops);
    scrollToStop(baseStop + delta);
  };

  const prevSlide = () => stepBy(-1);
  const nextSlide = () => stepBy(1);

  const handleMouseDown = (e) => {
    if (e.button !== 0 || !containerRef.value) return;
    if (e.target && e.target.closest('a, button')) return;
    cancelAnimation();
    const stops = getScrollStops();
    isMouseDown.value = true;
    hasDragged.value = false;
    lastWalk = 0;
    startX = e.pageX - containerRef.value.offsetLeft;
    startScrollLeft = containerRef.value.scrollLeft;
    dragStartStopIndex = getClosestStopIndex(startScrollLeft, stops);
  };

  const handleMouseMove = (e) => {
    if (!isMouseDown.value || !containerRef.value) return;
    const x = e.pageX - containerRef.value.offsetLeft;
    const walk = x - startX;
    lastWalk = walk;
    if (Math.abs(walk) > 5) {
      if (!isDragging.value) {
        isDragging.value = true;
        hasDragged.value = true;
        containerRef.value.style.scrollSnapType = 'none';
        containerRef.value.style.scrollBehavior = 'auto';
      }
      const stops = getScrollStops();
      const minScroll = stops[Math.max(0, dragStartStopIndex - 1)];
      const maxScroll = stops[Math.min(stops.length - 1, dragStartStopIndex + 1)];
      containerRef.value.scrollLeft = Math.max(
        minScroll,
        Math.min(maxScroll, startScrollLeft - walk),
      );
    }
  };

  const handleMouseUp = () => {
    if (!isMouseDown.value) return;
    isMouseDown.value = false;
    const wasDragging = isDragging.value;
    const walk = lastWalk;
    isDragging.value = false;
    lastWalk = 0;

    if (wasDragging) {
      if (walk < -DRAG_THRESHOLD_PX) {
        scrollToStop(dragStartStopIndex + 1);
      } else if (walk > DRAG_THRESHOLD_PX) {
        scrollToStop(dragStartStopIndex - 1);
      } else {
        scrollToStop(dragStartStopIndex);
      }
    } else {
      restoreNativeSnap(containerRef.value);
    }

    setTimeout(() => {
      hasDragged.value = false;
    }, 60);
  };

  const handleMouseLeave = () => {
    if (isMouseDown.value) {
      handleMouseUp();
    }
  };

  onMounted(() => {
    nextTick(() => {
      updateScrollButtons();
      if (typeof ResizeObserver !== 'undefined' && containerRef.value) {
        resizeObserver = new ResizeObserver(() => {
          updateScrollButtons();
        });
        resizeObserver.observe(containerRef.value);
      }
    });
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('resize', updateScrollButtons);
  });

  onUnmounted(() => {
    cancelAnimation();
    window.removeEventListener('mouseup', handleMouseUp);
    window.removeEventListener('resize', updateScrollButtons);
    if (resizeObserver) {
      resizeObserver.disconnect();
    }
  });

  return {
    containerRef,
    trackRef,
    canScrollLeft,
    canScrollRight,
    isDragging,
    hasDragged,
    updateScrollButtons,
    prevSlide,
    nextSlide,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave,
  };
}
