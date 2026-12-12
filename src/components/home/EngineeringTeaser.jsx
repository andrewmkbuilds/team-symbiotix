import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import Parallax from "@/components/motion/Parallax";
import ActionLink from "@/components/site/ActionLink";
import { IMAGES } from "@/lib/brand";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_ENGINEERING } from "@/lib/defaults";

export default function EngineeringTeaser() {
  const { items } = useCollection("EngineeringProject", {
    sort: "order",
    limit: 4,
    filter: { published: true },
  });
  const stages = items.length > 0 ? items.slice(0, 4) : DEFAULT_ENGINEERING.slice(0, 4);

  return (
    <section className="relative overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel tone="dark">Engineering / 02</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-[clamp(2rem,4.6vw,3.9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
              Designed with purpose.
              <span className="block text-brand">Built for performance.</span>
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-white/65">
              Every component on the car exists for a reason that can be explained, measured and
              defended. Our engineering process runs from the rulebook to the starting grid.
            </p>
            <div className="mt-7">
              <ActionLink to="/engineering" variant="ghost">
                Explore Engineering
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </ActionLink>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="relative overflow-hidden">
              <Parallax speed={14}>
                <Image
                  src={IMAGES.cad}
                  alt="Digital design model of a racing car body"
                  className="aspect-[16/11] w-full scale-[1.12]"
                  fittingType="fill"
                />
              </Parallax>
              <span className="absolute left-0 top-0 border-l-2 border-signal bg-brand px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                Digital design
              </span>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {stages.map((stage, index) => (
                <Reveal as="li" key={stage.title} delay={index * 60} className="flex gap-5 py-5">
                  <span className="font-mono text-[11px] tracking-[0.2em] text-brand">
                    {stage.stage || String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold uppercase tracking-tight">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-white/55">{stage.summary}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}