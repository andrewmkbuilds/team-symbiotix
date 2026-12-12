import { Image } from "@/components/ui/image";
import { Check } from "lucide-react";
import TiltCard from "@/components/motion/TiltCard";
import { cn } from "@/lib/utils";

export default function TierCard({ tier, index }) {
  const featured = Boolean(tier.featured);
  const benefits = Array.isArray(tier.benefits) ? tier.benefits : [];

  return (
    <TiltCard className="h-full">
      <article
        className={cn(
          "flex h-full flex-col border p-7",
          featured ? "border-brand bg-white shadow-[0_0_0_1px_rgba(255,105,0,0.35)]" : "border-ink/12 bg-white"
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/40">
            Tier {String(index + 1).padStart(2, "0")}
          </span>
          {featured ? (
            <span className="bg-brand px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white">
              Lead
            </span>
          ) : null}
        </div>

        <h3 className="mt-5 font-heading text-xl font-semibold uppercase leading-tight tracking-tight text-ink">
          {tier.name}
        </h3>

        {tier.amount_label ? (
          <p className="mt-3 flex items-baseline gap-2 border-l-2 border-signal pl-3">
            <span className="font-heading text-[1.65rem] font-semibold leading-none tracking-tight text-brand">
              {tier.amount_label}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/35">package</span>
          </p>
        ) : null}

        {tier.description ? (
          <p className="mt-4 text-sm leading-relaxed text-ink/60">{tier.description}</p>
        ) : null}

        {benefits.length > 0 ? (
          <ul className="mt-6 space-y-3 border-t border-ink/10 pt-5">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex gap-3 text-sm leading-relaxed text-ink/70">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-signal" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        ) : null}
      </article>
    </TiltCard>
  );
}

export function PartnerLogo({ partner }) {
  const content = partner.logo_url ? (
    <Image
      src={partner.logo_url}
      alt={partner.name}
      className="h-16 w-full max-w-[180px]"
      fittingType="fit"
    />
  ) : (
    <span className="font-heading text-base font-semibold uppercase tracking-tight text-ink/70">
      {partner.name}
    </span>
  );

  const inner = (
    <div className="flex h-28 flex-col items-center justify-center gap-3 border border-ink/10 bg-white px-4 transition-colors duration-300 group-hover:border-brand">
      {content}
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink/35">
        {partner.tier ? `${partner.tier} partner` : "Partner"}
      </span>
    </div>
  );

  if (partner.website_url) {
    return (
      <a
        href={partner.website_url}
        target="_blank"
        rel="noreferrer noopener"
        className="group block"
        aria-label={`${partner.name} website`}
      >
        {inner}
      </a>
    );
  }

  return <div className="group">{inner}</div>;
}