import { Leaf, HelpCircle, FlaskConical } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const CAVEATS = [
  "Flash floods are a known, documented hazard in Kaziranga and similar riverine ecosystems.",
  "Animals in these regions already move to higher ground naturally; our concept aims to support that, not replace it.",
  "Scent-based guidance and automatic seed dispersal are proposed features that require scientific research and testing before they can be considered effective.",
];

export default function Science() {
  return (
    <section id="research" className="warm-wash py-20 sm:py-28 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-6">
            <div className="panel overflow-hidden p-2">
              <Image
                src={VISUALS.waterSensor}
                alt="Concept illustration of a water-level sensor detecting rising floodwater."
                fittingType="fill"
                className="w-full aspect-[3/2]"
              />
              <p className="label-mono mt-2 px-2 text-muted-foreground">{CAPTIONS.conceptIllustration}</p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <p className="label-mono text-brand-teal">04 / Our Research</p>
            <h2 className="mt-4 text-display text-3xl text-primary sm:text-4xl">What we are learning, and what is still open</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Researching flash-flood impacts on wildlife and vegetation, using Kaziranga as a reference case.
              Early stage — known facts are kept separate from proposed ideas.
            </p>
            <ul className="mt-6 space-y-3">
              {CAVEATS.map((c) => (
                <li key={c} className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                  <Leaf className="h-4 w-4 shrink-0 mt-0.5 text-brand-teal" strokeWidth={1.75} />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-2xl border border-brand-teal/30 bg-brand-teal/5 p-5">
              <div className="flex items-center gap-2 text-brand-teal">
                <HelpCircle className="h-5 w-5" />
                <p className="label-mono">Research question</p>
              </div>
              <p className="mt-3 font-display text-lg sm:text-xl text-primary italic leading-snug">
                "How could smart, low-intensity pathway guidance and nature-based soil protection help wildlife
                escape flash floods and support ecosystem recovery — and what must be tested before such a
                system could be considered effective?"
              </p>
            </div>
            <div className="mt-5 flex gap-3 panel p-4">
              <FlaskConical className="h-5 w-5 shrink-0 text-muted-foreground" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                A proposed concept — no part has been tested or deployed, and it is not guaranteed to protect wildlife.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}