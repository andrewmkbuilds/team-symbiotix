/* ==========================================================================
   Terrain & ecosystem geometry — FICTIONAL REPRESENTATIVE ECOSYSTEM
   Inspired by flood-prone floodplain ecosystems (e.g. Kaziranga) but NOT a
   geographically accurate map of any real place.

   All elevations are in metres relative to the river-gauge datum, so they
   are directly comparable with the simulated water level (river stage).
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  const W = 1000, H = 620;

  function riverY(x) { return 405 + 38 * Math.sin(x / 140 + 0.6) + 16 * Math.sin(x / 57 + 2.1) - (x - 500) * 0.035; }
  function riverHalfWidth(x) { return 13 + 4 * Math.sin(x / 90 + 1.3); }

  // Seasonal tributary stream (flows from the north-east highland into the river)
  const TRIB = U.catmullRom([{ x: 800, y: 70 }, { x: 772, y: 150 }, { x: 742, y: 215 }, { x: 724, y: 290 }, { x: 712, y: riverY(712) }], 20);
  function distToTrib(x, y) {
    let best = 1e9;
    for (let i = 0; i < TRIB.length; i += 2) { const d = (TRIB[i].x - x) ** 2 + (TRIB[i].y - y) ** 2; if (d < best) best = d; }
    return Math.sqrt(best);
  }
  const g = (x, y, cx, cy, r) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (r * r));

  /** Pre-designated escape corridors. Each habitat has a primary + alternate.
      Some corridors follow natural raised spurs (higher ground fingers). */
  const routeDefs = [
    { id: 'RA1', name: 'Western Grassland Spur', habitat: 'H1', safe: 'SG1', spur: true, pts: [[300, 342], [282, 292], [252, 232], [222, 170], [190, 108]] },
    { id: 'RA2', name: 'Grassland–Beel Corridor', habitat: 'H1', safe: 'SG1', pts: [[300, 342], [345, 300], [352, 238], [300, 175], [215, 112]] },
    { id: 'RB1', name: 'Central Forest Corridor', habitat: 'H2', safe: 'SG2', lift: 0.55, pts: [[655, 300], [700, 262], [742, 222], [785, 160], [828, 112]] },
    { id: 'RB2', name: 'Forest Western Spur', habitat: 'H2', safe: 'SG2', spur: true, pts: [[655, 300], [640, 240], [662, 178], [722, 128], [812, 98]] },
    { id: 'RC1', name: 'Beel North Spur', habitat: 'H3', safe: 'SG1', spur: true, pts: [[445, 262], [428, 208], [378, 160], [300, 128], [220, 100]] },
    { id: 'RC2', name: 'Beel East Corridor', habitat: 'H3', safe: 'SG2', pts: [[445, 262], [520, 210], [612, 178], [705, 142], [808, 104]] },
    { id: 'RD1', name: 'South Bank Levee Track', habitat: 'H4', safe: 'SG3', lift: 0.75, pts: [[585, 512], [660, 520], [742, 536], [828, 560], [905, 584]] },
    { id: 'RD2', name: 'South Bank Upland Spur', habitat: 'H4', safe: 'SG3', spur: true, pts: [[585, 512], [632, 556], [722, 584], [822, 598], [905, 598]] }
  ];
  const SPURS = routeDefs.filter(r => r.spur || r.lift).map(r => {
    const s = U.catmullRom(r.pts.map(p => ({ x: p[0], y: p[1] })), 14);
    const poly = U.polylineWithLengths(s);
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    s.forEach(p => { minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y); });
    return { s, amp: r.lift || 1.45, along: poly.lens.map(l => l / poly.total), box: [minX - 40, maxX + 40, minY - 40, maxY + 40] };
  });
  function spurLift(x, y) {
    let lift = 0;
    for (const sp of SPURS) {
      if (x < sp.box[0] || x > sp.box[1] || y < sp.box[2] || y > sp.box[3]) continue;
      let best = 1e9, bi = 0;
      for (let i = 0; i < sp.s.length; i++) { const d = (sp.s[i].x - x) ** 2 + (sp.s[i].y - y) ** 2; if (d < best) { best = d; bi = i; } }
      const taper = U.smoothstep(0.06, 0.3, sp.along[bi]);
      lift = Math.max(lift, sp.amp * taper * Math.exp(-best / (17 * 17)));
    }
    return lift;
  }

  /** Elevation (m) at map coordinate (x, y). */
  function elevation(x, y) {
    const ry = riverY(x), hw = riverHalfWidth(x);
    const d = Math.abs(y - ry);
    let e;
    if (d < hw) e = 0.3 + 0.5 * (d / hw) ** 2;
    else {
      const bank = U.smoothstep(hw, hw + 26, d);
      const far = Math.max(0, d - hw - 26);
      e = 0.8 + 0.95 * bank + 2.0 * (1 - Math.exp(-far / (y < ry ? 140 : 125)));
    }
    // Naturally elevated ground
    e += 4.6 * g(x, y, 185, 35, 128);     // North-West Ridge
    e += 4.8 * g(x, y, 860, 42, 128);     // North-East Highland
    e += 4.6 * g(x, y, 990, 665, 150);    // South-East Ridge
    e += spurLift(x, y);                  // Natural raised spurs
    // Beel (oxbow wetland lake) depression
    e -= 1.6 * g(x, y, 520, 268, 58);
    // Tributary channel
    const dt = distToTrib(x, y);
    e -= 0.5 * Math.exp(-((dt / 8) ** 2));
    // Organic micro-relief
    e += 0.38 * (U.fbm(x / 95, y / 95, 4) - 0.5) + 0.1 * (U.fbm(x / 22 + 40, y / 22 + 9, 2) - 0.5);
    return Math.max(0.2, e);
  }

  /* ---- Precomputed elevation grid shared by engine + map water renderer ---- */
  const GRID_STEP = 4;
  const GW = Math.ceil(W / GRID_STEP), GH = Math.ceil(H / GRID_STEP);
  let grid = null;
  function getGrid() {
    if (grid) return grid;
    grid = new Float32Array(GW * GH);
    for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) grid[j * GW + i] = elevation(i * GRID_STEP + GRID_STEP / 2, j * GRID_STEP + GRID_STEP / 2);
    return grid;
  }
  /** Fraction of mapped land (excluding the normal river channel) below stage. */
  function inundatedFraction(stage) {
    const gr = getGrid(); let land = 0, wet = 0;
    const base = SX.CONST ? SX.CONST.baseStage : 1.2;
    for (let k = 0; k < gr.length; k++) { if (gr[k] > base) { land++; if (gr[k] < stage) wet++; } }
    return land ? wet / land : 0;
  }

  /* ---- Ecosystem features ---- */
  const SAFE_ELEV = 4.7; // m — ground above this is treated as naturally elevated safe ground

  const habitats = [
    { id: 'H1', name: 'Riverine Grassland', short: 'Grassland', x: 300, y: 342, rx: 78, ry: 40, species: 'Rhino · Water buffalo' },
    { id: 'H2', name: 'Floodplain Forest', short: 'Forest', x: 655, y: 300, rx: 74, ry: 42, species: 'Swamp deer · Elephant' },
    { id: 'H3', name: 'Beel Wetland Margin', short: 'Wetland', x: 445, y: 262, rx: 58, ry: 34, species: 'Wild boar · Ground-nesting birds' },
    { id: 'H4', name: 'South Bank Grassland', short: 'South bank', x: 585, y: 512, rx: 74, ry: 36, species: 'Hog deer · Small mammals' }
  ];

  const safeZones = [
    { id: 'SG1', name: 'North-West Ridge', x: 175, y: 62 },
    { id: 'SG2', name: 'North-East Highland', x: 858, y: 66 },
    { id: 'SG3', name: 'South-East Ridge', x: 935, y: 590 }
  ];

  const routes = routeDefs.map(r => {
    const ctrl = r.pts.map(p => ({ x: p[0], y: p[1] }));
    const sampled = U.catmullRom(ctrl, 18);
    const poly = U.polylineWithLengths(sampled);
    // Elevation profile (skip origin portion, which is the habitat itself)
    const profile = [];
    for (let s = 0; s <= 60; s++) { const p = U.pointAt(poly, (s / 60) * poly.total); profile.push({ d: s / 60, e: elevation(p.x, p.y) }); }
    // Light markers every ~30px
    const markers = [];
    const n = Math.max(4, Math.round(poly.total / 30));
    for (let k = 1; k <= n; k++) { const p = U.pointAt(poly, (k / (n + 0.4)) * poly.total); markers.push({ x: p.x, y: p.y, e: elevation(p.x, p.y), idx: k }); }
    return Object.assign({}, r, { ctrl, poly, profile, markers, length: poly.total });
  });

  /** Minimum clearance (m above water) along the corridor, ignoring the origin segment. */
  function routeClearance(route, stage) {
    let min = 1e9;
    for (const p of route.profile) if (p.d >= 0.3) min = Math.min(min, p.e - stage);
    return min;
  }

  const stations = [
    { id: 'WL-01', name: 'River Gauge · Upstream', type: 'gauge', x: 140, y: riverY(140) - 20, mast: 3.6 },
    { id: 'WL-02', name: 'River Gauge · Downstream', type: 'gauge', x: 870, y: riverY(870) - 20, mast: 3.6 },
    { id: 'WL-03', name: 'Floodplain Depth Sensor', type: 'depth', x: 395, y: 372, mast: 1.8 },
    { id: 'WL-04', name: 'Beel Level Sensor', type: 'depth', x: 545, y: 300, mast: 2.6 },
    { id: 'ENV-05', name: 'Weather & Soil Station', type: 'env', x: 575, y: 190, mast: 2.0 }
  ];
  stations.forEach(s => { s.e = elevation(s.x, s.y); });

  // Soil & vegetation protection installations (proposed)
  const installations = [
    { id: 'EB-1', kind: 'barrier', name: 'Erosion barrier · North bank W', x: 345, y: riverY(345) - 30, len: 60 },
    { id: 'EB-2', kind: 'barrier', name: 'Erosion barrier · North bank E', x: 625, y: riverY(625) - 30, len: 56 },
    { id: 'EB-3', kind: 'barrier', name: 'Erosion barrier · South bank', x: 470, y: riverY(470) + 30, len: 58 },
    { id: 'RM-1', kind: 'rootmat', name: 'Native root mat · Grassland bank', x: 250, y: riverY(250) - 44 },
    { id: 'RM-2', kind: 'rootmat', name: 'Native root mat · Forest edge', x: 590, y: riverY(590) - 56 },
    { id: 'RM-3', kind: 'rootmat', name: 'Native root mat · South bank', x: 700, y: riverY(700) + 42 },
    { id: 'BB-1', kind: 'biobuffer', name: 'Elevated bio-buffer · Beel rim', x: 470, y: 318 },
    { id: 'BB-2', kind: 'biobuffer', name: 'Elevated bio-buffer · Forest margin', x: 760, y: 330 }
  ];
  installations.forEach(s => { s.e = elevation(s.x, s.y); });

  // Vegetation protection zones (for the vegetation console)
  const vegZones = [
    { id: 'V1', name: 'Riverbank Grassland', x: 300, y: riverY(300) - 50, vulnerable: true, measures: ['RM-1', 'EB-1'] },
    { id: 'V2', name: 'Floodplain Forest Edge', x: 600, y: riverY(600) - 62, vulnerable: true, measures: ['RM-2', 'EB-2'] },
    { id: 'V3', name: 'Beel Margin Reeds', x: 470, y: 300, vulnerable: true, measures: ['BB-1'] },
    { id: 'V4', name: 'South Bank Meadow', x: 640, y: riverY(640) + 60, vulnerable: true, measures: ['RM-3', 'EB-3'] },
    { id: 'V5', name: 'Ridge Native Nursery', x: 245, y: 170, vulnerable: false, measures: [] }
  ];
  vegZones.forEach(z => { z.e = elevation(z.x, z.y); });

  // Post-flood restoration candidate zones
  const restorationZones = [
    { id: 'RZ-1', name: 'North Bank Grassland', x: 372, y: 382, r: 34, mix: 'Native floodplain grass mix' },
    { id: 'RZ-2', name: 'Beel Margin', x: 588, y: 262, r: 28, mix: 'Native wetland-edge herbaceous mix' },
    { id: 'RZ-3', name: 'Forest Edge Clearing', x: 782, y: 318, r: 32, mix: 'Native riparian shrub & grass mix' },
    { id: 'RZ-4', name: 'South Bank Meadow', x: 480, y: 490, r: 32, mix: 'Native meadow grass mix' }
  ];
  restorationZones.forEach(z => { z.e = elevation(z.x, z.y); });

  // Experimental scent marker positions (on corridors) — disabled by default
  const scentMarkers = [
    { id: 'SM-1', route: 'RA1', x: 0, y: 0, at: 0.45 },
    { id: 'SM-2', route: 'RB1', x: 0, y: 0, at: 0.45 },
    { id: 'SM-3', route: 'RC1', x: 0, y: 0, at: 0.45 },
    { id: 'SM-4', route: 'RD1', x: 0, y: 0, at: 0.45 }
  ];
  scentMarkers.forEach(m => { const r = routes.find(q => q.id === m.route); const p = U.pointAt(r.poly, r.length * m.at); m.x = p.x; m.y = p.y; });

  /** Representative wildlife (visual tokens only). */
  const animals = [
    { id: 'A1', species: 'Greater one-horned rhino', icon: '🦏', habitat: 'H1', dx: -30, dy: 6, speed: 9 },
    { id: 'A2', species: 'Greater one-horned rhino (calf)', icon: '🦏', habitat: 'H1', dx: -6, dy: 16, speed: 8.5, small: true },
    { id: 'A3', species: 'Wild water buffalo', icon: '🐃', habitat: 'H1', dx: 30, dy: -8, speed: 10 },
    { id: 'A4', species: 'Swamp deer', icon: '🦌', habitat: 'H2', dx: -28, dy: 4, speed: 14 },
    { id: 'A5', species: 'Asian elephant', icon: '🐘', habitat: 'H2', dx: 24, dy: -10, speed: 12 },
    { id: 'A6', species: 'Swamp deer (fawn)', icon: '🦌', habitat: 'H2', dx: 4, dy: 18, speed: 12, small: true },
    { id: 'A7', species: 'Wild boar', icon: '🐗', habitat: 'H3', dx: -18, dy: 6, speed: 11 },
    { id: 'A8', species: 'Ground-nesting bird', icon: '🐦', habitat: 'H3', dx: 22, dy: -6, speed: 30, flies: true },
    { id: 'A9', species: 'Hog deer', icon: '🦌', habitat: 'H4', dx: -22, dy: 0, speed: 13 },
    { id: 'A10', species: 'Small mammal (e.g. porcupine)', icon: '🦔', habitat: 'H4', dx: 20, dy: 8, speed: 7, small: true }
  ];

  SX.terrain = {
    W, H, riverY, riverHalfWidth, elevation, TRIB,
    GRID_STEP, GW, GH, getGrid, inundatedFraction, SAFE_ELEV,
    habitats, safeZones, routes, routeClearance, stations, installations, vegZones, restorationZones, scentMarkers, animals,
    habitat: id => habitats.find(h => h.id === id),
    route: id => routes.find(r => r.id === id)
  };
})(typeof window !== 'undefined' ? window : globalThis);
