// Shared scoring engine and configuration for the SYMBIOTIX Innovation Project's
// interactive "Flood Escape Readiness" demo.
// All values are illustrative — this is an educational simulation, not a validated model.

export const INPUTS = [
  {
    key: "waterLevel",
    label: "Floodwater Level",
    short: "Water",
    description: "Illustrative rise of floodwater at a study zone. Higher values mean more water and less time to escape.",
    min: 0, max: 10, step: 1, inverse: false, weight: 0.30, color: "#438B78",
  },
  {
    key: "routeCoverage",
    label: "Escape Route Coverage",
    short: "Routes",
    description: "How much of the pathway-light network is in place and working. Higher coverage means more escape routes are available.",
    min: 0, max: 10, step: 1, inverse: true, weight: 0.30, color: "#9ABF82",
  },
  {
    key: "soilStability",
    label: "Soil & Vegetation Stability",
    short: "Soil",
    description: "Condition of root mats, erosion-control barriers and bio-buffers. Higher values mean the ground and vegetation are better protected.",
    min: 0, max: 10, step: 1, inverse: true, weight: 0.20, color: "#C08552",
  },
  {
    key: "responseTime",
    label: "Warning Lead Time",
    short: "Warning",
    description: "How early the water-level sensors trigger the pathway lights. More lead time gives wildlife longer to move to safe ground.",
    min: 0, max: 10, step: 1, inverse: true, weight: 0.20, color: "#B5654A",
  },
];

export const DEFAULT_INPUTS = { waterLevel: 5, routeCoverage: 5, soilStability: 5, responseTime: 5 };

export const PRESETS = [
  { id: "preFlood", name: "Pre-flood baseline", summary: "Low water, good route coverage, stable soil, early warning available.", inputs: { waterLevel: 2, routeCoverage: 8, soilStability: 8, responseTime: 9 } },
  { id: "rising", name: "Rising water alert", summary: "Water rising fast with partial route coverage — escape routes under strain.", inputs: { waterLevel: 8, routeCoverage: 4, soilStability: 5, responseTime: 3 } },
  { id: "flashFlood", name: "Flash flood response", summary: "Peak water, weakened soil, very little warning lead time.", inputs: { waterLevel: 10, routeCoverage: 6, soilStability: 3, responseTime: 1 } },
];

export const SITES = [
  { id: "riverine-grassland", name: "Riverine Grassland", region: "Low-lying floodplain" },
  { id: "forest-corridor", name: "Forest Edge Corridor", region: "Wildlife migration route" },
  { id: "wetland-margin", name: "Wetland Margin", region: "Seasonal water catchment" },
  { id: "refuge-ridge", name: "Elevated Refuge Ridge", region: "Natural safe ground" },
];

export function computeRisk(inputs) {
  const contributions = INPUTS.map((cfg) => {
    const raw = inputs[cfg.key] ?? 0;
    const stress = cfg.inverse ? (cfg.max - raw) : raw;
    const stressPct = (stress / cfg.max) * 100;
    const contribution = +(stressPct * cfg.weight).toFixed(1);
    return { key: cfg.key, label: cfg.label, short: cfg.short, weight: cfg.weight, raw, stressPct: +stressPct.toFixed(0), contribution, color: cfg.color, inverse: cfg.inverse };
  });

  const score = +contributions.reduce((s, c) => s + c.contribution, 0).toFixed(0);

  let level, color, label, guidance;
  if (score <= 40) {
    level = "low"; color = "#438B78"; label = "Low Risk";
    guidance = "Conditions are broadly manageable. Routes and buffers are holding; keep monitoring and maintain the pathway network.";
  } else if (score <= 70) {
    level = "moderate"; color = "#C08552"; label = "Moderate Risk";
    guidance = "Escape routes and soil protection are under pressure. Prioritise extending route coverage and reinforcing bio-buffers at this zone.";
  } else {
    level = "high"; color = "#B5654A"; label = "High Risk";
    guidance = "Water is rising faster than the current system can respond to. This zone needs more route coverage, earlier warning and manual support until conditions ease.";
  }

  return { score, level, color, label, guidance, contributions, inputs: { ...inputs } };
}