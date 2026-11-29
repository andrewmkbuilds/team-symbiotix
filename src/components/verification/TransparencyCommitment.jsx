import { CheckCircle2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const POINTS = [
  "We use sponsorship support for agreed team and project purposes.",
  "We organise and record expenses using the available financial tools.",
  "We follow the applicable Hack Club funding and disbursement protocols.",
  "We aim to keep sponsors informed about project progress and the use of their support.",
];

export default function TransparencyCommitment() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading label="Accountability" title="Our commitment to transparency" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {POINTS.map((p, i) => (
            <Reveal key={p} delay={i * 0.06}>
              <div className="panel lift flex h-full items-start gap-4 p-6">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                <p className="text-sm leading-relaxed text-foreground">{p}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}