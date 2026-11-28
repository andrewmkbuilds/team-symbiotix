/* ==========================================================================
   DATA SOURCES
   The decision engine only consumes "readings" objects that follow the
   SensorReadings contract below. Simulated data is produced exclusively by
   SimulatedSensorSource and is ALWAYS stamped dataMode: 'SIMULATED'.

   A future hardware adapter would implement the same interface:
     id, label, dataMode ('LIVE' only after verified integration), status,
     advance(dtMinutes, ctx), read() -> SensorReadings, setInput?(key, value)

   No hardware adapter exists in this prototype. The registry lists it as
   PLANNED so the UI can show it honestly, but it cannot be selected.

   SensorReadings = {
     dataMode, timestamp, waterLevel (m), riseRate (cm/min), rainfall (mm/h),
     soilMoisture (%), temperature (°C), battery (%), solarW (W),
     stations: [{ id, value, unit, signal (%), housingWet (bool) }]
   }
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  function SimulatedSensorSource() {
    this.id = 'simulated';
    this.label = 'Simulated sensor source (virtual environment)';
    this.dataMode = 'SIMULATED';
    this.status = 'SIMULATED';
    this.model = new SX.EnvironmentModel();
    this.rng = U.mulberry32(7);
  }
  SimulatedSensorSource.prototype.reset = function () { this.model.reset(); };
  SimulatedSensorSource.prototype.advance = function (dt, ctx) { this.model.step(dt, ctx); };
  SimulatedSensorSource.prototype.setInput = function (k, v) { this.model.set(k, v); };
  SimulatedSensorSource.prototype.getInputs = function () {
    const m = this.model;
    return { waterLevel: m.W, riseRate: m.riseRate, rainfall: m.rain, soilMoisture: m.soil, battery: m.battery };
  };
  SimulatedSensorSource.prototype.read = function (simTime) {
    const s = this.model.sample();
    const T = SX.terrain;
    const stations = T.stations.map(st => {
      const depth = s.waterLevel - st.e;
      const housingWet = depth > st.mast;
      let value, unit;
      if (st.type === 'gauge') { value = s.waterLevel + (this.rng() - 0.5) * 0.01; unit = 'm'; }
      else if (st.type === 'depth') { value = Math.max(0, depth); unit = 'm'; }
      else { value = s.soilMoisture; unit = '%'; }
      const signal = U.clamp(97 - s.rainfall * 0.17 - (housingWet ? 38 : 0) - (depth > 0 ? 6 : 0) - this.rng() * 4, 0, 100);
      return { id: st.id, value, unit, signal, housingWet, groundDepth: Math.max(0, depth) };
    });
    return Object.assign(s, { dataMode: 'SIMULATED', source: this.id, timestamp: simTime, stations });
  };

  SX.sources = {
    registry: [
      { id: 'simulated', label: 'Simulated sensor source', status: 'SIMULATED', available: true },
      { id: 'hardware', label: 'Field hardware adapter (water-level, rain, soil, power telemetry)', status: 'PLANNED', available: false,
        note: 'Not implemented. Requires real sensors, a gateway and verified integration before any reading may be shown as LIVE.' }
    ],
    create(id) {
      if (id === 'simulated') return new SimulatedSensorSource();
      throw new Error('Data source "' + id + '" is not implemented in this prototype.');
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
