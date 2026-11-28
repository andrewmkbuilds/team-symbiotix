/* ==========================================================================
   Event Log & Alert Centre (#/alerts)
   - Active alerts summary (INFO / WARNING / CRITICAL)
   - Full timestamped, filterable Event Log (category chips, severity filter,
     keyword search, CSV export, clear log)
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let mounted = false;
  let filterCat = 'ALL';
  let filterSev = 'ALL';
  let query = '';

  function init() {
    const rootEl = U.$('#alerts-root');
    if (!rootEl) return;
    const cats = ['ALL', ...SX.eventLog.CATEGORIES];

    rootEl.innerHTML = `
      <div class="section-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="badge badge-simulated">SIMULATED TELEMETRY</span>
          </div>
          <h2>Event Log &amp; Alert Centre</h2>
          <p>Live chronological audit of simulated flood warnings, escape pathway activations, vegetation protection transitions, equipment stress alerts, and operator actions.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm btn-teal" id="alerts-export-csv" type="button">Export CSV</button>
          <button class="btn btn-sm" id="alerts-clear-log" type="button">Clear Log</button>
        </div>
      </div>

      <!-- Active Alerts Summary -->
      <div class="panel" style="margin-bottom:14px">
        <div class="panel-head">
          <div class="panel-title">Active System Alerts <span class="badge badge-simulated" id="alerts-active-count">0 ACTIVE</span></div>
          <div style="display:flex;gap:8px;align-items:center">
            <span class="badge badge-info" id="alerts-cnt-info">INFO: 0</span>
            <span class="badge badge-warn" id="alerts-cnt-warn">WARN: 0</span>
            <span class="badge badge-crit" id="alerts-cnt-crit">CRIT: 0</span>
          </div>
        </div>
        <div class="panel-body">
          <div id="alerts-active-list" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px"></div>
        </div>
      </div>

      <!-- Filterable Event Log -->
      <div class="panel">
        <div class="panel-head">
          <div class="panel-title">System Event Log <span class="mono muted" style="font-size:11px" id="alerts-shown-count">(0 events)</span></div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <input type="search" id="alerts-search" class="text-input" placeholder="Search events..." aria-label="Search event log" />
            <div class="seg-group" id="alerts-sev-filter">
              <button class="seg-btn active" data-sev="ALL" type="button">ALL</button>
              <button class="seg-btn" data-sev="INFO" type="button">INFO</button>
              <button class="seg-btn" data-sev="WARNING" type="button">WARN</button>
              <button class="seg-btn" data-sev="CRITICAL" type="button">CRIT</button>
            </div>
          </div>
        </div>
        <div class="panel-body">
          <div class="filter-bar" id="alerts-cat-filter">
            ${cats.map(c => `<button class="chip-toggle ${c === 'ALL' ? 'on' : ''}" data-cat="${c}" type="button">${c}</button>`).join('')}
          </div>
          <div class="log-list tall" id="alerts-full-log"></div>
        </div>
      </div>
    `;

    U.$('#alerts-cat-filter').addEventListener('click', e => {
      const b = e.target.closest('[data-cat]');
      if (!b) return;
      filterCat = b.getAttribute('data-cat');
      U.$$('#alerts-cat-filter [data-cat]').forEach(x => x.classList.toggle('on', x.getAttribute('data-cat') === filterCat));
      renderLog();
    });

    U.$('#alerts-sev-filter').addEventListener('click', e => {
      const b = e.target.closest('[data-sev]');
      if (!b) return;
      filterSev = b.getAttribute('data-sev');
      U.$$('#alerts-sev-filter [data-sev]').forEach(x => x.classList.toggle('active', x.getAttribute('data-sev') === filterSev));
      renderLog();
    });

    U.$('#alerts-search').addEventListener('input', e => {
      query = (e.target.value || '').trim().toLowerCase();
      renderLog();
    });

    U.$('#alerts-export-csv').addEventListener('click', () => {
      const csv = SX.eventLog.toCSV();
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'symbiotix-simulated-events.csv';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    U.$('#alerts-clear-log').addEventListener('click', () => {
      SX.eventLog.clear();
      SX.eventLog.add('OPERATOR', 'INFO', 'Event log cleared', 'Operator cleared previous simulated log entries.');
    });

    SX.store.on('log', () => renderLog());
    mounted = true;
  }

  function render(state) {
    if (!mounted || !state) return;
    const active = state.alerts || [];
    const ab = U.$('#alerts-active-count');
    U.setText(ab, active.length + ' ACTIVE');
    ab.className = 'badge ' + (active.some(a => a.severity === 'CRITICAL') ? 'badge-crit' : active.length ? 'badge-warn' : 'badge-ok');

    const activeEl = U.$('#alerts-active-list');
    if (activeEl) {
      if (!active.length) {
        activeEl.innerHTML = '<div class="callout callout-info" style="grid-column:1/-1"><strong>All Clear (Simulated):</strong> No active flood, rainfall, soil waterlogging, or equipment alerts under current simulated conditions.</div>';
      } else {
        activeEl.innerHTML = active.map(a => `
          <div class="callout ${a.severity === 'CRITICAL' ? 'callout-crit' : 'callout-warn'}" style="padding:10px 12px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
              <strong style="font-size:12.5px">${U.escape(a.title)}</strong>
              <span class="badge ${a.severity === 'CRITICAL' ? 'badge-crit' : 'badge-warn'}">${a.severity}</span>
            </div>
            <div style="font-size:12px">${U.escape(a.detail)}</div>
          </div>
        `).join('');
      }
    }
    renderLog();
  }

  function renderLog() {
    if (!mounted) return;
    const c = SX.eventLog.counts();
    U.setText(U.$('#alerts-cnt-info'), 'INFO: ' + c.INFO);
    U.setText(U.$('#alerts-cnt-warn'), 'WARN: ' + c.WARNING);
    U.setText(U.$('#alerts-cnt-crit'), 'CRIT: ' + c.CRITICAL);

    const list = SX.eventLog.entries.filter(e => {
      if (filterCat !== 'ALL' && e.category !== filterCat) return false;
      if (filterSev !== 'ALL' && e.severity !== filterSev) return false;
      if (query && !(e.title.toLowerCase().includes(query) || e.description.toLowerCase().includes(query) || e.category.toLowerCase().includes(query))) return false;
      return true;
    });

    U.setText(U.$('#alerts-shown-count'), `(${list.length} of ${SX.eventLog.entries.length} events)`);
    const feed = U.$('#alerts-full-log');
    if (!feed) return;
    if (!list.length) {
      feed.innerHTML = '<div class="muted" style="padding:14px">No events match the active filters.</div>';
      return;
    }
    feed.innerHTML = list.map(e => `
      <div class="log-item sev-${e.severity}">
        <div class="log-time">${U.fmtClock(e.simTime, true)}</div>
        <div style="display:flex;flex-direction:column;gap:3px">
          <span class="badge ${e.severity === 'CRITICAL' ? 'badge-crit' : e.severity === 'WARNING' ? 'badge-warn' : 'badge-info'}">${e.severity}</span>
          <span class="mono muted" style="font-size:9.5px">${e.category}</span>
        </div>
        <div>
          <div class="log-title">${U.escape(e.title)} <span class="badge badge-simulated" style="font-size:9px;padding:1px 5px;margin-left:4px">${e.source}</span></div>
          <div class="log-desc">${U.escape(e.description)}</div>
        </div>
      </div>
    `).join('');
  }

  SX.alertsView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
