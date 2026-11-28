import { Landmark, ClipboardList, MessageSquare, FileCheck2 } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const POINTS = [
  { icon: Landmark, title: "Managed through HCB", text: "Contributions are handled through the team's Hack Club Bank account — not informally." },
  { icon: ClipboardList, title: "Recorded and organised", text: "Purchases and expenses are organised and recorded using the HCB account's financial tools." },
  { icon: MessageSquare, title: "Relevant updates", text: "The team can provide sponsors with relevant updates on how their support contributes to team activities." },
  { icon: FileCheck2, title: "Arrangements on request", text: "Specific sponsorship arrangements and reporting can be discussed directly with the team." },
];

/**
 * "Your Support, Accountably Managed" — sponsor confidence. Makes no promise of
 * audited accounts, tax deductibility, refunds, or formal financial reports
 * unless genuinely available.
 */
export default function AccountableSupport() {
  return (
    <section className="warm-wash border-y border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Sponsor confidence"
          title="Your support, accountably managed"
          subtitle="An organised system behind how contributions are received and used."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => {
            const Icon = p.icon;
            return (
              <Reveal key={p.title} delay={i * 0.06}>
                <div className="panel h-full p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-teal/15 text-brand-teal">
                    <Icon className="h-5 w-5" />
                  </span>
                  <p className="text-display mt-5 text-base text-primary">{p.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-relaxed text-muted-foreground">
            No promise of audited accounts, tax deductibility or formal reports unless genuinely available. Specific arrangements can be discussed directly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}