import { Link } from "react-router-dom";
import { ArrowRight, Bot, Cpu, Wrench, Code } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

export default function RobotDesignHero({ technology }) {
  const steps = [
    { icon: Cpu, label: "Identify" },
    { icon: Wrench, label: "Design" },
    { icon: Code, label: "Create" },
    { icon: Bot, label: "Iterate" },
  ];

  return (
    <section id="top" className="cinematic relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -left-20 bottom-0 h-[24rem] w-[24rem] blob-leaf bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-accent">Robot Design · 2026–27</p>
            <h1 className="mt-6 text-display text-balance text-4xl text-night-foreground sm:text-5xl lg:text-6xl">
              Explore the mechanism
            </h1>
            <p className="mt-4 text-display text-lg text-accent">
              Identify. Design. Create. Iterate. Communicate.
            </p>
            <p className="mt-6 max-w-xl text-base leading-snug night-muted">
              Official rubric, separate from our build notes. Explore the robot layer by layer.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#explore"
                className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                Open the layers <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/robot-game"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-6 py-3.5 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Bot className="h-4 w-4" /> Robot Game
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="frame-night overflow-hidden rounded-3xl bg-night shadow-2xl">
              <Image
                src={VISUALS.robotExploded}
                alt="Exploded technical view of a LEGO competition robot, illustrative model."
                fittingType="cover"
                className="aspect-[4/3] w-full"
              />
              <p className="label-mono border-t border-night-border/70 px-5 py-3 text-night-muted">
                {CAPTIONS.illustrativeModel} · built with {technology}
              </p>
            </div>

            <ol className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-night-border/70 bg-night-border/40 sm:grid-cols-4">
              {steps.map((step, index) => (
                <li key={step.label} className="bg-night/60 px-4 py-4">
                  <step.icon className="h-4 w-4 text-brand-teal" />
                  <p className="label-mono mt-3 text-night-muted">{`Step ${index + 1}`}</p>
                  <p className="mt-1 text-display text-sm text-night-foreground">{step.label}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}