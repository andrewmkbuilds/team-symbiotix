import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const PATHWAYS = [
  {
    number: "01",
    title: "Robot Game",
    kicker: "2.5 min · 15 missions",
    text: "Autonomous runs, best score counts.",
    to: "/robot-game",
    image: VISUALS.field,
    caption: CAPTIONS.illustrativeField,
  },
  {
    number: "02",
    title: "Robot Design",
    kicker: "Identify · Design · Create · Iterate",
    text: "The engineering behind the robot.",
    to: "/robot-design",
    image: VISUALS.robotExploded,
    caption: CAPTIONS.illustrativeModel,
  },
  {
    number: "03",
    title: "Innovation Project",
    kicker: "Wildlife escape pathways",
    text: "Helping wildlife survive flash floods.",
    to: "/innovation",
    image: VISUALS.floodEcosystem,
    caption: CAPTIONS.conceptIllustration,
  },
];

export default function FllAreasSection() {
  return (
    <section className="section">
      <div className="shell">
        <SectionHeading
          label="What we do"
          title="Three of the four judged areas"
          subtitle="Core Values runs through all of them."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {PATHWAYS.map((pathway, index) => (
            <Reveal key={pathway.title} delay={index * 0.08}>
              <Link to={pathway.to} className="group block h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-3xl frame bg-card lift">
                  <div className="relative overflow-hidden">
                    <Image
                      src={pathway.image}
                      alt={`${pathway.title} — ${pathway.caption}`}
                      fittingType="cover"
                      className="aspect-[16/13] w-full img-raise"
                    />
                    <span className="absolute left-4 top-4 label-mono rounded-full bg-night/70 px-3 py-1 text-accent backdrop-blur">
                      {pathway.number}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="label-mono text-brand-teal">{pathway.kicker}</p>
                    <h3 className="mt-3 text-display text-2xl text-primary">{pathway.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{pathway.text}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-teal">
                      Open
                      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}