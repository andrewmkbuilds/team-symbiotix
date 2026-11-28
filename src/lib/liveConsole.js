// SYMBIOTIX Live Console — simulation engine for the Smart Wildlife Escape
// Pathways concept. ALL values are SIMULATED DEMO DATA. Not real rover telemetry,
// sensor readings, or scientifically validated predictions. See ConsoleInfo
// "Limitations" panel.

export const MAP_W = 100;
export const MAP_H = 62;

export const BASE = { id: "base", name: "Base Station", x: 8, y: 54, isBase: true };

// Six fictional study zones in a flood-prone forest ecosystem, each demonstrating
// a different scenario. Names are illustrative — not real instrumented sites.
export const STATIONS = [
  {
    id: "P-01", name: "Riverside Meadow", x: 20, y: 38,
    scenario: "safe", scenarioLabel: "Water stable — baseline",
    lichen: { present: true, coverage: 72, forms: ["Deer", "Wild boar"], notes: "Wildlife moving freely on natural paths to higher ground." },
    plant: { class: "Water level stable", confidence: 94, status: "known" },
    env: { tempOffset: 0, humOffset: 0, lightOffset: 0, lightAvailable: true },
  },
  {
    id: "P-02", name: "Forest Corridor", x: 37, y: 16,
    scenario: "rising", scenarioLabel: "Water rising — route flag",
    lichen: { present: true, coverage: 34, forms: ["Deer"], notes: "Low escape-route coverage; wildlife may need the pathway lights." },
    plant: { class: "Water level rising — route flag", confidence: 82, status: "awaiting" },
    env: { tempOffset: 1.8, humOffset: -7, lightOffset: 1600, lightAvailable: true },
  },
  {
    id: "P-03", name: "Shaded Hollow", x: 54, y: 44,
    scenario: "uncertain", scenarioLabel: "Uncertain sensor reading",
    lichen: { present: true, coverage: 52, forms: ["Elephant"], notes: "Some wildlife present; sensor reading unclear in the hollow." },
    plant: { class: "Uncertain sensor reading", confidence: 41, status: "uncertain" },
    env: { tempOffset: -1.2, humOffset: 6, lightOffset: -2200, lightAvailable: true },
  },
  {
    id: "P-04", name: "Rocky Outcrop", x: 71, y: 22,
    scenario: "incomplete", scenarioLabel: "Incomplete environmental record",
    lichen: { present: true, coverage: 44, forms: ["Deer", "Wild boar"], notes: "Wildlife present; light sensor not available at this zone." },
    plant: { class: "Water level stable", confidence: 78, status: "known" },
    env: { tempOffset: 2.4, humOffset: -10, lightOffset: 0, lightAvailable: false },
  },
  {
    id: "P-05", name: "Stream Bank", x: 86, y: 50,
    scenario: "repeat", scenarioLabel: "Poor reading — repeat needed",
    lichen: { present: true, coverage: 58, forms: ["Rhino", "Deer"], notes: "Good wildlife activity near the stream; sensor reading needs recapture." },
    plant: { class: "Uncertain sensor reading", confidence: 36, status: "uncertain" },
    env: { tempOffset: -0.6, humOffset: 9, lightOffset: 800, lightAvailable: true },
  },
  {
    id: "P-06", name: "Refuge Ridge", x: 66, y: 72,
    scenario: "complete", scenarioLabel: "All planned checks completed",
    lichen: { present: true, coverage: 80, forms: ["Elephant", "Deer", "Rhino"], notes: "Wildlife gathered on elevated safe ground." },
    plant: { class: "Water level stable", confidence: 90, status: "known" },
    env: { tempOffset: 0.8, humOffset: -2, lightOffset: 1200, lightAvailable: true },
  },
];

export const ROUTE = [BASE, ...STATIONS, BASE];

// Decorative map features (trees, vegetation) — fictional flood-prone forest.
export const TREES = [
  { x: 12, y: 24, r: 3 }, { x: 28, y: 28, r: 2.4 }, { x: 44, y: 30, r: 3.2 },
  { x: 60, y: 34, r: 2.6 }, { x: 78, y: 38, r: 3 }, { x: 30, y: 52, r: 2.8 },
  { x: 48, y: 58, r: 3.4 }, { x: 80, y: 64, r: 2.6 }, { x: 18, y: 66, r: 2.2 },
  { x: 52, y: 12, r: 2.4 }, { x: 90, y: 30, r: 2.2 }, { x: 40, y: 64, r: 2 },
];

