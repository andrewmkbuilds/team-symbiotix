import { Coins, Package } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { FINANCIAL_USES, IN_KIND_EXAMPLES } from "@/lib/sponsorship";

function TypeCard({ icon: Icon, eyebrow, title, lead, items, footerLabel, footerText, delay }) {
  return (
    <Reveal delay={delay}>
      <article className="panel flex h-full flex-col p-7 sm:p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-teal/10 text-brand-teal">
          <Icon className="h-6 w-6" strokeWidth={1.6} />
        </span>
        <p className="label-mono mt-6 text-brand-teal">{eyebrow}</p>
        <h3 className="text-display mt-3 text-2xl text-primary">{title}</h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">{lead}</p>

        <ul className="mt-6 space-y-2.5 border-t border-border/70 pt-6">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-sm leading-relaxed text-foreground/80">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-7 rounded-2xl border border-border/70 bg-secondary/50 p-5">
          <p className="label-mono text-muted-foreground">{footerLabel}</p>
          <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{footerText}</p>
        </div>
      </article>
    </Reveal>
  );
}

export default function SponsorshipTypes() {
  return (
    <section className="warm-wash border-y border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="label-mono text-brand-teal">Two ways to partner</p>
          <h2 className="text-display mt-4 text-3xl text-primary sm:text-4xl lg:text-[2.6rem]">
            Support with what you have
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            In kind, financially, or both. The arrangement and recognition are agreed in writing before we begin.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <TypeCard
            delay={0}
            icon={Package}
            eyebrow="A. In-kind sponsorship"
            title="Provide the tools that power our work"
            lead="In-kind sponsors contribute products, equipment, materials or services instead of, or alongside, money."
            items={IN_KIND_EXAMPLES}
            footerLabel="How it works"
            footerText="We agree the contribution and its intended use, then document the arrangement. Recognition follows the agreed package."
          />
          <TypeCard
            delay={0.08}
            icon={Coins}
            eyebrow="B. Financial sponsorship"
            title="Help fund our next stage"
            lead="Financial sponsors contribute money toward agreed team expenses and project requirements."
            items={FINANCIAL_USES}
            footerLabel="Our commitment"
            footerText="We agree the intended use, budget, recognition and reporting before using funds. Then we provide progress updates."
          />
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Examples of potential contributions — not claims that the team has already received them.
        </p>
      </div>
    </section>
  );
}