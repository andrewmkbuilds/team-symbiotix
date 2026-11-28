/* ==========================================================================
   Live Telemetry Charts (High-DPI Canvas, zero external dependencies)
   1. Water Level Over Time (with Watch / Danger / Critical thresholds & zones)
   2. Rainfall Intensity Over Time (with Heavy & Extreme bands)
   3. Soil Moisture Over Time (with Saturation & Waterlogging Risk zones)
   4. System Alert History (severity bars + active alert count overlay)
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});
  const U = SX.U;

  const charts = {};

  function init() {
    charts.water = U.$('#chart-water');
    charts.rain = U.$('#chart-rain');
    charts.soil = U.$('#chart-soil');
    charts.alerts = U.$('#chart-alerts');
    window.addEventListener('resize', () => render(SX.store.state));
  }

  function prepCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return null;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width), h = Math.round(rect.height);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function drawTimeSeries(canvas, times, values, opts) {
    const p = prepCanvas(canvas);
    if (!p || !values || values.length < 2) return;
    const { ctx, w, h } = p;
    const pad = { l: 42, r: 14, t: 12, b: 22 };
    const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    const minY = opts.minY, maxY = opts.maxY;
    const yOf = v => pad.t + ph * (1 - U.clamp((v - minY) / (maxY - minY), 0, 1));
    const xOf = i => pad.l + (i / (values.length - 1)) * pw;

    // Warning shaded zones
    (opts.zones || []).forEach(z => {
      const yTop = yOf(z.to), yBot = yOf(z.from);
      ctx.fillStyle = z.color;
      ctx.fillRect(pad.l, yTop, pw, Math.max(0, yBot - yTop));
    });

    // Horizontal grid & Y labels
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const steps = opts.yTicks || 4;
    for (let i = 0; i <= steps; i++) {
      const val = minY + (i / steps) * (maxY - minY);
      const y = yOf(val);
      ctx.strokeStyle = 'rgba(141, 166, 154, 0.14)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
      ctx.fillStyle = '#8da69a';
      ctx.fillText(opts.fmtY ? opts.fmtY(val) : val.toFixed(1), pad.l - 6, y);
    }

    // Threshold dashed lines
    (opts.thresholds || []).forEach(th => {
      const y = yOf(th.value);
      ctx.save();
      ctx.strokeStyle = th.color;
      ctx.lineWidth = 1.2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = th.color;
      ctx.textAlign = 'left';
      ctx.font = '600 9.5px "JetBrains Mono", monospace';
      ctx.fillText(th.label, pad.l + 5, y - 6);
      ctx.restore();
    });

    // Bars (optional, e.g. rainfall) or smooth area line
    if (opts.bars) {
      const bw = Math.max(2, pw / values.length - 1.5);
      values.forEach((v, i) => {
        const x = xOf(i) - bw / 2;
        const y = yOf(v);
        ctx.fillStyle = v >= 75 ? 'rgba(244,63,94,0.68)' : v >= 35 ? 'rgba(245,158,11,0.65)' : 'rgba(56,189,248,0.52)';
        ctx.fillRect(x, y, bw, pad.t + ph - y);
      });
    }

    // Area gradient + stroke
    const grad = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
    grad.addColorStop(0, opts.fillTop);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.beginPath();
    values.forEach((v, i) => { const x = xOf(i), y = yOf(v); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.lineTo(xOf(values.length - 1), pad.t + ph);
    ctx.lineTo(xOf(0), pad.t + ph);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.beginPath();
    values.forEach((v, i) => { const x = xOf(i), y = yOf(v); if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
    ctx.strokeStyle = opts.stroke;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Live terminal dot + badge
    const lastV = values[values.length - 1];
    const lx = xOf(values.length - 1), ly = yOf(lastV);
    ctx.fillStyle = opts.stroke;
    ctx.beginPath(); ctx.arc(lx, ly, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#08100d'; ctx.lineWidth = 1.4; ctx.stroke();

    // X-axis time labels (start, mid, end)
    ctx.fillStyle = '#627a6f';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.font = '9.5px "JetBrains Mono", monospace';
    [0, Math.floor(times.length / 2), times.length - 1].forEach(idx => {
      if (times[idx]) ctx.fillText(U.fmtClock(times[idx], false), xOf(idx), pad.t + ph + 6);
    });
  }

  function drawAlertHistory(canvas, times, levels, counts) {
    const p = prepCanvas(canvas);
    if (!p || !counts || counts.length < 2) return;
    const { ctx, w, h } = p;
    const pad = { l: 42, r: 14, t: 14, b: 22 };
    const pw = w - pad.l - pad.r, ph = h - pad.t - pad.b;
    const maxC = Math.max(4, ...counts);
    const yOf = v => pad.t + ph * (1 - U.clamp(v / maxC, 0, 1));
    const xOf = i => pad.l + (i / (counts.length - 1)) * pw;

    // Grid
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 4; i++) {
      const val = Math.round((i / 4) * maxC);
      const y = yOf(val);
      ctx.strokeStyle = 'rgba(141, 166, 154, 0.14)';
      ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(pad.l + pw, y); ctx.stroke();
      ctx.fillStyle = '#8da69a';
      ctx.fillText(String(val), pad.l - 6, y);
    }

    // Coloured severity bars
    const bw = Math.max(2.5, pw / counts.length - 1);
    for (let i = 0; i < counts.length; i++) {
      const c = counts[i], lv = levels[i];
      const x = xOf(i) - bw / 2;
      if (c > 0) {
        const y = yOf(c);
        ctx.fillStyle = lv === 2 ? 'rgba(244,63,94,0.82)' : lv === 1 ? 'rgba(245,158,11,0.78)' : 'rgba(56,189,248,0.65)';
        ctx.fillRect(x, y, bw, pad.t + ph - y);
      } else {
        ctx.fillStyle = 'rgba(74,222,128,0.22)';
        ctx.fillRect(x, pad.t + ph - 3, bw, 3);
      }
    }

    // Legend top-left
    ctx.textAlign = 'left';
    ctx.font = '600 9.5px "JetBrains Mono", monospace';
    const items = [['#4ade80', 'CLEAR'], ['#f59e0b', 'WARNING'], ['#f43f5e', 'CRITICAL']];
    let lx = pad.l + 6;
    items.forEach(([col, txt]) => {
      ctx.fillStyle = col; ctx.fillRect(lx, 4, 7, 7);
      ctx.fillStyle = '#cfd6cc'; ctx.fillText(txt, lx + 11, 8);
      lx += 70;
    });

    // X-axis times
    ctx.fillStyle = '#627a6f';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    [0, Math.floor(times.length / 2), times.length - 1].forEach(idx => {
      if (times[idx]) ctx.fillText(U.fmtClock(times[idx], false), xOf(idx), pad.t + ph + 6);
    });
  }

  function render(state) {
    if (!state || !state.history || !state.history.t.length) return;
    if (!document.getElementById('view-live').classList.contains('active')) return;
    const h = state.history, cfg = state.config;
    const watch = cfg.dangerThreshold - cfg.watchOffset;

    U.setText(U.$('#chart-water-note'), `Watch: ${watch.toFixed(2)} m · Danger: ${cfg.dangerThreshold.toFixed(2)} m · Critical: ${cfg.criticalThreshold.toFixed(2)} m`);

    drawTimeSeries(charts.water, h.t, h.water, {
      minY: 0.6, maxY: 4.6, yTicks: 4,
      fmtY: v => v.toFixed(1) + 'm',
      stroke: state.flood.level === 3 ? '#f43f5e' : state.flood.level === 2 ? '#f59e0b' : '#2dd4bf',
      fillTop: state.flood.level === 3 ? 'rgba(244,63,94,0.32)' : state.flood.level === 2 ? 'rgba(245,158,11,0.28)' : 'rgba(45,212,191,0.26)',
      zones: [
        { from: cfg.dangerThreshold, to: cfg.criticalThreshold, color: 'rgba(245, 158, 11, 0.09)' },
        { from: cfg.criticalThreshold, to: 4.6, color: 'rgba(244, 63, 94, 0.13)' }
      ],
      thresholds: [
        { value: watch, color: 'rgba(56, 189, 248, 0.7)', label: 'WATCH ' + watch.toFixed(2) + 'm' },
        { value: cfg.dangerThreshold, color: '#fbbf24', label: 'DANGER ' + cfg.dangerThreshold.toFixed(2) + 'm' },
        { value: cfg.criticalThreshold, color: '#fb7185', label: 'CRITICAL ' + cfg.criticalThreshold.toFixed(2) + 'm' }
      ]
    });

    drawTimeSeries(charts.rain, h.t, h.rain, {
      minY: 0, maxY: 130, yTicks: 4, bars: true,
      fmtY: v => Math.round(v) + '',
      stroke: '#38bdf8',
      fillTop: 'rgba(56,189,248,0.16)',
      zones: [
        { from: 35, to: 75, color: 'rgba(245, 158, 11, 0.07)' },
        { from: 75, to: 130, color: 'rgba(244, 63, 94, 0.11)' }
      ],
      thresholds: [
        { value: 35, color: '#fbbf24', label: 'HEAVY 35 mm/h' },
        { value: 75, color: '#fb7185', label: 'EXTREME 75 mm/h' }
      ]
    });

    drawTimeSeries(charts.soil, h.t, h.soil, {
      minY: 0, maxY: 100, yTicks: 4,
      fmtY: v => Math.round(v) + '%',
      stroke: '#4ade80',
      fillTop: 'rgba(74,222,128,0.24)',
      zones: [
        { from: 68, to: 85, color: 'rgba(245, 158, 11, 0.08)' },
        { from: 85, to: 100, color: 'rgba(244, 63, 94, 0.12)' }
      ],
      thresholds: [
        { value: 68, color: '#fbbf24', label: 'SATURATED 68%' },
        { value: 85, color: '#fb7185', label: 'WATERLOGGING 85%' }
      ]
    });

    drawAlertHistory(charts.alerts, h.t, h.alertLevel, h.alertCount);
  }

  SX.chartsView = { init, render };
})(typeof window !== 'undefined' ? window : globalThis);
