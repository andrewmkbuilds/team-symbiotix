/* ==========================================================================
   Wildlife movement visualisation (CONCEPTUAL)
   Animals are representative tokens only. Movement along the corridor is an
   illustration of the proposed concept — it does not model real behaviour,
   and real animals may not follow artificial lights or designated routes.
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let animals = [];
  let guided = false;
  let allArrivedLogged = false;
  const rng = U.mulberry32(99);

  function build() {
    const T = SX.terrain;
    animals = T.animals.map((a, i) => {
      const h = T.habitat(a.habitat);
      const hx = h.x + a.dx, hy = h.y + a.dy;
      return Object.assign({}, a, { homeX: hx, homeY: hy, x: hx, y: hy, state: 'home', route: null, dist: 0, delay: 0, phase: i * 1.7, atRisk: false, progress: 0, flip: false });
    });
    guided = false; allArrivedLogged = false;
  }

  function setGuidance(active, selected, stage) {
    if (!animals.length) build();
    if (active && !guided) {
      const T = SX.terrain;
      guided = true; allArrivedLogged = false;
      animals.forEach(a => {
        a.delay = 0.5 + rng() * 5;
        a.dist = 0; a.progress = 0;
        if (a.flies) {
          const sz = T.safeZones[0];
          a.state = 'independent'; a.tx = sz.x + 30 + rng() * 30; a.ty = sz.y + 50 + rng() * 20; a.sx = a.x; a.sy = a.y;
        } else {
          a.route = T.route(selected[a.habitat]);
          a.state = 'moving';
          // join the route from the current position smoothly
          a.sx = a.x; a.sy = a.y;
        }
      });
      SX.store.state.wildlife.triggeredAt = SX.store.state.sim.simTime;
      SX.eventLog.add('WILDLIFE', 'INFO', 'Wildlife movement visualisation started', 'Representative wildlife tokens begin moving along the illuminated corridors (conceptual visual only — real animal responses vary by species and are untested).');
    }
    // Animals still waiting to start may follow a re-selected route
    if (active && guided) {
      animals.forEach(a => {
        if (a.state === 'moving' && a.dist < 4 && selected[a.habitat] && a.route && a.route.id !== selected[a.habitat]) a.route = SX.terrain.route(selected[a.habitat]);
      });
    }
    updateRisk(stage);
  }

  function updateRisk(stage) {
    const T = SX.terrain;
    animals.forEach(a => { a.atRisk = (a.state === 'home' || a.state === 'returning') && T.elevation(a.x, a.y) < stage; });
  }

  function returnHome() {
    if (!animals.length) build();
    animals.forEach(a => { if (a.state !== 'home') { a.state = 'returning'; a.sx = a.x; a.sy = a.y; a.t = 0; } });
    guided = false; allArrivedLogged = false;
  }

  /** Advance by dt simulated minutes. */
  function update(dt) {
    if (!animals.length) build();
    animals.forEach(a => {
      a.phase += dt * 0.35;
      switch (a.state) {
        case 'home': {
          a.x = a.homeX + Math.sin(a.phase) * 5; a.y = a.homeY + Math.cos(a.phase * 0.8) * 3;
          a.flip = Math.cos(a.phase) < 0; break;
        }
        case 'moving': {
          if (a.delay > 0) { a.delay -= dt; a.x += Math.sin(a.phase * 3) * 0.2; break; }
          a.dist += a.speed * dt;
          const r = a.route;
          const p = U.pointAt(r.poly, a.dist);
          // blend from start position into the route for the first 20px
          const blend = U.clamp(a.dist / 20, 0, 1);
          a.x = U.lerp(a.sx, p.x, blend); a.y = U.lerp(a.sy, p.y, blend);
          a.flip = Math.cos(p.angle) < 0;
          a.progress = U.clamp(a.dist / r.length, 0, 1);
          if (a.dist >= r.length) { a.state = 'safe'; a.ax = p.x; a.ay = p.y; a.progress = 1; }
          break;
        }
        case 'independent': {
          if (a.delay > 0) { a.delay -= dt; break; }
          a.progress = U.clamp(a.progress + (a.speed * dt) / 330, 0, 1);
          const t = U.smoothstep(0, 1, a.progress);
          a.x = U.lerp(a.sx, a.tx, t); a.y = U.lerp(a.sy, a.ty, t) - Math.sin(t * Math.PI) * 40;
          a.flip = a.tx < a.sx;
          if (a.progress >= 1) { a.state = 'safe'; a.ax = a.tx; a.ay = a.ty; }
          break;
        }
        case 'safe': {
          a.x = a.ax + Math.sin(a.phase * 0.7) * 6; a.y = a.ay + Math.cos(a.phase * 0.5) * 4; break;
        }
        case 'returning': {
          a.t = Math.min(1, (a.t || 0) + dt / 14);
          const t = U.smoothstep(0, 1, a.t);
          a.x = U.lerp(a.sx, a.homeX, t); a.y = U.lerp(a.sy, a.homeY, t);
          a.flip = a.homeX < a.sx;
          if (a.t >= 1) { a.state = 'home'; a.progress = 0; a.dist = 0; }
          break;
        }
      }
    });
    // Aggregate stats into the central store
    const st = SX.store.state.wildlife;
    st.total = animals.length;
    st.moving = animals.filter(a => (a.state === 'moving' || a.state === 'independent') && a.delay <= 0).length;
    st.arrived = animals.filter(a => a.state === 'safe').length;
    st.atRisk = animals.filter(a => a.atRisk).length;
    st.progress = guided ? animals.reduce((s, a) => s + (a.state === 'safe' ? 1 : a.progress), 0) / animals.length : 0;
    st.guided = guided;
    if (guided && st.arrived === st.total && !allArrivedLogged) {
      allArrivedLogged = true;
      SX.eventLog.add('WILDLIFE', 'INFO', 'Represented wildlife reached elevated ground', 'All representative tokens completed the corridor visual. This is a concept illustration, not evidence of real animal behaviour.');
    }
  }

  SX.wildlife = {
    get animals() { if (!animals.length) build(); return animals; },
    get guided() { return guided; },
    reset: build, setGuidance, returnHome, update, updateRisk
  };
})(typeof window !== 'undefined' ? window : globalThis);
