<template>
  <div class="web-visual">
    <!-- Browser Window Chrome -->
    <div class="browser-header">
      <div class="traffic-dots">
        <span class="dot red"></span>
        <span class="dot yellow"></span>
        <span class="dot green"></span>
      </div>
      <div class="url-bar">
        <svg xmlns="http://www.w3.org/2000/svg" class="lock-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd" />
        </svg>
        <span class="url-text">app.noychhanun.dev/dashboard</span>
      </div>
      <div class="status-indicator">
        <span class="pulse-dot"></span>
        <span>Live</span>
      </div>
    </div>

    <!-- Browser Workspace Area -->
    <div class="browser-content">
      <!-- Mini Left Navigation Rail -->
      <div class="mini-sidebar">
        <div class="sidebar-icon active">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
          </svg>
        </div>
        <div class="sidebar-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <div class="sidebar-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clip-rule="evenodd" />
          </svg>
        </div>
      </div>

      <!-- Main Dashboard Grid -->
      <div class="main-panel">
        <!-- Top Metrics Row -->
        <div class="stats-row">
          <div class="stat-pill">
            <span class="stat-label">Active Users</span>
            <span class="stat-value">24.8k <span class="growth">+18%</span></span>
          </div>
          <div class="stat-pill">
            <span class="stat-label">Response Time</span>
            <span class="stat-value">18ms <span class="tag">Fast</span></span>
          </div>
          <div class="stat-pill">
            <span class="stat-label">Build Speed</span>
            <span class="stat-value">604ms <span class="tag vite">Vite</span></span>
          </div>
        </div>

        <!-- SVG Line Chart Visual -->
        <div class="chart-container">
          <svg class="line-chart" viewBox="0 0 320 80" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.5" />
                <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.0" />
              </linearGradient>
            </defs>
            <path
              d="M 0 65 Q 40 45, 80 50 T 160 30 T 240 38 T 320 15 L 320 80 L 0 80 Z"
              fill="url(#chartGradient)"
            />
            <path
              d="M 0 65 Q 40 45, 80 50 T 160 30 T 240 38 T 320 15"
              fill="none"
              stroke="#38bdf8"
              stroke-width="2.5"
              stroke-linecap="round"
            />
            <circle cx="160" cy="30" r="3.5" fill="#ffffff" stroke="#38bdf8" stroke-width="2" />
            <circle cx="320" cy="15" r="3.5" fill="#ffffff" stroke="#38bdf8" stroke-width="2" />
          </svg>
        </div>

        <!-- Tech Badges Footer -->
        <div class="floating-tech-badges">
          <span class="badge vue">Vue 3 Composition</span>
          <span class="badge ts">TypeScript</span>
          <span class="badge pinia">State Flow</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.web-visual {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 14px 18px 16px;
  box-sizing: border-box;
  color: #fff;
  user-select: none;
}

.browser-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.traffic-dots {
  display: flex;
  gap: 6px;
}

.dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
}

.dot.red { background: #ff5f56; }
.dot.yellow { background: #ffbd2e; }
.dot.green { background: #27c93f; }

.url-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 3px 12px;
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.75);
  font-family: monospace;
  flex: 1;
  max-width: 230px;
  justify-content: center;
}

.lock-icon {
  width: 11px;
  height: 11px;
  color: #38bdf8;
}

.status-indicator {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 0.68rem;
  font-weight: 600;
  color: #4ade80;
  background: rgba(74, 222, 128, 0.12);
  padding: 2px 8px;
  border-radius: 12px;
}

.pulse-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #4ade80;
  box-shadow: 0 0 6px #4ade80;
}

.browser-content {
  display: flex;
  gap: 12px;
  flex: 1;
  margin-top: 10px;
  min-height: 0;
}

.mini-sidebar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 6px;
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.sidebar-icon {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.05);
  color: rgba(255, 255, 255, 0.5);
}

.sidebar-icon svg {
  width: 14px;
  height: 14px;
}

.sidebar-icon.active {
  background: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
}

.main-panel {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;
}

.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
}

.stat-pill {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 5px 8px;
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.62rem;
  color: rgba(255, 255, 255, 0.55);
}

.stat-value {
  font-size: 0.78rem;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 1px;
}

.growth {
  font-size: 0.62rem;
  color: #4ade80;
  font-weight: 600;
}

.tag {
  font-size: 0.58rem;
  padding: 1px 4px;
  border-radius: 4px;
  background: rgba(56, 189, 248, 0.2);
  color: #38bdf8;
}

.tag.vite {
  background: rgba(250, 204, 21, 0.2);
  color: #facc15;
}

.chart-container {
  height: 52px;
  width: 100%;
  margin-top: 6px;
  background: rgba(0, 0, 0, 0.15);
  border-radius: 6px;
  overflow: hidden;
}

.line-chart {
  width: 100%;
  height: 100%;
}

.floating-tech-badges {
  display: flex;
  gap: 6px;
  margin-top: 8px;
}

.badge {
  font-size: 0.65rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.85);
}

.badge.vue {
  background: rgba(66, 184, 131, 0.15);
  border-color: rgba(66, 184, 131, 0.3);
  color: #42b883;
}

.badge.ts {
  background: rgba(49, 120, 198, 0.2);
  border-color: rgba(49, 120, 198, 0.35);
  color: #60a5fa;
}

.badge.pinia {
  background: rgba(251, 191, 36, 0.15);
  border-color: rgba(251, 191, 36, 0.3);
  color: #fbbf24;
}
</style>

