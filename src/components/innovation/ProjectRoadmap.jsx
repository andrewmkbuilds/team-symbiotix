import { useEntityList } from "@/hooks/useEntityList";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { Lightbulb, Search, Wrench, FlaskConical, MapPin, CheckCircle2, Loader2 } from "lucide-react";

// The six project stages, matching the Project entity `stage` enum.
const STAGES = [
  { key: "Concept", label: "Concept", icon: Lightbulb, blurb: "Framing the flash-flood wildlife-escape problem and the five-module idea." },
  { key: "Research", label: "Research", icon: Search, blurb: "Studying flash-flood dynamics, wildlife behaviour, and ecosystem impacts." },
  { key: "Prototyping", label: "Prototyping", icon: Wrench, blurb: "Building the software simulation console and testing the concept logic." },
  { key: "Testing", label: "Testing", icon: FlaskConical, blurb: "Validating the simulation against reference scenarios and team review." },
  { key: "Field pilot", label: "Field pilot", icon: MapPin, blurb: "Planned: small-scale, supervised observation in a real flood-prone site." },
  { key: "Complete", label: "Complete", icon: CheckCircle2, blurb: "Planned: validated concept with documented results and next steps." },
];

/**
 * Innovation Project roadmap — shows the team's progress through the six
 * project stages. The current stage is pulled live from the featured Project
 * record; earlier stages are marked complete, later ones planned.
 */
export default function ProjectRoadmap() {
  const { items, loading } = useEntityList(
    "Project",
    { status: "published", featured: true },
    { limit: 1 }
  );
  const project = items[0] || null;
  const currentKey = project?.stage || "Prototyping";
  const currentIndex = Math.max(0, STAGES.findIndex((s) => s.key === currentKey));

  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Project Roadmap"
          title="Where the project stands"
          subtitle="Six stages. The highlighted one is live from the project record."
        />

        {loading ? (
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin" /> Loading project status…
          </div>
        ) : (
          <div className="mt-12">
            {/* Desktop horizontal stepper */}
            <div className="hidden md:block">
              <div className="relative">
                {/* track */}
                <div className="absolute top-7 left-0 right-0 h-1 rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-brand-teal transition-all duration-700"
                    style={{ width: `${(currentIndex / (STAGES.length - 1)) * 100}%` }}
                  />
                </div>
                <div className="relative grid grid-cols-6 gap-2">
                  {STAGES.map((s, i) => {
                    const done = i < currentIndex;
                    const current = i === currentIndex;
                    const Icon = s.icon;
                    return (
                      <Reveal key={s.key} delay={i * 0.05} className="flex flex-col items-center text-center">
                        <div
                          className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-all duration-300 ${
                            current
                              ? "border-brand-teal bg-brand-teal text-white depth-shadow-lg scale-110"
                              : done
                              ? "border-brand-teal/40 bg-brand-teal/10 text-brand-teal"
                              : "border-border bg-card text-muted-foreground"
                          }`}
                        >
                          {done ? <CheckCircle2 className="h-6 w-6" /> : <Icon className="h-6 w-6" />}
                        </div>
                        <p className={`mt-3 font-heading text-sm font-semibold ${current ? "text-primary" : done ? "text-foreground" : "text-muted-foreground"}`}>
                          {s.label}
                        </p>
                        <p className="mt-1 text-[11px] leading-snug text-muted-foreground max-w-[150px]">{s.blurb}</p>
                        {current && (
                          <span className="mt-2 rounded-full bg-brand-teal/15 px-2 py-0.5 text-[10px] font-bold font-mono text-brand-teal">
                            CURRENT STAGE
                          </span>
                        )}
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Mobile vertical stepper */}
            <div className="md:hidden space-y-5">
              {STAGES.map((s, i) => {
                const done = i < currentIndex;
                const current = i === currentIndex;
                const Icon = s.icon;
                return (
                  <Reveal key={s.key} delay={i * 0.04}>
                    <div className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border-2 ${
                            current
                              ? "border-brand-teal bg-brand-teal text-white"
                              : done
                              ? "border-brand-teal/40 bg-brand-teal/10 text-brand-teal"
                              : "border-border bg-card text-muted-foreground"
                          }`}
                        >
                          {done ? <CheckCircle2 className="h-5 w-5" /> : <Icon className="h-5 w-5" />}
                        </div>
                        {i < STAGES.length - 1 && <div className="mt-1 w-0.5 flex-1 bg-border" />}
                      </div>
                      <div className="pb-2">
                        <div className="flex items-center gap-2">
                          <p className={`font-heading text-sm font-semibold ${current ? "text-primary" : done ? "text-foreground" : "text-muted-foreground"}`}>
                            {s.label}
                          </p>
                          {current && (
                            <span className="rounded-full bg-brand-teal/15 px-2 py-0.5 text-[9px] font-bold font-mono text-brand-teal">
                              CURRENT
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs leading-snug text-muted-foreground">{s.blurb}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="mt-10">
              <div className="panel p-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal/15 text-brand-teal">
                    <Wrench className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wide text-muted-foreground">Active project</p>
                    <p className="font-heading font-semibold text-primary">{project?.title || "Smart Wildlife Escape Pathways"}</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground sm:ml-auto sm:text-right max-w-md">
                  Now in the <strong className="text-primary">{currentKey}</strong> stage. Later stages remain planned.
                </p>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </section>
  );
}