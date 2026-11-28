import { Link } from "react-router-dom";
import { ArrowRight, Cpu } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

export default function RobotGameHero({ matchDuration, missionCount, program }) {
  const stats = [
    { label: "Match", value: matchDuration },
    { label: "Missions", value: `${missionCount}` },
    { label: "Programme", value: program },
  ];

  return (
    <section id="top" className="cinematic relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -right-24 top-10 h-[24rem] w-[24rem] blob-root bg-brand-teal/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-accent">Robot Game · 2026–27</p>
            <h1 className="mt-6 text-display text-balance text-4xl text-night-foreground sm:text-5xl lg:text-6xl">
              Engineering in motion
            </h1>
            <p className="mt-4 text-display text-lg text-accent">
              15 missions. 2.5 minutes. One robot.
            </p>
            <p className="mt-6 max-w-xl text-base leading-snug night-muted">
              Official missions, rules & scoring — plus our practice tracker.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#missions"
                className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                Explore the missions <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/robot-design"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-6 py-3.5 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Cpu className="h-4 w-4" /> Robot Design
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <figure className="frame-night overflow-hidden rounded-3xl bg-night shadow-2xl">
              <Image
                src={VISUALS.field}
                alt="Concept render of a competition-style robotics field."
                fittingType="cover"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="label-mono border-t border-night-border/70 px-5 py-3 text-night-muted">
                {CAPTIONS.illustrativeField}
              </figcaption>
            </figure>

            <dl className="mt-5 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-night-border/70 bg-night-border/40">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-night/60 px-4 py-4">
                  <dd className="text-display text-lg text-night-foreground">{stat.value}</dd>
                  <dt className="label-mono mt-1 text-night-muted">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}