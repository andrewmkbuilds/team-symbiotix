/* ==========================================================================
   9-Step Guided Demonstration Mode
   Lets judges, sponsors, and visitors step cleanly through a complete
   simulated flash-flood and post-flood restoration sequence with
   Next, Previous, Restart, and Exit controls.
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  let active = false;
  let stepIndex = 0;
  let highlightedEl = null;

  function init() {
    U.$('#btn-demo-toggle').addEventListener('click', () => {
      if (active) exit(); else start();
    });
    U.$('#demo-prev').addEventListener('click', () => go(stepIndex - 1));
    U.$('#demo-next').addEventListener('click', () => {
      if (stepIndex >= SX.DEMO_STEPS.length - 1) exit();
      else go(stepIndex + 1);
    });
    U.$('#demo-restart').addEventListener('click', () => go(0));
    U.$('#demo-exit').addEventListener('click', () => exit());

    // Build clickable progress dots
    const dots = U.$('#demo-dots');
    dots.innerHTML = SX.DEMO_STEPS.map((s, idx) =>
      `<button class="demo-dot" data-demo-dot="${idx}" type="button" title="Step ${s.num}: ${U.escape(s.title)}" aria-label="Step ${s.num}: ${U.escape(s.title)}"></button>`
    ).join('');
    dots.addEventListener('click', e => {
      const b = e.target.closest('[data-demo-dot]');
      if (!b) return;
      go(Number(b.getAttribute('data-demo-dot')));
    });

    // Keyboard shortcuts when Demo Mode is active
    window.addEventListener('keydown', e => {
      if (!active) return;
      if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); if (stepIndex < SX.DEMO_STEPS.length - 1) go(stepIndex + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); if (stepIndex > 0) go(stepIndex - 1); }
      else if (e.key === 'Escape') { e.preventDefault(); exit(); }
    });
  }

  function start() {
    active = true;
    U.$('#demo-bar').classList.add('open');
    U.$('#btn-demo-toggle').classList.add('active');
    U.setText(U.$('#btn-demo-toggle'), '■ Exit Demo');
    SX.eventLog.add('OPERATOR', 'INFO', 'Guided Demonstration Mode started', 'Stepping through the 9-stage SYMBIOTIX flash flood & restoration walkthrough.');
    go(0);
  }

  function exit() {
    active = false;
    clearHighlight();
    U.$('#demo-bar').classList.remove('open');
    U.$('#btn-demo-toggle').classList.remove('active');
    U.$('#btn-demo-toggle').innerHTML = '<span aria-hidden="true">▶</span> Guided Demo';
    SX.eventLog.add('OPERATOR', 'INFO', 'Guided Demonstration Mode exited', 'Returned to free interactive operator control.');
  }

  function go(idx) {
    const steps = SX.DEMO_STEPS;
    stepIndex = U.clamp(idx, 0, steps.length - 1);
    const step = steps[stepIndex];

    // Switch console view first so target highlights exist and are visible
    SX.router.go(step.view);

    // Apply live simulation transition
    if (typeof step.apply === 'function') step.apply(SX.engine);

    // Update presenter bar UI
    U.setText(U.$('#demo-step-counter'), `STEP ${step.num} OF ${steps.length}`);
    U.setText(U.$('#demo-step-badge'), step.badge || 'SIMULATED');
    U.setText(U.$('#demo-step-title'), step.title);
    U.setText(U.$('#demo-step-text'), step.text);

    U.$('#demo-prev').disabled = stepIndex === 0;
    U.setText(U.$('#demo-next'), stepIndex === steps.length - 1 ? 'Finish Demo ✓' : 'Next →');

    U.$$('[data-demo-dot]').forEach((d, i) => {
      d.classList.toggle('done', i < stepIndex);
      d.classList.toggle('current', i === stepIndex);
    });

    // Highlight relevant panel gently
    clearHighlight();
    if (step.highlight) {
      const target = U.$(step.highlight);
      if (target) {
        highlightedEl = target;
        target.classList.add('demo-highlight');
      }
    }
  }

  function clearHighlight() {
    if (highlightedEl) {
      highlightedEl.classList.remove('demo-highlight');
      highlightedEl = null;
    }
  }

  SX.demo = { init, start, exit, go, isActive: () => active };
})(typeof window !== 'undefined' ? window : globalThis);
