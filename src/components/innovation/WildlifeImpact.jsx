import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const IMPACTS = [
  "Animals can be caught by rising water before they can move to safe ground.",
  "Young or weaker animals, and ground-nesting birds, are especially vulnerable.",
  "Floods can separate families and groups, making rescue and recovery harder.",
  "Repeated flooding can push wildlife into unsafe areas, including human settlements.",
];

export default function WildlifeImpact() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <Reveal className="lg:col-span-6">
          <figure className="overflow-hidden rounded-3xl panel p-2">
            <Image
              src={VISUALS.wildlifePathway}
              alt="Concept illustration of wildlife moving toward elevated safe ground during a flood."
              fittingType="fill"
              className="w-full aspect-[4/3]"
            />
            <p className="label-mono mt-2 px-2 text-muted-foreground">{CAPTIONS.conceptIllustration}</p>
          </figure>
        </Reveal>
        <div className="lg:col-span-6">
          <p className="label-mono text-brand-teal">02 / The Impact on Wildlife</p>
          <h2 className="mt-4 text-display text-3xl text-primary sm:text-4xl">Wildlife need a way to reach safe ground</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            When floods arrive too fast, the natural move to higher ground fails.
          </p>
          <ul className="mt-6 space-y-3">
            {IMPACTS.map((t, i) => (
              <Reveal key={t} delay={i * 0.05}>
                <li className="flex gap-3 text-sm text-foreground/80 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  {t}
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-6 text-xs text-muted-foreground italic">
            We do not cite casualty figures — we only publish numbers we can independently verify.
          </p>
        </div>
      </div>
    </section>
  );
}