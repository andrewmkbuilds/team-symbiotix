import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink, Landmark } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";
import { HCB_URL } from "@/lib/hcb";

/**
 * Strong visual call to action — sponsorship ask + HCB trust in one band.
 */
export default function SponsorCta() {
  return (
    <section className="section">
      <div className="shell">
        <Reveal>
          <div className="grid overflow-hidden rounded-[1.75rem] frame bg-card lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <Image
                src={VISUALS.components}
                alt="Concept render of robotics and science components on a studio surface."
                fittingType="cover"
                className="h-full min-h-[16rem] w-full"
              />
              <p className="label-mono absolute bottom-4 left-5 rounded-full bg-night/70 px-3 py-1 text-accent backdrop-blur">
                {CAPTIONS.conceptRender}
              </p>
            </div>

            <div className="flex flex-col justify-center p-8 lg:col-span-7 lg:p-12">
              <p className="eyebrow text-brand-teal">Sponsorship</p>
              <h2 className="mt-5 text-display text-balance text-3xl text-primary sm:text-4xl">
                Back the whole season
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                One sponsor backs every judged area — robot, innovation & team. Funds via Hack Club Bank.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {["Robot & parts", "Sensors & materials", "Tournament fees", "Travel", "Prototype dev"].map((item) => (
                  <span
                    key={item}
                    className="label-mono rounded-full border border-border bg-secondary/40 px-3.5 py-1.5 text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={HCB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  Become a Sponsor <ExternalLink className="h-4 w-4" />
                </a>
                <Link
                  to="/sponsors#hcb"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-primary/15 px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/60"
                >
                  <Landmark className="h-4 w-4" /> How it works
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}