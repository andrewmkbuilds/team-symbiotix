import { Cpu, CircuitBoard, FlaskConical, Hammer, Trophy, Building2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const CATEGORIES = [
  { icon: Cpu, title: "Robotics & engineering materials", text: "LEGO parts, structural components and build materials for the competition robot." },
  { icon: CircuitBoard, title: "Electronics, sensors & components", text: "Controllers, sensors, wiring and electronic parts for prototyping." },
  { icon: FlaskConical, title: "Prototype development", text: "Materials and parts to build and iterate the Innovation Project prototype." },
  { icon: Hammer, title: "Tools & equipment", text: "Workshop tools, test rigs and equipment that support the build season." },
  { icon: Trophy, title: "Competition preparation", text: "Tournament fees, travel and logistics for FIRST® LEGO® League events." },
  { icon: Building2, title: "Team operations", text: "Other approved team expenses that keep the season running." },
];

/**
 * "Where Sponsorship Goes" — clear spending categories. No invented budgets,
 * totals, or contributions; actual spending depends on the team's needs and
 * available funds.
 */
export default function WhereFundsGo() {
  return (
    <section className="cinematic relative overflow-hidden py-20 sm:py-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="night"
          label="Where your support goes"
          title="Where your support goes"
          subtitle="The categories a season requires. Actual spending depends on needs and available funds."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c, i) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 0.05}>
                <div className="flex h-full flex-col rounded-2xl border border-night-border/60 bg-night-2/50 p-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-6 w-6" />
                  </div>
                  <p className="text-display mt-5 text-base text-night-foreground">{c.title}</p>
                  <p className="mt-2 text-sm leading-relaxed night-muted">{c.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed night-muted">
            No budgets or totals are published unless confirmed. These categories show where sponsorship can go — not that every item is funded.
          </p>
        </Reveal>
      </div>
    </section>
  );
}