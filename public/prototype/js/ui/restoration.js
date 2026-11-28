/* ==========================================================================
   Automatic Habitat Restoration Console (#/restoration)
   Post-flood conceptual workflow:
     1. Flood occurs
     2. Floodwater recedes to safe conditions
     3. Select a suitable restoration zone (RZ-1..RZ-4)
     4. Simulate deployment of biodegradable native-seed capsules
     5. Observe conceptual vegetation recovery timeline (Day 0 -> Month 12)
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let mounted = false;
  let timelineTimer = null;

  function init() {
    const rootEl = U.$('#restoration-root');
    if (!rootEl) return;
    rootEl.innerHTML = `
      <div class="section-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="badge badge-proposed">PROPOSED</span>
            <span class="badge badge-simulated">CONCEPTUAL SIMULATION</span>
          </div>
          <h2>Automatic Habitat Restoration Console</h2>
          <p>After floodwaters recede to safe conditions, this workflow illustrates how biodegradable seed capsules containing locally suitable native plant seeds could support post-flood habitat recovery.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm btn-teal" id="rest-btn-recede" type="button">Simulate Flood Receding</button>
          <button class="btn btn-sm btn-primary" id="rest-btn-ready" type="button">Jump to Safe Post-Flood State</button>
        </div>
      </div>

      <!-- Ecological Warning Banner (Required) -->
      <div class="callout callout-warn" style="margin-bottom:14px">
        <strong>Ecological &amp; Scientific Notice:</strong> This is a <strong>conceptual simulation — NOT proven or field-tested automatic restoration</strong>. Native seeds must be carefully selected according to local ecological conditions, soil hydrology, and invasive-species safeguards. Real habitat restoration always requires ecological field assessment by conservation specialists.
      </div>

      <!-- 5-Step Workflow Stepper -->
      <div class="stepper" id="restoration-workflow">
        <div class="step-box" id="rstep-1"><div class="step-num">STEP 1</div><div class="step-label">Flood Event Recorded</div></div>
        <div class="step-box" id="rstep-2"><div class="step-num">STEP 2</div><div class="step-label">Flood Recedes to Safe</div></div>
        <div class="step-box" id="rstep-3"><div class="step-num">STEP 3</div><div class="step-label">Select Suitable Zone</div></div>
        <div class="step-box" id="rstep-4"><div class="step-num">STEP 4</div><div class="step-label">Deploy Seed Capsules</div></div>
        <div class="step-box" id="rstep-5"><div class="step-num">STEP 5</div><div class="step-label">Conceptual Recovery</div></div>
      </div>

      <div class="two-col">
        <!-- Zone Selection & Capsule Deployment -->
        <div class="panel">
          <div class="panel-head">
            <div class="panel-title">Post-Flood Restoration Zones <span class="badge badge-simulated" id="rest-phase-badge">LOCKED</span></div>
            <span class="mono muted" style="font-size:11px" id="rest-water-check">Stage: 1.22 m</span>
          </div>
          <div class="panel-body">
            <div class="callout callout-info" id="rest-lock-msg" style="margin-bottom:12px"></div>
            <div class="zone-cards" id="rest-zone-cards"></div>
            <div class="divider"></div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
              <div>
                <div class="mono muted" style="font-size:10.5px">SELECTED ZONE</div>
                <strong id="rest-sel-label">None selected</strong>
              </div>
              <button class="btn btn-primary" id="rest-btn-deploy" type="button" disabled>Simulate Seed Capsule Deployment</button>
            </div>
          </div>
        </div>

        <!-- Conceptual Vegetation Recovery Timeline -->
        <div class="panel">
          <div class="panel-head">
            <div class="panel-title">Conceptual Vegetation Recovery Timeline <span class="badge badge-proposed">CONCEPTUAL MODEL</span></div>
            <button class="btn btn-sm btn-teal" id="rest-btn-play" type="button">▶ Play Recovery</button>
          </div>
          <div class="panel-body">
            <svg id="svg-rest-timeline" viewBox="0 0 460 190" style="width:100%;height:auto;display:block;border-radius:8px;background:#0a1410;border:1px solid var(--border);margin-bottom:12px"></svg>

            <div class="slider-row" style="margin-bottom:10px">
              <div class="slider-head">
                <label for="sl-rest-day">Conceptual Time Post-Deployment</label>
                <output id="out-rest-day">Day 0 (Month 0.0)</output>
              </div>
              <input id="sl-rest-day" type="range" min="0" max="365" step="1" value="0" />
            </div>

            <div class="callout" style="padding:10px 12px;margin-bottom:10px">
              <div class="mono" style="font-size:10.5px;color:var(--teal)" id="rest-stage-title">AWAITING SIMULATED DEPLOYMENT</div>
              <div style="font-size:12px;margin-top:3px" id="rest-stage-desc">Deploy biodegradable seed capsules in a suitable post-flood zone to visualise conceptual germination and root-mat recovery over 12 months.</div>
            </div>

            <div class="mono muted" style="font-size:10.5px;text-transform:uppercase;margin-bottom:6px">Simulated Deployments</div>
            <div id="rest-deploy-list" style="display:flex;flex-direction:column;gap:6px"></div>
          </div>
        </div>
      </div>
    `;

    U.$('#rest-btn-recede').addEventListener('click', () => {
      SX.engine.applyScenario('receding');
    });

    U.$('#rest-btn-ready').addEventListener('click', () => {
      SX.engine.markFloodOccurred(3.6);
      SX.engine.setInput('waterLevel', 1.28);
      SX.engine.setInput('rainfall', 2);
      SX.engine.setInput('riseRate', 0);
      SX.engine.setInput('soilMoisture', 54);
      SX.engine.forceEvaluate();
      if (!SX.store.state.restoration.selectedZone) SX.engine.selectRestorationZone('RZ-1');
    });

    U.$('#rest-btn-deploy').addEventListener('click', () => {
      const ok = SX.engine.deploySeedCapsules();
      if (ok && (SX.store.state.restoration.timelineDay || 0) === 0) {
        SX.engine.setRestorationRecoveryDay(15);
      }
    });

    U.$('#sl-rest-day').addEventListener('input', e => {
      stopTimeline();
      SX.engine.setRestorationRecoveryDay(e.target.value);
    });

    U.$('#rest-btn-play').addEventListener('click', () => {
      if (timelineTimer) { stopTimeline(); return; }
      if (!SX.store.state.restoration.deployments.length) {
        if (SX.store.state.restoration.available) {
          if (!SX.store.state.restoration.selectedZone) SX.engine.selectRestorationZone('RZ-1');
          SX.engine.deploySeedCapsules();
        }
      }
      if ((SX.store.state.restoration.timelineDay || 0) >= 365) SX.engine.setRestorationRecoveryDay(0);
      U.setText(U.$('#rest-btn-play'), '⏸ Pause Recovery');
      timelineTimer = setInterval(() => {
        const cur = SX.store.state.restoration.timelineDay || 0;
        if (cur >= 365) { stopTimeline(); return; }
        SX.engine.setRestorationRecoveryDay(Math.min(365, cur + 8));
      }, 120);
    });

    mounted = true;
  }

  function stopTimeline() {
    if (timelineTimer) { clearInterval(timelineTimer); timelineTimer = null; }
    const b = U.$('#rest-btn-play');
    if (b) U.setText(b, '▶ Play Recovery');
  }

  function renderTimelineSvg(day, hasDeployment) {
    const svg = U.$('#svg-rest-timeline');
    if (!svg) return;
    const p = hasDeployment ? U.clamp(day / 365, 0, 1) : 0;
    const capsuleOpacity = hasDeployment ? U.clamp(1 - day / 35, 0, 1) : 0;
    const sproutH = hasDeployment ? U.clamp((day - 5) / 140, 0, 1) * 48 : 0;
    const rootD = hasDeployment ? U.clamp((day - 3) / 160, 0, 1) * 34 : 0;
    const coverOpacity = hasDeployment ? U.clamp((day - 14) / 180, 0, 0.85) : 0;

    let capsules = '';
    let plants = '';
    const xs = [68, 124, 182, 240, 298, 356, 405];
    xs.forEach((x, idx) => {
      if (capsuleOpacity > 0.02) {
        capsules += `<ellipse cx="${x}" cy="134" rx="7" ry="4" fill="#d97706" stroke="#fde68a" stroke-width="1" opacity="${capsuleOpacity.toFixed(2)}"/>`;
      }
      if (sproutH > 2) {
        const h = sproutH * (0.78 + (idx % 3) * 0.14);
        const r = rootD * (0.8 + (idx % 2) * 0.25);
        plants += `
          <g stroke="#4ade80" fill="none" stroke-linecap="round">
            <path d="M${x},134 Q${x - 4},${134 - h * 0.55} ${x - 2},${134 - h}" stroke-width="2.1"/>
            ${h > 14 ? `<path d="M${x - 2},${134 - h * 0.45} Q${x - 13},${134 - h * 0.65} ${x - 15},${134 - h * 0.78}" stroke-width="1.6"/>` : ''}
            ${h > 18 ? `<path d="M${x - 1},${134 - h * 0.52} Q${x + 11},${134 - h * 0.72} ${x + 14},${134 - h * 0.86}" stroke-width="1.6"/>` : ''}
            ${h > 34 && idx % 2 === 0 ? `<circle cx="${x - 2}" cy="${134 - h - 4}" r="6" fill="rgba(45,212,191,0.38)" stroke="#2dd4bf" stroke-width="1.2"/>` : ''}
            <path d="M${x},134 Q${x - 7},${134 + r * 0.6} ${x - 10},${134 + r} M${x},134 Q${x + 6},${134 + r * 0.65} ${x + 9},${134 + r}" stroke="#86efac" stroke-width="1.1" opacity="0.75"/>
          </g>
        `;
      }
    });

    const pct = Math.round(p * 100);
    svg.innerHTML = `
      <!-- Sky glow -->
      <rect x="0" y="0" width="460" height="134" fill="#0b1713"/>
      <!-- Post-flood silt & soil layers -->
      <rect x="0" y="134" width="460" height="18" fill="#4b3a28"/>
      <rect x="0" y="152" width="460" height="38" fill="#292119"/>
      <!-- Ground cover green band -->
      <rect x="0" y="130" width="460" height="6" fill="#22c55e" opacity="${coverOpacity.toFixed(2)}"/>
      ${capsules}
      ${plants}
      <!-- Milestone ticks -->
      <text x="14" y="20" fill="#99f6e4" font-size="10" font-family="JetBrains Mono, monospace">CONCEPTUAL RECOVERY · DAY ${day} (${(day / 30).toFixed(1)} MO)</text>
      <text x="446" y="20" text-anchor="end" fill="#86efac" font-size="10" font-family="JetBrains Mono, monospace">${hasDeployment ? 'ILLUSTRATIVE COVER: ' + pct + '%' : 'NO CAPSULES DEPLOYED'}</text>
      <text x="14" y="180" fill="#8da69a" font-size="9.5" font-family="JetBrains Mono, monospace">${hasDeployment ? 'Biodegradable native-seed capsule cycle (conceptual — not field validated)' : 'Select a drained restoration zone and click Deploy to preview recovery'}</text>
    `;
  }

  function render(state) {
    if (!mounted || !state || !state.readings) return;
    const rest = state.restoration;
    const w = state.readings.waterLevel;
    const day = rest.timelineDay || 0;

    // Stepper states
    const s1 = state.flood.occurred;
    const s2 = rest.available;
    const s3 = s2 && !!rest.selectedZone;
    const s4 = rest.deployments.length > 0;
    const s5 = s4 && day >= 30;
    setStep('#rstep-1', s1, !s1);
    setStep('#rstep-2', s2, s1 && !s2);
    setStep('#rstep-3', s3, s2 && !s3);
    setStep('#rstep-4', s4, s3 && !s4);
    setStep('#rstep-5', s5, s4 && !s5);

    const pb = U.$('#rest-phase-badge');
    U.setText(pb, rest.phase);
    pb.className = 'badge ' + (rest.available ? 'badge-ok' : 'badge-warn');
    U.setText(U.$('#rest-water-check'), `Stage: ${w.toFixed(2)} m · Soil: ${Math.round(state.readings.soilMoisture)}%`);

    const lockMsg = U.$('#rest-lock-msg');
    if (!state.flood.occurred) {
      lockMsg.innerHTML = '<strong>Restoration Locked (Pre-Flood):</strong> No flood event has occurred yet in this simulation. Trigger a flood and let it recede — or click <em>"Jump to Safe Post-Flood State"</em> above to demonstrate the post-flood workflow.';
    } else if (!rest.available) {
      lockMsg.innerHTML = '<strong>Awaiting Safe Water Levels:</strong> Floodwater is currently at <span class="mono">' + w.toFixed(2) + ' m</span>. Restoration unlocks automatically once river stage returns below Watch level (<span class="mono">' + (state.config.dangerThreshold - state.config.watchOffset).toFixed(2) + ' m</span>).';
    } else {
      lockMsg.innerHTML = '<strong>Restoration Phase Available:</strong> Floodwaters have receded to safe conditions. Select a drained restoration zone below and simulate biodegradable native-seed capsule deployment.';
    }

    // Zone cards
    const cardsEl = U.$('#rest-zone-cards');
    if (cardsEl) {
      cardsEl.innerHTML = (rest.zoneAssessments || []).map(z => {
        const sel = rest.selectedZone === z.id;
        const bCls = z.deployed ? 'badge-ok' : z.suitable ? 'badge-simulated' : z.depth >= 0.08 ? 'badge-crit' : 'badge-planned';
        return `
          <button class="zone-card ${sel ? 'selected' : ''}" data-rz="${z.id}" type="button">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px">
              <strong class="cream">${z.id} · ${U.escape(z.name)}</strong>
              <span class="badge ${bCls}">${U.escape(z.status)}</span>
            </div>
            <div class="muted" style="font-size:11.5px;margin-bottom:4px">${U.escape(z.mix)}</div>
            <div class="mono muted" style="font-size:10.5px">Elev: ${z.e.toFixed(2)} m · Water depth: ${z.depth.toFixed(2)} m</div>
          </button>
        `;
      }).join('');
      cardsEl.querySelectorAll('[data-rz]').forEach(btn => {
        btn.addEventListener('click', () => SX.engine.selectRestorationZone(btn.getAttribute('data-rz')));
      });
    }

    const selObj = (rest.zoneAssessments || []).find(z => z.id === rest.selectedZone);
    U.setText(U.$('#rest-sel-label'), selObj ? `${selObj.id} · ${selObj.name} (${selObj.status})` : 'Select a zone above');
    const depBtn = U.$('#rest-btn-deploy');
    depBtn.disabled = !(rest.available && selObj && selObj.suitable);

    // Timeline slider & SVG
    U.$('#sl-rest-day').value = day;
    U.setText(U.$('#out-rest-day'), `Day ${day} (Month ${(day / 30).toFixed(1)})`);
    renderTimelineSvg(day, rest.deployments.length > 0);

    if (rest.deployments.length > 0) {
      U.setText(U.$('#rest-stage-title'), 'STAGE: ' + SX.engine.recoveryStageLabel(day).toUpperCase());
      U.setText(U.$('#rest-stage-desc'), `${rest.deployments.length} zone(s) simulated. Biodegradable casings break down in moist silt while native root systems conceptually stabilise topsoil. Local ecological assessment remains mandatory before any real deployment.`);
    } else {
      U.setText(U.$('#rest-stage-title'), 'AWAITING SIMULATED DEPLOYMENT');
      U.setText(U.$('#rest-stage-desc'), 'Deploy biodegradable seed capsules in a suitable post-flood zone to visualise conceptual germination and root-mat recovery over 12 months.');
    }

    const listEl = U.$('#rest-deploy-list');
    if (listEl) {
      if (!rest.deployments.length) {
        listEl.innerHTML = '<div class="muted" style="font-size:12px">No seed capsule deployments simulated yet.</div>';
      } else {
        listEl.innerHTML = rest.deployments.map(d => `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 10px;border-radius:7px;background:var(--bg-inset);border:1px solid var(--border)">
            <div>
              <strong class="cream" style="font-size:12px">${d.zoneId} · ${U.escape(d.zoneName)}</strong>
              <div class="muted" style="font-size:11px">${U.escape(d.mix)}</div>
            </div>
            <span class="badge badge-ok">${d.capsules} CAPSULES · SIM</span>
          </div>
        `).join('');
      }
    }
  }

  function setStep(sel, done, current) {
    const el = U.$(sel);
    if (!el) return;
    el.classList.toggle('done', !!done);
    el.classList.toggle('current', !!current && !done);
  }

  SX.restorationView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
