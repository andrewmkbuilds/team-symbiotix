import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const COMPONENTS = [
  "Glowing pathways",
  "Scent guidance",
  "Soil protection",
  "Habitat restoration",
  "Flood-resistant hardware",
];

/**
 * The innovation project as a visual centrepiece — one image, a short line,
 * the five components as tags, and the current stage. Detail lives on the
 * Innovation page so nothing is repeated.
 */
export default function FeaturedProject({ project }) {
  const title = project?.title || "Smart Wildlife Escape Pathways";
  const stage = project?.stage || "Prototyping";

  return (
    <section className="cinematic relative overflow-hidden section">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative shell">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-6">
            <figure className="frame-night overflow-hidden rounded-3xl bg-night shadow-2xl">
              <Image
                src={VISUALS.floodEcosystem}
                alt="Concept illustration of a flood-prone forest ecosystem beside a rising river."
                fittingType="cover"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="label-mono border-t border-night-border/70 px-5 py-3 text-night-muted">
                {CAPTIONS.conceptIllustration}
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="eyebrow text-accent">Innovation Project</p>
            <h2 className="mt-5 text-display text-balance text-3xl text-night-foreground sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed night-muted">
              Can smart, low-intensity escape pathways and nature-based soil protection help wildlife
              survive flash floods — and what must be tested first?
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {COMPONENTS.map((item) => (
                <span
                  key={item}
                  className="label-mono rounded-full border border-night-border px-3.5 py-1.5 text-night-muted"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-6 border-t border-night-border/70 pt-6">
              <div>
                <p className="label-mono text-night-muted">Current stage</p>
                <p className="mt-1.5 text-display text-xl text-night-foreground">{stage}</p>
              </div>
              <Link
                to="/innovation"
                className="btn-glow ml-auto inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
              >
                Explore the project <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}