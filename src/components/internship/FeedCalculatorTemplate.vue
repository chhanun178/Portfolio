<template>
  <div class="tech-template-container">
    <!-- Main Content Wrapper -->
    <main class="main-body">

      <!-- Dual Product Ecosystem Section (iPhone 16 Pro & MacBook Neo) -->
      <DualProductSection v-if="project.dualProductSection || project.ecosystemSection"
        :data="project.dualProductSection || project.ecosystemSection" stacked />

      <!-- Overview & Problem-Solution Section -->
      <section id="overview" class="section-block overview-section">
        <div class="section-heading">
          <span class="section-kicker">Project Overview</span>
          <h2 class="section-title">Driving Innovation in Sustainable Farming</h2>
        </div>
        <p class="overview-text">{{ project.overview }}</p>

        <div class="grid-two-col">
          <!-- Problem Card -->
          <div v-if="project.problemStatement" class="ps-card problem-card">
            <div class="card-header">
              <div class="icon-circle icon-problem">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="svg-ic">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
                </svg>
              </div>
              <h3 class="ps-title">{{ project.problemStatement.title }}</h3>
            </div>
            <p class="ps-desc">{{ project.problemStatement.description }}</p>
            <ul class="ps-list">
              <li v-for="(pt, idx) in project.problemStatement.points" :key="idx">
                <span class="bullet-dot red"></span>
                <span class="ps-text">{{ pt }}</span>
              </li>
            </ul>
          </div>

          <!-- Solution Card -->
          <div v-if="project.solution" class="ps-card solution-card">
            <div class="card-header">
              <div class="icon-circle icon-solution">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                  stroke="currentColor" class="svg-ic">
                  <path stroke-linecap="round" stroke-linejoin="round"
                    d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <h3 class="ps-title">{{ project.solution.title }}</h3>
            </div>
            <p class="ps-desc">{{ project.solution.description }}</p>
            <ul class="ps-list">
              <li v-for="(pt, idx) in project.solution.points" :key="idx">
                <span class="bullet-dot green"></span>
                <span class="ps-text">{{ pt }}</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- Web Application Section -->
      <CardDescription id="web-app" v-if="project.webAppSection || project.webApplication"
        :data="project.webAppSection || project.webApplication" />

      <!-- Mobile Application Section -->
      <MobileAppSection id="mobile-app" v-if="project.mobileAppSection || project.mobileApplication"
        :data="project.mobileAppSection || project.mobileApplication" />

      <!-- Key Features Section -->
      <section id="features" class="section-block features-section">
        <div class="features-header-row">
          <div class="section-heading">
            <span class="section-kicker">Core Capabilities</span>
            <h2 class="section-title">Key System Features</h2>
            <p class="section-subtitle-text">
              {{
                project.featuresSubtitle ||
                project.featuresDescription ||
                'Engineered to streamline feed formulation, minimize input costs, and optimize livestock nutrition.'
              }}
            </p>
          </div>
        </div>

        <div class="features-scroll-wrapper">
          <div class="features-scroll-container" ref="featScrollRow">
            <Card v-for="(feat, index) in project.features" :key="feat.id || index" :category="feat.category"
              :title="feat.title" :description="feat.description" :image="feat.image" />
          </div>
        </div>

        <!-- Scroll Control Arrow Buttons Below Cards (Aligned Right / Same X Direction) -->
        <div class="scroll-controls-container">
          <div class="scroll-controls">
            <button class="control-btn" :class="{ disabled: !canScrollLeft }" :disabled="!canScrollLeft"
              @click="scrollLeft" aria-label="Scroll left">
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
      </section>

      <!-- Target Beneficiaries Showcase Section -->
      <section id="beneficiaries" v-if="beneficiariesList && beneficiariesList.length"
        class="section-block target-beneficiaries-section">
        <div class="section-heading">
          <span class="section-kicker">{{ beneficiariesKicker }}</span>
          <h2 class="section-title">{{ beneficiariesTitle }}</h2>
          <p v-if="beneficiariesSubtitle" class="section-subtitle-text">{{ beneficiariesSubtitle }}</p>
        </div>

        <!-- Scrollable Cards Row for Beneficiaries -->
        <div class="beneficiaries-scroll-wrapper">
          <div class="beneficiaries-scroll-container" ref="beneficiariesScrollRow"
            @pointerdown="handleBeneficiariesPointerDown" @pointerup="handleBeneficiariesPointerUp"
            @pointerleave="handleBeneficiariesPointerUp">
            <div v-for="(card, i) in beneficiariesList" :key="card.id || i" class="beneficiary-card">
              <div class="beneficiary-image-box">
                <img :src="card.image" :alt="card.highlight || card.title" class="beneficiary-img" loading="lazy"
                  draggable="false" />
              </div>
              <p class="beneficiary-caption">
                <strong class="caption-highlight">{{ card.highlight || card.title }}</strong>
                <span class="caption-text">{{ card.description }}</span>
              </p>
            </div>
          </div>
        </div>

        <!-- Scroll Control Arrow Buttons Below Cards (Aligned Right / Same X Direction) -->
        <div class="scroll-controls-container beneficiaries-controls" v-if="beneficiariesList.length > 1">
          <div class="scroll-controls">
            <button class="control-btn" :class="{ disabled: !canScrollBeneficiariesLeft }"
              :disabled="!canScrollBeneficiariesLeft" @click="scrollBeneficiariesLeft" aria-label="Scroll left">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button class="control-btn" :class="{ disabled: !canScrollBeneficiariesRight }"
              :disabled="!canScrollBeneficiariesRight" @click="scrollBeneficiariesRight" aria-label="Scroll right">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      <!-- System Architecture & Workflow Steps -->
      <section id="how-it-works" v-if="project.architecture" class="section-block workflow-section">
        <div class="section-heading">
          <span class="section-kicker">How It Works</span>
          <h2 class="section-title">System Workflow</h2>
          <p class="section-subtitle-text">
          <p class="section-subtitle-text">
            {{
              project.featuresSubtitle ||
              project.featuresDescription ||
            'Engineered to streamline feed formulation, minimize input costs, and optimize livestock nutrition.'
            }}
          </p>
          </p>
        </div>

        <div class="workflow-steps-grid">
          <div v-for="(step, index) in project.architecture" :key="step.step || index" class="workflow-step-card">
            <div class="step-icon-container">
              <div class="step-svg-icon" v-html="getStepSvg(step, index)"></div>
            </div>

            <div class="step-content">
              <p class="step-body-text">
                <strong class="step-bold-title">{{ formatTitle(step.title) }}</strong>
                <span class="step-desc-text">{{ step.desc }}</span>
              </p>

              <div v-if="step.link || step.links" class="step-links-group">
                <a v-if="step.link" :href="safeUrl(step.link)" class="step-link"
                  :rel="isExternalUrl(step.link) ? 'noopener noreferrer' : null">
                  {{ step.linkText || 'Learn more' }} &gt;
                </a>
                <template v-if="step.links">
                  <a v-for="(l, li) in step.links" :key="li" :href="safeUrl(l.url)" class="step-link"
                    :rel="isExternalUrl(l.url) ? 'noopener noreferrer' : null">
                    {{ l.label || l.text }} &gt;
                  </a>
                </template>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Related Projects Section -->
      <section id="portfolio" v-if="portfolioProjects && portfolioProjects.length"
        class="section-block related-section">
        <div class="portfolio-header-row">
          <div class="section-heading">
            <span class="section-kicker">Portfolio</span>
            <h2 class="section-title">Explore Other Projects</h2>
          </div>
        </div>

        <div class="portfolio-scroll-wrapper">
          <div class="portfolio-scroll-container" ref="portfolioScrollRow">
            <Card v-for="rel in portfolioProjects" :key="rel.id" :category="rel.category" :title="rel.title"
              :description="rel.description" :image="rel.image" @click="navigateToProject(rel.id)" />
          </div>
        </div>

        <!-- Scroll Control Arrow Buttons Below Cards (Aligned Right / Same X Direction) -->
        <div class="scroll-controls-container">
          <div class="scroll-controls">
            <button class="control-btn" :class="{ disabled: !canScrollPortfolioLeft }"
              :disabled="!canScrollPortfolioLeft" @click="scrollPortfolioLeft" aria-label="Scroll left">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button class="control-btn" :class="{ disabled: !canScrollPortfolioRight }"
              :disabled="!canScrollPortfolioRight" @click="scrollPortfolioRight" aria-label="Scroll right">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="arrow-icon">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

    </main>
  </div>
