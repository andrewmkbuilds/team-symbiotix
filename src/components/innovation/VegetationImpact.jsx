import { Image } from "@/components/ui/image";
import Reveal from "@/components/ui/Reveal";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const IMPACTS = [
  "Strong currents uproot plants and strip away ground cover.",
  "Fertile topsoil can be washed away, leaving the ground poorer for regrowth.",
  "Erosion deepens flood channels and can make future flooding worse.",
  "When vegetation is lost, the habitat that supports wildlife takes a long time to recover.",
];

export default function VegetationImpact() {
  return (
    <section className="warm-wash py-20 sm:py-28 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <p className="label-mono text-brand-teal">03 / The Impact on Vegetation and Soil</p>
          <h2 className="mt-4 text-display text-3xl text-primary sm:text-4xl">Floods move the ground, not just the water</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            The same currents that catch wildlife strip the soil and vegetation an ecosystem needs to recover.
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
        </div>
        <Reveal delay={0.08} className="lg:col-span-6">
          <figure className="overflow-hidden rounded-3xl panel p-2">
            <Image
              src={VISUALS.soilProtection}
              alt="Concept illustration of native root mats and barriers protecting soil and vegetation."
              fittingType="fill"
              className="w-full aspect-[4/3]"
            />
            <p className="label-mono mt-2 px-2 text-muted-foreground">{CAPTIONS.conceptIllustration}</p>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}