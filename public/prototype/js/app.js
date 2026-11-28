/* ==========================================================================
   Application Bootstrap & Hash Router (#/live, #/vegetation, #/restoration,
   #/scent, #/alerts, #/architecture)
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  const VIEWS = ['live', 'vegetation', 'restoration', 'scent', 'alerts', 'architecture'];
  let currentView = 'live';

  SX.router = {
    get current() { return currentView; },
    go(view) {
      if (!VIEWS.includes(view)) view = 'live';
      currentView = view;
      const targetHash = '#/' + view;
      if (window.location.hash !== targetHash) {
        try { window.history.replaceState(null, '', targetHash); } catch (_) { window.location.hash = targetHash; }
      }
      VIEWS.forEach(v => {
        const el = U.$('#view-' + v);
        if (el) el.classList.toggle('active', v === view);
      });
      U.$$('.nav-tab[data-view]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-view') === view);
      });
      // Re-render current views (ensures charts & canvases size properly when returning to #/live)
      renderAll(SX.store.state);
    }
  };

  function renderAll(state) {
    SX.dashboard.render(state);
    SX.mapView.render(state);
    SX.chartsView.render(state);
    SX.vegetationView.render(state);
    SX.restorationView.render(state);
    SX.scentView.render(state);
    SX.alertsView.render(state);
    SX.architectureView.render(state);
  }

  function boot() {
    // Wire top nav tabs
    U.$$('.nav-tab[data-view]').forEach(btn => {
      btn.addEventListener('click', () => SX.router.go(btn.getAttribute('data-view')));
    });

    window.addEventListener('hashchange', () => {
      const m = (window.location.hash || '').match(/^#\/([a-z]+)/i);
      SX.router.go(m ? m[1].toLowerCase() : 'live');
    });

    // Initialise all UI modules before engine emits first state
    SX.mapView.init();
    SX.chartsView.init();
    SX.dashboard.init();
    SX.vegetationView.init();
    SX.restorationView.init();
    SX.scentView.init();
    SX.alertsView.init();
    SX.architectureView.init();
    SX.demo.init();

    // Subscribe UI to centralised store
    SX.store.subscribe(renderAll);

    // Boot engine in SIMULATED mode and start gentle real-time telemetry updates
    SX.engine.init();
    SX.engine.start();

    // Respect initial hash (default #/live)
    const m = (window.location.hash || '').match(/^#\/([a-z]+)/i);
    SX.router.go(m ? m[1].toLowerCase() : 'live');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(typeof window !== 'undefined' ? window : globalThis);