</template>

<script>
import Card from './FeatureCard.vue';
import CardDescription from './CardDescription.vue';
import MobileAppSection from './MobileAppSection.vue';
import DualProductSection from './DualProductSection.vue';
import { sanitizeHtml, sanitizeUrl, isSafeUrl } from '@/utils/security.js';

export default {
  name: 'FeedCalculatorTemplate',
  components: {
    Card,
    CardDescription,
    MobileAppSection,
    DualProductSection
  },
  props: {
    project: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      canScrollLeft: false,
      canScrollRight: true,
      canScrollPortfolioLeft: false,
      canScrollPortfolioRight: true,
      canScrollBeneficiariesLeft: false,
      canScrollBeneficiariesRight: true,
      isBeneficiariesDragging: false,
      beneficiariesDragMoved: false,
      beneficiariesStartX: 0,
      beneficiariesDragStartIndex: 0
    };
  },
  computed: {
    portfolioProjects() {
      return (this.project && this.project.relatedProjects) || [];
    },
    beneficiariesSectionData() {
      return this.project && (this.project.targetBeneficiaries || this.project.beneficiaries);
    },
    beneficiariesKicker() {
      return (this.beneficiariesSectionData && this.beneficiariesSectionData.kicker) || 'Target Beneficiaries';
    },
    beneficiariesTitle() {
      return (this.beneficiariesSectionData && this.beneficiariesSectionData.title) || 'Engineered for Practical Field Impact';
    },
    beneficiariesSubtitle() {
      return (this.beneficiariesSectionData && this.beneficiariesSectionData.subtitle) || '';
    },
    beneficiariesList() {
      if (this.beneficiariesSectionData && Array.isArray(this.beneficiariesSectionData.cards) && this.beneficiariesSectionData.cards.length) {
        return this.beneficiariesSectionData.cards;
      }
      if (this.project && Array.isArray(this.project.targetAudience) && this.project.targetAudience.length) {
        const defaultImages = [
          'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=800&q=80'
        ];
        return this.project.targetAudience.map((item, idx) => {
          if (typeof item === 'object') return item;
          return {
            id: `aud-${idx}`,
            highlight: `${item}.`,
            description: ' Formulate cost-effective feeding rations and monitor live productivity metrics.',
            image: defaultImages[idx % defaultImages.length]
          };
        });
      }
      return [];
    }
  },
  mounted() {
    this.$nextTick(() => {
      this.checkScroll();
      this.checkPortfolioScroll();
      this.checkBeneficiariesScroll();
    });
    if (this.$refs.featScrollRow) {
      this.$refs.featScrollRow.addEventListener('scroll', this.checkScroll, { passive: true });
    }
    if (this.$refs.portfolioScrollRow) {
      this.$refs.portfolioScrollRow.addEventListener('scroll', this.checkPortfolioScroll, { passive: true });
    }
    if (this.$refs.beneficiariesScrollRow) {
      this.$refs.beneficiariesScrollRow.addEventListener('scroll', this.checkBeneficiariesScroll, { passive: true });
    }
    window.addEventListener('resize', this.handleResize);
  },
  beforeUnmount() {
    if (this.$refs.featScrollRow) {
      this.$refs.featScrollRow.removeEventListener('scroll', this.checkScroll);
    }
    if (this.$refs.portfolioScrollRow) {
      this.$refs.portfolioScrollRow.removeEventListener('scroll', this.checkPortfolioScroll);
    }
    if (this.$refs.beneficiariesScrollRow) {
      this.$refs.beneficiariesScrollRow.removeEventListener('scroll', this.checkBeneficiariesScroll);
    }
    window.removeEventListener('resize', this.handleResize);
  },
  methods: {
    handleResize() {
      this.checkScroll();
      this.checkPortfolioScroll();
      this.checkBeneficiariesScroll();
    },
    checkScroll() {
      if (!this.$refs.featScrollRow) return;
      const el = this.$refs.featScrollRow;
      const maxScroll = el.scrollWidth - el.clientWidth;
      this.canScrollLeft = el.scrollLeft > 2;
      this.canScrollRight = el.scrollLeft < maxScroll - 2;
    },
    checkPortfolioScroll() {
      if (!this.$refs.portfolioScrollRow) return;
      const el = this.$refs.portfolioScrollRow;
      const maxScroll = el.scrollWidth - el.clientWidth;
      this.canScrollPortfolioLeft = el.scrollLeft > 2;
      this.canScrollPortfolioRight = el.scrollLeft < maxScroll - 2;
    },
    getScrollStep() {
      if (!this.$refs.featScrollRow) return 340;
      const container = this.$refs.featScrollRow;
      const card = container.querySelector('.apple-card') || container.firstElementChild;
      if (!card) return 340;
      const cardWidth = card.getBoundingClientRect().width;
      const style = window.getComputedStyle(container);
      const gap = parseFloat(style.gap) || 16;
      return cardWidth + gap;
    },
    getPortfolioScrollStep() {
      if (!this.$refs.portfolioScrollRow) return 340;
      const container = this.$refs.portfolioScrollRow;
      const card = container.querySelector('.apple-card') || container.firstElementChild;
      if (!card) return 340;
      const cardWidth = card.getBoundingClientRect().width;
      const style = window.getComputedStyle(container);
      const gap = parseFloat(style.gap) || 16;
      return cardWidth + gap;
    },
    scrollLeft() {
      if (this.$refs.featScrollRow && this.canScrollLeft) {
        const step = this.getScrollStep();
        this.$refs.featScrollRow.scrollBy({ left: -step, behavior: 'smooth' });
      }
    },
    scrollRight() {
      if (this.$refs.featScrollRow && this.canScrollRight) {
        const step = this.getScrollStep();
        this.$refs.featScrollRow.scrollBy({ left: step, behavior: 'smooth' });
      }
    },
    scrollPortfolioLeft() {
      if (this.$refs.portfolioScrollRow && this.canScrollPortfolioLeft) {
        const step = this.getPortfolioScrollStep();
        this.$refs.portfolioScrollRow.scrollBy({ left: -step, behavior: 'smooth' });
      }
    },
    scrollPortfolioRight() {
      if (this.$refs.portfolioScrollRow && this.canScrollPortfolioRight) {
        const step = this.getPortfolioScrollStep();
        this.$refs.portfolioScrollRow.scrollBy({ left: step, behavior: 'smooth' });
      }
    },
    checkBeneficiariesScroll() {
      if (!this.$refs.beneficiariesScrollRow) return;
      const el = this.$refs.beneficiariesScrollRow;
      const maxScroll = el.scrollWidth - el.clientWidth;
      this.canScrollBeneficiariesLeft = el.scrollLeft > 5;
      this.canScrollBeneficiariesRight = el.scrollLeft < maxScroll - 5;
    },
    getBeneficiaryCurrentIndex() {
      if (!this.$refs.beneficiariesScrollRow) return 0;
      const container = this.$refs.beneficiariesScrollRow;
      const cards = container.querySelectorAll('.beneficiary-card');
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
    scrollToBeneficiaryCard(index) {
      if (!this.$refs.beneficiariesScrollRow) return;
      const container = this.$refs.beneficiariesScrollRow;
      const cards = container.querySelectorAll('.beneficiary-card');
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
    scrollBeneficiariesLeft() {
      if (!this.canScrollBeneficiariesLeft) return;
      const currentIdx = this.getBeneficiaryCurrentIndex();
      this.scrollToBeneficiaryCard(currentIdx - 1);
    },
    scrollBeneficiariesRight() {
      if (!this.canScrollBeneficiariesRight) return;
      const currentIdx = this.getBeneficiaryCurrentIndex();
      this.scrollToBeneficiaryCard(currentIdx + 1);
    },
    handleBeneficiariesPointerDown(e) {
      if (e.pointerType !== 'mouse') return;
      this.isBeneficiariesDragging = true;
      this.beneficiariesDragMoved = false;
      this.beneficiariesStartX = e.clientX;
      this.beneficiariesDragStartIndex = this.getBeneficiaryCurrentIndex();
    },
    handleBeneficiariesPointerUp(e) {
      if (!this.isBeneficiariesDragging) return;
      this.isBeneficiariesDragging = false;
      const diffX = e.clientX - this.beneficiariesStartX;
      if (Math.abs(diffX) > 6) {
        this.beneficiariesDragMoved = true;
      }
      const threshold = 40;
      if (diffX < -threshold) {
        this.scrollToBeneficiaryCard(this.beneficiariesDragStartIndex + 1);
      } else if (diffX > threshold) {
        this.scrollToBeneficiaryCard(this.beneficiariesDragStartIndex - 1);
      } else {
        this.scrollToBeneficiaryCard(this.beneficiariesDragStartIndex);
      }
    },
    handleBack() {
      this.$emit('back');
      // If using hash navigation
      if (window.location.hash !== '#technology') {
        window.location.hash = '#technology';
      }
    },
    handleContact() {
      this.$emit('contact');
      window.location.hash = '#contact';
    },
    navigateToProject(projectId) {
      this.$emit('select-project', projectId);
    },
    scrollToSection(sectionId) {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    formatTitle(title) {
      if (!title) return '';
      const trimmed = title.trim();
      return trimmed.endsWith('.') ? `${trimmed} ` : `${trimmed}. `;
    },
    isUrl(str) {
      return typeof str === 'string' && (str.startsWith('http://') || str.startsWith('https://') || str.startsWith('/'));
    },
    isExternalUrl(url) {
      if (!url || typeof url !== 'string') return false;
      return url.startsWith('http://') || url.startsWith('https://');
    },
    safeUrl(url) {
      return sanitizeUrl(url, '#');
    },
    getStepSvg(step, index) {
      if (step.svg) return sanitizeHtml(step.svg);

      const iconName = typeof step.icon === 'string' ? step.icon.toLowerCase() : '';
      if (iconName.includes('dashboard') || iconName.includes('layout')) {
        return sanitizeHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`);
      }
      if (iconName.includes('smartphone') || iconName.includes('phone') || iconName.includes('mobile')) {
        return sanitizeHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>`);
      }
      if (iconName.includes('calculator') || iconName.includes('calc')) {
        return sanitizeHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`);
      }
      if (iconName.includes('trending') || iconName.includes('savings') || iconName.includes('chart') || iconName.includes('up')) {
        return sanitizeHtml(`<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`);
      }

      const defaultIcons = [
        `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>`,
        `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/></svg>`,
        `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`,
        `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>`
      ];
      return sanitizeHtml(defaultIcons[index % defaultIcons.length]);
    }
  }
};
</script>

<style scoped>
.tech-template-container {
  /* ==============================================================
     UNIVERSAL TEXT COLOR VARIABLE
     Edit this single color to change all description & body text
     colors across the Feed Calculator / Technology template:
     ============================================================== */
  --text-desc: var(--text-secondary-color, #475569);

  /* Edit scroll offsets here to universally control all sections */
  --scroll-margin-top: calc(var(--navbar-height, 44px) + 24px);
  --ecosystem-scroll-margin-top: calc(var(--navbar-height, 44px) + 8px);

  width: 100%;
  min-height: 100svh;
  background-color: var(--section-bg-gray, #f5f5f7);
  color: #000;
  padding-top: 12px;
  padding-bottom: 60px;
}

/* Top Navigation Bar */
.back-button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: transparent;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 0.875rem;
  font-weight: 600;
  color: #334155;
  cursor: pointer;
  transition: all 0.2s ease;
  margin-bottom: 20px;
}

.back-button:hover {
  background: #0F4C81;
  color: #ffffff;
  border-color: #0F4C81;
}

.icon-back {
  width: 16px;
  height: 16px;
}

/* Main Layout */
.main-body {
  max-width: 1100px;
  margin: 0 auto;
  padding: 32px var(--page-pad-x, 16px) 64px;
  display: flex;
  flex-direction: column;
  gap: 96px;
}

.category-badges {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 12px;
}

.badge {
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.category-badge {
  background: #e0f2fe;
  color: #0369a1;
}

.tag-badge {
  background: #fef3c7;
  color: #b45309;
}

.status-badge {
  background: #dcfce7;
  color: #15803d;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: #22c55e;
}

.project-title {
  font-size: 2.8rem;
  font-weight: 600;
  color: #0f172a;
  line-height: 1.15;
  letter-spacing: -0.02em;
  margin-bottom: 12px;
}

.project-subtitle {
  font-size: 1.25rem;
  color: var(--text-desc, #475569);
  line-height: 1.5;
  max-width: 860px;
  margin-bottom: 24px;
}

.hero-actions {
  display: flex;
  gap: 16px;
  margin-bottom: 8px;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 22px;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.25s ease;
  border: none;
}

.btn-primary {
  background: #0F4C81;
  color: #ffffff;
}

.btn-primary:hover {
  background: #0c3b64;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(15, 76, 129, 0.25);
}

.btn-secondary {
  background: #ffffff;
  color: #0F4C81;
  border: 1px solid #cbd5e1;
}

.btn-secondary:hover {
  background: #f1f5f9;
  border-color: #0F4C81;
}

.btn-icon {
  width: 16px;
  height: 16px;
}



/* Hero Media Box */
.hero-media-box {
  position: relative;
  width: 100%;
  height: 420px;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(15, 76, 129, 0.12);
}

.hero-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-overlay-badge {
  position: absolute;
  bottom: 20px;
  left: 20px;
  background: rgba(15, 23, 42, 0.35);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #ffffff;
  padding: 12px 20px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
}

.overlay-title {
  font-weight: 700;
  font-size: 0.95rem;
}

.overlay-sub {
  font-size: 0.8rem;
  color: #cbd5e1;
}

/* Section Common Styles */
.section-block {
  display: flex;
  flex-direction: column;
  gap: 8px;
  scroll-margin-top: var(--scroll-margin-top, 70px);
}

.section-heading {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.section-heading.text-center {
  text-align: center;
  align-items: center;
}

.section-kicker {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary-color, #475569);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.section-title {
  font-size: 40px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px;
}

.section-subtitle-text {
  font-size: 1.05rem;
  color: var(--text-desc, #475569);
  max-width: 750px;
  line-height: 1.6;
}

/* Overview Text */
.overview-text {
  font-size: 1.05rem;
  line-height: 1.75;
  color: var(--text-desc, #475569);
}

/* Problem vs Solution */
.grid-two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding-top: 12px;
}

.ps-card {
  background: #ffffff;
  padding: 28px;
  border-radius: 15px;
  border: none;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.card-header {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.icon-circle {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon-problem {
  background: #f1f5f9;
  color: #000000;
}

.icon-solution {
  background: #f1f5f9;
  color: #000000;
}

.svg-ic {
  width: 32px;
  height: 32px;
}

.ps-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #0f172a;
}

.ps-desc {
  font-size: 1.05rem;
  color: var(--text-desc, #475569);
  line-height: 1.65;
}

.ps-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ps-list li {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 1.05rem;
  line-height: 1.6;
  color: var(--text-desc, #475569);
}

.bullet-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: calc((1.6em - 8px) / 2);
  flex-shrink: 0;
  background-color: #000000;
}

.ps-text {
  flex: 1;
  line-height: 1.6;
}

.bullet-dot.red {
  background-color: #000000;
}

.bullet-dot.green {
  background-color: #000000;
}

/* Features Section Header & Row Scroll */
.features-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 24px;
}

/* Scroll Control Buttons (Placed below cards, right-aligned) */
.scroll-controls-container {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}

.scroll-controls {
  display: flex;
  gap: 12px;
  align-items: center;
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

.features-scroll-wrapper {
  position: relative;
  width: 100%;
}

.features-scroll-container {
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  width: calc(100% + 80px);
  margin: -24px -40px -16px -40px;
  padding: 24px 40px 36px 40px;
  scroll-padding: 0 40px;
  box-sizing: border-box;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.features-scroll-container::-webkit-scrollbar {
  display: none;
}

.features-scroll-container :deep(.apple-card) {
  flex: 0 0 280px;
  width: 280px;
  max-width: 100%;
  scroll-snap-align: start;
  scroll-snap-stop: always;
}

@media (max-width: 1024px) {
  .features-scroll-container {
    width: calc(100% + var(--page-pad-x, 16px) * 2);
    margin: -24px calc(var(--page-pad-x, 16px) * -1) -16px calc(var(--page-pad-x, 16px) * -1);
    padding: 24px var(--page-pad-x, 16px) 36px var(--page-pad-x, 16px);
    scroll-padding: 0 var(--page-pad-x, 16px);
  }
}

@media (max-width: 600px) {
  .features-header-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
}


.fw-bold {
  font-weight: 700;
}

.text-accent {
  color: #0F4C81;
}

/* Workflow Grid - Apple 2x2 Minimalist Style */
.workflow-steps-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 48px 60px;
  margin-top: 24px;
}

.workflow-step-card {
  background: transparent;
  padding: 0;
  border: none;
  border-radius: 0;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
  transition: none;
}

.workflow-step-card:hover {
  transform: none;
  box-shadow: none;
}

.step-icon-container {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 44px;
}

.step-online-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.step-svg-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0f172a;
}

.step-svg-icon :deep(svg) {
  width: 38px;
  height: 38px;
  display: block;
}

.step-content {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.step-body-text {
  font-size: 1.05rem;
  line-height: 1.5;
  color: var(--text-desc, #475569);
}

.step-bold-title {
  font-weight: 600;
  color: #0f172a;
}

.step-desc-text {
  font-weight: 400;
  color: var(--text-desc, #475569);
}

.step-links-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.step-link {
  font-size: 0.95rem;
  font-weight: 500;
  color: #0066cc;
  text-decoration: none;
  transition: color 0.2s ease;
}

.step-link:hover {
  text-decoration: underline;
  color: #004499;
}

@media (max-width: 768px) {
  .workflow-steps-grid {
    grid-template-columns: 1fr;
    gap: 36px;
  }
}

/* Impact Banner */
.impact-banner {
  background: #0f172a;
  color: #ffffff;
  border-radius: 24px;
  padding: 40px;
}

.impact-container {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.impact-kicker {
  color: #38bdf8;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
}

.impact-title {
  font-size: 2rem;
  font-weight: 800;
}

.impact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 24px;
}

.impact-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-left: 2px solid #38bdf8;
  padding-left: 16px;
}

.imp-num {
  font-size: 2.2rem;
  font-weight: 800;
  color: #38bdf8;
}

.imp-label {
  font-size: 0.875rem;
  color: #94a3b8;
}

/* Target Beneficiaries Showcase (Apple Accessory Card Style) */
.target-beneficiaries-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
}

/* Beneficiaries Scroll Wrapper */
.beneficiaries-scroll-wrapper {
  position: relative;
  width: 100%;
}

/* On Desktop: 4 Cards Grid */
.beneficiaries-scroll-container {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  width: 100%;
  overflow: visible;
}

/* Beneficiaries controls: hidden on desktop because all 4 cards fit cleanly */
.beneficiaries-controls {
  display: none;
}

/* Single Beneficiary Card - Strictly NO hover effects */
.beneficiary-card {
  display: flex;
  flex-direction: column;
  background: transparent;
  user-select: none;
  -webkit-user-select: none;
}

/* Apple-style Light Neutral Container */
.beneficiary-image-box {
  background: #f5f5f7;
  border-radius: 28px;
  aspect-ratio: 7 / 8;
  width: 100%;
  height: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  overflow: hidden;
}

.beneficiary-img {
  width: 100%;
  height: 100%;
  aspect-ratio: 7 / 8;
  object-fit: cover;
  object-position: center;
  border-radius: 28px;
  display: block;
  user-select: none;
  -webkit-user-drag: none;
}

/* Bottom Text Caption */
.beneficiary-caption {
  margin-top: 14px;
  font-size: 1.05rem;
  line-height: 1.48;
  color: var(--text-desc, #475569);
  text-align: left;
  margin-bottom: 0;
}

.caption-highlight {
  font-weight: 600;
  color: #111827;
  margin-right: 4px;
}

.caption-text {
  font-weight: 400;
  color: var(--text-desc, #475569);
}

/* Portfolio / Related Section */
.portfolio-header-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.portfolio-scroll-wrapper {
  position: relative;
  width: 100%;
}

.portfolio-scroll-container {
  display: flex;
  gap: 16px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  padding-top: 12px;
  padding-bottom: 14px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.portfolio-scroll-container::-webkit-scrollbar {
  display: none;
}

.portfolio-scroll-container :deep(.apple-card) {
  flex: 0 0 calc((100% - 48px) / 3.6);
  min-width: 250px;
  max-width: 340px;
  scroll-snap-align: start;
}

/* CTA Banner */
.cta-banner {
  background: linear-gradient(135deg, #1d1d1f 0%, #0f172a 100%);
  color: #ffffff;
  border-radius: 24px;
  padding: 48px 32px;
  text-align: center;
}

.cta-inner {
  max-width: 680px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
}

.cta-heading {
  font-size: 2rem;
  font-weight: 700;
  margin: 0;
}

.cta-sub {
  font-size: 1.05rem;
  color: #d1d5db;
  line-height: 1.6;
  margin: 0;
}

.btn-cta {
  background: #ffffff;
  color: #1d1d1f;
  border: none;
  border-radius: 999px;
  padding: 12px 28px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease, box-shadow 0.2s ease;
}

.btn-cta:hover {
  background: #f8fafc;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 255, 255, 0.2);
}

/* Responsive Breakpoints */
@media (max-width: 900px) {
  .main-body {
    padding: 24px var(--page-pad-x, 16px) 50px;
    gap: 128px;
  }

  .section-title {
    font-size: 1.75rem;
  }

  .features-header-row,
  .portfolio-header-row {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }

  .grid-two-col {
    grid-template-columns: 1fr;
  }

  .project-title {
    font-size: 2.2rem;
  }

  .cost-comparison-bar {
    flex-direction: column;
  }

  /* Beneficiaries mobile scrolling template matching Web Application */
  .beneficiaries-scroll-container {
    display: flex;
    gap: 20px;
    overflow-x: auto;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    padding: 6px 2px 14px 2px;
    scrollbar-width: none;
    -ms-overflow-style: none;
    -webkit-overflow-scrolling: touch;
  }

  .beneficiaries-scroll-container::-webkit-scrollbar {
    display: none;
  }

  .beneficiary-card {
    flex: 0 0 320px;
    width: 320px;
    max-width: 320px;
    min-width: 320px;
    scroll-snap-align: start;
    scroll-snap-stop: always;
    box-sizing: border-box;
    cursor: grab;
  }

  .beneficiary-card:active {
    cursor: grabbing;
  }

  .beneficiaries-controls {
    display: flex;
  }
}

@media (max-width: 600px) {
  .beneficiaries-scroll-container {
    gap: 16px;
  }

  .beneficiary-card {
    flex: 0 0 280px;
    width: 280px;
    max-width: 280px;
    min-width: 280px;
    margin: 0;
  }

  .beneficiary-image-box,
  .beneficiary-img {
    border-radius: 22px;
  }

  .beneficiary-caption {
    font-size: 0.98rem;
    line-height: 1.5;
  }
}
</style>
