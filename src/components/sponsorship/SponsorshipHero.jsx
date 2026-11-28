import { ArrowRight, Handshake } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";
import { MOTTO } from "@/lib/sponsorship";

/**
 * Sponsorship hero — one cinematic band, one short line, a concept visual,
 * and two clear actions.
 */
export default function SponsorshipHero() {
  return (
    <section className="cinematic relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -right-24 top-0 h-[26rem] w-[26rem] blob-leaf bg-brand-teal/10 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-72 w-72 blob-root bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="eyebrow text-accent">Sponsorship & Partnerships</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h1 className="mt-6 text-display text-balance text-4xl text-night-foreground sm:text-5xl lg:text-6xl">
                Back the whole season
              </h1>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-5 max-w-xl text-base leading-snug night-muted">
                Equipment, parts, materials & travel — making an FLL season possible, via Hack Club Bank.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="label-mono mt-7 text-accent">{MOTTO}</p>
            </Reveal>
            <Reveal delay={0.22}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#packages"
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
                >
                  See packages <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#hcb"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-6 py-3.5 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Handshake className="h-4 w-4" /> Become a sponsor
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="lg:col-span-6">
            <figure className="frame-night overflow-hidden rounded-3xl bg-night shadow-2xl">
              <Image
                src={VISUALS.sponsorshipHero}
                alt="Concept render of a robotic mechanism and circuit board with natural forms."
                fittingType="cover"
                loading="eager"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="label-mono border-t border-night-border/70 px-5 py-3 text-night-muted">
                {CAPTIONS.conceptRender}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}