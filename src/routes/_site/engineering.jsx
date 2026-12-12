import { createFileRoute } from "@tanstack/react-router";
import PageHeader from "@/components/site/PageHeader";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import StageSection from "@/components/engineering/StageSection";
import EngineeringLab from "@/components/engineering/EngineeringLab";
import ClosingCta from "@/components/home/ClosingCta";
import Marquee from "@/components/site/Marquee";
import { useCollection } from "@/hooks/useCollection";
import { DEFAULT_ENGINEERING } from "@/lib/defaults";
import { IMAGES } from "@/lib/brand";

export const routeMeta = {
  title: "Engineering — Enjaz Racers",
  description:
    "The engineering process behind the Enjaz Racers car: concept, aerodynamics, CAD, simulation, manufacturing, testing and race preparation.",
};

export const Route = createFileRoute("/_site/engineering")({
  head: () => ({
    meta: [
      { title: routeMeta.title },
      { name: "description", content: routeMeta.description },
      { property: "og:title", content: "Engineering — Enjaz Racers" },
      { property: "og:description", content: routeMeta.description },
    ],
  }),
  component: EngineeringPage,
});

function EngineeringPage() {
  const { items, loading } = useCollection("EngineeringProject", {
    sort: "order",
    filter: { published: true },
  });

  const stages = items.length > 0 ? items : loading ? [] : DEFAULT_ENGINEERING;

  return (
    <>
      <PageHeader
        eyebrow="Engineering / Technical Journal"
        title="Designed with purpose. Built for performance."
        description="A record of how the car is developed: what we researched, what we modelled, what we manufactured and what the testing told us."
        image={IMAGES.cad}
        meta={["Concept", "Aerodynamics", "CAD", "Simulation", "Manufacturing", "Testing"]}
      />

      <section className="bg-paper py-16 md:py-20">
        <div className="mx-auto max-w-[1400px] px-5 md:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <SectionLabel>The process / 00</SectionLabel>
              <h2 className="mt-6 font-heading text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em] text-ink">
                Seven stages. One car.
              </h2>
            </Reveal>
            <Reveal delay={80} className="lg:col-span-7">
              <p className="text-base leading-relaxed text-ink/70">
                Our engineering work is documented as it happens. Each stage below is maintained by
                the team, and is updated with verified work as the project progresses — not with
                estimates or projections.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/50">
                Technical results, performance figures and test data are published only once they
                have been measured by the team.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <EngineeringLab />

      {loading ? (
        <div className="mx-auto max-w-[1400px] px-5 py-16 md:px-8">
          <div className="h-64 animate-pulse bg-ink/5" />
        </div>
      ) : (
        stages.map((stage, index) => (
          <StageSection key={stage.id || stage.title} stage={stage} index={index} />
        ))
      )}

      <Marquee
        items={["Concept", "Aerodynamics", "CAD", "Simulation", "Manufacturing", "Testing", "Race Preparation"]}
      />

      <ClosingCta />
    </>
  );
}