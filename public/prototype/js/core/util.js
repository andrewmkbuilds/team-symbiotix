/* ==========================================================================
   Utilities — maths, noise, formatting, DOM helpers
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});

  const U = {};
  U.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  U.lerp = (a, b, t) => a + (b - a) * t;
  U.smoothstep = (a, b, x) => { const t = U.clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  U.round = (v, d = 0) => { const m = Math.pow(10, d); return Math.round(v * m) / m; };

  /* ---- deterministic pseudo-random ---- */
  U.mulberry32 = function (seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };

  /* ---- 2D value noise + fbm (for organic terrain) ---- */
  function hash2(ix, iy) {
    let h = (ix * 374761393 + iy * 668265263) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  }
  U.noise2 = function (x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const sx = fx * fx * (3 - 2 * fx), sy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy), c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return U.lerp(U.lerp(a, b, sx), U.lerp(c, d, sx), sy);
  };
  U.fbm = function (x, y, oct = 4) {
    let v = 0, amp = 0.5, f = 1, norm = 0;
    for (let i = 0; i < oct; i++) { v += amp * U.noise2(x * f, y * f); norm += amp; amp *= 0.5; f *= 2.03; }
    return v / norm;
  };

  /* ---- geometry: Catmull-Rom -> sampled polyline with arc-length table ---- */
  U.catmullRom = function (pts, samplesPerSeg = 16) {
    const out = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || pts[i + 1];
      for (let s = 0; s < samplesPerSeg; s++) {
        const t = s / samplesPerSeg, t2 = t * t, t3 = t2 * t;
        out.push({
          x: 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * t + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3),
          y: 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * t + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3)
        });
      }
    }
    out.push({ x: pts[pts.length - 1].x, y: pts[pts.length - 1].y });
    return out;
  };
  U.polylineWithLengths = function (pts) {
    const lens = [0];
    for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
    return { pts, lens, total: lens[lens.length - 1] };
  };
  U.pointAt = function (poly, dist) {
    const { pts, lens, total } = poly;
    const d = U.clamp(dist, 0, total);
    let lo = 0, hi = lens.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (lens[mid] < d) lo = mid; else hi = mid; }
    const seg = lens[hi] - lens[lo] || 1, t = (d - lens[lo]) / seg;
    const a = pts[lo], b = pts[hi];
    return { x: U.lerp(a.x, b.x, t), y: U.lerp(a.y, b.y, t), angle: Math.atan2(b.y - a.y, b.x - a.x) };
  };
  U.pathD = function (pts) {
    return pts.map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(1) + ' ' + p.y.toFixed(1)).join(' ');
  };

  /* ---- formatting ---- */
  U.pad = (n, w = 2) => String(n).padStart(w, '0');
  U.fmtClock = function (ms, withSec = true) {
    const d = new Date(ms);
    return U.pad(d.getHours()) + ':' + U.pad(d.getMinutes()) + (withSec ? ':' + U.pad(d.getSeconds()) : '');
  };
  U.fmtSigned = (v, d = 1) => (v > 0 ? '+' : v < 0 ? '−' : '±') + Math.abs(v).toFixed(d);

  /* ---- DOM helpers (browser only) ---- */
  U.$ = (sel, ctx) => (ctx || document).querySelector(sel);
  U.$$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  U.el = function (tag, attrs, children) {
    const n = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k === 'html') n.innerHTML = v;
      else if (k === 'text') n.textContent = v;
      else if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    if (children) (Array.isArray(children) ? children : [children]).forEach(c => { if (c != null) n.append(c.nodeType ? c : document.createTextNode(c)); });
    return n;
  };
  U.svg = function (tag, attrs, children) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) for (const k in attrs) { if (attrs[k] != null) n.setAttribute(k, attrs[k]); }
    if (children) (Array.isArray(children) ? children : [children]).forEach(c => c && n.append(c));
    return n;
  };
  /** Set text only when changed — avoids layout thrash on frequent updates. */
  U.setText = function (node, txt) { if (node && node.textContent !== String(txt)) node.textContent = txt; };
  U.setAttr = function (node, k, v) { if (node && node.getAttribute(k) !== String(v)) node.setAttribute(k, v); };
  U.toggleClass = function (node, cls, on) { if (node) node.classList.toggle(cls, !!on); };
  U.escape = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  SX.U = U;
})(typeof window !== 'undefined' ? window : globalThis);
