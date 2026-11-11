<template>
  <div class="db-visual">
    <!-- Top Query Performance Pill -->
    <div class="db-hud">
      <div class="hud-status">
        <span class="status-dot"></span>
        <span class="status-txt">Engine Active</span>
      </div>
      <div class="hud-metric">
        <span>Query Plan: <strong>0.42ms</strong></span>
        <span class="index-tag">B-Tree</span>
      </div>
    </div>

    <!-- Schema Tables Visual -->
    <div class="tables-stage">
      <!-- Table 1: Users -->
      <div class="schema-table">
        <div class="table-header">
          <svg xmlns="http://www.w3.org/2000/svg" class="tbl-icon" viewBox="0 0 20 20" fill="currentColor">
            <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
            <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clip-rule="evenodd" />
          </svg>
          <span class="tbl-name">users</span>
        </div>
        <div class="table-body">
          <div class="column-row pk">
            <span class="col-key">PK</span>
            <span class="col-name">id</span>
            <span class="col-type">uuid</span>
          </div>
          <div class="column-row">
            <span class="col-name">email</span>
            <span class="col-type">varchar</span>
          </div>
          <div class="column-row">
            <span class="col-name">role</span>
            <span class="col-type">enum</span>
          </div>
        </div>
      </div>

      <!-- Connecting Relation Line -->
      <div class="relation-connector">
        <div class="relation-line"></div>
        <span class="relation-tag">1:N</span>
      </div>

      <!-- Table 2: Orders / Projects -->
      <div class="schema-table">
        <div class="table-header">
          <svg xmlns="http://www.w3.org/2000/svg" class="tbl-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd" />
          </svg>
          <span class="tbl-name">projects</span>
        </div>
        <div class="table-body">
          <div class="column-row pk">
            <span class="col-key">PK</span>
            <span class="col-name">id</span>
            <span class="col-type">int</span>
          </div>
          <div class="column-row fk">
            <span class="col-key fk">FK</span>
            <span class="col-name">user_id</span>
            <span class="col-type">uuid</span>
          </div>
          <div class="column-row">
            <span class="col-name">status</span>
            <span class="col-type">text</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Supported DB Engines Strip -->
    <div class="db-engines">
      <span class="engine-tag postgres">PostgreSQL</span>
      <span class="engine-tag mongo">MongoDB</span>
      <span class="engine-tag mysql">MySQL</span>
      <span class="engine-tag redis">ACID Safe</span>
    </div>
  </div>
</template>

<style scoped>
.db-visual {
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

.db-hud {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.12);
}

.hud-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.68rem;
  font-weight: 600;
  color: #34d399;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 6px #34d399;
}

.hud-metric {
  font-size: 0.68rem;
  color: rgba(255, 255, 255, 0.7);
  display: flex;
  align-items: center;
  gap: 6px;
}

.hud-metric strong {
  color: #fff;
}

.index-tag {
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
  font-size: 0.58rem;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 4px;
}

.tables-stage {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin: 6px 0;
}

.schema-table {
  flex: 1;
  background: rgba(6, 78, 59, 0.4);
  border: 1px solid rgba(52, 211, 153, 0.25);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.25);
}

.table-header {
  background: rgba(52, 211, 153, 0.15);
  padding: 4px 8px;
  display: flex;
  align-items: center;
  gap: 5px;
  border-bottom: 1px solid rgba(52, 211, 153, 0.2);
}

.tbl-icon {
  width: 12px;
  height: 12px;
  color: #34d399;
}

.tbl-name {
  font-size: 0.7rem;
  font-weight: 700;
  color: #ecfdf5;
  font-family: monospace;
}

.table-body {
  padding: 4px 6px;
}

.column-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2.5px 4px;
  font-size: 0.62rem;
  font-family: monospace;
  color: rgba(255, 255, 255, 0.75);
}

.column-row.pk {
  color: #fef08a;
  background: rgba(254, 240, 138, 0.08);
  border-radius: 3px;
}

.column-row.fk {
  color: #93c5fd;
  background: rgba(147, 197, 253, 0.08);
  border-radius: 3px;
}

.col-key {
  font-size: 0.52rem;
  font-weight: 800;
  background: #facc15;
  color: #000;
  padding: 0 3px;
  border-radius: 2px;
  margin-right: 4px;
}

.col-key.fk {
  background: #60a5fa;
  color: #000;
}

.col-name {
  flex: 1;
}

.col-type {
  font-size: 0.55rem;
  color: rgba(255, 255, 255, 0.45);
}

.relation-connector {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 0 2px;
}

.relation-line {
  width: 24px;
  height: 2px;
  background: linear-gradient(90deg, #34d399, #60a5fa);
  box-shadow: 0 0 6px #34d399;
}

.relation-tag {
  font-size: 0.55rem;
  font-weight: 800;
  color: #6ee7b7;
}

.db-engines {
  display: flex;
  gap: 6px;
  margin-top: 4px;
}

.engine-tag {
  font-size: 0.62rem;
  font-weight: 600;
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.engine-tag.postgres {
  color: #60a5fa;
  border-color: rgba(96, 165, 250, 0.3);
}

.engine-tag.mongo {
  color: #4ade80;
  border-color: rgba(74, 222, 128, 0.3);
}

.engine-tag.mysql {
  color: #38bdf8;
  border-color: rgba(56, 189, 248, 0.3);
}

.engine-tag.redis {
  color: #f87171;
  border-color: rgba(248, 113, 113, 0.3);
}
</style>

