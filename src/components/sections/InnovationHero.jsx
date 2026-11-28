import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import ShareProjectLink from "@/components/innovation/ShareProjectLink";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

export default function InnovationHero() {
  return (
    <section id="top" className="cinematic relative overflow-hidden pb-24 pt-36 sm:pt-44">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -right-24 top-10 h-[26rem] w-[26rem] blob-leaf bg-brand-teal/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow text-accent">Innovation Project · 2026–27</p>
            <h1 className="mt-6 text-display text-balance text-4xl text-night-foreground sm:text-5xl lg:text-6xl">
              Smart Wildlife Escape Pathways
            </h1>
            <p className="mt-4 text-display text-lg text-accent">Ecosystem protection during flash floods</p>
            <p className="mt-6 max-w-xl text-base leading-snug night-muted">
              Helping wildlife reach safer ground when flash floods strike — focused on{" "}
              <span className="text-night-foreground">Kaziranga, Assam</span>.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#problem"
                className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                See the problem <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/live-console"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-6 py-3.5 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
              >
                <Play className="h-4 w-4" /> Open the live console
              </Link>
            </div>

            <ShareProjectLink />
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <figure className="frame-night overflow-hidden rounded-3xl bg-night shadow-2xl">
              <div className="relative">
                <Image
                  src={VISUALS.floodEcosystem}
                  alt="Concept illustration of a flood-prone forest ecosystem beside a rising river."
                  fittingType="cover"
                  className="aspect-[4/3] w-full"
                />
                <div className="pointer-events-none absolute inset-0">
                  <span className="absolute left-5 top-5 h-7 w-7 border-l-2 border-t-2 border-accent/70" />
                  <span className="absolute right-5 top-5 h-7 w-7 border-r-2 border-t-2 border-accent/70" />
                  <span className="absolute bottom-5 left-5 h-7 w-7 border-b-2 border-l-2 border-accent/70" />
                  <span className="absolute bottom-5 right-5 h-7 w-7 border-b-2 border-r-2 border-accent/70" />
                </div>
                <p className="label-mono absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-night/80 px-3.5 py-1.5 text-accent backdrop-blur">
                  Concept illustration · not a photograph
                </p>
              </div>
              <figcaption className="label-mono border-t border-night-border/70 px-5 py-3 text-night-muted">
                {CAPTIONS.conceptIllustration} · proposed concept
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}