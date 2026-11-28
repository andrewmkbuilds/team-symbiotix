/* ==========================================================================
   System Architecture, Flood-Resistant Equipment & Honesty Console
   (#/architecture)
   - Live updating 8-stage System Pipeline
   - SVG Module Communication & Data-Boundary Architecture Diagram
   - Flood-Resistant Equipment & Energy section (waterproof enclosures,
     anchoring, debris-resistant placement, safe non-blocking layout,
     manual override, live station health telemetry, solar+battery &
     exploratory micro-hydropower)
   - Scientific & Technical Honesty Matrix
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let mounted = false;

  function init() {
    const rootEl = U.$('#architecture-root');
    if (!rootEl) return;

    rootEl.innerHTML = `
      <div class="section-hero">
        <div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px">
            <span class="badge badge-simulated">LIVE PIPELINE (SIMULATED)</span>
            <span class="badge badge-proposed">PROPOSED HARDWARE ARCHITECTURE</span>
          </div>
          <h2>System Architecture &amp; Flood-Resistant Equipment</h2>
          <p>Live 8-stage signal pipeline, modular software/hardware boundary diagram, proposed flood-resistant field equipment concepts, and transparent readiness status of every component.</p>
        </div>
      </div>

      <!-- 8-Stage Live System Pipeline -->
      <div class="panel" style="margin-bottom:14px">
        <div class="panel-head">
          <div class="panel-title">Live 8-Stage SYMBIOTIX Response Pipeline <span class="badge badge-simulated">UPDATING WITH SIMULATION</span></div>
        </div>
        <div class="panel-body">
          <div class="arch-pipeline" id="arch-pipeline-grid"></div>
        </div>
      </div>

      <!-- Architecture Diagram + Data Source Separation -->
      <div class="panel" style="margin-bottom:14px">
        <div class="panel-head">
          <div class="panel-title">Modular System Communication &amp; Data-Source Boundary <span class="badge badge-proposed">MODULAR ARCHITECTURE</span></div>
        </div>
        <div class="panel-body">
          <svg viewBox="0 0 980 260" style="width:100%;height:auto;display:block;border-radius:10px;background:#09130f;border:1px solid var(--border)" aria-label="SYMBIOTIX System Architecture Diagram">
            <defs>
              <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2dd4bf"/>
              </marker>
              <marker id="arr-dim" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
              </marker>
            </defs>

            <!-- Column 1: Data Sources -->
            <rect x="18" y="20" width="215" height="92" rx="10" fill="rgba(45,212,191,0.12)" stroke="#2dd4bf" stroke-width="1.5"/>
            <text x="32" y="42" fill="#5eead4" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">ACTIVE · SIMULATED</text>
            <text x="32" y="62" fill="#f2ede0" font-size="13" font-weight="700" font-family="Space Grotesk, sans-serif">SimulatedSensorSource</text>
            <text x="32" y="80" fill="#9cb3a7" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Virtual hydrology, rainfall, soil,</text>
            <text x="32" y="95" fill="#9cb3a7" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">battery &amp; 5 virtual stations</text>

            <rect x="18" y="138" width="215" height="100" rx="10" fill="rgba(148,163,184,0.08)" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 4"/>
            <text x="32" y="160" fill="#cbd5e1" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">PLANNED · NOT CONNECTED</text>
            <text x="32" y="180" fill="#e2e8f0" font-size="13" font-weight="700" font-family="Space Grotesk, sans-serif">Field Hardware Adapter</text>
            <text x="32" y="198" fill="#8da69a" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">Future ultrasonic/pressure sensors,</text>
            <text x="32" y="213" fill="#8da69a" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">LoRaWAN/cellular gateway &amp; MQTT</text>
            <text x="32" y="228" fill="#8da69a" font-size="10" font-family="JetBrains Mono, monospace">Strict interface contract</text>

            <!-- Arrows from sources to Engine -->
            <line x1="233" y1="66" x2="296" y2="115" stroke="#2dd4bf" stroke-width="2" marker-end="url(#arr)"/>
            <line x1="233" y1="188" x2="296" y2="142" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 4" marker-end="url(#arr-dim)"/>

            <!-- Column 2: Decision Engine -->
            <rect x="300" y="34" width="225" height="190" rx="12" fill="rgba(22,52,39,0.88)" stroke="#4ade80" stroke-width="1.6"/>
            <text x="316" y="57" fill="#86efac" font-size="10.5" font-weight="700" font-family="JetBrains Mono, monospace">CENTRAL ENGINE · SIMULATED</text>
            <text x="316" y="77" fill="#f2ede0" font-size="14" font-weight="700" font-family="Space Grotesk, sans-serif">Decision &amp; State Engine</text>
            <text x="316" y="101" fill="#cfd6cc" font-size="11" font-family="Plus Jakarta Sans, sans-serif">• Flood-risk hysteresis thresholds</text>
            <text x="316" y="120" fill="#cfd6cc" font-size="11" font-family="Plus Jakarta Sans, sans-serif">• Terrain-clearance route selector</text>
            <text x="316" y="139" fill="#cfd6cc" font-size="11" font-family="Plus Jakarta Sans, sans-serif">• Low-intensity lighting &amp; override</text>
            <text x="316" y="158" fill="#cfd6cc" font-size="11" font-family="Plus Jakarta Sans, sans-serif">• Vegetation &amp; restoration gating</text>
            <text x="316" y="177" fill="#cfd6cc" font-size="11" font-family="Plus Jakarta Sans, sans-serif">• Central store + audit EventLog</text>
            <text x="316" y="205" fill="#5eead4" font-size="10" font-family="JetBrains Mono, monospace">Stamps every record: SIMULATED</text>

            <!-- Arrows to Column 3 -->
            <line x1="525" y1="84" x2="584" y2="62" stroke="#2dd4bf" stroke-width="1.8" marker-end="url(#arr)"/>
            <line x1="525" y1="128" x2="584" y2="128" stroke="#2dd4bf" stroke-width="1.8" marker-end="url(#arr)"/>
            <line x1="525" y1="176" x2="584" y2="196" stroke="#2dd4bf" stroke-width="1.8" marker-end="url(#arr)"/>

            <!-- Column 3: Subsystems -->
            <rect x="590" y="22" width="175" height="68" rx="9" fill="rgba(251,191,36,0.10)" stroke="#fbbf24" stroke-width="1.3"/>
            <text x="602" y="42" fill="#fde68a" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">PROPOSED · SIMULATED</text>
            <text x="602" y="60" fill="#f2ede0" font-size="12" font-weight="700" font-family="Space Grotesk, sans-serif">Pathway Lighting</text>
            <text x="602" y="76" fill="#9cb3a7" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Solar+battery, low-lux amber</text>

            <rect x="590" y="99" width="175" height="62" rx="9" fill="rgba(74,222,128,0.10)" stroke="#4ade80" stroke-width="1.3"/>
            <text x="602" y="118" fill="#86efac" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">PROPOSED · CONCEPTUAL</text>
            <text x="602" y="135" fill="#f2ede0" font-size="12" font-weight="700" font-family="Space Grotesk, sans-serif">Vegetation &amp; Restoration</text>
            <text x="602" y="150" fill="#9cb3a7" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Root mats, barriers, capsules</text>

            <rect x="590" y="170" width="175" height="66" rx="9" fill="rgba(192,132,252,0.10)" stroke="#c084fc" stroke-width="1.3" stroke-dasharray="4 3"/>
            <text x="602" y="189" fill="#e9d5ff" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">EXPERIMENTAL · OFF</text>
            <text x="602" y="206" fill="#f2ede0" font-size="12" font-weight="700" font-family="Space Grotesk, sans-serif">Scent Guidance Lab</text>
            <text x="602" y="222" fill="#9cb3a7" font-size="10" font-family="Plus Jakarta Sans, sans-serif">Unvalidated research concept</text>

            <!-- Arrows to Column 4 -->
            <line x1="765" y1="56" x2="812" y2="115" stroke="#2dd4bf" stroke-width="1.6" marker-end="url(#arr)"/>
            <line x1="765" y1="130" x2="812" y2="130" stroke="#2dd4bf" stroke-width="1.6" marker-end="url(#arr)"/>
            <line x1="765" y1="202" x2="812" y2="148" stroke="#c084fc" stroke-width="1.4" stroke-dasharray="3 3" marker-end="url(#arr)"/>

            <!-- Column 4: Operator Console -->
            <rect x="816" y="42" width="146" height="176" rx="10" fill="rgba(14,42,40,0.9)" stroke="#38bdf8" stroke-width="1.5"/>
            <text x="828" y="64" fill="#7dd3fc" font-size="10" font-weight="700" font-family="JetBrains Mono, monospace">CONSOLE UI</text>
            <text x="828" y="84" fill="#f2ede0" font-size="12.5" font-weight="700" font-family="Space Grotesk, sans-serif">Operator Views</text>
            <text x="828" y="106" fill="#cfd6cc" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">• Ecosystem Map</text>
            <text x="828" y="124" fill="#cfd6cc" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">• Live Charts</text>
            <text x="828" y="142" fill="#cfd6cc" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">• Alert Centre</text>
            <text x="828" y="160" fill="#cfd6cc" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">• Manual Override</text>
            <text x="828" y="178" fill="#cfd6cc" font-size="10.5" font-family="Plus Jakarta Sans, sans-serif">• Guided Demo</text>
          </svg>
        </div>
      </div>

      <!-- Flood-Resistant Equipment & Energy Monitoring -->
      <div class="panel" style="margin-bottom:14px">
        <div class="panel-head">
          <div class="panel-title">Flood-Resistant Field Equipment &amp; Energy Monitoring <span class="badge badge-proposed">PROPOSED DESIGN</span></div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="mono muted" style="font-size:11px">Manual Lighting Override:</span>
            <div class="seg-group" id="arch-override-group">
              <button class="seg-btn active" data-arch-ov="AUTO" type="button">AUTO</button>
              <button class="seg-btn" data-arch-ov="FORCE_ON" type="button">FORCE ON</button>
              <button class="seg-btn" data-arch-ov="FORCE_OFF" type="button">FORCE OFF</button>
            </div>
          </div>
        </div>
        <div class="panel-body">
          <div class="callout callout-warn" style="margin-bottom:12px">
            <strong>Testing Honesty Statement:</strong> None of the field hardware concepts below have undergone real-world flood-resistance, waterproofing, or wildlife safety testing. Equipment telemetry in the table is <strong>SIMULATED</strong>.
          </div>

          <div class="three-col">
            <div class="callout">
              <strong>Waterproof Enclosures (PROPOSED)</strong><br/>
              Sealed, gasketed IP68-class sensor and beacon housings proposed to resist heavy monsoon rainfall and temporary submersion.
            </div>
            <div class="callout">
              <strong>Anchoring &amp; Debris Deflection (PROPOSED)</strong><br/>
              Deep earth-stake anchoring and low-profile, rounded housings positioned on leeward sides of ridges to resist floating logs and debris impact.
            </div>
            <div class="callout">
              <strong>Safe Non-Blocking Placement (PROPOSED)</strong><br/>
              Flush ground/edge beacons placed alongside corridors so equipment never creates physical obstacles, trip hazards, or traps for moving wildlife.
            </div>
            <div class="callout">
              <strong>Primary Power: Solar + Battery (PROPOSED)</strong><br/>
              Off-grid solar panel with sealed battery reserve (<span class="mono" id="arch-power-readout">Solar 0.0 W · Load 1.8 W</span>). Automatic ECO dimming &amp; sensor-preservation cutoff simulated.
            </div>
            <div class="callout">
              <strong>Micro-Hydropower Exploration (PLANNED)</strong><br/>
              Flood-powered micro-hydropower turbines may be explored in suitable high-flow locations as a supplementary energy source, subject to debris &amp; wildlife-safety feasibility.
            </div>
            <div class="callout">
              <strong>Manual Override &amp; Health Checks (SIMULATED)</strong><br/>
              Operators can override pathway lights to AUTO, FORCE ON, or FORCE OFF at any time while monitoring simulated station signal &amp; housing stress.
            </div>
          </div>

          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Station ID</th><th>Role</th><th>Simulated Reading</th><th>Signal</th><th>Ground Water Depth</th><th>Enclosure / Anchor</th><th>Health Status</th></tr>
              </thead>
              <tbody id="arch-eq-tbody"></tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Scientific & Technical Honesty Matrix -->
      <div class="panel">
        <div class="panel-head">
          <div class="panel-title">Scientific &amp; Technical Honesty Matrix <span class="badge badge-simulated">TRANSPARENCY LEDGER</span></div>
        </div>
        <div class="panel-body">
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Component / Capability</th><th>Honest Status</th><th>What Exists Today vs. Future Work Required</th></tr>
              </thead>
              <tbody>
                <tr><td><strong class="cream">Console UI, Flood Simulation &amp; Live Charts</strong></td><td><span class="badge badge-simulated">SIMULATED</span></td><td>Functional interactive software prototype running on virtual hydrological parameters.</td></tr>
                <tr><td><strong class="cream">Smart Glowing Wildlife Escape Pathways</strong></td><td><span class="badge badge-proposed">PROPOSED</span></td><td>Route selection and low-intensity amber activation are simulated in software; physical solar-powered beacons and nocturnal wildlife studies are not yet built or tested.</td></tr>
                <tr><td><strong class="cream">Wildlife Movement Visualisation</strong></td><td><span class="badge badge-simulated">SIMULATED</span></td><td>Conceptual illustration only; no real animals have been tested and not all species will follow artificial lighting.</td></tr>
                <tr><td><strong class="cream">Vegetation Protection (Root Mats, Barriers, Bio-Buffers)</strong></td><td><span class="badge badge-proposed">PROPOSED</span></td><td>Conceptual cross-section and simulated zone risk model; physical ecological engineering requires site-specific design.</td></tr>
                <tr><td><strong class="cream">Automatic Habitat Restoration (Biodegradable Seed Capsules)</strong></td><td><span class="badge badge-proposed">PROPOSED</span></td><td>Simulated post-flood workflow and conceptual 12-month timeline; not field-tested; requires local native species selection and ecological field assessment.</td></tr>
                <tr><td><strong class="cream">Safe Scent-Based Guidance</strong></td><td><span class="badge badge-experimental">EXPERIMENTAL</span></td><td>Disabled by default; unproven; requires species-specific research and controlled testing to avoid predator attraction or behavioural disruption.</td></tr>
                <tr><td><strong class="cream">Waterproof Sensors, Anchoring &amp; Telemetry Gateway</strong></td><td><span class="badge badge-planned">PLANNED</span></td><td>Hardware interface contract separated in code; real field sensors, enclosures, and gateway integration are not yet built or flood-tested.</td></tr>
                <tr><td><strong class="cream">Flood-Powered Micro-Hydropower Supplement</strong></td><td><span class="badge badge-planned">PLANNED</span></td><td>Exploratory energy option for suitable sites; solar + battery storage remains the primary proposed power source.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    U.$('#arch-override-group').addEventListener('click', e => {
      const b = e.target.closest('[data-arch-ov]');
      if (!b) return;
      SX.engine.setLightOverride(b.getAttribute('data-arch-ov'));
    });

    mounted = true;
  }

  function render(state) {
    if (!mounted || !state || !state.readings) return;

    // Live 8-stage pipeline
    const pipeEl = U.$('#arch-pipeline-grid');
    if (pipeEl) {
      const stages = SX.dashboard.getPipelineStages(state);
      pipeEl.innerHTML = stages.map((s, i) => `
        <div class="arch-stage ${s.cls}">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px">
            <span class="mono muted" style="font-size:10px">STAGE ${s.num}</span>
            <span class="mono" style="font-size:10px;color:var(--teal)">${i < 7 ? '→ NEXT' : 'COMPLETE'}</span>
          </div>
          <div class="display" style="font-size:12.5px;font-weight:700;color:var(--cream);margin-bottom:5px">${s.full}</div>
          <div class="badge ${s.cls === 'st-crit' ? 'badge-crit' : s.cls === 'st-warn' ? 'badge-warn' : s.cls === 'st-active' || s.cls === 'st-ready' ? 'badge-ok' : 'badge-planned'}">${s.state}</div>
        </div>
      `).join('');
    }

    // Override buttons
    U.$$('#arch-override-group [data-arch-ov]').forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-arch-ov') === state.lights.override);
    });

    // Power readout
    U.setText(U.$('#arch-power-readout'), `Solar ${state.equipment.solarW.toFixed(1)} W · Load ${state.equipment.loadW.toFixed(1)} W · Batt ${Math.round(state.readings.battery)}%`);

    // Equipment health table
    const tb = U.$('#arch-eq-tbody');
    if (tb) {
      tb.innerHTML = (state.equipment.stations || []).map(eq => {
        const cls = eq.status === 'FLOOD STRESS' || eq.status === 'OFFLINE' ? 'badge-crit' : eq.status === 'DEGRADED' ? 'badge-warn' : 'badge-ok';
        const reading = eq.unit === '%' ? Math.round(eq.value) + ' %' : eq.value.toFixed(2) + ' m';
        return `<tr>
          <td class="mono"><strong class="cream">${eq.id}</strong></td>
          <td>${U.escape(eq.name)}</td>
          <td class="mono">${reading} <span class="muted">(SIM)</span></td>
          <td class="mono">${Math.round(eq.signal)}%</td>
          <td class="mono">${eq.groundDepth.toFixed(2)} m</td>
          <td class="muted">${eq.enclosure} · ${eq.anchor}</td>
          <td><span class="badge ${cls}">${eq.status}</span></td>
        </tr>`;
      }).join('');
    }
  }

  SX.architectureView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
