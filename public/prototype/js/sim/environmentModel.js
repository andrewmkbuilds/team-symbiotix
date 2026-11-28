/* ==========================================================================
   VIRTUAL ENVIRONMENT MODEL  (SIMULATION ONLY)
   A simple, time-compressed hydrological toy model used to generate
   plausible-looking sample data for the demonstration. It is NOT a
   calibrated scientific flood model and must not be used for real decisions.

   Water level W (m, gauge datum) evolves as:
     dW/dt = riseRate + runoff(rain, soil) − drainage·(W − base)
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U, C = SX.CONST;

  const K_DRAIN = 0.04;            // 1/min — relaxation towards base stage

  function EnvironmentModel() { this.reset(); }

  EnvironmentModel.prototype.reset = function () {
    this.W = C.baseStage + 0.02;
    this.riseRate = 0;             // cm/min — upstream inflow trend (control input)
    this.rain = 2;                 // mm/h (control input)
    this.soil = 38;                // % volumetric (approx.)
    this.temp = 26.4;              // °C
    this.battery = 86;             // %
    this.lastW = this.W;
    this.measuredRise = 0;         // cm/min (smoothed)
    this.solarW = 0;
    this.rng = U.mulberry32(20261124);
    this.autoStabilise = false;
  };

  /** Advance the model by dt simulated minutes. ctx: { loadW, hour, inundated } */
  EnvironmentModel.prototype.step = function (dt, ctx) {
    const sub = Math.max(1, Math.ceil(dt / 0.25)), h = dt / sub;
    const prevW = this.W;
    for (let i = 0; i < sub; i++) {
      const s = U.clamp(this.soil / 100, 0, 1);
      const runoff = (this.rain / 1000) * (0.25 + 0.65 * s);        // m/min
      const dW = this.riseRate / 100 + runoff - K_DRAIN * (this.W - C.baseStage);
      this.W = U.clamp(this.W + dW * h, C.minStage, C.maxStage);

      // Soil moisture relaxes towards a rain/flood-driven target; drains slowly
      const target = U.clamp(32 + 0.5 * this.rain + 45 * (ctx.inundated || 0), 0, 100);
      const k = target > this.soil ? 0.04 : 0.012;
      this.soil = U.clamp(this.soil + (target - this.soil) * k * h, 0, 100);

      // Temperature: mild diurnal cycle, cooled by rain
      const hr = ctx.hour + (i * h) / 60;
      const diurnal = 1.8 * Math.sin(((hr - 9) / 24) * 2 * Math.PI);
      const tTarget = 26.5 + diurnal - this.rain * 0.035;
      this.temp += (tTarget - this.temp) * 0.05 * h;

      // Solar + battery (simulated energy budget)
      const sun = hr % 24 > 6 && hr % 24 < 18 ? Math.sin(((hr % 24 - 6) / 12) * Math.PI) : 0;
      this.solarW = C.solarPeakW * sun * (1 - Math.min(0.85, this.rain / 120));
      const net = this.solarW - (ctx.loadW || C.baseLoadW);
      this.battery = U.clamp(this.battery + (net / 60 / C.batteryWh) * 100 * h, 0, 100);
    }
    // Auto-stabilise after a receding scenario reaches baseline
    if (this.autoStabilise && this.riseRate < 0 && this.W <= C.baseStage + 0.12) {
      this.riseRate = 0; this.autoStabilise = false; this.justStabilised = true;
    }
    const inst = ((this.W - prevW) * 100) / dt;
    this.measuredRise += (inst - this.measuredRise) * Math.min(1, 0.35 * dt);
  };

  /** Read noisy virtual-sensor values. */
  EnvironmentModel.prototype.sample = function () {
    const n = (a) => (this.rng() - 0.5) * 2 * a;
    return {
      waterLevel: U.clamp(this.W + n(0.004), 0, 6),
      riseRate: this.measuredRise + n(0.05),
      rainfall: Math.max(0, this.rain * (1 + n(0.03)) + n(0.15)),
      soilMoisture: U.clamp(this.soil + n(0.3), 0, 100),
      temperature: this.temp + n(0.05),
      battery: this.battery,
      solarW: this.solarW
    };
  };

  /* ---- Control inputs (simulation-only API) ---- */
  EnvironmentModel.prototype.set = function (key, value) {
    switch (key) {
      case 'waterLevel': this.W = U.clamp(value, C.minStage, C.maxStage); this.lastW = this.W; break;
      case 'riseRate': this.riseRate = value; this.autoStabilise = false; break;
      case 'rainfall': this.rain = Math.max(0, value); break;
      case 'soilMoisture': this.soil = U.clamp(value, 0, 100); break;
      case 'battery': this.battery = U.clamp(value, 0, 100); break;
    }
  };

  SX.EnvironmentModel = EnvironmentModel;
})(typeof window !== 'undefined' ? window : globalThis);