// ---- Geometry helpers ----
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const lerp = (a, b, t) => a + (b - a) * t;
export function lerpPos(a, b, t) { return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t) }; }
export function angle(a, b) { return (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI; }
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// ---- Live environmental readings (deterministic drift) ----
export function liveEnv(simTime, station) {
  const st = station && !station.isBase ? station : null;
  const temp = +((22 + 3.5 * Math.sin(simTime * 0.12)) + (st?.env.tempOffset || 0)).toFixed(1);
  const humidity = Math.max(0, Math.round(58 + 9 * Math.cos(simTime * 0.09) + (st?.env.humOffset || 0)));
  const lightAvailable = st ? st.env.lightAvailable : true;
  const light = lightAvailable ? Math.max(0, Math.round(8200 + 1800 * Math.sin(simTime * 0.06) + (st?.env.lightOffset || 0))) : null;
  return { temp, humidity, light, lightAvailable };
}

// ---- Flood Escape Readiness: transparent, rule-based priority ----
export const PRIORITY_META = {
  low: { label: "Low", color: "#438B78", text: "text-brand-teal" },
  medium: { label: "Medium", color: "#C08552", text: "text-amber-600" },
  high: { label: "High", color: "#B5654A", text: "text-red-700" },
};

export function computeStationPriority(station, envSnapshot) {
  const plant = station.plant;
  const wildlife = station.lichen; // reused shape: present / coverage / forms / notes
  const evidence = [];
  const concerns = [];
  const missing = [];
  let action = "";
  let level = "low";

  evidence.push(`Wildlife: ${wildlife.present ? `${wildlife.coverage}% escape-route coverage (${wildlife.forms.join(", ")})` : "none observed"}.`);
  evidence.push(`Environment: ${envSnapshot.temp}°C, ${envSnapshot.humidity}% RH${envSnapshot.light != null ? `, ${envSnapshot.light} lux` : ", light unavailable"}.`);
  evidence.push(`Water sensor: ${plant.class} (${plant.confidence}% simulated confidence).`);

  if (plant.status === "awaiting") {
    concerns.push("Rising water flagged — escape routes may be needed soon.");
    level = "medium";
    if (wildlife.coverage < 40) {
      concerns.push("Low escape-route coverage means wildlife may have limited time to reach safe ground.");
      level = "high";
    }
    action = "Switch on the pathway lights for this zone and have a person check water level and route access before relying on the system.";
  } else if (plant.status === "uncertain") {
    concerns.push("Sensor reading uncertain — no reliable water-level result.");
    level = "medium";
    action = "Reposition the rover, recapture the reading under better conditions, and compare with nearby zones.";
  } else if (!envSnapshot.lightAvailable) {
    missing.push("Light-level reading unavailable for this zone.");
    level = "medium";
    action = "Revisit the zone with a light meter to complete the environmental record before finalising priority.";
  } else {
    action = "No urgent action. Continue routine monitoring.";
  }
  if (!wildlife.present) missing.push("No wildlife observed — record habitat context (cover, water access, elevation).");

  return { level, evidence, concerns, missing, action };
}

// ---- Build the mission plan (ordered list of phases) ----
export function buildPlan() {
  const plan = [];
  for (let i = 0; i < ROUTE.length - 1; i++) {
    const from = ROUTE[i];
    const to = ROUTE[i + 1];
    const d = dist(from, to);
    plan.push({
      kind: "travel",
      from, to,
      stationIndex: i,
      duration: Math.max(4, d * 0.22),
      obstacle: !to.isBase && to.scenario === "incomplete",
    });
    if (!to.isBase) {
      for (const sub of ["capture", "classify", "lichen", "env", "biorisk"]) {
        plan.push({ kind: "inspect", substep: sub, station: to, stationIndex: i, duration: 2.2 });
      }
    }
  }
  plan.push({ kind: "complete", duration: 0.6 });
  return plan;
}

export const PLAN = buildPlan();

// ---- Formatting & CSV ----
export function formatSimTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
}

export function observationsToCSV(rows) {
  const header = ["# SIMULATED DEMO DATA - SYMBIOTIX Live Console - NOT real sensor/rover telemetry"];
  const cols = ["Zone", "SimTime", "WildlifePresent", "EscapeRouteCoveragePct", "Species", "TempC", "HumidityPct", "LightLux", "WaterSensorReading", "ConfidencePct", "SensorStatus", "Verified", "Priority", "RecommendedAction"];
  const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const lines = rows.map((r) =>
    [r.stationId, formatSimTime(r.simTime), r.lichen.present, r.lichen.coverage, r.lichen.forms.join("; "), r.env.temp, r.env.humidity, r.env.light ?? "N/A", r.plant.class, r.plant.confidence, r.plant.status, r.verified, r.priority.level, r.priority.action]
      .map(esc).join(",")
  );
  return [header.join(","), cols.join(","), ...lines].join("\n");
}

export const EVENT_CATEGORIES = ["Rover", "Habitat", "Sensor", "Readiness"];