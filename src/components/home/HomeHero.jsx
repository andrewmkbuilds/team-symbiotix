import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import Reveal from "@/components/ui/Reveal";
import HeroVisual from "@/components/home/HeroVisual";

const FACTS = [
  { value: "Dubai", label: "Based in" },
  { value: "4", label: "Judged areas" },
  { value: "FLL", label: "Challenge team" },
];

export default function HomeHero() {
  return (
    <section className="cinematic relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -left-24 top-24 h-[28rem] w-[28rem] blob-root bg-brand-teal/10 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 blob-leaf bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex items-center gap-4">
                <BrandLogo variant="dark" className="h-14 w-14 rounded-2xl sm:h-16 sm:w-16" />
                <p className="eyebrow text-accent">Robotics · Engineering · Research</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1 className="mt-8 text-display text-balance text-[2.75rem] leading-[1.02] text-night-foreground sm:text-6xl lg:text-7xl">
                Connected by Nature.
                <span className="block text-accent">Driven by Innovation.</span>
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-snug night-muted">
                A Dubai FIRST® LEGO® League team — building, engineering & researching.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/team"
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
                >
                  Meet the team <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/innovation"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-7 py-3.5 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  See the innovation project
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <dl className="mt-14 grid max-w-md grid-cols-3 gap-6 border-t border-night-border/70 pt-6">
                {FACTS.map((fact) => (
                  <div key={fact.label}>
                    <dd className="text-display text-2xl text-night-foreground">{fact.value}</dd>
                    <dt className="label-mono mt-1 text-night-muted">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.12} className="lg:col-span-5">
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}