/* ==========================================================================
   Interactive Floodplain Ecosystem Map
   - Layer 1 (Base Canvas): Pre-rendered topographic terrain (hillshaded relief,
     forest canopy texture, floodplain grassland, elevated safe-ground ridges,
     contour lines, river channel & seasonal oxbow beel).
   - Layer 2 (Water Canvas): Real-time animated floodwater spreading directly
     from terrain.getGrid() vs state.readings.waterLevel.
   - Layer 3 (SVG Overlay): Interactive habitats, elevated safe ground, escape
     corridors, pathway light markers, soil protection installations,
     restoration zones, optional experimental scent markers, sensor stations
     with live readouts, and representative wildlife icons.
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  const layers = {
    routes: true,
    wildlife: true,
    sensors: true,
    protection: true,
    restoration: true,
    scent: true
  };

  let baseCanvas, waterCanvas, svgEl, tooltipEl, stageEl;
  let waterImg = null, waterCtx = null;
  let renderedWaterLevel = -1;
  let animPhase = 0;
  let rafId = null;

  // Cached SVG element maps for smooth zero-flicker updates
  const refs = {
    groups: {},
    habitats: {},
    routes: {},
    markers: {},
    installations: {},
    restZones: {},
    scent: {},
    stations: {},
    animals: {}
  };

  function init() {
    baseCanvas = U.$('#map-base-canvas');
    waterCanvas = U.$('#map-water-canvas');
    svgEl = U.$('#map-overlay-svg');
    tooltipEl = U.$('#map-tooltip');
    stageEl = U.$('#map-stage');
    if (!baseCanvas || !waterCanvas || !svgEl) return;

    renderBaseTerrain();
    waterCtx = waterCanvas.getContext('2d');
    buildSvgOverlay();
    bindLayerToggles();

    // Smooth animation loop for water shimmer & wildlife interpolation
    function frame() {
      animPhase += 0.035;
      const st = SX.store.state;
      if (st && st.readings && document.getElementById('view-live').classList.contains('active')) {
        drawWater(st.readings.waterLevel, st.flood.level, animPhase);
        updateWildlifePositions();
      }
      rafId = requestAnimationFrame(frame);
    }
    rafId = requestAnimationFrame(frame);
  }

  /** Pre-render lush dark-forest topographic relief onto the static base canvas. */
  function renderBaseTerrain() {
    const T = SX.terrain;
    const ctx = baseCanvas.getContext('2d');
    const W = T.W, H = T.H;
    const img = ctx.createImageData(W, H);
    const data = img.data;
    const grid = T.getGrid();
    const GW = T.GW, GH = T.GH, step = T.GRID_STEP;

    // Helper: bilinear sample from elevation grid
    function sampleE(x, y) {
      const gx = U.clamp(x / step - 0.5, 0, GW - 1.001);
      const gy = U.clamp(y / step - 0.5, 0, GH - 1.001);
      const ix = gx | 0, iy = gy | 0;
      const fx = gx - ix, fy = gy - iy;
      const i00 = iy * GW + ix;
      const a = grid[i00], b = grid[i00 + 1], c = grid[i00 + GW], d = grid[i00 + GW + 1];
      return U.lerp(U.lerp(a, b, fx), U.lerp(c, d, fx), fy);
    }

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const e = sampleE(x, y);
        const ex = sampleE(Math.min(W - 1, x + 2), y) - sampleE(Math.max(0, x - 2), y);
        const ey = sampleE(x, Math.min(H - 1, y + 2)) - sampleE(x, Math.max(0, y - 2), y);
        // Subtle north-west hillshade
        const shade = U.clamp(1 + (-ex * 1.4 - ey * 1.2) * 0.65, 0.72, 1.28);

        // Biome colouring by elevation
        let r, g, b;
        if (e < 1.22) {
          // River bed / deep wetland channel
          r = 12; g = 34; b = 42;
        } else if (e < 2.15) {
          // Low-lying vulnerable silt / riverine marsh
          const t = (e - 1.22) / 0.93;
          r = U.lerp(20, 26, t); g = U.lerp(46, 58, t); b = U.lerp(40, 44, t);
        } else if (e < 3.4) {
          // Floodplain grassland & forest floor
          const t = (e - 2.15) / 1.25;
          r = U.lerp(24, 34, t); g = U.lerp(60, 74, t); b = U.lerp(43, 46, t);
        } else if (e < T.SAFE_ELEV) {
          // Sloping foothills & raised spurs
          const t = (e - 3.4) / (T.SAFE_ELEV - 3.4);
          r = U.lerp(36, 52, t); g = U.lerp(76, 94, t); b = U.lerp(48, 56, t);
        } else {
          // Naturally elevated safe ground plateau
          const t = U.clamp((e - T.SAFE_ELEV) / 3.2, 0, 1);
          r = U.lerp(56, 78, t); g = U.lerp(100, 122, t); b = U.lerp(62, 74, t);
        }

        // Contour line accent every 0.8 m above river
        const cMod = ((e - 1.2) % 0.8 + 0.8) % 0.8;
        const isContour = e > 1.35 && (cMod < 0.032);
        // Highlight SAFE_ELEV contour crisply
        const isSafeRim = Math.abs(e - T.SAFE_ELEV) < 0.045;

        r *= shade; g *= shade; b *= shade;
        if (isContour) { r += 10; g += 18; b += 12; }
        if (isSafeRim) { r = 110; g = 195; b = 138; }

        const idx = (y * W + x) * 4;
        data[idx] = U.clamp(r, 0, 255);
        data[idx + 1] = U.clamp(g, 0, 255);
        data[idx + 2] = U.clamp(b, 0, 255);
        data[idx + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    // Paint subtle forest canopy clusters in floodplain forest & ridge zones
    const rng = U.mulberry32(7711);
    ctx.save();
    for (let i = 0; i < 420; i++) {
      const tx = rng() * W, ty = rng() * H;
      const e = T.elevation(tx, ty);
      if (e < 2.05) continue;
      // Denser trees in east floodplain forest (x > 560) and ridges (e > 4.6)
      const forestBias = (tx > 560 && ty > 190 && ty < 395) || e > 4.6;
      if (!forestBias && rng() > 0.28) continue;
      const rad = 3 + rng() * 5.5;
      ctx.fillStyle = e > 4.6 ? 'rgba(92, 162, 108, 0.24)' : 'rgba(42, 114, 72, 0.28)';
      ctx.beginPath();
      ctx.arc(tx, ty, rad, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Subtle cartographic grid lines & labels on base canvas
    ctx.save();
    ctx.strokeStyle = 'rgba(134, 239, 172, 0.06)';
    ctx.lineWidth = 1;
    for (let gx = 100; gx < W; gx += 100) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke(); }
    for (let gy = 100; gy < H; gy += 100) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

    // Compass rose (bottom-left)
    ctx.translate(40, 575);
    ctx.strokeStyle = 'rgba(242, 237, 224, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(4, 2); ctx.lineTo(0, -1); ctx.lineTo(-4, 2); ctx.closePath();
    ctx.fillStyle = '#4ade80'; ctx.fill();
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.fillStyle = '#f2ede0'; ctx.textAlign = 'center';
    ctx.fillText('N', 0, -20);
    ctx.restore();
  }

  /** Render live elevation-accurate floodwater onto the water canvas. */
  function drawWater(stage, floodLevel, phase) {
    const T = SX.terrain;
    const W = T.W, H = T.H, GW = T.GW, GH = T.GH, step = T.GRID_STEP;
    const grid = T.getGrid();

    // Render water mask at grid resolution (250x155) onto offscreen canvas, then draw smoothly scaled
    if (!waterImg) {
      waterImg = document.createElement('canvas');
      waterImg.width = GW; waterImg.height = GH;
    }
    const levelChanged = Math.abs(stage - renderedWaterLevel) > 0.004;
    if (levelChanged || (Math.floor(phase * 10) % 3 === 0)) {
      renderedWaterLevel = stage;
      const octx = waterImg.getContext('2d');
      const img = octx.createImageData(GW, GH);
      const d = img.data;
      const waveOff = Math.sin(phase) * 0.018;

      for (let j = 0; j < GH; j++) {
        for (let i = 0; i < GW; i++) {
          const e = grid[j * GW + i];
          const depth = stage + waveOff * Math.sin(i * 0.18 + j * 0.14 + phase) - e;
          if (depth <= 0) continue;

          const idx = (j * GW + i) * 4;
          const t = U.clamp(depth / 2.2, 0, 1);
          // Shallow floodwater = bright translucent cyan-teal; deep = rich slate-blue; critical adds slight muddy tint
          const critTint = floodLevel >= 3 ? 16 : 0;
          let r = U.lerp(36, 14, t) + critTint * (1 - t);
          let g = U.lerp(158, 72, t);
          let b = U.lerp(186, 114, t);
          let a = U.lerp(125, 224, Math.pow(t, 0.55));

          // Animated shoreline foam / edge highlight
          if (depth < 0.14) {
            const edge = 1 - depth / 0.14;
            r = U.lerp(r, 155, edge * 0.65);
            g = U.lerp(g, 236, edge * 0.65);
            b = U.lerp(b, 248, edge * 0.65);
            a = Math.max(a, 165 * edge);
          }
          d[idx] = r; d[idx + 1] = g; d[idx + 2] = b; d[idx + 3] = a;
        }
      }
      octx.putImageData(img, 0, 0);
    }

    waterCtx.clearRect(0, 0, W, H);
    waterCtx.imageSmoothingEnabled = true;
    waterCtx.drawImage(waterImg, 0, 0, W, H);

    // Subtle animated river current streaks along main channel
    waterCtx.save();
    waterCtx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
    waterCtx.lineWidth = 1.4;
    waterCtx.lineCap = 'round';
    const speed = 18 + floodLevel * 12;
    for (let k = 0; k < 14; k++) {
      const rx = ((k * 78 + phase * speed) % (W + 60)) - 30;
      const ry = T.riverY(rx) + Math.sin(k * 2.1) * 5;
      waterCtx.beginPath();
      waterCtx.moveTo(rx, ry);
      waterCtx.lineTo(rx + 22, T.riverY(rx + 22) + Math.sin(k * 2.1) * 5);
      waterCtx.stroke();
    }
    waterCtx.restore();
  }

  /** Build the interactive SVG overlay once; subsequent updates only mutate attributes. */
  function buildSvgOverlay() {
    const T = SX.terrain;
    svgEl.innerHTML = '';

    // Defs: glow filters
    const defs = U.svg('defs');
    defs.innerHTML = `
      <filter id="glow-amber" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
      <filter id="glow-teal" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="3" result="b" />
        <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    `;
    svgEl.appendChild(defs);

    // Landmark text labels (always visible)
    const gLabels = U.svg('g', { id: 'layer-labels', 'pointer-events': 'none' });
    const riverLabel = U.svg('text', { x: 185, y: 448, fill: 'rgba(186,230,253,0.72)', 'font-size': 11, 'font-family': 'JetBrains Mono, monospace', 'letter-spacing': '0.18em' }, 'FLOODPLAIN RIVER CHANNEL  →');
    const beelLabel = U.svg('text', { x: 520, y: 268, 'text-anchor': 'middle', fill: 'rgba(186,230,253,0.62)', 'font-size': 9.5, 'font-family': 'JetBrains Mono, monospace' }, 'OXBOW BEEL');
    gLabels.append(riverLabel, beelLabel);
    svgEl.appendChild(gLabels);

    // Elevated Safe Ground badges
    const gSafe = U.svg('g', { id: 'layer-safe' });
    T.safeZones.forEach(sz => {
      const grp = U.svg('g', { class: 'map-interactive', style: 'cursor:pointer' });
      const ring = U.svg('circle', { cx: sz.x, cy: sz.y, r: 22, fill: 'rgba(74,222,128,0.14)', stroke: '#86efac', 'stroke-width': 1.5, 'stroke-dasharray': '4 3' });
      const dot = U.svg('circle', { cx: sz.x, cy: sz.y, r: 5, fill: '#4ade80' });
      const bg = U.svg('rect', { x: sz.x - 66, y: sz.y + 10, width: 132, height: 18, rx: 4, fill: 'rgba(8,16,13,0.82)', stroke: 'rgba(134,239,172,0.45)', 'stroke-width': 0.8 });
      const txt = U.svg('text', { x: sz.x, y: sz.y + 22, 'text-anchor': 'middle', fill: '#dcfce7', 'font-size': 9.5, 'font-weight': 700, 'font-family': 'JetBrains Mono, monospace' }, '▲ ' + sz.name.toUpperCase());
      grp.append(ring, dot, bg, txt);
      bindHover(grp, () => ({
        title: 'Elevated Safe Ground: ' + sz.name,
        body: 'Naturally elevated ridge (~' + T.elevation(sz.x, sz.y).toFixed(1) + ' m datum). Remains dry above maximum simulated flood stage.'
      }));
      gSafe.appendChild(grp);
    });
    svgEl.appendChild(gSafe);

    // Habitat zones
    const gHab = U.svg('g', { id: 'layer-habitats' });
    T.habitats.forEach(hab => {
      const grp = U.svg('g', { style: 'cursor:pointer' });
      const ell = U.svg('ellipse', { cx: hab.x, cy: hab.y, rx: hab.rx, ry: hab.ry, fill: 'rgba(74,222,128,0.10)', stroke: '#4ade80', 'stroke-width': 1.3, 'stroke-dasharray': '5 4' });
      const lbl = U.svg('text', { x: hab.x, y: hab.y + hab.ry + 13, 'text-anchor': 'middle', fill: '#e2f2e7', 'font-size': 10, 'font-weight': 600, 'font-family': 'Plus Jakarta Sans, sans-serif' }, hab.name);
      grp.append(ell, lbl);
      bindHover(grp, () => {
        const st = SX.store.state;
        const w = st.readings ? st.readings.waterLevel : 1.2;
        const e = T.elevation(hab.x, hab.y);
        const depth = Math.max(0, w - e);
        const sel = st.routes.selected[hab.id] || '—';
        return {
          title: 'Habitat ' + hab.id + ': ' + hab.name,
          body: 'Species: ' + hab.species + '. Elevation: ' + e.toFixed(2) + ' m. Flood depth: ' + depth.toFixed(2) + ' m. Designated route: ' + sel + '.'
        };
      });
      refs.habitats[hab.id] = { grp, ell, lbl };
      gHab.appendChild(grp);
    });
    svgEl.appendChild(gHab);

    // Restoration Zones layer
    const gRest = U.svg('g', { id: 'layer-restoration' });
    refs.groups.restoration = gRest;
    T.restorationZones.forEach(rz => {
      const grp = U.svg('g', { style: 'cursor:pointer' });
      const circ = U.svg('circle', { cx: rz.x, cy: rz.y, r: rz.r, fill: 'rgba(45,212,191,0.08)', stroke: '#2dd4bf', 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
      const seeds = U.svg('g');
      // Conceptual biodegradable seed capsule / sprout dots (hidden until deployed)
      for (let k = 0; k < 7; k++) {
        const ang = (k / 7) * Math.PI * 2 + 0.4;
        const dist = k === 0 ? 0 : rz.r * 0.52;
        seeds.appendChild(U.svg('circle', { cx: rz.x + Math.cos(ang) * dist, cy: rz.y + Math.sin(ang) * dist, r: 3, fill: '#4ade80', opacity: 0 }));
      }
      const tag = U.svg('text', { x: rz.x, y: rz.y - rz.r - 4, 'text-anchor': 'middle', fill: '#99f6e4', 'font-size': 9, 'font-family': 'JetBrains Mono, monospace' }, rz.id);
      grp.append(circ, seeds, tag);
      bindHover(grp, () => {
        const a = (SX.store.state.restoration.zoneAssessments || []).find(x => x.id === rz.id);
        return {
          title: 'Restoration Zone ' + rz.id + ': ' + rz.name,
          body: 'Status: ' + (a ? a.status : 'PRE-FLOOD') + '. Proposed native mix: ' + rz.mix + '. Click to open Restoration Console.'
        };
      });
      grp.addEventListener('click', () => {
        SX.engine.selectRestorationZone(rz.id);
        SX.router.go('restoration');
      });
      refs.restZones[rz.id] = { grp, circ, seeds, tag };
      gRest.appendChild(grp);
    });
    svgEl.appendChild(gRest);

    // Soil & Vegetation Protection Installations layer
    const gProt = U.svg('g', { id: 'layer-protection' });
    refs.groups.protection = gProt;
    T.installations.forEach(inst => {
      const grp = U.svg('g', { style: 'cursor:pointer' });
      let shape;
      if (inst.kind === 'barrier') {
        shape = U.svg('rect', { x: inst.x - 16, y: inst.y - 4, width: 32, height: 8, rx: 3, fill: '#065f46', stroke: '#34d399', 'stroke-width': 1.4 });
      } else if (inst.kind === 'rootmat') {
        shape = U.svg('rect', { x: inst.x - 11, y: inst.y - 7, width: 22, height: 14, rx: 3, fill: 'rgba(16,185,129,0.28)', stroke: '#6ee7b7', 'stroke-width': 1.3, 'stroke-dasharray': '2 2' });
      } else {
        shape = U.svg('polygon', { points: `${inst.x},${inst.y - 9} ${inst.x + 10},${inst.y + 7} ${inst.x - 10},${inst.y + 7}`, fill: 'rgba(45,212,191,0.28)', stroke: '#5eead4', 'stroke-width': 1.4 });
      }
      const lbl = U.svg('text', { x: inst.x, y: inst.y + 18, 'text-anchor': 'middle', fill: '#a7f3d0', 'font-size': 8.5, 'font-family': 'JetBrains Mono, monospace' }, inst.id);
      grp.append(shape, lbl);
      bindHover(grp, () => {
        const cur = (SX.store.state.vegetation.installations || []).find(x => x.id === inst.id);
        return {
          title: inst.id + ' — ' + inst.name,
          body: 'Type: ' + inst.kind.toUpperCase() + ' (PROPOSED). Status: ' + (cur ? cur.status : 'STANDBY') + '. Depth: ' + (cur ? cur.depth.toFixed(2) : '0.00') + ' m.'
        };
      });
      grp.addEventListener('click', () => SX.router.go('vegetation'));
      refs.installations[inst.id] = { grp, shape };
      gProt.appendChild(grp);
    });
    svgEl.appendChild(gProt);

    // Escape Routes + Pathway Light Markers layer
    const gRoutes = U.svg('g', { id: 'layer-routes' });
    refs.groups.routes = gRoutes;
    T.routes.forEach(rt => {
      const d = U.pathD(rt.poly.pts);
      const grp = U.svg('g', { style: 'cursor:pointer' });
      const glow = U.svg('path', { d, fill: 'none', stroke: '#fbbf24', 'stroke-width': 10, 'stroke-linecap': 'round', opacity: 0, filter: 'url(#glow-amber)' });
      const line = U.svg('path', { d, fill: 'none', stroke: 'rgba(167,243,208,0.25)', 'stroke-width': 2.2, 'stroke-dasharray': '5 5', 'stroke-linecap': 'round' });
      const pulse = U.svg('path', { d, fill: 'none', stroke: '#fef08a', 'stroke-width': 2.4, 'stroke-dasharray': '6 22', 'stroke-linecap': 'round', opacity: 0, class: 'route-flow' });
      grp.append(glow, line, pulse);

      const mEls = rt.markers.map(m => {
        const halo = U.svg('circle', { cx: m.x, cy: m.y, r: 8, fill: 'rgba(251,191,36,0.35)', opacity: 0 });
        const led = U.svg('circle', { cx: m.x, cy: m.y, r: 2.2, fill: '#475569', stroke: '#0f172a', 'stroke-width': 0.8 });
        grp.append(halo, led);
        return { halo, led, e: m.e };
      });

      bindHover(grp, () => {
        const st = SX.store.state;
        const clr = st.routes.clearance[rt.id];
        const isSel = Object.values(st.routes.selected || {}).includes(rt.id);
        return {
          title: rt.id + ' — ' + rt.name,
          body: (isSel ? 'SELECTED corridor. ' : 'Alternate corridor. ') + 'Min clearance above water: ' + (clr != null ? (clr >= 0 ? '+' : '') + clr.toFixed(2) + ' m' : '—') + '. Lights: ' + st.lights.mode + '.'
        };
      });

      refs.routes[rt.id] = { grp, glow, line, pulse, markers: mEls };
      gRoutes.appendChild(grp);
    });
    svgEl.appendChild(gRoutes);

    // Experimental Scent Markers layer (hidden unless enabled)
    const gScent = U.svg('g', { id: 'layer-scent' });
    refs.groups.scent = gScent;
    T.scentMarkers.forEach(sm => {
      const grp = U.svg('g', { style: 'cursor:pointer', opacity: 0 });
      const plume = U.svg('circle', { cx: sm.x, cy: sm.y, r: 16, fill: 'rgba(192,132,252,0.18)', stroke: '#c084fc', 'stroke-width': 1, 'stroke-dasharray': '2 3' });
      const dot = U.svg('circle', { cx: sm.x, cy: sm.y, r: 4, fill: '#d8b4fe' });
      grp.append(plume, dot);
      bindHover(grp, () => ({
        title: sm.id + ' — Experimental Scent Marker',
        body: 'EXPERIMENTAL — Not scientifically validated. Status: ' + SX.store.state.scent.markerStatus + '. Requires species-specific testing.'
      }));
      refs.scent[sm.id] = { grp, plume };
      gScent.appendChild(grp);
    });
    svgEl.appendChild(gScent);

    // Monitoring Stations layer (with live value pill!)
    const gSensors = U.svg('g', { id: 'layer-sensors' });
    refs.groups.sensors = gSensors;
    T.stations.forEach(stMeta => {
      const grp = U.svg('g', { style: 'cursor:pointer' });
      const ring = U.svg('circle', { cx: stMeta.x, cy: stMeta.y, r: 12, fill: 'rgba(14,165,233,0.18)', stroke: '#38bdf8', 'stroke-width': 1.5 });
      const core = U.svg('circle', { cx: stMeta.x, cy: stMeta.y, r: 5, fill: '#38bdf8', stroke: '#08100d', 'stroke-width': 1.4 });
      const pill = U.svg('rect', { x: stMeta.x - 36, y: stMeta.y - 31, width: 72, height: 17, rx: 4, fill: 'rgba(8,16,13,0.88)', stroke: 'rgba(56,189,248,0.55)', 'stroke-width': 0.9 });
      const txt = U.svg('text', { x: stMeta.x, y: stMeta.y - 19, 'text-anchor': 'middle', fill: '#e0f2fe', 'font-size': 9.5, 'font-weight': 700, 'font-family': 'JetBrains Mono, monospace' }, stMeta.id);
      grp.append(ring, core, pill, txt);
      bindHover(grp, () => {
        const eq = (SX.store.state.equipment.stations || []).find(x => x.id === stMeta.id);
        return {
          title: stMeta.id + ' — ' + stMeta.name + ' (SIMULATED)',
          body: 'Reading: ' + (eq ? eq.value.toFixed(eq.unit === '%' ? 0 : 2) + ' ' + eq.unit : '—') + ' · Signal: ' + (eq ? Math.round(eq.signal) + '%' : '—') + ' · Status: ' + (eq ? eq.status : 'NOMINAL') + '.'
        };
      });
      refs.stations[stMeta.id] = { grp, ring, core, pill, txt };
      gSensors.appendChild(grp);
    });
    svgEl.appendChild(gSensors);

    // Representative Wildlife layer
    const gWildlife = U.svg('g', { id: 'layer-wildlife' });
    refs.groups.wildlife = gWildlife;
    SX.wildlife.animals.forEach(a => {
      const grp = U.svg('g', { transform: `translate(${a.x.toFixed(1)}, ${a.y.toFixed(1)})`, style: 'cursor:pointer' });
      const halo = U.svg('circle', { cx: 0, cy: 0, r: a.small ? 10 : 12, fill: 'rgba(8,16,13,0.78)', stroke: '#86efac', 'stroke-width': 1.2 });
      const txt = U.svg('text', { x: 0, y: 4.5, 'text-anchor': 'middle', 'font-size': a.small ? 12 : 14 }, a.icon);
      grp.append(halo, txt);
      bindHover(grp, () => ({
        title: a.species + ' (Representative Icon)',
        body: 'State: ' + a.state.toUpperCase() + (a.flies ? ' (flies independently)' : a.route ? ' along ' + a.route.id : '') + '. Conceptual visual only — not validated real wildlife behaviour.'
      }));
      refs.animals[a.id] = { grp, halo, txt };
      gWildlife.appendChild(grp);
    });
    svgEl.appendChild(gWildlife);
  }

  /** Sync SVG styling and readouts with central store state. */
  function render(state) {
    if (!svgEl || !state.readings) return;
    const w = state.readings.waterLevel;
    const T = SX.terrain;

    // Map HUD badges
    U.setText(U.$('#map-inundated'), 'Floodplain submerged: ' + Math.round(state.flood.inundated * 100) + '%');
    U.setText(U.$('#map-stage-readout'), w.toFixed(2) + ' m');
    const riskEl = U.$('#map-risk-readout');
    if (riskEl) {
      U.setText(riskEl, state.flood.status);
      riskEl.style.color = state.flood.level === 3 ? '#fda4af' : state.flood.level === 2 ? '#fcd34d' : state.flood.level === 1 ? '#38bdf8' : '#4ade80';
    }
    const lb = U.$('#map-light-badge');
    if (lb) {
      U.setText(lb, 'LIGHTS: ' + state.lights.mode + (state.lights.on ? ' (' + state.lights.intensity + '%)' : ''));
      lb.className = 'badge ' + (state.lights.on ? 'badge-warn' : 'badge-proposed');
    }

    // Habitats: highlight affected habitats when water rises near/into them
    T.habitats.forEach(hab => {
      const ref = refs.habitats[hab.id];
      if (!ref) return;
      const depth = w - T.elevation(hab.x, hab.y);
      const flooded = depth > 0.05;
      const near = depth > -0.35;
      U.setAttr(ref.ell, 'stroke', flooded ? '#f43f5e' : near ? '#f59e0b' : '#4ade80');
      U.setAttr(ref.ell, 'fill', flooded ? 'rgba(244,63,94,0.18)' : near ? 'rgba(245,158,11,0.13)' : 'rgba(74,222,128,0.10)');
      U.toggleClass(ref.ell, 'hab-threat', flooded);
    });

    // Escape routes & pathway light markers
    const selectedIds = new Set(Object.values(state.routes.selected || {}));
    const lightsOn = state.lights.on;
    const intensityNorm = U.clamp(state.lights.intensity / 25, 0.25, 1);

    T.routes.forEach(rt => {
      const ref = refs.routes[rt.id];
      if (!ref) return;
      const isSel = selectedIds.has(rt.id);
      const isComp = state.routes.compromised.includes(rt.id);

      if (isSel && (state.routes.active || lightsOn)) {
        U.setAttr(ref.glow, 'opacity', lightsOn ? (0.48 * intensityNorm).toFixed(2) : '0.12');
        U.setAttr(ref.line, 'stroke', lightsOn ? '#fbbf24' : '#4ade80');
        U.setAttr(ref.line, 'stroke-width', '3.2');
        U.setAttr(ref.line, 'stroke-dasharray', 'none');
        U.setAttr(ref.pulse, 'opacity', lightsOn ? '0.92' : '0');
      } else if (isComp && state.flood.level >= 2) {
        U.setAttr(ref.glow, 'opacity', '0');
        U.setAttr(ref.line, 'stroke', 'rgba(244,63,94,0.45)');
        U.setAttr(ref.line, 'stroke-width', '1.8');
        U.setAttr(ref.line, 'stroke-dasharray', '3 5');
        U.setAttr(ref.pulse, 'opacity', '0');
      } else {
        U.setAttr(ref.glow, 'opacity', '0');
        U.setAttr(ref.line, 'stroke', isSel ? 'rgba(134,239,172,0.42)' : 'rgba(148,163,184,0.20)');
        U.setAttr(ref.line, 'stroke-width', isSel ? '2.1' : '1.4');
        U.setAttr(ref.line, 'stroke-dasharray', '5 5');
        U.setAttr(ref.pulse, 'opacity', '0');
      }

      ref.markers.forEach(m => {
        const sub = m.e + 0.35 < w;
        const lit = isSel && lightsOn;
        U.toggleClass(m.halo, 'beacon-glow', lit && !sub);
        m.halo.style.display = lit ? '' : 'none';
        U.setAttr(m.halo, 'opacity', lit ? (sub ? '0.2' : (0.72 * intensityNorm).toFixed(2)) : '0');
        U.setAttr(m.led, 'fill', lit ? (sub ? '#f43f5e' : '#fde047') : '#475569');
        U.setAttr(m.led, 'r', lit ? '3.3' : '2.1');
      });
    });

    // Soil protection installations
    (state.vegetation.installations || []).forEach(inst => {
      const ref = refs.installations[inst.id];
      if (!ref) return;
      const col = inst.status === 'HEAVY LOAD' ? '#f59e0b' : inst.status === 'ENGAGED' ? '#4ade80' : inst.status === 'ACTIVE RUNOFF' ? '#2dd4bf' : '#6ee7b7';
      U.setAttr(ref.shape, 'stroke', col);
      U.setAttr(ref.shape, 'stroke-width', inst.status === 'STANDBY' ? '1.3' : '2.2');
    });

    // Restoration zones
    const recDay = state.restoration.timelineDay || 0;
    (state.restoration.zoneAssessments || []).forEach(rz => {
      const ref = refs.restZones[rz.id];
      if (!ref) return;
      const isSelected = state.restoration.selectedZone === rz.id;
      const col = rz.deployed ? '#4ade80' : rz.suitable ? '#2dd4bf' : rz.depth > 0.08 ? '#f43f5e' : '#64748b';
      U.setAttr(ref.circ, 'stroke', col);
      U.setAttr(ref.circ, 'stroke-width', isSelected ? '2.4' : '1.3');
      U.setAttr(ref.circ, 'fill', rz.deployed ? `rgba(74,222,128,${(0.14 + Math.min(0.28, recDay / 900)).toFixed(2)})` : rz.suitable ? 'rgba(45,212,191,0.15)' : 'rgba(45,212,191,0.05)');
      const seedDots = ref.seeds.children;
      const rad = rz.deployed ? (2.5 + Math.min(4.5, (recDay / 365) * 4.5)) : 2.5;
      for (let i = 0; i < seedDots.length; i++) {
        U.setAttr(seedDots[i], 'opacity', rz.deployed ? '0.92' : '0');
        U.setAttr(seedDots[i], 'r', rad.toFixed(1));
      }
    });

    // Experimental scent markers (ONLY visible when toggled ON AND layer on)
    const scentOn = state.scent.enabled;
    Object.values(refs.scent).forEach(ref => {
      U.setAttr(ref.grp, 'opacity', scentOn ? '1' : '0');
      U.setAttr(ref.plume, 'r', state.scent.markerStatus.includes('PULSE') ? '22' : '14');
    });

    // Sensor stations
    (state.equipment.stations || []).forEach(eq => {
      const ref = refs.stations[eq.id];
      if (!ref) return;
      const col = eq.status === 'FLOOD STRESS' ? '#f43f5e' : eq.status === 'DEGRADED' ? '#f59e0b' : eq.status === 'OFFLINE' ? '#64748b' : '#38bdf8';
      U.setAttr(ref.ring, 'stroke', col);
      U.setAttr(ref.core, 'fill', col);
      U.setAttr(ref.pill, 'stroke', col);
      const valStr = eq.unit === '%' ? Math.round(eq.value) + '%' : eq.value.toFixed(2) + 'm';
      U.setText(ref.txt, eq.id + ' ' + valStr);
    });

    // Layer visibility
    Object.keys(layers).forEach(k => {
      if (refs.groups[k]) refs.groups[k].style.display = layers[k] ? '' : 'none';
    });

    updateWildlifePositions();
  }

  function updateWildlifePositions() {
    SX.wildlife.animals.forEach(a => {
      const ref = refs.animals[a.id];
      if (!ref) return;
      U.setAttr(ref.grp, 'transform', `translate(${a.x.toFixed(1)}, ${a.y.toFixed(1)})`);
      const stroke = a.state === 'safe' ? '#4ade80' : a.atRisk ? '#f43f5e' : a.state === 'moving' ? '#fbbf24' : '#94a3b8';
      U.setAttr(ref.halo, 'stroke', stroke);
    });
  }

  function bindLayerToggles() {
    const wrap = U.$('#map-layer-toggles');
    if (!wrap) return;
    wrap.addEventListener('click', e => {
      const btn = e.target.closest('[data-layer]');
      if (!btn) return;
      const k = btn.getAttribute('data-layer');
      layers[k] = !layers[k];
      btn.classList.toggle('on', layers[k]);
      render(SX.store.state);
    });
  }

  function bindHover(el, getInfo) {
    el.addEventListener('mouseenter', e => showTip(e, getInfo()));
    el.addEventListener('mousemove', e => moveTip(e));
    el.addEventListener('mouseleave', () => tooltipEl && tooltipEl.classList.remove('show'));
  }

  function showTip(e, info) {
    if (!tooltipEl || !info) return;
    tooltipEl.innerHTML = '<h4>' + U.escape(info.title) + '</h4><p>' + U.escape(info.body) + '</p>';
    tooltipEl.classList.add('show');
    moveTip(e);
  }

  function moveTip(e) {
    if (!tooltipEl || !stageEl) return;
    const rect = stageEl.getBoundingClientRect();
    let x = e.clientX - rect.left + 14;
    let y = e.clientY - rect.top + 14;
    if (x + 245 > rect.width) x = Math.max(8, x - 260);
    if (y + 95 > rect.height) y = Math.max(8, y - 100);
    tooltipEl.style.left = x + 'px';
    tooltipEl.style.top = y + 'px';
  }

  SX.mapView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
