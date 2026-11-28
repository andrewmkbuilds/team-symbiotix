/* ==========================================================================
   Experimental Scent-Based Guidance Module (#/scent)
   - Default OFF
   - Exact required warning:
     "EXPERIMENTAL FEATURE — Requires species-specific research and controlled
      testing before field use."
   - Safety warnings: predator attraction, wildlife confusion, behavioural
     interference.
   - Marked EXPERIMENTAL / Not Scientifically Validated.
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  const SPECIES_OPTIONS = [
    { id: 'none', name: 'None selected (Research placeholder)', note: 'No scent compound selected. Default safe configuration.' },
    { id: 'cervids', name: 'Floodplain deer / cervids (Conceptual study)', note: 'Species-specific olfactory cues are untested in flash-flood panic conditions and may fail or cause unintended avoidance.' },
    { id: 'bovids', name: 'Wild water buffalo (Conceptual study)', note: 'Requires wildlife biologist review; strong odours may trigger stress or attract large carnivores along the corridor.' },
    { id: 'small_mammals', name: 'Small floodplain mammals (Conceptual study)', note: 'Ground-level scent plumes disperse unpredictably in heavy monsoon rain and rising water.' }
  ];

  let mounted = false;

  function init() {
    const rootEl = U.$('#scent-root');
    if (!rootEl) return;
    rootEl.innerHTML = `
      <!-- Mandatory Experimental Feature Warning -->
      <div class="callout callout-exp" style="margin-bottom:14px;border-width:2px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <span class="badge badge-experimental">EXPERIMENTAL</span>
          <span class="badge badge-crit">NOT SCIENTIFICALLY VALIDATED</span>
          <span class="badge badge-planned">DISABLED BY DEFAULT</span>
        </div>
        <div style="font-size:15px;font-weight:700;color:#f5d0fe;margin-bottom:4px">
          EXPERIMENTAL FEATURE — Requires species-specific research and controlled testing before field use.
        </div>
        <div style="font-size:12.5px">
          Scent-based wildlife guidance is an <strong>unproven concept</strong>. It is disabled by default in this simulation and must never be represented as a validated or ready-to-deploy guidance technology.
        </div>
      </div>

      <div class="two-col">
        <!-- Control Panel -->
        <div class="panel">
          <div class="panel-head">
            <div class="panel-title">Experimental Scent Module Controls <span class="badge badge-experimental" id="scent-status-badge">DISABLED</span></div>
          </div>
          <div class="panel-body">
            <div class="callout callout-warn" style="margin-bottom:12px">
              <strong>Ecological Risk Warning:</strong> Artificial or concentrated scent markers could:
              <ul style="margin:6px 0 0 18px;padding:0">
                <li><strong>Attract predators</strong> to concentrated wildlife escape routes.</li>
                <li><strong>Confuse wildlife</strong> or trigger alarm/flight away from safe high ground.</li>
                <li><strong>Interfere with natural behaviour</strong>, territory marking, mother–offspring bonding, and foraging.</li>
                <li><strong>Disperse unpredictably</strong> under monsoon winds and rising floodwaters.</li>
              </ul>
            </div>

            <label style="display:flex;align-items:flex-start;gap:9px;margin-bottom:14px;cursor:pointer;font-size:12.5px;color:var(--cream-dim)">
              <input id="scent-ack" type="checkbox" style="margin-top:3px;accent-color:#c084fc;width:16px;height:16px" />
              <span>I understand this module is <strong>EXPERIMENTAL</strong>, unvalidated, and for conceptual visual demonstration only.</span>
            </label>

            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border-radius:10px;background:var(--bg-inset);border:1px solid var(--border);margin-bottom:14px">
              <div>
                <strong class="cream" style="display:block">Scent Marker Activation (Simulation Only)</strong>
                <span class="muted" style="font-size:11.5px" id="scent-toggle-sub">Currently OFF (recommended default)</span>
              </div>
              <button class="switch-wrap" id="scent-toggle-btn" type="button" style="background:none;border:none;color:inherit;padding:0" aria-pressed="false">
                <span class="switch" id="scent-switch"></span>
                <span class="mono" id="scent-switch-lbl" style="font-size:12px;font-weight:700">OFF</span>
              </button>
            </div>

            <div style="margin-bottom:12px">
              <label for="scent-species" style="display:block;font-size:12px;color:var(--cream-dim);margin-bottom:6px">Conceptual Target Species Study Group</label>
              <select class="select-input" id="scent-species" style="width:100%">
                ${SPECIES_OPTIONS.map(s => `<option value="${s.id}">${U.escape(s.name)}</option>`).join('')}
              </select>
              <p class="muted" id="scent-species-note" style="font-size:12px;margin:8px 0 0"></p>
            </div>
          </div>
        </div>

        <!-- Status & Testing Governance -->
        <div class="panel">
          <div class="panel-head">
            <div class="panel-title">Scent Marker Status &amp; Validation Gate <span class="badge badge-experimental">UNVALIDATED</span></div>
          </div>
          <div class="panel-body">
            <div class="kpi-row" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:12px">
              <div class="kpi-card">
                <div class="kpi-k">Marker Status</div>
                <div class="kpi-v" id="scent-kpi-status" style="font-size:15px">DISABLED</div>
                <div class="kpi-s">Map markers hidden when OFF</div>
              </div>
              <div class="kpi-card">
                <div class="kpi-k">Testing Status</div>
                <div class="kpi-v" style="font-size:15px;color:#e9d5ff">NOT TESTED</div>
                <div class="kpi-s">Zero field or animal trials conducted</div>
              </div>
            </div>

            <div class="data-table-wrap" style="margin-bottom:12px">
              <table class="data-table">
                <thead><tr><th>Marker ID</th><th>Corridor</th><th>Status</th><th>Validation</th></tr></thead>
                <tbody id="scent-markers-tbody"></tbody>
              </table>
            </div>

            <div class="callout" style="font-size:12px">
              <strong>Required Research Before Any Field Trial (PLANNED):</strong>
              <ol style="margin:6px 0 0 18px;padding:0;line-height:1.6">
                <li>Peer-reviewed wildlife ethology consultation per target species.</li>
                <li>Controlled sanctuary behavioural ethics review &amp; predator-attraction assessment.</li>
                <li>Non-toxic, biodegradable, short-lived formulation verification.</li>
                <li>Independent permit approval from national park &amp; wildlife authorities.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    `;

    U.$('#scent-ack').addEventListener('change', e => SX.engine.setScentAck(e.target.checked));
    U.$('#scent-toggle-btn').addEventListener('click', () => {
      const cur = SX.store.state.scent.enabled;
      SX.engine.setScentEnabled(!cur);
    });
    U.$('#scent-species').addEventListener('change', e => SX.engine.setScentSpecies(e.target.value));

    mounted = true;
  }

  function render(state) {
    if (!mounted || !state) return;
    const sc = state.scent;

    U.$('#scent-ack').checked = !!sc.acknowledged;
    U.$('#scent-switch').classList.toggle('on', sc.enabled);
    U.$('#scent-toggle-btn').setAttribute('aria-pressed', sc.enabled ? 'true' : 'false');
    U.setText(U.$('#scent-switch-lbl'), sc.enabled ? 'ON (EXP)' : 'OFF');
    U.setText(U.$('#scent-toggle-sub'), sc.enabled ? 'Simulated experimental markers visible on map (unvalidated)' : 'Currently OFF (recommended default)');

    const sb = U.$('#scent-status-badge');
    U.setText(sb, sc.markerStatus);
    sb.className = 'badge ' + (sc.enabled ? 'badge-experimental' : 'badge-planned');
    U.setText(U.$('#scent-kpi-status'), sc.markerStatus);

    const sel = U.$('#scent-species');
    if (sel.value !== sc.species) sel.value = sc.species;
    const sp = SPECIES_OPTIONS.find(x => x.id === sc.species) || SPECIES_OPTIONS[0];
    U.setText(U.$('#scent-species-note'), sp.note);

    const tb = U.$('#scent-markers-tbody');
    if (tb) {
      tb.innerHTML = SX.terrain.scentMarkers.map(m => `
        <tr>
          <td class="mono"><strong class="cream">${m.id}</strong></td>
          <td class="mono">${m.route}</td>
          <td><span class="badge ${sc.enabled ? 'badge-experimental' : 'badge-planned'}">${sc.markerStatus}</span></td>
          <td><span class="badge badge-crit">UNVALIDATED</span></td>
        </tr>
      `).join('');
    }
  }

  SX.scentView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
