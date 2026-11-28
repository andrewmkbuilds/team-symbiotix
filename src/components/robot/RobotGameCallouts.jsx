import { useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

/**
 * Interactive callouts over the field visual.
 *
 * Every callout states an official rule — the one kind of claim we can make
 * before our own mechanisms and strategy are confirmed with the judges.
 * Our own notes are added here as the team documents them.
 */
export const CALLOUTS = [
  {
    id: "launch",
    x: 26,
    y: 68,
    title: "Launch area fit",
    official: "All equipment must fit inside the launch areas before the match starts.",
    status: "Our own drive base and attachment layout is documented as we settle it.",
  },
  {
    id: "height",
    x: 48,
    y: 34,
    title: "12 in. / 305 mm",
    official: "The robot must stay under 12 in. (305 mm) tall, measured during inspection.",
    status: "Our final height is logged once the tower and attachments are fixed.",
  },
  {
    id: "motors",
    x: 68,
    y: 58,
    title: "4 motors, 1 controller",
    official: "Up to four motors and one controller may be used.",
    status: "Which motors drive which mechanism is our own design decision.",
  },
  {
    id: "sensors",
    x: 38,
    y: 22,
    title: "Permitted sensors",
    official: "Touch/force, colour, distance and gyro sensors only.",
    status: "The sensors we actually use, and the reason for each, go here once fixed.",
  },
  {
    id: "docks",
    x: 76,
    y: 78,
    title: "Interchangeable docks",
    official: "Missions 13–15 use three docks; the team chooses which model sits on each before the match.",
    status: "Our placement plan is part of our strategy and is written up as we test it.",
  },
];

export default function RobotGameCallouts() {
  const [active, setActive] = useState(CALLOUTS[0].id);
  const current = CALLOUTS.find((callout) => callout.id === active) || CALLOUTS[0];

  return (
    <section id="field" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="label-mono text-brand-teal">Engineering in motion</p>
          <h2 className="mt-4 max-w-2xl text-display text-3xl text-primary sm:text-4xl">
            The constraints every FLL robot is built around
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Touch or click a marker to read the official rule and where our own documentation stands.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <figure className="overflow-hidden rounded-3xl panel">
              <div className="relative">
                <Image
                  src={VISUALS.field}
                  alt="Concept render of a competition-style robotics field with a robot mid-run."
                  fittingType="cover"
                  className="aspect-[4/3] w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night/45 via-transparent to-night/10" />

                {CALLOUTS.map((callout, index) => {
                  const isActive = callout.id === current.id;
                  return (
                    <button
                      key={callout.id}
                      type="button"
                      onClick={() => setActive(callout.id)}
                      aria-label={callout.title}
                      aria-pressed={isActive}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${callout.x}%`, top: `${callout.y}%` }}
                    >
                      <span
                        className={`flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold backdrop-blur transition-all ${
                          isActive
                            ? "border-accent bg-accent text-primary"
                            : "border-white/50 bg-night/60 text-white hover:bg-night/80"
                        }`}
                      >
                        {index + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="callout-ring"
                          className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-accent/60"
                        />
                      )}
                    </button>
                  );
                })}

                <figcaption className="label-mono absolute bottom-4 left-5 rounded-full bg-night/70 px-3 py-1 text-accent backdrop-blur">
                  {CAPTIONS.illustrativeField}
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-3xl panel p-6">
              <p className="label-mono text-muted-foreground">Callout {CALLOUTS.indexOf(current) + 1}</p>
              <h3 className="mt-3 text-display text-xl text-primary">{current.title}</h3>

              <div className="mt-5 rounded-2xl bg-secondary/60 p-4">
                <p className="label-mono text-brand-teal">Official rule</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/80">{current.official}</p>
              </div>

              <div className="mt-3 rounded-2xl border border-dashed border-border p-4">
                <p className="label-mono text-muted-foreground">Our documentation</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{current.status}</p>
              </div>

              <div className="mt-auto space-y-2 pt-6">
                {CALLOUTS.map((callout, index) => (
                  <button
                    key={callout.id}
                    type="button"
                    onClick={() => setActive(callout.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm transition-colors ${
                      callout.id === current.id
                        ? "bg-primary/6 text-primary"
                        : "text-muted-foreground hover:bg-secondary/60"
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-border text-xs">
                      {index + 1}
                    </span>
                    {callout.title}
                  </button>
                ))}
              </div>

              <p className="label-mono mt-6 flex items-start gap-2 text-muted-foreground/80">
                <Plus className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                Our own mechanisms appear here only once the team confirms them.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}