import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, Legend, PieChart, Pie, Cell } from "recharts";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const ZONES = ["Riverine grassland", "Forest corridor", "Wetland margin", "Refuge ridge"];

const WATER_TREND = MONTHS.map((m, i) => ({
  month: m,
  water: 3 + Math.round(Math.sin(i / 2) * 1.6) + (i % 3),
  baseline: 2 + Math.round(Math.cos(i / 3) * 1),
}));
const STABILITY_BY_ZONE = ZONES.map((z, i) => ({ zone: z, water: [3, 6, 9, 4][i], soil: [8, 5, 3, 7][i] }));
const READINESS_MIX = [
  { name: "Route coverage", value: 40, color: "#9ABF82" },
  { name: "Soil & buffers", value: 30, color: "#438B78" },
  { name: "Seed capsules", value: 18, color: "#C08552" },
  { name: "Scent trials (experimental)", value: 12, color: "#B5654A" },
];

const tooltipStyle = { borderRadius: 10, border: "1px solid #E6E0D2", fontSize: 12 };

export default function VisualData({ result, inputs }) {
  const waterOffset = (inputs.waterLevel - 5) * 0.8;
  const responsiveWater = WATER_TREND.map((d) => ({ ...d, water: Math.max(0, Math.min(10, Math.round(d.water + waterOffset))) }));
  const stabilityResponsive = STABILITY_BY_ZONE.map((d, i) => ({
    ...d,
    water: i === 0 ? inputs.waterLevel : d.water,
    soil: i === 0 ? inputs.soilStability : d.soil,
  }));

  return (
    <section id="data" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.22em] text-brand-teal font-semibold font-mono">Visual Data</p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-primary leading-tight text-balance">Illustrative data, at a glance</h2>
          <p className="mt-5 text-sm text-muted-foreground leading-relaxed">All values are <span className="font-semibold text-foreground">fictional example data</span>. Charts marked "live" respond to simulation inputs.</p>
        </div>

        <div className="mt-10 grid lg:grid-cols-2 gap-5">
          <ChartCard title="Floodwater level · seasonal trend" note="Illustrative · water level index" live>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={responsiveWater} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#E6E0D2" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: "#5a5a4a", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#5a5a4a", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="water" name="Water level" stroke="#438B78" strokeWidth={2.5} dot={false} />
                <Line type="monotone" dataKey="baseline" name="Baseline" stroke="#9ABF82" strokeWidth={2.5} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Water vs soil stability by zone" note="Illustrative · flood-prone zones" live>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stabilityResponsive} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
                <CartesianGrid stroke="#E6E0D2" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="zone" tick={{ fill: "#5a5a4a", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#5a5a4a", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#F4F0E5" }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="water" name="Water level" fill="#438B78" radius={[4, 4, 0, 0]} />
                <Bar dataKey="soil" name="Soil stability" fill="#9ABF82" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Solution readiness mix" note="Illustrative · proposed components">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={READINESS_MIX} dataKey="value" nameKey="name" innerRadius={48} outerRadius={80} paddingAngle={2}>
                  {READINESS_MIX.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Current simulation · score composition" note="Live · weighted contribution per indicator" live>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={result.contributions.map((c) => ({ name: c.short, value: c.contribution, color: c.color }))} layout="vertical" margin={{ top: 4, right: 16, left: 10, bottom: 0 }}>
                <CartesianGrid stroke="#E6E0D2" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" tick={{ fill: "#5a5a4a", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="name" tick={{ fill: "#5a5a4a", fontSize: 11 }} axisLine={false} tickLine={false} width={70} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "#F4F0E5" }} />
                <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                  {result.contributions.map((c, i) => <Cell key={i} fill={c.color} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </section>
  );
}

function ChartCard({ title, note, live, children }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-primary">{title}</p>
          <p className="text-[11px] text-muted-foreground">{note}</p>
        </div>
        {live && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-teal/10 px-2.5 py-1 text-[10px] font-bold text-brand-teal uppercase tracking-wide">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-teal animate-pulse" /> Live
          </span>
        )}
      </div>
      <div className="h-60 mt-4">{children}</div>
    </div>
  );
}