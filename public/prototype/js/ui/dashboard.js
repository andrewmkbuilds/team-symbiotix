/* ==========================================================================
   Main Live Console Controller (#/live)
   - Persistent System Status Strip (all 8 indicators)
   - Global Emergency Alert Banner
   - 5 Environmental Sensor Cards
   - Dedicated Interactive Flood Simulation Control Panel
   - Wildlife Movement Summary & Active Corridor Chips
   - Compact Live Event Log & Mini Pipeline
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let dragging = {};

  function init() {
    bindControls();
    SX.store.on('log', () => renderLiveLog());
  }

  function bindControls() {
    // Transport buttons
    U.$('#btn-start').addEventListener('click', () => SX.engine.start());
    U.$('#btn-pause').addEventListener('click', () => SX.engine.pause());
    U.$('#btn-reset').addEventListener('click', () => SX.engine.reset(false));

    // Scenario preset buttons
    U.$$('[data-scenario]').forEach(btn => {
      btn.addEventListener('click', () => SX.engine.applyScenario(btn.getAttribute('data-scenario')));
    });

    // Interactive sliders
    const sliderMap = [
      ['#sl-water', 'waterLevel', v => Number(v).toFixed(2) + ' m', '#out-water'],
      ['#sl-rise', 'riseRate', v => U.fmtSigned(Number(v), 1) + ' cm/min', '#out-rise'],
      ['#sl-rain', 'rainfall', v => Math.round(Number(v)) + ' mm/h', '#out-rain'],
      ['#sl-soil', 'soilMoisture', v => Math.round(Number(v)) + '%', '#out-soil'],
      ['#sl-batt', 'battery', v => Math.round(Number(v)) + '%', '#out-batt']
    ];
    sliderMap.forEach(([sel, key, fmt, outSel]) => {
      const el = U.$(sel), out = U.$(outSel);
      if (!el) return;
      el.addEventListener('pointerdown', () => { dragging[key] = true; });
      window.addEventListener('pointerup', () => { dragging[key] = false; });
      el.addEventListener('input', () => {
        if (out) out.textContent = fmt(el.value);
        SX.engine.setInput(key, el.value);
      });
    });

    // Configurable Danger Threshold slider
    const slThresh = U.$('#sl-thresh');
    if (slThresh) {
      slThresh.addEventListener('input', () => {
        U.setText(U.$('#out-thresh'), Number(slThresh.value).toFixed(2) + ' m');
        SX.engine.setConfig('dangerThreshold', slThresh.value);
      });
    }

    // Speed buttons
    U.$('#speed-group').addEventListener('click', e => {
      const b = e.target.closest('[data-speed]');
      if (!b) return;
      SX.engine.setSpeed(b.getAttribute('data-speed'));
    });

    // Lighting recovery mode
    U.$('#recovery-group').addEventListener('click', e => {
      const b = e.target.closest('[data-recovery]');
      if (!b) return;
      SX.engine.setConfig('recoveryMode', b.getAttribute('data-recovery'));
    });

    // Manual lighting override
    U.$('#override-group').addEventListener('click', e => {
      const b = e.target.closest('[data-override]');
      if (!b) return;
      SX.engine.setLightOverride(b.getAttribute('data-override'));
    });

    // Quick nav buttons
    U.$('#btn-open-full-log').addEventListener('click', () => SX.router.go('alerts'));
    U.$('#btn-open-arch').addEventListener('click', () => SX.router.go('architecture'));
    U.$('#banner-open-alerts').addEventListener('click', () => SX.router.go('alerts'));
  }

  function trendLabel(t) {
    if (t === 'rising') return { text: '↗ rising', cls: 'trend-pill trend-rising' };
    if (t === 'falling') return { text: '↘ falling', cls: 'trend-pill trend-falling' };
    return { text: '→ steady', cls: 'trend-pill' };
  }

  function render(state) {
    if (!state || !state.readings) return;
    renderStatusStrip(state);
    renderAlertBanner(state);
    renderSensorCards(state);
    renderControlPanel(state);
    renderWildlifeSummary(state);
    renderMiniPipeline(state);
    renderLiveLog();
  }

  function renderStatusStrip(st) {
    const r = st.readings;
    U.setText(U.$('#st-flood'), st.flood.receding ? st.flood.status + ' ↓' : st.flood.status);
    setCellState('#st-cell-flood', st.flood.level === 3 ? 'state-crit' : st.flood.level >= 1 ? 'state-warn' : '');

    U.setText(U.$('#st-sensor'), r.waterLevel.toFixed(2) + ' m (' + U.fmtSigned(r.riseRate, 1) + ')');
    setCellState('#st-cell-sensor', st.flood.level === 3 ? 'state-crit' : st.flood.level === 2 ? 'state-warn' : '');

    U.setText(U.$('#st-lights'), st.lights.mode + (st.lights.on ? ' · ' + st.lights.intensity + '%' : ''));
    setCellState('#st-cell-lights', st.lights.mode.includes('OFFLINE') ? 'state-crit' : st.lights.on ? 'state-active' : '');

    U.setText(U.$('#st-veg'), st.vegetation.moduleStatus);
    setCellState('#st-cell-veg', st.vegetation.moduleStatus === 'HIGH LOAD' ? 'state-warn' : st.vegetation.moduleStatus === 'ENGAGED' ? 'state-active' : '');

    U.setText(U.$('#st-rest'), st.restoration.phase);
    setCellState('#st-cell-rest', st.restoration.available ? 'state-active' : '');

    U.setText(U.$('#st-reading'), U.fmtClock(st.sim.simTime, true));

    const ac = st.alerts.length;
    const hasCrit = st.alerts.some(a => a.severity === 'CRITICAL');
    U.setText(U.$('#st-alerts'), ac + ' ACTIVE');
    setCellState('#st-cell-alerts', hasCrit ? 'state-crit' : ac > 0 ? 'state-warn' : '');

    const navBadge = U.$('#nav-alert-count');
    if (navBadge) {
      U.setText(navBadge, ac);
      navBadge.classList.toggle('show', ac > 0);
    }
  }

  function setCellState(sel, cls) {
    const el = U.$(sel);
    if (!el) return;
    el.classList.remove('state-warn', 'state-crit', 'state-active');
    if (cls) el.classList.add(cls);
  }

  function renderAlertBanner(st) {
    const banner = U.$('#global-alert-banner');
    if (!banner) return;
    if (st.flood.level >= 2) {
      const crit = st.flood.level === 3;
      banner.classList.add('show');
      banner.classList.toggle('crit', crit);
      const sev = U.$('#banner-sev');
      sev.className = 'badge ' + (crit ? 'badge-crit' : 'badge-warn');
      U.setText(sev, crit ? 'CRITICAL FLOOD' : 'FLOOD WARNING');
      U.setText(U.$('#banner-title'), crit
        ? 'Critical flood stage (' + st.readings.waterLevel.toFixed(2) + ' m) — high-ground spurs active'
        : 'Danger threshold exceeded (' + st.readings.waterLevel.toFixed(2) + ' m) — escape pathways illuminated');
      U.setText(U.$('#banner-detail'), crit
        ? st.equipment.stressCount + ' sensor station(s) under flood stress · ' + Math.round(st.flood.inundated * 100) + '% floodplain submerged'
        : 'Low-intensity amber lights active (' + st.lights.intensity + '%) · Vegetation protection: ' + st.vegetation.moduleStatus);
    } else {
      banner.classList.remove('show', 'crit');
    }
  }

  function renderSensorCards(st) {
    const r = st.readings;
    // Water
    U.setText(U.$('#val-water'), r.waterLevel.toFixed(2));
    const tw = trendLabel(st.trend.water);
    U.setText(U.$('#trend-water'), tw.text); U.$('#trend-water').className = tw.cls;
    U.setText(U.$('#meta-rise'), U.fmtSigned(r.riseRate, 1) + ' cm/m');
    U.setText(U.$('#meta-thresh'), st.config.dangerThreshold.toFixed(2) + ' m');
    const wPct = U.clamp(((r.waterLevel - 0.6) / 4.0) * 100, 0, 100);
    const barW = U.$('#bar-water');
    barW.style.width = wPct.toFixed(1) + '%';
    barW.style.background = st.flood.level === 3 ? '#f43f5e' : st.flood.level === 2 ? '#f59e0b' : 'linear-gradient(90deg, var(--teal), var(--leaf))';
    setCardState('#card-water', st.flood.level === 3 ? 'state-crit' : st.flood.level >= 2 ? 'state-warn' : '');

    // Rain
    U.setText(U.$('#val-rain'), Math.round(r.rainfall));
    const tr = trendLabel(st.trend.rain);
    U.setText(U.$('#trend-rain'), tr.text); U.$('#trend-rain').className = tr.cls;
    const rw = r.rainfall >= 75 ? 'EXTREME' : r.rainfall >= 35 ? 'HEAVY' : r.rainfall >= 12 ? 'MODERATE' : 'LIGHT';
    U.setText(U.$('#meta-rain-warn'), rw);
    U.setText(U.$('#meta-rain-state'), r.rainfall >= 35 ? 'RUNOFF HIGH' : 'CALM');
    U.$('#bar-rain').style.width = U.clamp((r.rainfall / 130) * 100, 0, 100).toFixed(1) + '%';
    U.$('#bar-rain').style.background = r.rainfall >= 75 ? '#f43f5e' : r.rainfall >= 35 ? '#f59e0b' : '#38bdf8';
    setCardState('#card-rain', r.rainfall >= 75 ? 'state-crit' : r.rainfall >= 35 ? 'state-warn' : '');

    // Soil
    U.setText(U.$('#val-soil'), Math.round(r.soilMoisture));
    const ts = trendLabel(st.trend.soil);
    U.setText(U.$('#trend-soil'), ts.text); U.$('#trend-soil').className = ts.cls;
    const sat = r.soilMoisture >= 85 ? 'WATERLOGGED' : r.soilMoisture >= 68 ? 'SATURATED' : r.soilMoisture >= 48 ? 'MOIST' : 'NORMAL';
    U.setText(U.$('#meta-soil-sat'), sat);
    U.setText(U.$('#meta-soil-wl'), st.vegetation.waterlogRisk >= 65 ? 'HIGH' : st.vegetation.waterlogRisk >= 35 ? 'ELEVATED' : 'LOW');
    U.$('#bar-soil').style.width = U.clamp(r.soilMoisture, 0, 100).toFixed(1) + '%';
    U.$('#bar-soil').style.background = r.soilMoisture >= 85 ? '#f43f5e' : r.soilMoisture >= 68 ? '#f59e0b' : '#4ade80';
    setCardState('#card-soil', r.soilMoisture >= 85 ? 'state-warn' : '');

    // Temp
    U.setText(U.$('#val-temp'), r.temperature.toFixed(1));
    const tt = trendLabel(st.trend.temp);
    U.setText(U.$('#trend-temp'), tt.text); U.$('#trend-temp').className = tt.cls;
    U.$('#bar-temp').style.width = U.clamp(((r.temperature - 10) / 30) * 100, 5, 100).toFixed(1) + '%';

    // System Health
    U.setText(U.$('#val-batt'), Math.round(r.battery));
    U.setText(U.$('#meta-conn'), st.equipment.online + '/' + st.equipment.total + ' online');
    U.setText(U.$('#meta-solar'), st.equipment.solarW.toFixed(1) + ' W');
    const eqBadge = U.$('#badge-eq-status');
    const eqSt = r.battery <= st.config.cutoffBattery ? 'LOW BATT' : st.equipment.stressCount > 0 ? st.equipment.stressCount + ' STRESSED' : 'NOMINAL';
    U.setText(eqBadge, eqSt);
    eqBadge.className = 'badge ' + (r.battery <= st.config.cutoffBattery ? 'badge-crit' : st.equipment.stressCount > 0 ? 'badge-warn' : 'badge-ok');
    U.$('#bar-batt').style.width = U.clamp(r.battery, 0, 100).toFixed(1) + '%';
    U.$('#bar-batt').style.background = r.battery <= st.config.cutoffBattery ? '#f43f5e' : r.battery <= st.config.ecoBattery ? '#f59e0b' : '#4ade80';
    setCardState('#card-health', r.battery <= st.config.cutoffBattery ? 'state-crit' : st.equipment.stressCount > 0 ? 'state-warn' : '');
  }

  function setCardState(sel, cls) {
    const el = U.$(sel);
    if (!el) return;
    el.classList.remove('state-warn', 'state-crit');
    if (cls) el.classList.add(cls);
  }

  function renderControlPanel(st) {
    const inp = SX.engine.getInputs();
    if (!inp) return;
    const rb = U.$('#sim-run-badge');
    U.setText(rb, st.sim.running ? 'RUNNING · ' + st.sim.speed + 'x' : 'PAUSED');
    rb.className = 'badge ' + (st.sim.running ? 'badge-ok' : 'badge-simulated');
    U.setText(U.$('#sim-clock-readout'), 'SIM ' + U.fmtClock(st.sim.simTime, false));

    U.$('#btn-start').disabled = st.sim.running;
    U.$('#btn-pause').disabled = !st.sim.running;

    // Highlight active scenario button
    U.$$('[data-scenario]').forEach(b => b.classList.toggle('btn-active', b.getAttribute('data-scenario') === st.sim.scenario));

    // Sync sliders (skip whichever slider user is currently dragging)
    if (!dragging.waterLevel) { U.$('#sl-water').value = inp.waterLevel.toFixed(2); U.setText(U.$('#out-water'), inp.waterLevel.toFixed(2) + ' m'); }
    if (!dragging.riseRate) { U.$('#sl-rise').value = inp.riseRate.toFixed(1); U.setText(U.$('#out-rise'), U.fmtSigned(inp.riseRate, 1) + ' cm/min'); }
    if (!dragging.rainfall) { U.$('#sl-rain').value = Math.round(inp.rainfall); U.setText(U.$('#out-rain'), Math.round(inp.rainfall) + ' mm/h'); }
    if (!dragging.soilMoisture) { U.$('#sl-soil').value = Math.round(inp.soilMoisture); U.setText(U.$('#out-soil'), Math.round(inp.soilMoisture) + '%'); }
    if (!dragging.battery) { U.$('#sl-batt').value = Math.round(inp.battery); U.setText(U.$('#out-batt'), Math.round(inp.battery) + '%'); }
    U.$('#sl-thresh').value = st.config.dangerThreshold.toFixed(2);
    U.setText(U.$('#out-thresh'), st.config.dangerThreshold.toFixed(2) + ' m');

    // Segmented button groups
    U.setText(U.$('#out-speed'), st.sim.speed + 'x');
    U.$$('#speed-group [data-speed]').forEach(b => b.classList.toggle('active', Number(b.getAttribute('data-speed')) === st.sim.speed));
    U.$$('#recovery-group [data-recovery]').forEach(b => b.classList.toggle('active', b.getAttribute('data-recovery') === st.config.recoveryMode));
    U.$$('#override-group [data-override]').forEach(b => b.classList.toggle('active', b.getAttribute('data-override') === st.lights.override));
  }

  function renderWildlifeSummary(st) {
    const wl = st.wildlife;
    const pct = Math.round((wl.progress || 0) * 100);
    U.$('#wl-progress-bar').style.width = pct + '%';
    U.setText(U.$('#wl-progress-pct'), pct + '%');

    let msg = 'Representative wildlife in habitats (standby)';
    if (wl.guided) {
      if (wl.arrived === wl.total) msg = `All ${wl.total} representative tokens reached elevated safe ground`;
      else msg = `${wl.moving} moving along lit routes · ${wl.arrived}/${wl.total} on elevated safe ground`;
    } else if (wl.atRisk > 0) {
      msg = `${wl.atRisk} habitat token(s) experiencing rising water (lights off)`;
    }
    U.setText(U.$('#wl-status-text'), msg);

    const pills = U.$('#wl-corridor-pills');
    if (pills) {
      pills.innerHTML = SX.terrain.habitats.map(h => {
        const rid = st.routes.selected[h.id];
        const clr = st.routes.clearance[rid];
        const lit = st.lights.on && st.routes.active;
        return `<span class="corridor-pill ${lit ? 'lit' : ''}">${h.short}: <strong>${rid || '—'}</strong> (${clr >= 0 ? '+' : ''}${clr != null ? clr.toFixed(1) : '0.0'}m)</span>`;
      }).join('');
    }
  }

  function renderMiniPipeline(st) {
    const el = U.$('#live-pipeline-mini');
    if (!el) return;
    const stages = getPipelineStages(st);
    el.innerHTML = stages.map(s => `
      <div class="pipe-node ${s.cls}">
        <div class="pipe-step">${s.num}</div>
        <div class="pipe-name">${s.short}</div>
        <div class="pipe-state">${s.state}</div>
      </div>
    `).join('');
  }

  /** Shared 8-stage pipeline status helper used by Live Console & Architecture view. */
  function getPipelineStages(st) {
    const r = st.readings || { waterLevel: 1.2 };
    return [
      { num: '01', short: 'WATER SENSORS', full: 'WATER-LEVEL SENSORS', cls: st.equipment.stressCount > 0 ? 'st-warn' : 'st-active', state: r.waterLevel.toFixed(2) + ' m · SIM' },
      { num: '02', short: 'ENV MONITOR', full: 'ENVIRONMENTAL MONITORING', cls: 'st-active', state: st.sim.running ? 'STREAMING' : 'PAUSED' },
      { num: '03', short: 'RISK DETECT', full: 'FLOOD-RISK DETECTION', cls: st.flood.level === 3 ? 'st-crit' : st.flood.level >= 1 ? 'st-warn' : '', state: st.flood.status },
      { num: '04', short: 'ROUTE SELECT', full: 'SAFE ROUTE SELECTION', cls: st.routes.active ? 'st-active' : '', state: st.routes.active ? '4 CORRIDORS' : 'STANDBY' },
      { num: '05', short: 'PATH LIGHTS', full: 'PATHWAY LIGHT ACTIVATION', cls: st.lights.mode.includes('OFFLINE') ? 'st-crit' : st.lights.on ? 'st-warn' : '', state: st.lights.mode },
      { num: '06', short: 'WILDLIFE VIS', full: 'WILDLIFE ESCAPE VISUALISATION', cls: st.wildlife.guided ? 'st-active' : '', state: st.wildlife.guided ? Math.round(st.wildlife.progress * 100) + '% MOVED' : 'IN HABITAT' },
      { num: '07', short: 'VEG PROTECT', full: 'VEGETATION PROTECTION', cls: st.vegetation.moduleStatus === 'HIGH LOAD' ? 'st-warn' : st.vegetation.moduleStatus === 'ENGAGED' ? 'st-active' : '', state: st.vegetation.moduleStatus },
      { num: '08', short: 'RESTORATION', full: 'POST-FLOOD RESTORATION', cls: st.restoration.available ? 'st-ready' : '', state: st.restoration.phase }
    ];
  }

  function renderLiveLog() {
    const feed = U.$('#live-log-feed');
    if (!feed) return;
    const entries = SX.eventLog.entries.slice(0, 14);
    feed.innerHTML = entries.map(e => `
      <div class="log-item sev-${e.severity}">
        <div class="log-time">${U.fmtClock(e.simTime, true)}</div>
        <div><span class="badge ${e.severity === 'CRITICAL' ? 'badge-crit' : e.severity === 'WARNING' ? 'badge-warn' : 'badge-info'}">${e.category}</span></div>
        <div>
          <div class="log-title">${U.escape(e.title)}</div>
          <div class="log-desc">${U.escape(e.description)}</div>
        </div>
      </div>
    `).join('');
  }

  SX.dashboard = { init, render, getPipelineStages };
})(typeof window !== 'undefined' ? window : globalThis);
