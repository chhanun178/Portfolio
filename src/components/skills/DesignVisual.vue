<template>
  <div class="design-visual">
    <!-- Figma Canvas Grid Background -->
    <div class="canvas-grid"></div>

    <!-- Artboard Window -->
    <div class="artboard-frame">
      <div class="artboard-label">
        <span class="label-badge">Frame 1</span>
        <span class="label-dims">380 × 220 px</span>
      </div>

      <!-- Selected Component with Transform Handles -->
      <div class="selected-component">
        <span class="handle tl"></span>
        <span class="handle tr"></span>
        <span class="handle bl"></span>
        <span class="handle br"></span>
        
        <div class="component-inner">
          <div class="component-header">
            <span class="pill-badge">Primary Action</span>
            <span class="variant-tag">Variant: Active</span>
          </div>
          <div class="component-btn-preview">
            <span>Explore Portfolio</span>
            <svg xmlns="http://www.w3.org/2000/svg" class="arrow-svg" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
            </svg>
          </div>
        </div>
      </div>

      <!-- Color Swatches Bar -->
      <div class="swatches-strip">
        <span class="swatch-item purple" title="#8B5CF6"></span>
        <span class="swatch-item blue" title="#3B82F6"></span>
        <span class="swatch-item rose" title="#EC4899"></span>
        <span class="swatch-item amber" title="#F59E0B"></span>
        <span class="swatch-label">Tokens v2.4</span>
      </div>

      <!-- Design Inspector HUD Pill -->
      <div class="inspector-hud">
        <span class="hud-item">Auto Layout</span>
        <span class="hud-sep">•</span>
        <span class="hud-item">Padding: 16px</span>
        <span class="hud-sep">•</span>
        <span class="hud-item">Radius: 14px</span>
      </div>
    </div>

    <!-- Floating Figma Designer Cursor -->
    <div class="figma-cursor">
      <svg class="cursor-pointer" viewBox="0 0 16 16" fill="currentColor">
        <path d="M0 0l4.5 14 3.5-5 5.5-1.5L0 0z" />
      </svg>
      <span class="cursor-name">Noy (Design)</span>
    </div>
  </div>
</template>

<style scoped>
.design-visual {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  box-sizing: border-box;
  overflow: hidden;
  user-select: none;
}

.canvas-grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.15) 1px, transparent 1px);
  background-size: 16px 16px;
  pointer-events: none;
}

.artboard-frame {
  width: 90%;
  height: 85%;
  background: rgba(30, 27, 75, 0.7);
  backdrop-filter: blur(8px);
  border: 1px solid rgba(168, 85, 247, 0.3);
  border-radius: 14px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 12px 16px;
  box-sizing: border-box;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}

.artboard-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label-badge {
  font-size: 0.65rem;
  font-weight: 700;
  color: #c084fc;
}

.label-dims {
  font-size: 0.62rem;
  color: rgba(255, 255, 255, 0.45);
  font-family: monospace;
}

.selected-component {
  position: relative;
  border: 1.5px solid #a855f7;
  border-radius: 10px;
  padding: 8px 12px;
  background: rgba(168, 85, 247, 0.08);
  margin: 6px 0;
}

.handle {
  position: absolute;
  width: 6px;
  height: 6px;
  background: #ffffff;
  border: 1.5px solid #a855f7;
  border-radius: 1px;
}

.handle.tl { top: -4px; left: -4px; }
.handle.tr { top: -4px; right: -4px; }
.handle.bl { bottom: -4px; left: -4px; }
.handle.br { bottom: -4px; right: -4px; }

.component-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.pill-badge {
  font-size: 0.58rem;
  font-weight: 700;
  color: #f3e8ff;
  background: rgba(168, 85, 247, 0.3);
  padding: 1px 6px;
  border-radius: 4px;
}

.variant-tag {
  font-size: 0.56rem;
  color: #94a3b8;
}

.component-btn-preview {
  background: linear-gradient(135deg, #a855f7, #6366f1);
  color: #fff;
  font-size: 0.72rem;
  font-weight: 600;
  padding: 6px 14px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  box-shadow: 0 4px 14px rgba(168, 85, 247, 0.35);
}

.arrow-svg {
  width: 12px;
  height: 12px;
}

.swatches-strip {
  display: flex;
  align-items: center;
  gap: 6px;
}

.swatch-item {
  width: 14px;
  height: 14px;
  border-radius: 4px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.swatch-item.purple { background: #8b5cf6; }
.swatch-item.blue { background: #3b82f6; }
.swatch-item.rose { background: #ec4899; }
.swatch-item.amber { background: #f59e0b; }

.swatch-label {
  font-size: 0.58rem;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 4px;
}

.inspector-hud {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.58rem;
  color: #cbd5e1;
  background: rgba(0, 0, 0, 0.35);
  padding: 3px 8px;
  border-radius: 6px;
  width: fit-content;
}

.hud-sep {
  opacity: 0.4;
}

/* Floating Figma Cursor */
.figma-cursor {
  position: absolute;
  bottom: 22px;
  right: 28px;
  display: flex;
  align-items: center;
  gap: 4px;
  z-index: 10;
  pointer-events: none;
}

.cursor-pointer {
  width: 16px;
  height: 16px;
  color: #a855f7;
  filter: drop-shadow(0 2px 4px rgba(0,0,0,0.4));
}

.cursor-name {
  background: #a855f7;
  color: #fff;
  font-size: 0.6rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 4px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3);
}
</style>

