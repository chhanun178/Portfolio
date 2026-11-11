<template>
  <div class="mobile-visual">
    <!-- Left Floating Tech Card -->
    <div class="floating-side-card left-card">
      <div class="tech-icon-wrap flutter">
        <svg viewBox="0 0 24 24" class="tech-svg" fill="currentColor">
          <path d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.37zM6.012 15.698l6.002 6.003h7.371l-9.686-9.688-3.687 3.685zM12.014 9.697l3.687 3.687-3.687 3.686-3.686-3.686 3.686-3.687z"/>
        </svg>
      </div>
      <div class="side-info">
        <span class="side-title">Flutter 3.x</span>
        <span class="side-sub">60 FPS Native</span>
      </div>
    </div>

    <!-- Centered Smartphone Mockup -->
    <div class="phone-frame">
      <div class="dynamic-island"></div>
      <div class="phone-screen">
        <!-- Phone Status Bar -->
        <div class="phone-status-bar">
          <span class="phone-time">9:41</span>
          <div class="phone-icons">
            <span class="cellular">●●●</span>
            <span class="battery-icon"></span>
          </div>
        </div>

        <!-- Phone App Content -->
        <div class="phone-app-header">
          <div class="app-title-wrap">
            <span class="app-category">DISCOVER</span>
            <span class="app-main-title">Handcrafted Gifts</span>
          </div>
          <div class="app-avatar"></div>
        </div>

        <!-- App Product Card -->
        <div class="app-card">
          <div class="card-thumb">
            <span class="thumb-badge">★ 4.9</span>
          </div>
          <div class="card-details">
            <div class="card-line long"></div>
            <div class="card-line short"></div>
            <div class="card-price-row">
              <span class="price-val">$24.00</span>
              <span class="add-btn">+</span>
            </div>
          </div>
        </div>

        <!-- Bottom Tab Dock -->
        <div class="phone-dock">
          <span class="dock-dot active"></span>
          <span class="dock-dot"></span>
          <span class="dock-dot"></span>
          <span class="dock-dot"></span>
        </div>
      </div>
    </div>

    <!-- Right Floating Tech Card -->
    <div class="floating-side-card right-card">
      <div class="tech-icon-wrap dart">
        <svg viewBox="0 0 24 24" class="tech-svg" fill="currentColor">
          <path d="M4.105 4.105l7.158-2.684L21.842 12l-7.158 10.579L4.105 4.105zm5.368 5.368l2.684 8.053 5.369-5.369-8.053-2.684z"/>
        </svg>
      </div>
      <div class="side-info">
        <span class="side-title">Dart Async</span>
        <span class="side-sub">Reactive Streams</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mobile-visual {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 10px;
  box-sizing: border-box;
  overflow: hidden;
  user-select: none;
}

/* Smartphone Mockup */
.phone-frame {
  width: 168px;
  height: 200px;
  background: #0f172a;
  border-radius: 26px;
  border: 3px solid rgba(255, 255, 255, 0.18);
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.45);
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  z-index: 2;
  overflow: hidden;
}

.dynamic-island {
  position: absolute;
  top: 6px;
  width: 48px;
  height: 10px;
  background: #000;
  border-radius: 12px;
  z-index: 5;
}

.phone-screen {
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, #1e293b 0%, #0f172a 100%);
  display: flex;
  flex-direction: column;
  padding: 8px 10px;
  box-sizing: border-box;
}

.phone-status-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.58rem;
  font-weight: 700;
  color: #fff;
  margin-top: 10px;
}

.phone-icons {
  display: flex;
  align-items: center;
  gap: 4px;
}

.battery-icon {
  width: 12px;
  height: 6px;
  border: 1px solid #fff;
  border-radius: 2px;
  position: relative;
}

.battery-icon::after {
  content: '';
  position: absolute;
  right: -2px;
  top: 1px;
  width: 1.5px;
  height: 3px;
  background: #fff;
  border-radius: 1px;
}

.phone-app-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 10px;
}

.app-category {
  font-size: 0.5rem;
  letter-spacing: 0.5px;
  color: #38bdf8;
  font-weight: 700;
}

.app-main-title {
  display: block;
  font-size: 0.72rem;
  font-weight: 700;
  color: #fff;
}

.app-avatar {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: linear-gradient(135deg, #38bdf8, #818cf8);
}

.app-card {
  margin-top: 8px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 6px;
  display: flex;
  gap: 8px;
  align-items: center;
}

.card-thumb {
  width: 42px;
  height: 42px;
  border-radius: 7px;
  background: linear-gradient(135deg, #0284c7, #38bdf8);
  display: flex;
  align-items: flex-start;
  padding: 2px;
}

.thumb-badge {
  font-size: 0.48rem;
  font-weight: 700;
  background: rgba(0, 0, 0, 0.4);
  color: #facc15;
  padding: 1px 3px;
  border-radius: 4px;
}

.card-details {
  flex: 1;
}

.card-line {
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  margin-bottom: 4px;
}

.card-line.long { width: 85%; }
.card-line.short { width: 55%; }

.card-price-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 2px;
}

.price-val {
  font-size: 0.65rem;
  font-weight: 700;
  color: #38bdf8;
}

.add-btn {
  width: 13px;
  height: 13px;
  border-radius: 4px;
  background: #38bdf8;
  color: #0f172a;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.65rem;
  font-weight: 800;
}

.phone-dock {
  margin-top: auto;
  display: flex;
  justify-content: space-around;
  padding: 4px 0 2px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.dock-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.25);
}

.dock-dot.active {
  background: #38bdf8;
  box-shadow: 0 0 6px #38bdf8;
}

/* Side Floating Cards */
.floating-side-card {
  position: absolute;
  background: rgba(15, 23, 42, 0.85);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  z-index: 3;
}

.left-card {
  left: 18px;
  top: 36px;
}

.right-card {
  right: 18px;
  bottom: 34px;
}

.tech-icon-wrap {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.tech-icon-wrap.flutter {
  background: rgba(2, 132, 199, 0.2);
  color: #38bdf8;
}

.tech-icon-wrap.dart {
  background: rgba(3, 105, 161, 0.25);
  color: #0284c7;
}

.tech-svg {
  width: 16px;
  height: 16px;
}

.side-info {
  display: flex;
  flex-direction: column;
}

.side-title {
  font-size: 0.72rem;
  font-weight: 700;
  color: #fff;
}

.side-sub {
  font-size: 0.6rem;
  color: #94a3b8;
}
</style>

