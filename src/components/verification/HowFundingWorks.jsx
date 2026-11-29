import { HandCoins, Landmark, ClipboardCheck, Cpu } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const STEPS = [
  { icon: HandCoins, text: "Sponsor contributes" },
  { icon: Landmark, text: "Funds are received through Hack Club" },
  { icon: ClipboardCheck, text: "Approved team expenses are requested and managed" },
  { icon: Cpu, text: "Support helps develop our robotics, engineering and innovation project" },
];

export default function HowFundingWorks() {
  return (
    <section className="cinematic relative overflow-hidden py-20 sm:py-24">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading label="Funding" title="How our funding works" tone="night" />
        <Reveal delay={0.05}>
          <div className="mt-6 max-w-3xl space-y-4 text-base leading-relaxed night-muted">
            <p>
              SYMBIOTIX receives sponsorship support through its fiscal sponsorship arrangement with Hack Club.
              Contributions are held in a restricted fund designated for our team's charitable and educational project purposes.
            </p>
            <p>
              Funds are managed by The Hack Foundation, which retains the discretion and control described in our fiscal
              sponsorship agreement. Team expenses must follow the applicable funding protocols, and supporting receipts or
              invoices may be required.
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(({ icon: Icon, text }, i) => (
            <Reveal key={text} delay={i * 0.07}>
              <li className="panel-night lift h-full list-none p-6">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="label-mono text-night-muted">0{i + 1}</span>
                </div>
                <p className="mt-5 font-heading text-base font-semibold leading-snug text-night-foreground">{text}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed night-muted">
          Fund disbursements, administrative fees and expense documentation are governed by the fiscal sponsorship agreement
          and applicable Hack Club procedures.
        </p>
      </div>
    </section>
  );
}