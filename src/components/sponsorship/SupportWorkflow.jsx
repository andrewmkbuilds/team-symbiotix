import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";
import { WORKFLOW_NOTE, WORKFLOW_STAGES } from "@/lib/sponsorship";

/**
 * Interactive support workflow: pick a stage to see what happens there and how
 * each kind of contribution is used.
 */
export default function SupportWorkflow() {
  const [activeId, setActiveId] = useState(WORKFLOW_STAGES[0].id);
  const active = WORKFLOW_STAGES.find((stage) => stage.id === activeId) || WORKFLOW_STAGES[0];

  return (
    <section className="cinematic relative overflow-hidden py-20 sm:py-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="label-mono text-accent">Where support goes</p>
          <h2 className="text-display mt-4 text-3xl text-night-foreground sm:text-4xl lg:text-[2.6rem]">
            From support to something we can show
          </h2>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-2 gap-y-3">
          {WORKFLOW_STAGES.map((stage, index) => (
            <div key={stage.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveId(stage.id)}
                aria-pressed={stage.id === active.id}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  stage.id === active.id
                    ? "border-accent/70 bg-accent/15 text-accent"
                    : "border-night-border/70 text-night-muted hover:border-accent/40 hover:text-night-foreground"
                }`}
              >
                {stage.title}
              </button>
              {index < WORKFLOW_STAGES.length - 1 && (
                <ArrowRight className="h-4 w-4 shrink-0 text-night-muted/60" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        <Reveal delay={0.05}>
          <div className="mt-8 grid gap-6 rounded-3xl border border-night-border/70 bg-night/60 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="label-mono text-accent">{active.title}</p>
              <p className="mt-4 text-lg leading-relaxed night-muted">{active.text}</p>
              <ul className="mt-6 space-y-3 border-t border-night-border/70 pt-6">
                {active.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm leading-relaxed night-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-night-border/70 lg:col-span-5">
              <Image
                src={VISUALS.sponsorshipSensor}
                alt="Concept render of an environmental sensor module with exposed circuit traces on moss."
                fittingType="cover"
                className="h-full min-h-[13rem] w-full"
              />
              <figcaption className="label-mono border-t border-night-border/70 px-4 py-2.5 text-night-muted">
                {CAPTIONS.conceptRender}
              </figcaption>
            </figure>
          </div>
        </Reveal>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed night-muted">{WORKFLOW_NOTE}</p>
      </div>
    </section>
  );
}