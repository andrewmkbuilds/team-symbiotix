import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import Parallax from "@/components/motion/Parallax";
import ActionLink from "@/components/site/ActionLink";
import { IMAGES } from "@/lib/brand";

export default function TeamTeaser() {
  return (
    <section className="bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5 lg:order-2">
            <div className="relative">
              <div className="overflow-hidden">
                <Parallax speed={16}>
                  <Image
                    src={IMAGES.workshop}
                    alt="Engineering team reviewing a racing car in a workshop"
                    className="aspect-[4/5] w-full scale-[1.12]"
                    fittingType="fill"
                  />
                </Parallax>
              </div>
              <div className="absolute -bottom-5 -left-5 hidden bg-brand px-6 py-4 sm:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80">Team</p>
                <p className="font-heading text-lg font-semibold uppercase tracking-tight text-white">
                  One direction
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7 lg:order-1 lg:pr-12">
            <SectionLabel>The Team / 03</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-[clamp(2rem,4.6vw,3.9rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
              One team. <span className="text-signal">One direction.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70">
              Designers, engineers, manufacturers and managers working to the same brief. On a STEM
              racing team the car is the output, but the team is the project.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink/55">
              Every role carries real responsibility. Every decision is made together and owned
              individually.
            </p>
            <div className="mt-8">
              <ActionLink to="/team" variant="outline">
                Meet the Team
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </ActionLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}