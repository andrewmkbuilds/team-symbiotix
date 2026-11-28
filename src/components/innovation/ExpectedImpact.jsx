import { Activity, ShieldCheck, Sprout, Eye } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const ITEMS = [
  { icon: Activity, title: "Faster escape", body: "Earlier warning and marked routes give wildlife more time to reach safe ground — not a guarantee." },
  { icon: ShieldCheck, title: "Less habitat damage", body: "Soil protection and bio-buffers reduce topsoil loss and vegetation damage from currents." },
  { icon: Sprout, title: "Faster recovery", body: "Post-flood seed capsules support vegetation recovery and habitat restoration." },
  { icon: Eye, title: "Honest monitoring", body: "Regular inspection keeps a person responsible for what the system does." },
];

export default function ExpectedImpact() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Expected impact"
          title="What the concept aims to do"
          subtitle="These are intended outcomes, not measured results."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.06}>
              <div className="h-full panel p-6 lift">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <it.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-display text-lg text-primary">{it.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{it.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 text-xs text-muted-foreground italic">
          Not tested or deployed. Real-world effectiveness is still unknown.
        </p>
      </div>
    </section>
  );
}