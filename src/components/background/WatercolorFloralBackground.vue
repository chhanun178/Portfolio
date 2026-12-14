<template>
  <div class="watercolor-bg" aria-hidden="true">
    <!-- Scrolling Sky-Blue Watercolor Wash -->
    <svg
      class="watercolor-wash-svg"
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter id="wc-paper-wash" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.018"
            numOctaves="5"
            seed="12"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="95"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feGaussianBlur in="displaced" stdDeviation="10" result="softened" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.065"
            numOctaves="4"
            seed="4"
            result="grain"
          />
          <feColorMatrix
            in="grain"
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    0 0 0 0.28 0.78"
            result="grainAlpha"
          />
          <feComposite in="softened" in2="grainAlpha" operator="in" />
        </filter>

        <radialGradient id="wc-blue-core" cx="50%" cy="50%" r="52%">
          <stop offset="0%" stop-color="#5da8f6" stop-opacity="0.96" />
          <stop offset="52%" stop-color="#76b8fa" stop-opacity="0.85" />
          <stop offset="82%" stop-color="#a5d2fd" stop-opacity="0.56" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>

        <radialGradient id="wc-blue-accent" cx="54%" cy="46%" r="48%">
          <stop offset="0%" stop-color="#4e9df4" stop-opacity="0.78" />
          <stop offset="65%" stop-color="#8ec7fb" stop-opacity="0.48" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>

        <pattern id="wc-scroll-tile" width="100%" height="1100" patternUnits="userSpaceOnUse">
          <g filter="url(#wc-paper-wash)">
            <ellipse cx="50%" cy="550" rx="42%" ry="460" fill="url(#wc-blue-core)" />
            <ellipse cx="58%" cy="380" rx="34%" ry="320" fill="url(#wc-blue-accent)" />
            <ellipse cx="42%" cy="740" rx="35%" ry="330" fill="url(#wc-blue-accent)" />
            <circle cx="34%" cy="190" r="14%" fill="#9bcdfd" opacity="0.72" />
          </g>
        </pattern>
      </defs>

      <rect width="100%" height="100%" fill="url(#wc-scroll-tile)" />
    </svg>
  </div>
</template>

<style scoped>
.watercolor-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background-color: #ffffff;
  overflow: hidden;
}

.watercolor-wash-svg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}
</style>
