/* ==========================================================================
   SYMBIOTIX | Flood Response Console — core configuration
   Global namespace + configuration + honesty status taxonomy.
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});

  SX.VERSION = '0.9.0-prototype';

  /** Status taxonomy used consistently across the whole application. */
  SX.STATUS = {
    SIMULATED: { label: 'SIMULATED', cls: 'simulated', desc: 'Working inside this software demonstration only.' },
    PROPOSED: { label: 'PROPOSED', cls: 'proposed', desc: 'Part of the intended solution. Not built or deployed.' },
    EXPERIMENTAL: { label: 'EXPERIMENTAL', cls: 'experimental', desc: 'Requires research and controlled testing.' },
    IN_DEVELOPMENT: { label: 'IN DEVELOPMENT', cls: 'indev', desc: 'Being developed but not complete.' },
    PLANNED: { label: 'PLANNED', cls: 'planned', desc: 'Intended for future implementation.' },
    TESTED: { label: 'TESTED', cls: 'tested', desc: 'Only used when an actual test has been performed and documented.' },
    VALIDATED: { label: 'VALIDATED', cls: 'validated', desc: 'Only used with appropriate supporting evidence.' }
  };

  /** Default simulation / decision configuration (user-adjustable in the UI). */
  SX.DEFAULT_CONFIG = {
    dangerThreshold: 2.5,      // m — flood warning + pathway activation
    criticalThreshold: 3.5,    // m — critical flood
    watchOffset: 0.5,          // m below danger => WATCH (elevated)
    hysteresis: 0.06,          // m — prevents status flicker
    lightIntensity: 20,        // % of fixture max — low-intensity by design
    lightColour: 'amber',      // long-wavelength amber proposed
    recoveryMode: 'dim',       // 'dim' | 'off' | 'hold'
    recoveryDuration: 45,      // simulated minutes of dim recovery lighting
    ecoBattery: 25,            // % — below this lights go to ECO (half intensity)
    cutoffBattery: 8           // % — below this lights go OFFLINE (sensor reserve)
  };

  /** Fixed physical constants of the fictional representative ecosystem. */
  SX.CONST = {
    baseStage: 1.2,            // m — normal river stage at gauge
    minStage: 0.6,
    maxStage: 4.6,             // m — top of simulated sensor range
    bankTop: 1.7,              // m — typical riverbank crest
    tickMs: 500,               // real ms between engine ticks
    simMinutesPerTick: 1,      // at 1x speed
    historyLength: 180,        // chart points kept
    batteryWh: 150,            // simulated pathway battery bank capacity
    solarPeakW: 40,
    baseLoadW: 1.8,
    lightsMaxW: 24,
    simStartHour: 4,
    simStartMinute: 30
  };

  SX.SPEEDS = [0.5, 1, 2, 4, 8];
})(typeof window !== 'undefined' ? window : globalThis);
