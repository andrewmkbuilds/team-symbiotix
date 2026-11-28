/* ==========================================================================
   Central Decision & Simulation Engine
   Consumes SensorReadings exclusively from the active DataSource
   (currently SimulatedSensorSource, always tagged dataMode: 'SIMULATED').

   Drives:
     - Flood-risk state machine (NORMAL / WATCH / WARNING / CRITICAL + RECEDING)
     - Safe escape route selection (highest dry clearance per habitat)
     - Pathway lighting controller (low-intensity, battery reserve, recovery mode,
       manual override)
     - Vegetation & soil protection risk model
     - Post-flood habitat restoration workflow
     - Experimental scent guidance state (default OFF)
     - Equipment health & stress monitoring
     - Rolling telemetry history & active alerts
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U, C = SX.CONST;

  let source = null;
  let timer = null;
  let prevFloodLevel = 0;
  let prevLightMode = 'STANDBY';
  let prevRainWarn = 'NONE';
  let prevSoilWarn = 'NONE';
  let prevVegStatus = 'STANDBY';
  let prevRestAvailable = false;
  let prevStressCount = 0;
  let prevBatteryWarn = 'OK';
  let prevSelected = {};

  function init() {
    source = SX.sources.create('simulated');
    seedInitialHistory();
    SX.wildlife.reset();
    evaluate(0, true);
    SX.eventLog.add('SYSTEM', 'INFO', 'Water level monitoring started', 'SYMBIOTIX Flood Response Console initialised in SIMULATED mode (no real hardware sensors connected).');
    SX.store.notify(true);
  }

  /** Pre-fill 24 quiet baseline ticks so live charts look continuous immediately on load. */
  function seedInitialHistory() {
    const st = SX.store.state;
    const baseT = st.sim.simTime;
    st.history = { t: [], water: [], rain: [], soil: [], temp: [], alertLevel: [], alertCount: [] };
    const rng = U.mulberry32(4242);
    for (let i = 24; i >= 1; i--) {
      const t = baseT - i * 60000;
      st.history.t.push(t);
      st.history.water.push(U.round(C.baseStage + 0.02 + (rng() - 0.5) * 0.03, 3));
      st.history.rain.push(U.round(2.0 + (rng() - 0.5) * 0.8, 2));
      st.history.soil.push(U.round(38 + (rng() - 0.5) * 1.2, 1));
      st.history.temp.push(U.round(26.4 + (rng() - 0.5) * 0.2, 2));
      st.history.alertLevel.push(0);
      st.history.alertCount.push(0);
    }
  }

  function start() {
    const st = SX.store.state;
    if (st.sim.running) return;
    st.sim.running = true;
    clearInterval(timer);
    timer = setInterval(() => tick(), C.tickMs);
    SX.eventLog.add('SYSTEM', 'INFO', 'Simulation started', 'Simulated sensor loop running at ' + st.sim.speed + 'x speed.');
    SX.store.notify(true);
  }

  function pause() {
    const st = SX.store.state;
    if (!st.sim.running) return;
    st.sim.running = false;
    clearInterval(timer);
    timer = null;
    SX.eventLog.add('SYSTEM', 'INFO', 'Simulation paused', 'Simulated telemetry paused at ' + U.fmtClock(st.sim.simTime, false) + '.');
    SX.store.notify(true);
  }

  function reset(silent) {
    clearInterval(timer);
    timer = null;
    source.reset();
    SX.store.reset();
    SX.wildlife.reset();
    prevFloodLevel = 0; prevLightMode = 'STANDBY'; prevRainWarn = 'NONE';
    prevSoilWarn = 'NONE'; prevVegStatus = 'STANDBY'; prevRestAvailable = false;
    prevStressCount = 0; prevBatteryWarn = 'OK'; prevSelected = {};
    seedInitialHistory();
    evaluate(0, true);
    if (!silent) {
      SX.eventLog.clear();
      SX.eventLog.add('SYSTEM', 'INFO', 'Simulation reset', 'All simulated sensors, pathways, vegetation status, and restoration zones reset to normal baseline.');
    }
    SX.store.notify(true);
  }

  function setSpeed(speed) {
    const st = SX.store.state;
    st.sim.speed = U.clamp(Number(speed) || 1, 0.5, 8);
    SX.store.notify(true);
  }

  function setInput(key, value) {
    const v = Number(value);
    if (Number.isNaN(v)) return;
    source.setInput(key, v);
    const st = SX.store.state;
    if (key === 'riseRate') st.inputs.riseRate = v;
    if (key === 'rainfall') st.inputs.rainfall = v;
    evaluate(0, false);
    SX.store.notify(true);
  }

  function setConfig(key, value) {
    const st = SX.store.state;
    if (key === 'dangerThreshold') {
      const v = U.clamp(Number(value), 1.8, 3.4);
      st.config.dangerThreshold = U.round(v, 2);
      if (st.config.criticalThreshold <= v + 0.5) st.config.criticalThreshold = U.round(Math.min(4.2, v + 0.8), 2);
      SX.eventLog.add('OPERATOR', 'INFO', 'Danger threshold updated', 'Configurable flood danger threshold set to ' + st.config.dangerThreshold.toFixed(2) + ' m.');
    } else if (key === 'recoveryMode') {
      if (['dim', 'off', 'hold'].includes(value)) {
        st.config.recoveryMode = value;
        SX.eventLog.add('OPERATOR', 'INFO', 'Lighting recovery mode changed', 'Post-flood pathway lighting recovery behaviour set to "' + value.toUpperCase() + '".');
      }
    } else if (key === 'lightIntensity') {
      st.config.lightIntensity = U.clamp(Number(value), 10, 40);
    }
    evaluate(0, false);
    SX.store.notify(true);
  }

  function setLightOverride(mode) {
    const st = SX.store.state;
    if (!['AUTO', 'FORCE_ON', 'FORCE_OFF'].includes(mode)) return;
    if (st.lights.override === mode) return;
    st.lights.override = mode;
    SX.eventLog.add('OPERATOR', mode === 'FORCE_OFF' ? 'WARNING' : 'INFO', 'Manual lighting override: ' + mode.replace('_', ' '),
      mode === 'AUTO' ? 'Pathway lighting returned to automatic flood-sensor control.'
      : mode === 'FORCE_ON' ? 'Operator forced low-intensity pathway lights ON via manual override.'
      : 'Operator forced pathway lights OFF via manual override.');
    evaluate(0, false);
    SX.store.notify(true);
  }

  function applyScenario(id, opts) {
    const sc = SX.SCENARIOS[id];
    if (!sc) return;
    const st = SX.store.state;
    const cur = source.getInputs();
    st.sim.scenario = id;

    if (sc.ensureFlooded) {
      if (!st.flood.occurred) {
        st.flood.occurred = true;
        st.flood.peak = Math.max(st.flood.peak, Math.max(cur.waterLevel, st.config.dangerThreshold + 0.55));
      }
      if (cur.waterLevel < st.config.dangerThreshold - 0.1) {
        source.setInput('waterLevel', st.config.dangerThreshold + 0.35);
      }
    }
    if (opts && opts.forceWater != null) source.setInput('waterLevel', opts.forceWater);
    else if (sc.waterLevel != null) source.setInput('waterLevel', sc.waterLevel);
    else if (sc.minWaterLevel != null && cur.waterLevel < sc.minWaterLevel) source.setInput('waterLevel', sc.minWaterLevel);

    if (opts && opts.forceSoil != null) source.setInput('soilMoisture', opts.forceSoil);
    else if (sc.soilMoisture != null) source.setInput('soilMoisture', sc.soilMoisture);

    source.setInput('riseRate', sc.riseRate);
    source.setInput('rainfall', sc.rainfall);
    source.model.autoStabilise = !!sc.autoStabilise;
    st.inputs.riseRate = sc.riseRate;
    st.inputs.rainfall = sc.rainfall;

    if (id === 'normal') {
      SX.wildlife.returnHome();
      st.flood.receding = false;
    }

    SX.eventLog.add('OPERATOR', id === 'critical_flood' ? 'CRITICAL' : (id === 'rapid_flood' || id === 'heavy_rain') ? 'WARNING' : 'INFO',
      'Scenario activated: ' + sc.label, sc.desc);

    evaluate(0, false);
    if (!st.sim.running) start();
    SX.store.notify(true);
  }

  function markFloodOccurred(peak) {
    const st = SX.store.state;
    st.flood.occurred = true;
    st.flood.peak = Math.max(st.flood.peak, peak || st.config.dangerThreshold + 0.6);
  }

  function enableAutoStabilise() {
    source.model.autoStabilise = true;
  }

  function forceEvaluate() {
    evaluate(0, false);
    SX.store.notify(true);
  }

  /* ---- Restoration actions ---- */
  function selectRestorationZone(zoneId) {
    const st = SX.store.state;
    const z = SX.terrain.restorationZones.find(r => r.id === zoneId);
    if (!z) return;
    st.restoration.selectedZone = zoneId;
    SX.store.notify(true);
  }

  function deploySeedCapsules(zoneId) {
    const st = SX.store.state;
    if (!st.restoration.available) {
      SX.eventLog.add('RESTORATION', 'WARNING', 'Restoration deployment blocked', 'Post-flood restoration is only available after floodwaters recede to safe conditions.');
      return false;
    }
    const id = zoneId || st.restoration.selectedZone;
    const z = SX.terrain.restorationZones.find(r => r.id === id);
    if (!z) return false;
    const assess = st.restoration.zoneAssessments.find(a => a.id === id);
    if (assess && !assess.suitable) {
      SX.eventLog.add('RESTORATION', 'WARNING', 'Zone still draining: ' + z.name, 'Water depth or saturation in ' + z.name + ' is still too high for simulated capsule deployment.');
      return false;
    }
    const existing = st.restoration.deployments.find(d => d.zoneId === id);
    if (existing) {
      existing.capsules += 24;
      existing.deployedAt = st.sim.simTime;
      SX.eventLog.add('RESTORATION', 'INFO', 'Additional seed capsules simulated (' + z.id + ')', 'Simulated deployment of +24 biodegradable capsules (' + z.mix + ') in ' + z.name + '. Conceptual simulation only — real restoration requires ecological field assessment.');
    } else {
      st.restoration.deployments.push({
        zoneId: id,
        zoneName: z.name,
        mix: z.mix,
        capsules: 36,
        deployedAt: st.sim.simTime,
        recoveryDay: 0,
        stage: 'Seeded (Day 0)'
      });
      SX.eventLog.add('RESTORATION', 'INFO', 'Seed capsule deployment simulated (' + z.id + ')', 'Simulated 36 biodegradable native-seed capsules (' + z.mix + ') deployed in ' + z.name + '. Conceptual model only; not field-tested.');
    }
    st.restoration.phase = 'DEPLOYED';
    evaluate(0, true);
    SX.store.notify(true);
    return true;
  }

  function setRestorationRecoveryDay(day) {
    const st = SX.store.state;
    const d = U.clamp(Number(day) || 0, 0, 365);
    st.restoration.timelineDay = d;
    st.restoration.deployments.forEach(dep => {
      dep.recoveryDay = d;
      dep.stage = recoveryStageLabel(d);
    });
    SX.store.notify(true);
  }

  function recoveryStageLabel(day) {
    if (day < 7) return 'Capsules settled · soil moisture imbibition';
    if (day < 30) return 'Early germination · biodegradable shell breakdown';
    if (day < 90) return 'Root-mat anchoring · pioneer native grass shoots';
    if (day < 180) return 'Ground cover establishing · erosion resistance rising';
    return 'Conceptual native vegetation recovery · field audit required';
  }

  /* ---- Experimental Scent actions ---- */
  function setScentAck(ack) {
    const st = SX.store.state;
    st.scent.acknowledged = !!ack;
    if (!ack && st.scent.enabled) {
      st.scent.enabled = false;
      SX.eventLog.add('SCENT', 'INFO', 'Experimental scent module disabled', 'Safety acknowledgement cleared; scent markers set to OFF.');
    }
    evaluate(0, false);
    SX.store.notify(true);
  }

  function setScentEnabled(enabled) {
    const st = SX.store.state;
    const on = !!enabled;
    if (on && !st.scent.acknowledged) {
      st.scent.acknowledged = true;
    }
    if (st.scent.enabled === on) return;
    st.scent.enabled = on;
    if (on) {
      if (st.scent.species === 'none') st.scent.species = 'cervids';
      SX.eventLog.add('SCENT', 'WARNING', 'Experimental scent guidance toggled ON', 'EXPERIMENTAL FEATURE enabled in simulation only. Not scientifically validated — scents could attract predators, confuse wildlife, or alter natural behaviour.');
    } else {
      SX.eventLog.add('SCENT', 'INFO', 'Experimental scent guidance toggled OFF', 'Experimental scent markers disabled (default safe state).');
    }
    evaluate(0, false);
    SX.store.notify(true);
  }

  function setScentSpecies(species) {
    const st = SX.store.state;
    st.scent.species = species || 'none';
    evaluate(0, false);
    SX.store.notify(true);
  }

  /* ---- Simulation tick ---- */
  function tick() {
    const st = SX.store.state;
    const dt = C.simMinutesPerTick * st.sim.speed;
    st.sim.tick++;
    st.sim.simMinutes += dt;
    st.sim.simTime += dt * 60000;
    st.sim.lastReadingReal = Date.now();

    const d = new Date(st.sim.simTime);
    const hour = d.getHours() + d.getMinutes() / 60;
    const loadW = C.baseLoadW + (st.lights.on ? C.lightsMaxW * (st.lights.intensity / 100) : 0);

    source.advance(dt, { loadW, hour, inundated: st.flood.inundated });

    if (source.model.justStabilised) {
      source.model.justStabilised = false;
      st.inputs.riseRate = 0;
      SX.eventLog.add('FLOOD', 'INFO', 'River stage stabilised near baseline', 'Receding floodwater returned near normal gauge level.');
    }

    evaluate(dt, false);
    recordHistory();
    SX.store.notify(false);
  }

  function computeTrend(arr, current, eps) {
    if (!arr || arr.length < 4) return 'steady';
    const prev = arr[Math.max(0, arr.length - 4)];
    const diff = current - prev;
    if (diff > eps) return 'rising';
    if (diff < -eps) return 'falling';
    return 'steady';
  }

  /** Core decision logic: evaluates all 5 SYMBIOTIX modules from current readings. */
  function evaluate(dt, silent) {
    const st = SX.store.state;
    const T = SX.terrain;
    const cfg = st.config;
    const r = source.read(st.sim.simTime);
    st.readings = r;
    st.meta.dataMode = r.dataMode;
    st.sim.lastReadingReal = Date.now();

    // Trends
    st.trend.water = r.riseRate > 0.35 ? 'rising' : r.riseRate < -0.35 ? 'falling' : computeTrend(st.history.water, r.waterLevel, 0.03);
    st.trend.rain = computeTrend(st.history.rain, r.rainfall, 2.5);
    st.trend.soil = computeTrend(st.history.soil, r.soilMoisture, 0.8);
    st.trend.temp = computeTrend(st.history.temp, r.temperature, 0.12);

    // 1. Flood-risk level with hysteresis
    const watchThr = cfg.dangerThreshold - cfg.watchOffset;
    const h = cfg.hysteresis;
    let level = prevFloodLevel;
    const w = r.waterLevel;
    if (w >= cfg.criticalThreshold) level = 3;
    else if (level === 3 && w < cfg.criticalThreshold - h) level = w >= cfg.dangerThreshold ? 2 : (w >= watchThr ? 1 : 0);
    else if (w >= cfg.dangerThreshold && level < 2) level = 2;
    else if (level === 2 && w < cfg.dangerThreshold - h) level = w >= watchThr ? 1 : 0;
    else if (w >= watchThr && level < 1) level = 1;
    else if (level === 1 && w < watchThr - h) level = 0;

    const statusNames = ['NORMAL', 'WATCH', 'WARNING', 'CRITICAL'];
    st.flood.level = level;
    st.flood.status = statusNames[level];
    st.flood.inundated = T.inundatedFraction(w);
    st.flood.receding = st.flood.occurred && r.riseRate < -0.5 && w < Math.max(st.flood.peak - 0.15, cfg.dangerThreshold + 0.5);
    if (level >= 2) {
      st.flood.occurred = true;
      st.flood.peak = Math.max(st.flood.peak, w);
      if (!st.flood.warningAt) st.flood.warningAt = st.sim.simTime;
    }

    if (!silent && level !== prevFloodLevel) {
      if (level === 1 && prevFloodLevel === 0) {
        SX.eventLog.add('FLOOD', 'WARNING', 'Water level rising (Flood Watch)', 'Simulated river gauge reached ' + w.toFixed(2) + ' m (Watch threshold ' + watchThr.toFixed(2) + ' m).');
      } else if (level === 2 && prevFloodLevel < 2) {
        SX.eventLog.add('FLOOD', 'WARNING', 'Flood threshold exceeded', 'Simulated water level reached ' + w.toFixed(2) + ' m, exceeding configurable danger threshold (' + cfg.dangerThreshold.toFixed(2) + ' m).');
        SX.eventLog.add('FLOOD', 'WARNING', 'Flood warning activated', 'Emergency flood response protocol engaged for low-lying floodplain habitats.');
      } else if (level === 3) {
        SX.eventLog.add('FLOOD', 'CRITICAL', 'Critical flood warning generated', 'Simulated river stage reached ' + w.toFixed(2) + ' m (Critical threshold ' + cfg.criticalThreshold.toFixed(2) + ' m). High inundation across floodplain.');
      } else if (level < prevFloodLevel && prevFloodLevel >= 2 && level <= 1) {
        SX.eventLog.add('FLOOD', 'INFO', 'Floodwater receding below danger threshold', 'Simulated water level dropped to ' + w.toFixed(2) + ' m. Flood warning clearing.');
      } else if (level === 0 && prevFloodLevel > 0) {
        SX.eventLog.add('FLOOD', 'INFO', 'Flood conditions cleared', 'Simulated water level returned to safe normal range (' + w.toFixed(2) + ' m).');
        st.flood.warningAt = null;
      }
    }
    prevFloodLevel = level;

    // Rainfall & soil threshold logging
    const rainWarn = r.rainfall >= 75 ? 'EXTREME' : r.rainfall >= 35 ? 'HEAVY' : r.rainfall >= 12 ? 'MODERATE' : 'NONE';
    if (!silent && rainWarn !== prevRainWarn) {
      if (rainWarn === 'HEAVY') SX.eventLog.add('SENSOR', 'WARNING', 'Rainfall intensity increased', 'Simulated rainfall reached ' + r.rainfall.toFixed(0) + ' mm/h (Heavy Rain warning).');
      else if (rainWarn === 'EXTREME') SX.eventLog.add('SENSOR', 'CRITICAL', 'Extreme rainfall intensity detected', 'Simulated rainfall surged to ' + r.rainfall.toFixed(0) + ' mm/h — rapid runoff expected.');
    }
    prevRainWarn = rainWarn;

    const soilWarn = r.soilMoisture >= 85 ? 'WATERLOGGED' : r.soilMoisture >= 68 ? 'SATURATED' : 'NORMAL';
    if (!silent && soilWarn !== prevSoilWarn) {
      if (soilWarn === 'WATERLOGGED') SX.eventLog.add('VEGETATION', 'WARNING', 'Soil waterlogging risk elevated', 'Simulated soil moisture reached ' + r.soilMoisture.toFixed(0) + '%. Prolonged waterlogging can deprive roots of oxygen.');
    }
    prevSoilWarn = soilWarn;

    // 2. Safe route selection (always computed; active when flood >= 2 or lights forced on)
    const selected = {}, clearance = {}, compromised = [], reason = {};
    T.habitats.forEach(hab => {
      const candidates = T.routes.filter(rt => rt.habitat === hab.id).map(rt => ({ rt, clr: T.routeClearance(rt, w) }));
      candidates.forEach(c => {
        clearance[c.rt.id] = U.round(c.clr, 2);
        if (c.clr < 0) compromised.push(c.rt.id);
      });
      // Prefer dry route with highest clearance (and natural spur tiebreak)
      candidates.sort((a, b) => b.clr - a.clr);
      const best = candidates[0];
      selected[hab.id] = best.rt.id;
      reason[hab.id] = best.clr >= 0
        ? best.rt.name + ' (+' + best.clr.toFixed(2) + ' m clearance)'
        : best.rt.name + ' (shallow inundation ' + Math.abs(best.clr).toFixed(2) + ' m — highest available)';
    });

    const routeActive = level >= 2 || st.lights.override === 'FORCE_ON';
    const newlyActivated = routeActive && !st.routes.active;
    st.routes = { active: routeActive, selected, clearance, compromised, reason };

    if (!silent && newlyActivated) {
      SX.eventLog.add('PATHWAY', 'INFO', 'Safe route highlighted', 'Highest-clearance corridors to naturally elevated ground selected across 4 habitat zones.');
    } else if (!silent && routeActive) {
      T.habitats.forEach(hab => {
        if (prevSelected[hab.id] && prevSelected[hab.id] !== selected[hab.id]) {
          SX.eventLog.add('PATHWAY', 'WARNING', 'Alternate corridor selected (' + hab.short + ')', 'Switched from ' + prevSelected[hab.id] + ' to ' + selected[hab.id] + ' for higher flood clearance.');
        }
      });
    }
    prevSelected = Object.assign({}, selected);

    // 3. Pathway lighting controller
    const bat = r.battery;
    let lightMode = 'STANDBY', lightOn = false, intensity = 0;

    if (bat <= cfg.cutoffBattery) {
      lightMode = 'OFFLINE (LOW BATT)'; lightOn = false; intensity = 0;
    } else if (st.lights.override === 'FORCE_OFF') {
      lightMode = 'MANUAL OFF'; lightOn = false; intensity = 0;
    } else if (st.lights.override === 'FORCE_ON') {
      lightMode = 'MANUAL ON'; lightOn = true; intensity = cfg.lightIntensity;
    } else if (level >= 2) {
      st.lights.recoveryRemaining = cfg.recoveryDuration;
      if (bat <= cfg.ecoBattery) { lightMode = 'ECO ACTIVE'; lightOn = true; intensity = Math.max(8, Math.round(cfg.lightIntensity * 0.55)); }
      else { lightMode = 'ACTIVE'; lightOn = true; intensity = cfg.lightIntensity; }
    } else if (st.lights.recoveryRemaining > 0 && st.flood.occurred) {
      if (cfg.recoveryMode === 'off') {
        st.lights.recoveryRemaining = 0; lightMode = 'STANDBY'; lightOn = false; intensity = 0;
      } else if (cfg.recoveryMode === 'hold') {
        lightMode = 'RECOVERY HOLD'; lightOn = true; intensity = Math.max(10, Math.round(cfg.lightIntensity * 0.7));
      } else {
        st.lights.recoveryRemaining = Math.max(0, st.lights.recoveryRemaining - dt);
        if (st.lights.recoveryRemaining > 0) {
          lightMode = 'RECOVERY DIM'; lightOn = true; intensity = Math.max(6, Math.round(cfg.lightIntensity * 0.4));
        } else { lightMode = 'STANDBY'; lightOn = false; intensity = 0; }
      }
    }

    // Count submerged markers on active routes
    let submergedMarkers = 0;
    if (lightOn) {
      Object.values(selected).forEach(rid => {
        const rt = T.route(rid);
        if (rt) rt.markers.forEach(m => { if (m.e + 0.35 < w) submergedMarkers++; });
      });
    }

    st.lights.mode = lightMode;
    st.lights.on = lightOn;
    st.lights.intensity = intensity;
    st.lights.submergedMarkers = submergedMarkers;

    if (!silent && lightMode !== prevLightMode) {
      if (lightMode === 'ACTIVE' || lightMode === 'ECO ACTIVE') {
        SX.eventLog.add('PATHWAY', 'INFO', 'Escape pathway lights activated', 'Low-intensity wildlife-conscious amber pathway beacons lit at ' + intensity + '% (' + lightMode + ').');
      } else if (lightMode === 'RECOVERY DIM' || lightMode === 'RECOVERY HOLD') {
        SX.eventLog.add('PATHWAY', 'INFO', 'Pathway lighting entered recovery state', 'Floodwaters receding — lighting stepped down to ' + lightMode + ' (' + intensity + '%).');
      } else if (lightMode === 'OFFLINE (LOW BATT)') {
        SX.eventLog.add('EQUIPMENT', 'CRITICAL', 'Pathway lights offline — battery reserve', 'Simulated battery dropped to ' + bat.toFixed(0) + '%. Lighting suspended to preserve sensor telemetry.');
      } else if (lightMode === 'STANDBY' && (prevLightMode === 'RECOVERY DIM' || prevLightMode === 'ACTIVE')) {
        SX.eventLog.add('PATHWAY', 'INFO', 'Pathway lights returned to standby', 'Corridor lights turned off to minimise ecological light impact.');
      }
    }
    prevLightMode = lightMode;

    // 4. Wildlife movement visualisation
    if (routeActive && lightOn) {
      SX.wildlife.setGuidance(true, selected, w);
    } else if (level === 0 && !lightOn && SX.wildlife.guided && st.sim.scenario === 'normal') {
      SX.wildlife.returnHome();
    } else {
      SX.wildlife.updateRisk(w);
    }
    if (dt > 0) SX.wildlife.update(dt);
    else {
      // ensure summary synced even on static jump
      SX.wildlife.update(0.0001);
    }

    // 5. Vegetation & Soil Protection
    const flowFactor = U.clamp((w - C.baseStage) / 2.2, 0, 1);
    const rainFactor = U.clamp(r.rainfall / 95, 0, 1);
    const satFactor = U.clamp((r.soilMoisture - 40) / 60, 0, 1);
    const erosionRisk = Math.round(U.clamp(flowFactor * 52 + rainFactor * 30 + satFactor * 18, 0, 100));
    if (r.soilMoisture >= 82 || w >= 2.2) st.vegetation.waterlogMinutes += dt;
    else st.vegetation.waterlogMinutes = Math.max(0, st.vegetation.waterlogMinutes - dt * 0.4);
    const waterlogRisk = Math.round(U.clamp(satFactor * 65 + U.clamp(st.vegetation.waterlogMinutes / 60, 0, 1) * 35, 0, 100));

    // Conceptual relative topsoil loss index (illustrative only — NOT field measurements)
    if (dt > 0 && erosionRisk > 25) {
      const baseRate = ((erosionRisk - 20) / 80) * 0.14 * dt;
      st.vegetation.lossUnprotected = U.clamp(st.vegetation.lossUnprotected + baseRate, 0, 100);
      st.vegetation.lossProtected = U.clamp(st.vegetation.lossProtected + baseRate * 0.28, 0, 100);
    }

    const vegZones = T.vegZones.map(z => {
      const depth = Math.max(0, w - z.e);
      let status = 'STABLE';
      if (depth > 1.2) status = 'SUBMERGED';
      else if (depth > 0.25) status = 'HIGH STRESS';
      else if (depth > 0 || r.soilMoisture >= 78) status = 'PROTECTED / WET';
      return Object.assign({}, z, { depth: U.round(depth, 2), status, protected: z.measures.length > 0 });
    });

    const instStates = T.installations.map(inst => {
      const depth = Math.max(0, w - inst.e);
      let status = 'STANDBY';
      if (depth > 1.45) status = 'HEAVY LOAD';
      else if (depth > 0.05 || erosionRisk >= 45) status = 'ENGAGED';
      else if (r.rainfall >= 30) status = 'ACTIVE RUNOFF';
      return Object.assign({}, inst, { depth: U.round(depth, 2), status });
    });

    const vegModuleStatus = instStates.some(i => i.status === 'HEAVY LOAD') ? 'HIGH LOAD'
      : instStates.some(i => i.status === 'ENGAGED') ? 'ENGAGED'
      : (erosionRisk >= 35 || r.soilMoisture >= 70) ? 'MONITORING' : 'STANDBY';

    st.vegetation.moduleStatus = vegModuleStatus;
    st.vegetation.erosionRisk = erosionRisk;
    st.vegetation.waterlogRisk = waterlogRisk;
    st.vegetation.zones = vegZones;
    st.vegetation.installations = instStates;

    if (!silent && vegModuleStatus !== prevVegStatus && (vegModuleStatus === 'ENGAGED' || vegModuleStatus === 'HIGH LOAD')) {
      SX.eventLog.add('VEGETATION', vegModuleStatus === 'HIGH LOAD' ? 'WARNING' : 'INFO',
        'Vegetation protection status updated: ' + vegModuleStatus,
        'Erosion risk ' + erosionRisk + '%, soil saturation ' + Math.round(r.soilMoisture) + '%. Proposed root mats, erosion barriers, and bio-buffers operating under ' + vegModuleStatus.toLowerCase() + ' conditions.');
    }
    prevVegStatus = vegModuleStatus;

    // 6. Post-flood Habitat Restoration
    const restAvailable = st.flood.occurred && level === 0 && w < watchThr;
    st.restoration.available = restAvailable;
    if (!restAvailable) {
      st.restoration.phase = st.flood.occurred ? 'AWAITING DRAINAGE' : 'LOCKED';
    } else if (st.restoration.deployments.length > 0) {
      st.restoration.phase = 'DEPLOYED';
    } else {
      st.restoration.phase = 'AVAILABLE';
    }
    if (st.restoration.timelineDay == null) st.restoration.timelineDay = 0;

    st.restoration.zoneAssessments = T.restorationZones.map(z => {
      const depth = Math.max(0, w - z.e);
      const exposed = st.flood.occurred && st.flood.peak > z.e;
      const deployed = st.restoration.deployments.find(d => d.zoneId === z.id);
      const suitable = restAvailable && depth < 0.08 && r.soilMoisture < 88;
      let status = 'PRE-FLOOD';
      if (deployed) status = 'SEEDED (' + deployed.capsules + ' caps)';
      else if (depth >= 0.08) status = 'FLOODED (' + depth.toFixed(2) + ' m)';
      else if (suitable) status = 'READY FOR DEPLOYMENT';
      else if (st.flood.occurred) status = 'DRAINING';
      return Object.assign({}, z, { depth: U.round(depth, 2), exposed, suitable, status, deployed: !!deployed, capsules: deployed ? deployed.capsules : 0 });
    });

    if (!silent && restAvailable && !prevRestAvailable) {
      SX.eventLog.add('RESTORATION', 'INFO', 'Restoration mode enabled', 'Floodwaters returned to safe levels (' + w.toFixed(2) + ' m). Post-flood habitat restoration zones are now available for conceptual seed-capsule deployment.');
    }
    prevRestAvailable = restAvailable;

    // 7. Experimental Scent Guidance (strictly OFF unless explicitly toggled)
    if (!st.scent.enabled) {
      st.scent.markerStatus = 'DISABLED';
    } else if (level >= 2) {
      st.scent.markerStatus = 'EXPERIMENTAL SIMULATED PULSE';
    } else {
      st.scent.markerStatus = 'EXPERIMENTAL STANDBY';
    }

    // 8. Equipment Health & Power
    let stressCount = 0, online = 0;
    const eqStations = T.stations.map(meta => {
      const sr = r.stations.find(x => x.id === meta.id) || { value: 0, unit: '', signal: 95, housingWet: false, groundDepth: 0 };
      let status = 'NOMINAL';
      if (bat <= 3) status = 'OFFLINE';
      else if (sr.housingWet) { status = 'FLOOD STRESS'; stressCount++; }
      else if (sr.signal < 68 || sr.groundDepth > meta.mast * 0.75) { status = 'DEGRADED'; stressCount++; }
      if (status !== 'OFFLINE') online++;
      return Object.assign({}, meta, sr, { status, enclosure: 'IP68 proposed', anchor: 'Deep-stake proposed' });
    });
    const loadW = C.baseLoadW + (lightOn ? C.lightsMaxW * (intensity / 100) : 0);
    st.equipment = { stations: eqStations, stressCount, online, total: eqStations.length, solarW: U.round(r.solarW, 1), loadW: U.round(loadW, 1) };

    if (!silent && stressCount > prevStressCount) {
      const stressed = eqStations.filter(x => x.status !== 'NOMINAL').map(x => x.id).join(', ');
      SX.eventLog.add('EQUIPMENT', 'WARNING', 'Equipment operating under flood stress', 'Station(s) ' + stressed + ' experiencing high water/debris load. Waterproof enclosure and anchoring integrity monitored (simulated).');
    }
    prevStressCount = stressCount;

    const batWarn = bat <= cfg.cutoffBattery ? 'CRITICAL' : bat <= cfg.ecoBattery ? 'LOW' : 'OK';
    if (!silent && batWarn !== prevBatteryWarn && batWarn !== 'OK') {
      SX.eventLog.add('EQUIPMENT', batWarn === 'CRITICAL' ? 'CRITICAL' : 'WARNING', 'Battery reserve ' + batWarn.toLowerCase(), 'Simulated solar-battery bank at ' + Math.round(bat) + '%.');
    }
    prevBatteryWarn = batWarn;

    // 9. Active Alerts list
    const alerts = [];
    if (level === 3) alerts.push({ id: 'flood-crit', severity: 'CRITICAL', category: 'FLOOD', title: 'CRITICAL FLOOD LEVEL', detail: 'River stage ' + w.toFixed(2) + ' m exceeds critical threshold (' + cfg.criticalThreshold.toFixed(2) + ' m).' });
    else if (level === 2) alerts.push({ id: 'flood-warn', severity: 'WARNING', category: 'FLOOD', title: 'FLOOD WARNING ACTIVE', detail: 'River stage ' + w.toFixed(2) + ' m exceeds danger threshold (' + cfg.dangerThreshold.toFixed(2) + ' m). Escape pathways lit.' });
    else if (level === 1) alerts.push({ id: 'flood-watch', severity: 'WARNING', category: 'FLOOD', title: 'FLOOD WATCH', detail: 'Water rising toward danger threshold (' + w.toFixed(2) + ' m / ' + cfg.dangerThreshold.toFixed(2) + ' m).' });

    if (rainWarn === 'EXTREME') alerts.push({ id: 'rain-ext', severity: 'CRITICAL', category: 'SENSOR', title: 'EXTREME RAINFALL', detail: r.rainfall.toFixed(0) + ' mm/h simulated downpour.' });
    else if (rainWarn === 'HEAVY') alerts.push({ id: 'rain-hvy', severity: 'WARNING', category: 'SENSOR', title: 'HEAVY RAINFALL', detail: r.rainfall.toFixed(0) + ' mm/h simulated rainfall.' });

    if (soilWarn === 'WATERLOGGED') alerts.push({ id: 'soil-wl', severity: 'WARNING', category: 'VEGETATION', title: 'WATERLOGGING RISK', detail: 'Soil moisture ' + Math.round(r.soilMoisture) + '% — prolonged oxygen deprivation risk to roots.' });
    if (stressCount > 0) alerts.push({ id: 'eq-stress', severity: 'WARNING', category: 'EQUIPMENT', title: 'EQUIPMENT UNDER STRESS (' + stressCount + ')', detail: eqStations.filter(x => x.status !== 'NOMINAL').map(x => x.id).join(', ') + ' experiencing high water pressure.' });
    if (batWarn !== 'OK') alerts.push({ id: 'batt-low', severity: batWarn === 'CRITICAL' ? 'CRITICAL' : 'WARNING', category: 'EQUIPMENT', title: 'LOW BATTERY (' + Math.round(bat) + '%)', detail: batWarn === 'CRITICAL' ? 'Lights suspended to preserve sensors.' : 'Pathway lighting switched to ECO power mode.' });
    if (st.scent.enabled) alerts.push({ id: 'scent-exp', severity: 'WARNING', category: 'SCENT', title: 'EXPERIMENTAL SCENT MODULE ON', detail: 'Unvalidated experimental feature active in simulation only.' });

    st.alerts = alerts;
  }

  function recordHistory() {
    const st = SX.store.state, h = st.history, r = st.readings;
    const maxSev = st.alerts.some(a => a.severity === 'CRITICAL') ? 2 : st.alerts.some(a => a.severity === 'WARNING') ? 1 : 0;
    h.t.push(st.sim.simTime);
    h.water.push(U.round(r.waterLevel, 3));
    h.rain.push(U.round(r.rainfall, 2));
    h.soil.push(U.round(r.soilMoisture, 1));
    h.temp.push(U.round(r.temperature, 2));
    h.alertLevel.push(maxSev);
    h.alertCount.push(st.alerts.length);
    if (h.t.length > C.historyLength) {
      h.t.shift(); h.water.shift(); h.rain.shift(); h.soil.shift(); h.temp.shift(); h.alertLevel.shift(); h.alertCount.shift();
    }
  }

  SX.engine = {
    init, start, pause, reset, tick, setSpeed, setInput, setConfig,
    setLightOverride, applyScenario, markFloodOccurred, enableAutoStabilise, forceEvaluate,
    selectRestorationZone, deploySeedCapsules, setRestorationRecoveryDay, recoveryStageLabel,
    setScentAck, setScentEnabled, setScentSpecies,
    getInputs: () => source ? source.getInputs() : null
  };
})(typeof window !== 'undefined' ? window : globalThis);
