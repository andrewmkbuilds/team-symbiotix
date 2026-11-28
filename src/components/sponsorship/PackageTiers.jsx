import { Check } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { PACKAGE_NOTE, TIERS } from "@/lib/sponsorship";

const CUMULATIVE_NOTE =
  "Each tier is cumulative — it includes the previous tier's benefits plus the additions listed.";

export default function PackageTiers() {
  return (
    <div>
      <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground">{CUMULATIVE_NOTE}</p>

      <div className="mt-10 grid gap-6 lg:grid-cols-4 sm:grid-cols-2">
        {TIERS.map((tier, index) => (
          <Reveal key={tier.id} delay={index * 0.05}>
            <article
              className={`lift flex h-full flex-col rounded-3xl p-6 ${
                tier.featured
                  ? "border border-accent/60 bg-night text-night-foreground shadow-[0_30px_60px_-32px_hsla(163,45%,10%,0.45)]"
                  : "panel"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className={`text-display text-xl ${tier.featured ? "text-night-foreground" : "text-primary"}`}>
                  {tier.name}
                </h3>
                {tier.featured && (
                  <span className="label-mono rounded-full border border-accent/50 px-2.5 py-1 text-accent">
                    Featured partnership
                  </span>
                )}
              </div>

              <p className={`text-display mt-4 text-3xl ${tier.featured ? "text-accent" : "text-brand-teal"}`}>
                {tier.amount}
              </p>
              <p className={`mt-4 text-sm font-semibold ${tier.featured ? "text-night-foreground" : "text-primary"}`}>
                {tier.tagline}
              </p>
              <p className={`mt-3 text-sm leading-relaxed ${tier.featured ? "night-muted" : "text-muted-foreground"}`}>
                {tier.summary}
              </p>

              <div
                className={`mt-auto flex items-start gap-3 border-t pt-5 text-sm leading-relaxed ${
                  tier.featured ? "border-night-border/70 night-muted" : "border-border/70 text-muted-foreground"
                }`}
              >
                <Check className={`mt-0.5 h-4 w-4 shrink-0 ${tier.featured ? "text-accent" : "text-brand-teal"}`} />
                {tier.includes}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <p className="mt-8 max-w-4xl text-sm leading-relaxed text-muted-foreground">{PACKAGE_NOTE}</p>
    </div>
  );
}