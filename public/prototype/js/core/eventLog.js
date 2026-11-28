/* ==========================================================================
   Event log — timestamped, categorised, severity-graded system events
   ========================================================================== */
(function (root) {
  'use strict';
  const SX = (root.SX = root.SX || {});

  const CATEGORIES = ['SYSTEM', 'SENSOR', 'FLOOD', 'PATHWAY', 'WILDLIFE', 'VEGETATION', 'RESTORATION', 'EQUIPMENT', 'SCENT', 'OPERATOR'];
  const SEVERITIES = ['INFO', 'WARNING', 'CRITICAL'];
  const MAX = 500;
  let entries = [];
  let seq = 0;

  SX.eventLog = {
    CATEGORIES, SEVERITIES,
    get entries() { return entries; },
    /**
     * @param {string} category one of CATEGORIES
     * @param {string} severity INFO | WARNING | CRITICAL
     * @param {string} title short event type/title
     * @param {string} description longer description
     */
    add(category, severity, title, description) {
      const st = SX.store.state;
      const e = {
        id: ++seq,
        simTime: st.sim.simTime,
        realTime: Date.now(),
        category, severity, title,
        description: description || '',
        source: st.meta.dataMode
      };
      entries.unshift(e);
      if (entries.length > MAX) entries.length = MAX;
      SX.store.emit('log', e);
      return e;
    },
    clear() { entries = []; SX.store.emit('log', null); },
    counts() {
      const c = { INFO: 0, WARNING: 0, CRITICAL: 0 };
      entries.forEach(e => c[e.severity]++);
      return c;
    },
    toCSV() {
      const rows = [['id', 'sim_time', 'category', 'severity', 'title', 'description', 'data_mode']];
      entries.slice().reverse().forEach(e => rows.push([e.id, new Date(e.simTime).toISOString(), e.category, e.severity, e.title, e.description, e.source]));
      return rows.map(r => r.map(v => '"' + String(v).replace(/"/g, '""') + '"').join(',')).join('\n');
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
