/* ==========================================================================
   Vegetation & Soil Protection Console (#/vegetation)
   - Soil erosion risk, soil moisture, waterlogging risk, module status
   - Interactive Before / After (Unprotected vs. Proposed Protected) cross-section
     responding live to simulated floodwater & rainfall
   - Native vegetation protection zones (V1-V5)
   - Root mats, erosion barriers, and elevated bio-buffers status
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let mounted = false;

  function init() {
    const rootEl = U.$('#vegetation-root');
    if (!rootEl) return;
    rootEl.innerHTML = `
      <div class="section-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="badge badge-proposed">PROPOSED</span>
            <span class="badge badge-simulated">SIMULATED VISUAL</span>
          </div>
          <h2>Vegetation &amp; Soil Protection Console</h2>
          <p>Visualises how proposed native-plant root mats, erosion-control barriers, and elevated bio-buffers could stabilise fertile topsoil and support vulnerable vegetation during rapid flash floods.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm btn-warn" id="veg-btn-flood" type="button">Test Rapid Flood</button>
          <button class="btn btn-sm" id="veg-btn-normal" type="button">Return Normal</button>
        </div>
      </div>

      <div class="kpi-row">
        <div class="kpi-card">
          <div class="kpi-k">Soil Erosion Risk (Simulated)</div>
          <div class="kpi-v" id="veg-kpi-erosion">0%</div>
          <div class="bar-track" style="margin:6px 0"><div class="bar-fill" id="veg-bar-erosion" style="width:0%"></div></div>
          <div class="kpi-s" id="veg-kpi-erosion-sub">Driven by water depth, rainfall &amp; saturation</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-k">Soil Moisture (Simulated)</div>
          <div class="kpi-v" id="veg-kpi-soil">38%</div>
          <div class="bar-track" style="margin:6px 0"><div class="bar-fill" id="veg-bar-soil" style="width:38%"></div></div>
          <div class="kpi-s" id="veg-kpi-soil-sub">Normal moisture range</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-k">Waterlogging Risk (Simulated)</div>
          <div class="kpi-v" id="veg-kpi-wl">0%</div>
          <div class="bar-track" style="margin:6px 0"><div class="bar-fill" id="veg-bar-wl" style="width:0%"></div></div>
          <div class="kpi-s">Prolonged saturation deprives roots of oxygen</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-k">Protection Module Status</div>
          <div class="kpi-v" id="veg-kpi-status" style="font-size:20px">STANDBY</div>
          <div class="kpi-s" id="veg-kpi-active">0 / 8 installations engaged</div>
        </div>
      </div>

      <!-- Before vs After Visual Comparison -->
      <div class="panel" id="veg-compare" style="margin-bottom:14px">
        <div class="panel-head">
          <div class="panel-title">Before &amp; After Conceptual Cross-Section: Unprotected vs. Proposed Protection <span class="badge badge-proposed">CONCEPTUAL COMPARISON</span></div>
          <span class="mono muted" style="font-size:11px" id="veg-compare-stage">Stage: 1.22 m · Rain: 2 mm/h</span>
        </div>
        <div class="panel-body">
          <div class="two-col" style="margin-bottom:10px">
            <div style="background:var(--bg-inset);border:1px solid rgba(244,63,94,0.30);border-radius:10px;padding:10px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
                <strong style="color:#fecdd3;font-size:13px">BEFORE: Unprotected Floodplain Bank</strong>
                <span class="badge badge-crit" id="veg-unprot-loss">Conceptual topsoil stress: 0%</span>
              </div>
              <svg id="svg-veg-before" viewBox="0 0 460 195" style="width:100%;height:auto;display:block;border-radius:6px;background:#0a1310"></svg>
              <p class="muted" style="font-size:11.5px;margin:8px 0 0">Fast-flowing floodwater scours loose topsoil, uproots vulnerable native seedlings, washes away organic nutrients, and causes prolonged root-zone waterlogging.</p>
            </div>

            <div style="background:var(--bg-inset);border:1px solid rgba(74,222,128,0.34);border-radius:10px;padding:10px">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;gap:8px;flex-wrap:wrap">
                <strong style="color:#bbf7d0;font-size:13px">AFTER: With Proposed Root Mats, Barriers &amp; Bio-Buffers</strong>
                <span class="badge badge-ok" id="veg-prot-loss">Conceptual topsoil stress: 0%</span>
              </div>
              <svg id="svg-veg-after" viewBox="0 0 460 195" style="width:100%;height:auto;display:block;border-radius:6px;background:#0a1310"></svg>
              <p class="muted" style="font-size:11.5px;margin:8px 0 0">Proposed erosion-control barriers slow water shear, biodegradable native-plant root mats bind fertile topsoil, and elevated bio-buffers help sensitive plants stay better drained.</p>
            </div>
          </div>
          <div class="callout callout-info" style="font-size:12px">
            <strong>Scientific Honesty Note:</strong> Topsoil stress figures shown above are <strong>illustrative conceptual indices</strong> derived from the simulation model — not empirical field erosion measurements. Actual erosion reduction depends on soil type, flood velocity, slope, and native species root depth.
          </div>
        </div>
      </div>

      <!-- Zones + Installations -->
      <div class="two-col">
        <div class="panel">
          <div class="panel-head">
            <div class="panel-title">Native Vegetation Protection Zones <span class="badge badge-simulated">SIMULATED</span></div>
          </div>
          <div class="panel-body">
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Zone</th><th>Elevation</th><th>Depth</th><th>Measures</th><th>Status</th></tr>
                </thead>
                <tbody id="veg-zones-tbody"></tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-head">
            <div class="panel-title">Root Mats, Erosion Barriers &amp; Bio-Buffers <span class="badge badge-proposed">PROPOSED</span></div>
          </div>
          <div class="panel-body">
            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>ID</th><th>Installation</th><th>Type</th><th>Water Depth</th><th>Status</th></tr>
                </thead>
                <tbody id="veg-inst-tbody"></tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;

    U.$('#veg-btn-flood').addEventListener('click', () => SX.engine.applyScenario('rapid_flood'));
    U.$('#veg-btn-normal').addEventListener('click', () => SX.engine.applyScenario('normal'));
    mounted = true;
  }

  function renderCrossSections(state) {
    const w = state.readings.waterLevel;
    const rain = state.readings.rainfall;
    const er = state.vegetation.erosionRisk;
    // Map water level [1.0..4.4] to SVG y [160..62]
    const waterY = U.clamp(164 - ((w - 1.0) / 3.4) * 102, 56, 164);
    const scour = U.clamp((er / 100) * 18, 0, 18); // topsoil eroded in unprotected bank
    const sedimentAlpha = U.clamp((er / 100) * 0.8, 0.05, 0.8);

    // Rain streaks helper
    let rainSvg = '';
    if (rain > 12) {
      const count = Math.min(24, Math.round(rain / 5));
      for (let i = 0; i < count; i++) {
        const rx = 18 + ((i * 37) % 425);
        const ry = 8 + ((i * 29) % 70);
        rainSvg += `<line x1="${rx}" y1="${ry}" x2="${rx - 5}" y2="${ry + 14}" stroke="rgba(125,211,252,0.45)" stroke-width="1.2"/>`;
      }
    }

    // BEFORE: Unprotected bank
    const beforeSvg = U.$('#svg-veg-before');
    if (beforeSvg) {
      const bankTopY = 104 + scour * 0.8;
      beforeSvg.innerHTML = `
        ${rainSvg}
        <!-- Subsoil -->
        <path d="M0,170 L125,170 Q190,155 240,${bankTopY + 24} L460,${bankTopY + 18} L460,195 L0,195 Z" fill="#2c241b"/>
        <!-- Fertile topsoil (thins as erosion increases) -->
        <path d="M225,${bankTopY + 22} Q250,${bankTopY} 280,${bankTopY} L460,${bankTopY - 4} L460,${bankTopY + 18} L240,${bankTopY + 24} Z" fill="#543f2b"/>
        <!-- Exposed/uprooted plants leaning with flood -->
        <g transform="translate(295,${bankTopY}) rotate(${(er * 0.38).toFixed(1)})">
          <path d="M0,0 Q-6,-18 -2,-32 M0,0 Q9,-15 12,-28 M0,0 L-5,10 M0,0 L4,12" stroke="#86efac" stroke-width="2" fill="none" opacity="${(1 - er * 0.004).toFixed(2)}"/>
        </g>
        <g transform="translate(365,${bankTopY - 2}) rotate(${(er * 0.25).toFixed(1)})">
          <path d="M0,0 Q-8,-20 -3,-36 M0,0 Q8,-18 14,-30 M0,0 L-4,11 M0,0 L5,11" stroke="#6ee7b7" stroke-width="2" fill="none"/>
        </g>
        <!-- Floodwater -->
        <rect x="0" y="${waterY.toFixed(1)}" width="460" height="${(195 - waterY).toFixed(1)}" fill="rgba(14,116,144,0.52)"/>
        <line x1="0" y1="${waterY.toFixed(1)}" x2="460" y2="${waterY.toFixed(1)}" stroke="#38bdf8" stroke-width="1.6"/>
        <!-- Sediment washout plume -->
        <ellipse cx="195" cy="${Math.max(waterY + 14, 138).toFixed(1)}" rx="68" ry="18" fill="rgba(180,120,62,${sedimentAlpha.toFixed(2)})"/>
        <text x="14" y="20" fill="#fda4af" font-size="10" font-family="JetBrains Mono, monospace">UNPROTECTED BANK · TOPSOIL SCOUR &amp; UPROOTING</text>
        <text x="14" y="185" fill="#bae6fd" font-size="9.5" font-family="JetBrains Mono, monospace">Water stage: ${w.toFixed(2)} m · Turbid runoff plume</text>
      `;
    }

    // AFTER: Protected bank with Erosion Barrier, Native Root Mat & Elevated Bio-Buffer
    const afterSvg = U.$('#svg-veg-after');
    if (afterSvg) {
      const bankY = 104 + scour * 0.16;
      const bufY = 78;
      afterSvg.innerHTML = `
        ${rainSvg}
        <!-- Subsoil -->
        <path d="M0,170 L125,170 Q190,152 245,128 L345,124 L375,102 L460,102 L460,195 L0,195 Z" fill="#28231c"/>
        <!-- Intact fertile topsoil -->
        <path d="M232,126 Q252,${bankY} 280,${bankY} L355,${bankY} L375,${bufY} L460,${bufY} L460,102 L375,102 L345,124 L245,128 Z" fill="#4f3d29"/>
        <!-- Erosion-control barrier (gabion/coir logs at toe of bank) -->
        <g>
          <rect x="206" y="114" width="24" height="24" rx="5" fill="#065f46" stroke="#34d399" stroke-width="1.8"/>
          <line x1="210" y1="122" x2="226" y2="122" stroke="#a7f3d0" stroke-width="1.2"/>
          <line x1="210" y1="130" x2="226" y2="130" stroke="#a7f3d0" stroke-width="1.2"/>
        </g>
        <!-- Native-plant root mat woven mesh -->
        <path d="M236,${bankY + 4} L352,${bankY + 4}" stroke="#4ade80" stroke-width="4" stroke-dasharray="6 3"/>
        <!-- Deep anchored native roots & upright plants -->
        <g stroke="#4ade80" stroke-width="1.8" fill="none">
          <path d="M268,${bankY} L268,${bankY - 30} M268,${bankY - 12} L258,${bankY - 24} M268,${bankY - 14} L278,${bankY - 26}"/>
          <path d="M268,${bankY} Q260,${bankY + 18} 254,${bankY + 26} M268,${bankY} Q272,${bankY + 20} 280,${bankY + 26}" stroke="#86efac" stroke-width="1.3"/>
          <path d="M318,${bankY} L318,${bankY - 34} M318,${bankY - 14} L308,${bankY - 28} M318,${bankY - 16} L328,${bankY - 30}"/>
          <path d="M318,${bankY} Q310,${bankY + 18} 304,${bankY + 27} M318,${bankY} Q324,${bankY + 18} 332,${bankY + 26}" stroke="#86efac" stroke-width="1.3"/>
        </g>
        <!-- Elevated bio-buffer mound plants (staying above shallow/moderate flood) -->
        <g stroke="#2dd4bf" stroke-width="2" fill="none">
          <path d="M402,${bufY} L402,${bufY - 32} M402,${bufY - 16} L392,${bufY - 26} M402,${bufY - 18} L414,${bufY - 28}"/>
          <path d="M435,${bufY} L435,${bufY - 28} M435,${bufY - 14} L426,${bufY - 24} M435,${bufY - 15} L444,${bufY - 24}"/>
        </g>
        <!-- Floodwater -->
        <rect x="0" y="${waterY.toFixed(1)}" width="460" height="${(195 - waterY).toFixed(1)}" fill="rgba(13,148,136,0.44)"/>
        <line x1="0" y1="${waterY.toFixed(1)}" x2="460" y2="${waterY.toFixed(1)}" stroke="#2dd4bf" stroke-width="1.6"/>
        <!-- Labels -->
        <text x="14" y="20" fill="#86efac" font-size="10" font-family="JetBrains Mono, monospace">PROPOSED PROTECTION · BARRIER + ROOT MAT + BIO-BUFFER</text>
        <text x="205" y="156" text-anchor="middle" fill="#a7f3d0" font-size="9" font-family="JetBrains Mono, monospace">Erosion Barrier</text>
        <text x="310" y="156" text-anchor="middle" fill="#86efac" font-size="9" font-family="JetBrains Mono, monospace">Native Root Mat</text>
        <text x="415" y="64" text-anchor="middle" fill="#5eead4" font-size="9" font-family="JetBrains Mono, monospace">Bio-Buffer</text>
      `;
    }
  }

  function render(state) {
    if (!mounted || !state || !state.readings) return;
    const v = state.vegetation, r = state.readings;

    U.setText(U.$('#veg-kpi-erosion'), v.erosionRisk + '%');
    U.$('#veg-bar-erosion').style.width = v.erosionRisk + '%';
    U.$('#veg-bar-erosion').style.background = v.erosionRisk >= 70 ? '#f43f5e' : v.erosionRisk >= 40 ? '#f59e0b' : '#4ade80';

    U.setText(U.$('#veg-kpi-soil'), Math.round(r.soilMoisture) + '%');
    U.$('#veg-bar-soil').style.width = Math.round(r.soilMoisture) + '%';
    U.$('#veg-bar-soil').style.background = r.soilMoisture >= 85 ? '#f43f5e' : r.soilMoisture >= 68 ? '#f59e0b' : '#4ade80';
    U.setText(U.$('#veg-kpi-soil-sub'), r.soilMoisture >= 85 ? 'Waterlogged — low root oxygen' : r.soilMoisture >= 68 ? 'Saturated floodplain soils' : 'Normal moisture range');

    U.setText(U.$('#veg-kpi-wl'), v.waterlogRisk + '%');
    U.$('#veg-bar-wl').style.width = v.waterlogRisk + '%';
    U.$('#veg-bar-wl').style.background = v.waterlogRisk >= 65 ? '#f43f5e' : v.waterlogRisk >= 35 ? '#f59e0b' : '#2dd4bf';

    U.setText(U.$('#veg-kpi-status'), v.moduleStatus);
    const activeCount = v.installations.filter(i => i.status !== 'STANDBY').length;
    U.setText(U.$('#veg-kpi-active'), `${activeCount} / ${v.installations.length} installations active or under load`);

    U.setText(U.$('#veg-compare-stage'), `Stage: ${r.waterLevel.toFixed(2)} m · Rain: ${Math.round(r.rainfall)} mm/h`);
    U.setText(U.$('#veg-unprot-loss'), `Conceptual stress index: ${Math.round(Math.max(v.erosionRisk, v.lossUnprotected))}%`);
    U.setText(U.$('#veg-prot-loss'), `Conceptual buffered index: ${Math.round(Math.max(v.erosionRisk * 0.32, v.lossProtected))}%`);

    renderCrossSections(state);

    // Zones table
    const ztb = U.$('#veg-zones-tbody');
    if (ztb) {
      ztb.innerHTML = v.zones.map(z => {
        const cls = z.status === 'SUBMERGED' ? 'badge-crit' : z.status === 'HIGH STRESS' ? 'badge-warn' : z.status === 'PROTECTED / WET' ? 'badge-info' : 'badge-ok';
        return `<tr>
          <td><strong class="cream">${z.id}</strong> · ${U.escape(z.name)}</td>
          <td class="mono">${z.e.toFixed(2)} m</td>
          <td class="mono">${z.depth.toFixed(2)} m</td>
          <td class="mono">${z.measures.length ? z.measures.join(', ') : 'Elevated natural'}</td>
          <td><span class="badge ${cls}">${z.status}</span></td>
        </tr>`;
      }).join('');
    }

    // Installations table
    const itb = U.$('#veg-inst-tbody');
    if (itb) {
      const kindMap = { barrier: 'Erosion Barrier', rootmat: 'Native Root Mat', biobuffer: 'Elevated Bio-Buffer' };
      itb.innerHTML = v.installations.map(inst => {
        const cls = inst.status === 'HEAVY LOAD' ? 'badge-warn' : inst.status === 'ENGAGED' ? 'badge-ok' : inst.status === 'ACTIVE RUNOFF' ? 'badge-info' : 'badge-planned';
        return `<tr>
          <td class="mono"><strong class="cream">${inst.id}</strong></td>
          <td>${U.escape(inst.name)}</td>
          <td>${kindMap[inst.kind] || inst.kind}</td>
          <td class="mono">${inst.depth.toFixed(2)} m</td>
          <td><span class="badge ${cls}">${inst.status}</span></td>
        </tr>`;
      }).join('');
    }
  }

  SX.vegetationView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
