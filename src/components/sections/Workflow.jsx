import { Search, Lightbulb, Wrench, FlaskConical, ClipboardCheck } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/**
 * Where the build stands: five steps, in order. Nothing reaches a field trial
 * until it has been tested in controlled conditions and reviewed.
 */
const STEPS = [
  { icon: Search, label: "Research", body: "Study how flash floods affect wildlife and vegetation, using Kaziranga as a reference case." },
  { icon: Lightbulb, label: "Concept", body: "Define the five components and how they connect into one response." },
  { icon: Wrench, label: "Prototype", body: "Build simple water-level sensors and pathway-light modules to test the idea." },
  { icon: FlaskConical, label: "Test", body: "Trial components in safe, controlled conditions — not yet in the field." },
  { icon: ClipboardCheck, label: "Review", body: "Check results honestly and decide what to change before any field pilot." },
];

export default function Workflow() {
  return (
    <section id="prototype" className="warm-wash py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Prototype development"
          title="Where the build stands"
          subtitle="Five steps, in order. Nothing reaches a field trial untested."
        />

        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-border/70 bg-border/60 sm:grid-cols-2 lg:grid-cols-5">
          {STEPS.map((step, index) => (
            <Reveal key={step.label} delay={index * 0.06} className="bg-card">
              <li className="flex h-full flex-col p-6">
                <span className="label-mono text-muted-foreground">{`0${index + 1}`}</span>
                <span className="mt-5 flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/8 text-primary">
                  <step.icon className="h-5 w-5" />
                </span>
                <p className="mt-5 text-display text-lg text-primary">{step.label}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}