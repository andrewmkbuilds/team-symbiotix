import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  "Prototype the water-level sensor and pathway-light module and test them in safe, controlled conditions.",
  "Consult wildlife and ecology experts before any field work — especially for the experimental scent guidance.",
  "Test whether the lights disturb nocturnal wildlife and adjust brightness and timing accordingly.",
  "Trial biodegradable seed capsules in controlled plots before considering any post-flood placement.",
  "Publish the method and results — including what does not work — so others can check and build on them.",
];

export default function FutureTesting() {
  return (
    <section className="warm-wash py-20 sm:py-28 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Future testing and improvements"
          title="What must happen before this could be real"
          subtitle="Each step keeps a person in charge and keeps the evidence honest."
        />

        <ol className="mt-12 space-y-4">
          {STEPS.map((s, i) => (
            <Reveal key={s} delay={i * 0.06}>
              <li className="flex gap-5 panel p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-teal/15 font-heading font-bold text-brand-teal">
                  {i + 1}
                </span>
                <p className="pt-1.5 text-sm leading-relaxed text-foreground/80">{s}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}