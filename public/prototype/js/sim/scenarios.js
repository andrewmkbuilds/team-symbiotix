/* ==========================================================================
   Simulation scenario presets & 9-step Guided Demonstration Mode script
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});

  SX.SCENARIOS = {
    normal: {
      id: 'normal',
      label: 'Normal Conditions',
      short: 'Normal',
      desc: 'Dry-season baseline below danger threshold. Pathway lights on standby; sensors monitoring normally.',
      waterLevel: 1.24,
      riseRate: 0.0,
      rainfall: 2,
      soilMoisture: 38,
      autoStabilise: false
    },
    heavy_rain: {
      id: 'heavy_rain',
      label: 'Heavy Rain',
      short: 'Heavy Rain',
      desc: 'Sustained monsoon downpour saturating floodplain soils and pushing river stage towards Watch level.',
      minWaterLevel: 1.55,
      riseRate: 1.4,
      rainfall: 54,
      autoStabilise: false
    },
    rapid_flood: {
      id: 'rapid_flood',
      label: 'Rapid Flood',
      short: 'Rapid Flood',
      desc: 'Fast-rising flash flood crossing the danger threshold, activating safe escape corridors and protection modules.',
      minWaterLevel: 2.05,
      riseRate: 5.5,
      rainfall: 86,
      autoStabilise: false
    },
    critical_flood: {
      id: 'critical_flood',
      label: 'Critical Flood',
      short: 'Critical Flood',
      desc: 'Severe floodplain inundation above critical level. Alternate spurs selected; low-lying sensor housings under stress.',
      minWaterLevel: 3.32,
      riseRate: 6.8,
      rainfall: 112,
      autoStabilise: false
    },
    receding: {
      id: 'receding',
      label: 'Flood Receding',
      short: 'Flood Receding',
      desc: 'Rainfall subsides and floodwater drains back toward baseline. Lighting enters recovery state and restoration unlocks.',
      ensureFlooded: true,
      riseRate: -7.5,
      rainfall: 4,
      autoStabilise: true
    }
  };

  /**
   * 9-step Guided Demonstration sequence matching Section 13 of specification.
   * Each step transitions the live simulation cleanly so visitors can follow
   * an entire flash-flood & restoration event with Next / Previous / Restart / Exit.
   */
  SX.DEMO_STEPS = [
    {
      num: 1,
      title: 'Normal ecosystem conditions',
      view: 'live',
      highlight: '#panel-map',
      badge: 'SIMULATED',
      text: 'Under calm conditions, simulated river levels stay around 1.2 m — well below the 2.5 m danger threshold. Wildlife remain in low-lying grassland and forest habitats, pathway lights stay off to avoid disturbing nocturnal animals, and solar panels charge the battery bank.',
      apply(engine) {
        engine.reset(true);
        engine.setSpeed(1);
        engine.start();
      }
    },
    {
      num: 2,
      title: 'Heavy rainfall begins',
      view: 'live',
      highlight: '#panel-sensors',
      badge: 'SIMULATED',
      text: 'Intense rainfall starts over the catchment (54 mm/h simulated). Soil moisture rises steadily, runoff accelerates, and the live rainfall and water-level charts begin trending upward while the event log records the shift.',
      apply(engine) {
        engine.setSpeed(2);
        engine.applyScenario('heavy_rain', { forceWater: 1.65, forceSoil: 58 });
        engine.start();
      }
    },
    {
      num: 3,
      title: 'Water levels rise',
      view: 'live',
      highlight: '#panel-charts',
      badge: 'SIMULATED',
      text: 'Floodwater climbs above 2.1 m into Flood Watch status. Low-lying oxbow margins begin filling on the ecosystem map, soil saturation crosses into wet conditions, and the monitoring pipeline shifts into heightened watch.',
      apply(engine) {
        engine.setSpeed(2);
        engine.setInput('rainfall', 74);
        engine.setInput('riseRate', 2.6);
        engine.setInput('waterLevel', 2.18);
        engine.setInput('soilMoisture', 74);
        engine.start();
      }
    },
    {
      num: 4,
      title: 'The danger threshold is reached',
      view: 'live',
      highlight: '#status-strip',
      badge: 'SIMULATED',
      text: 'River stage crosses the configurable 2.5 m danger threshold. The Flood-Risk Detection engine raises a Flood Warning alert in the top status strip and logs the threshold crossing automatically.',
      apply(engine) {
        engine.setSpeed(2);
        engine.setInput('rainfall', 88);
        engine.setInput('riseRate', 3.4);
        engine.setInput('waterLevel', 2.68);
        engine.setInput('soilMoisture', 82);
        engine.start();
      }
    },
    {
      num: 5,
      title: 'The escape pathway activates',
      view: 'live',
      highlight: '#panel-map',
      badge: 'PROPOSED · SIMULATED',
      text: 'The system evaluates terrain clearance for every corridor, selects dry routes toward naturally elevated ridges, and activates low-intensity, wildlife-conscious amber pathway lights powered by solar + battery storage.',
      apply(engine) {
        engine.setSpeed(2);
        engine.setInput('rainfall', 92);
        engine.setInput('riseRate', 2.0);
        engine.setInput('waterLevel', 3.05);
        engine.setInput('soilMoisture', 88);
        engine.start();
      }
    },
    {
      num: 6,
      title: 'Wildlife movement is visualised',
      view: 'live',
      highlight: '#panel-wildlife',
      badge: 'CONCEPTUAL VISUAL',
      text: 'Representative wildlife icons illustrate how animals could move along illuminated spurs toward naturally elevated safe ground. Note: this is a conceptual visualisation — real wildlife behaviour has not been tested and not all species follow artificial light.',
      apply(engine) {
        engine.setSpeed(4);
        engine.setInput('rainfall', 85);
        engine.setInput('riseRate', 0.8);
        engine.setInput('waterLevel', 3.25);
        engine.start();
      }
    },
    {
      num: 7,
      title: 'Vegetation protection modules respond',
      view: 'vegetation',
      highlight: '#veg-compare',
      badge: 'PROPOSED · SIMULATED',
      text: 'As floodwater spreads and soils become waterlogged, vulnerable vegetation zones escalate to high risk. Proposed native-plant root mats, erosion-control barriers, and elevated bio-buffers illustrate how fertile topsoil and roots could be stabilised.',
      apply(engine) {
        engine.setSpeed(2);
        engine.setInput('rainfall', 96);
        engine.setInput('riseRate', 0.5);
        engine.setInput('waterLevel', 3.58);
        engine.setInput('soilMoisture', 94);
        engine.start();
      }
    },
    {
      num: 8,
      title: 'Floodwater recedes',
      view: 'live',
      highlight: '#panel-map',
      badge: 'SIMULATED',
      text: 'Rainfall eases and river levels drain back below the danger threshold. Flood alerts clear gradually, pathway lighting enters its configurable low-dim recovery state, and the post-flood Restoration Module unlocks.',
      apply(engine) {
        engine.setSpeed(4);
        engine.markFloodOccurred(3.65);
        engine.setInput('waterLevel', 2.15);
        engine.setInput('rainfall', 4);
        engine.setInput('riseRate', -8.0);
        engine.enableAutoStabilise();
        engine.start();
      }
    },
    {
      num: 9,
      title: 'Habitat restoration begins',
      view: 'restoration',
      highlight: '#restoration-workflow',
      badge: 'CONCEPTUAL · PROPOSED',
      text: 'With water back to safe levels, affected restoration zones can be selected for simulated deployment of biodegradable native-seed capsules and viewed on a conceptual recovery timeline. Real restoration requires ecological field assessment and locally native seed selection.',
      apply(engine) {
        engine.setSpeed(2);
        engine.markFloodOccurred(3.65);
        engine.setInput('waterLevel', 1.32);
        engine.setInput('rainfall', 2);
        engine.setInput('riseRate', 0);
        engine.setInput('soilMoisture', 56);
        engine.forceEvaluate();
        if (!SX.store.state.restoration.selectedZone) {
          engine.selectRestorationZone('RZ-1');
        }
        engine.start();
      }
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
