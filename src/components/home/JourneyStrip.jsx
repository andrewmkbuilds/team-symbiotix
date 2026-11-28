import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { SEASON_MILESTONES } from "@/lib/journeyMilestones";

/**
 * A visual strip of the season: what is done, what is next. Dates appear only
 * where the team has confirmed them.
 */
export default function JourneyStrip() {
  const shown = SEASON_MILESTONES.slice(0, 4);
  if (shown.length === 0) return null;
  const done = SEASON_MILESTONES.filter((m) => m.done).length;

  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            label="Our journey"
            title="Where we are this season"
            subtitle={`${done} of ${SEASON_MILESTONES.length} milestones complete.`}
          />
          <Link
            to="/journey"
            className="btn-glow inline-flex items-center gap-2 rounded-full border border-primary/15 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/60"
          >
            Full timeline <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/60 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((milestone, index) => (
            <Reveal key={milestone.id} delay={index * 0.06} className="bg-card">
              <li className="flex h-full flex-col p-6">
                <span className="flex items-center gap-2 label-mono">
                  {milestone.done ? (
                    <>
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-teal/15 text-brand-teal">
                        <Check className="h-3 w-3" />
                      </span>
                      <span className="text-brand-teal">Complete</span>
                    </>
                  ) : (
                    <>
                      <span className="h-2 w-2 rounded-full border border-muted-foreground/50" />
                      <span className="text-muted-foreground">Planned</span>
                    </>
                  )}
                </span>
                <p className="mt-4 text-display text-lg leading-snug text-primary">{milestone.title}</p>
                {milestone.date && <p className="label-mono mt-3 text-brand-teal">{milestone.date}</p>}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}