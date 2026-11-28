/* ==========================================================================
   Centralised state store (single source of truth) + event bus
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const C = SX.CONST;

  function initialState() {
    const start = new Date();
    start.setHours(C.simStartHour, C.simStartMinute, 0, 0);
    return {
      meta: { dataMode: 'SIMULATED', sourceId: 'simulated', hardwareConnected: false },
      sim: { running: false, speed: 1, simTime: start.getTime(), simMinutes: 0, tick: 0, scenario: 'normal', lastReadingReal: Date.now() },
      config: Object.assign({}, SX.DEFAULT_CONFIG),
      inputs: { riseRate: 0, rainfall: 2 },
      readings: null,
      trend: { water: 'steady', rain: 'steady', soil: 'steady', temp: 'steady' },
      flood: { level: 0, status: 'NORMAL', occurred: false, peak: 0, receding: false, warningAt: null, inundated: 0 },
      routes: { active: false, selected: {}, clearance: {}, compromised: [], reason: {} },
      lights: { mode: 'STANDBY', override: 'AUTO', on: false, intensity: 0, recoveryRemaining: 0, submergedMarkers: 0 },
      vegetation: { moduleStatus: 'STANDBY', erosionRisk: 0, waterlogRisk: 0, waterlogMinutes: 0, lossUnprotected: 0, lossProtected: 0, zones: [], installations: [] },
      restoration: { phase: 'LOCKED', available: false, selectedZone: null, deployments: [], zoneAssessments: [] },
      scent: { enabled: false, species: 'none', acknowledged: false, markerStatus: 'DISABLED' },
      equipment: { stations: [], stressCount: 0, online: 0, total: 0, solarW: 0, loadW: 0 },
      wildlife: { total: 0, moving: 0, arrived: 0, atRisk: 0, progress: 0, triggeredAt: null },
      alerts: [],
      history: { t: [], water: [], rain: [], soil: [], temp: [], alertLevel: [], alertCount: [] }
    };
  }

  const listeners = new Set();
  const bus = {};
  let state = initialState();
  let pending = false;

  SX.store = {
    get state() { return state; },
    reset() {
      const keepConfig = state.config, keepScent = { enabled: false, species: state.scent.species, acknowledged: false, markerStatus: 'DISABLED' };
      state = initialState();
      state.config = keepConfig; state.scent = keepScent;
      return state;
    },
    /** Subscribe to state changes. Callback receives (state). Returns unsubscribe fn. */
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    /** Notify subscribers (batched to one animation frame). */
    notify(immediate) {
      if (immediate) { listeners.forEach(fn => safe(fn, state)); return; }
      if (pending) return; pending = true;
      (root.requestAnimationFrame || setTimeout)(() => { pending = false; listeners.forEach(fn => safe(fn, state)); });
    },
    /** Lightweight pub/sub for discrete events (e.g. 'log', 'toast', 'route'). */
    on(evt, fn) { (bus[evt] = bus[evt] || new Set()).add(fn); return () => bus[evt].delete(fn); },
    emit(evt, payload) { (bus[evt] || []).forEach(fn => safe(fn, payload)); }
  };

  function safe(fn, arg) { try { fn(arg); } catch (e) { console.error('[SX] listener error', e); } }
})(typeof window !== 'undefined' ? window : globalThis);
