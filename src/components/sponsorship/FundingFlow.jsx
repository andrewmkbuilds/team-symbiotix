import { Handshake, Landmark, Wallet, Trophy, ArrowRight, ArrowDown, ExternalLink } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { HCB_URL } from "@/lib/hcb";

const STEPS = [
  { icon: Handshake, label: "Sponsor", text: "A sponsor contributes to the team." },
  { icon: Landmark, label: "Official HCB Account", text: "Received through the Hack Club Bank channel." },
  { icon: Wallet, label: "Team Expenses", text: "Recorded and allocated to approved needs." },
  { icon: Trophy, label: "Team Development", text: "Funds the robot, prototype and season." },
];

/**
 * Simple visual explanation of how sponsorship reaches the team and is used.
 * Sponsor → Official HCB Account → Team Expenses → Project & Competition.
 */
export default function FundingFlow() {
  return (
    <section className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="How sponsorship reaches us"
          title="From contribution to competition"
          subtitle="Received through the official HCB channel, used for SYMBIOTIX team activities."
        />

        {/* desktop horizontal flow */}
        <div className="mt-14 hidden md:grid md:grid-cols-7 md:items-stretch">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.label} delay={i * 0.06} className="contents">
                <div className="md:col-span-1 flex flex-col items-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-teal/15 text-brand-teal depth-shadow-sm">
                    <Icon className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-heading text-sm font-semibold text-primary">{s.label}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.text}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <div className="md:col-span-1 flex items-center justify-center pt-8">
                    <ArrowRight className="h-6 w-6 text-brand-teal/60" />
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* mobile vertical flow */}
        <div className="mt-10 md:hidden space-y-3">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.label} delay={i * 0.05}>
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-teal/15 text-brand-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-semibold text-primary">{s.label}</p>
                    <p className="text-[11px] leading-snug text-muted-foreground">{s.text}</p>
                  </div>
                </div>
                {i < STEPS.length - 1 && <ArrowDown className="ml-6 h-4 w-4 text-brand-teal/50" />}
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-10 flex flex-col items-center gap-6">
          <p className="max-w-2xl text-center text-xs leading-relaxed text-muted-foreground">
            Managed through the team's HCB account. No private banking details are published here.
          </p>
          {HCB_URL && (
            <a
              href={HCB_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Contribute Through HCB <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </Reveal>
      </div>
    </section>
  );
}