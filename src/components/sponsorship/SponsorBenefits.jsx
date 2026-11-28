import { Award, BadgeCheck, ClipboardCheck, FileText, Globe, MessageSquare, Package, Trophy } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { BENEFIT_CONDITIONS, SPONSOR_BENEFITS } from "@/lib/sponsorship";

const ICONS = [BadgeCheck, Package, Globe, Trophy, MessageSquare, FileText, ClipboardCheck, Award];

export default function SponsorBenefits() {
  return (
    <section className="cinematic relative overflow-hidden py-20 sm:py-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          tone="night"
          label="What sponsors receive"
          title="Your brand. Our journey. Shared impact."
          subtitle="Agreed brand visibility across our site, materials and communications. Recognition follows your package and is confirmed in writing."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPONSOR_BENEFITS.map((benefit, index) => {
            const Icon = ICONS[index % ICONS.length];
            return (
              <Reveal key={benefit.title} delay={index * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-night-border/60 bg-night-2/50 p-6">
                  <Icon className="h-5 w-5 text-accent" strokeWidth={1.6} />
                  <p className="text-display mt-4 text-base text-night-foreground">{benefit.title}</p>
                  <p className="mt-2 text-sm leading-relaxed night-muted">{benefit.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 rounded-3xl border border-night-border/60 bg-night/50 p-6 sm:p-8">
            <p className="label-mono text-accent">Important conditions</p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {BENEFIT_CONDITIONS.map((condition) => (
                <li key={condition} className="flex items-start gap-3 text-sm leading-relaxed night-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  {condition}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}