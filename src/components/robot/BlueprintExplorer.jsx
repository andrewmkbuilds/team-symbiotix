import { useState } from "react";
import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

/**
 * Interactive exploration of the robot's layers, over an exploded view.
 *
 * The exploded render is an illustrative model, not our robot: the panel keeps
 * the official limit and our own documentation status apart, so a reader can
 * always tell which is which.
 */
const LAYERS = [
  {
    id: "drive",
    x: 22,
    y: 62,
    name: "Drive base & wheels",
    limit: "Must fit inside the launch areas and stay under 12 in. / 305 mm.",
    status: "Wheel size, layout and the reason for each choice are written up as our design settles.",
  },
  {
    id: "gears",
    x: 56,
    y: 76,
    name: "Gear train",
    limit: "Gearing is a design choice — no rule forces a ratio.",
    status: "Our trade-off between speed and pushing power is documented once we test both.",
  },
  {
    id: "attachments",
    x: 38,
    y: 36,
    name: "Attachments",
    limit: "Up to 4 motors and 1 controller in total.",
    status: "Each attachment's purpose, mechanism and the missions it supports goes here.",
  },
  {
    id: "sensors",
    x: 68,
    y: 28,
    name: "Sensors",
    limit: "Touch/force, colour, distance and gyro sensors only.",
    status: "The sensors we use, and how they support our mission strategy, are added as we commit to them.",
  },
  {
    id: "code",
    x: 74,
    y: 56,
    name: "Code & testing",
    limit: "Judges ask what you changed between tests, and what you learned.",
    status: "Our programs are named and backed up; the change log fills in with every test run.",
  },
];

export default function BlueprintExplorer() {
  const [active, setActive] = useState(LAYERS[0].id);
  const current = LAYERS.find((layer) => layer.id === active) || LAYERS[0];

  return (
    <section id="explore" className="cinematic relative overflow-hidden py-20 sm:py-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="label-mono text-accent">Explore the mechanism</p>
          <h2 className="mt-4 max-w-2xl text-display text-3xl text-night-foreground sm:text-4xl">
            Every layer of the robot, and what we still have to document
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <figure className="overflow-hidden rounded-3xl border border-night-border/70 bg-night shadow-2xl">
              <div className="relative blueprint">
                <Image
                  src={VISUALS.robotExploded}
                  alt="Exploded technical view of a LEGO competition robot, illustrative model."
                  fittingType="cover"
                  className="aspect-[4/3] w-full mix-blend-luminosity opacity-90"
                />

                {LAYERS.map((layer, index) => {
                  const isActive = layer.id === current.id;
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setActive(layer.id)}
                      aria-label={layer.name}
                      aria-pressed={isActive}
                      className="absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ left: `${layer.x}%`, top: `${layer.y}%` }}
                    >
                      <span
                        className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono text-[11px] transition-all ${
                          isActive
                            ? "border-accent bg-accent text-primary"
                            : "border-accent/40 bg-night/70 text-accent hover:bg-night"
                        }`}
                      >
                        {index + 1}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="blueprint-ring"
                          className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-accent/60"
                        />
                      )}
                    </button>
                  );
                })}

                <figcaption className="label-mono absolute bottom-4 left-5 rounded-full bg-night/75 px-3 py-1 text-accent backdrop-blur">
                  {CAPTIONS.illustrativeModel}
                </figcaption>
              </div>
            </figure>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5">
            <div className="flex h-full flex-col rounded-3xl panel-night p-6">
              <p className="label-mono text-night-muted">Layer {LAYERS.indexOf(current) + 1} of {LAYERS.length}</p>
              <h3 className="mt-3 text-display text-xl text-night-foreground">{current.name}</h3>

              <div className="mt-5 rounded-2xl border border-night-border/70 p-4">
                <p className="label-mono text-accent">Official limit</p>
                <p className="mt-2 text-sm leading-relaxed text-night-foreground/85">{current.limit}</p>
              </div>

              <div className="mt-3 rounded-2xl border border-dashed border-night-border p-4">
                <p className="label-mono text-night-muted">Our status</p>
                <p className="mt-2 text-sm leading-relaxed night-muted">{current.status}</p>
              </div>

              <div className="mt-auto space-y-2 pt-6">
                {LAYERS.map((layer, index) => (
                  <button
                    key={layer.id}
                    type="button"
                    onClick={() => setActive(layer.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2 text-left text-sm transition-colors ${
                      layer.id === current.id ? "bg-accent/10 text-night-foreground" : "night-muted hover:bg-white/5"
                    }`}
                  >
                    <span className="flex h-6 w-6 items-center justify-center rounded-full border border-night-border font-mono text-[10px]">
                      {index + 1}
                    </span>
                    {layer.name}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}