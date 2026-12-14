<template>
  <div class="api-visual">
    <!-- API Request Header Bar -->
    <div class="api-request-bar">
      <div class="method-endpoint">
        <span class="http-method post">POST</span>
        <span class="endpoint-path">/api/v1/auth/verify</span>
      </div>
      <div class="response-status">
        <span class="status-code">200 OK</span>
        <span class="latency">18ms</span>
      </div>
    </div>

    <!-- JSON Response Viewer Frame -->
    <div class="code-terminal">
      <div class="terminal-bar">
        <span class="terminal-title">Response Payload (application/json)</span>
        <span class="status-badge">Signed JWT</span>
      </div>
      <pre class="json-code"><code><span class="bracket">{</span>
  <span class="key">"status"</span>: <span class="string">"authenticated"</span>,
  <span class="key">"user"</span>: <span class="bracket">{</span>
    <span class="key">"role"</span>: <span class="string">"developer"</span>,
    <span class="key">"permissions"</span>: <span class="bracket">[</span><span class="string">"read"</span>, <span class="string">"write"</span><span class="bracket">]</span>
  <span class="bracket">}</span>,
  <span class="key">"expiresIn"</span>: <span class="number">86400</span>
<span class="bracket">}</span></code></pre>
    </div>

    <!-- Security & Architecture Features Strip -->
    <div class="api-features">
      <span class="feature-badge nest">
        <svg xmlns="http://www.w3.org/2000/svg" class="feature-icon" viewBox="0 0 20 20" fill="currentColor">
          <path fill-rule="evenodd" d="M10 1.944A11.954 11.954 0 012.166 5C2.056 5.649 2 6.319 2 7c0 5.225 3.34 9.67 8 11.317C14.66 16.67 18 12.225 18 7c0-.682-.057-1.35-.166-2.001A11.954 11.954 0 0110 1.944zM11 14a1 1 0 11-2 0 1 1 0 012 0zm0-7a1 1 0 10-2 0v3a1 1 0 102 0V7z" clip-rule="evenodd" />
        </svg>
        NestJS Architecture
      </span>
      <span class="feature-badge jwt">JWT Auth Guard</span>
      <span class="feature-badge rest">RESTful Endpoints</span>
    </div>
  </div>
</template>

<style scoped>
.api-visual {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 14px 18px;
  box-sizing: border-box;
  color: #fff;
  user-select: none;
}

.api-request-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.method-endpoint {
  display: flex;
  align-items: center;
  gap: 8px;
}

.http-method {
  font-size: 0.62rem;
  font-weight: 800;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: monospace;
}

.http-method.post {
  background: #10b981;
  color: #064e3b;
}

.endpoint-path {
  font-size: 0.72rem;
  font-family: monospace;
  font-weight: 600;
  color: #fde68a;
}

.response-status {
  display: flex;
  align-items: center;
  gap: 6px;
}

.status-code {
  font-size: 0.65rem;
  font-weight: 700;
  color: #34d399;
  background: rgba(52, 211, 153, 0.15);
  padding: 2px 6px;
  border-radius: 4px;
}

.latency {
  font-size: 0.62rem;
  color: #f59e0b;
  font-family: monospace;
}

.code-terminal {
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 8px 12px;
  margin: 6px 0;
  overflow: hidden;
}

.terminal-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 4px;
  margin-bottom: 4px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.terminal-title {
  font-size: 0.58rem;
  color: rgba(255, 255, 255, 0.5);
  font-family: monospace;
}

.status-badge {
  font-size: 0.55rem;
  color: #fbbf24;
  font-weight: 600;
}

.json-code {
  margin: 0;
  font-family: 'Fira Code', monospace, Consolas;
  font-size: 0.62rem;
  line-height: calc(1.35 * var(--line-height-scale));
  color: #e2e8f0;
}

.json-code .key { color: #38bdf8; }
.json-code .string { color: #a7f3d0; }
.json-code .number { color: #facc15; }
.json-code .bracket { color: #94a3b8; }

.api-features {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}

.feature-badge {
  font-size: 0.62rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  gap: 4px;
}

.feature-icon {
  width: 10px;
  height: 10px;
}

.feature-badge.nest {
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.3);
}

.feature-badge.jwt {
  color: #facc15;
  border-color: rgba(250, 204, 21, 0.3);
}

.feature-badge.rest {
  color: #38bdf8;
  border-color: rgba(56, 189, 248, 0.3);
}
</style>

