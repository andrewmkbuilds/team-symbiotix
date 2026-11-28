import { Landmark, ArrowRight, Mail, Info } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { HCB_URL } from "@/lib/hcb";
import { useSiteSettings } from "@/hooks/useSiteSettings";

/**
 * HCB account & trust section. Explains that SYMBIOTIX uses Hack Club Bank to
 * manage sponsorship funds, with an honest CTA. No verification, approval, or
 * partnership status is claimed unless genuinely confirmed.
 */
export default function HcbTrustSection() {
  const settings = useSiteSettings();
  const email = settings?.contact_email || "teamsymbiotix@gmail.com";

  return (
    <section id="hcb" className="warm-wash border-y border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Sponsorship finances"
          title="Our official Hack Club Bank account"
          subtitle="SYMBIOTIX uses HCB as its official funding channel. Contributions support team activities and development."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {/* trust explanation */}
          <Reveal className="lg:col-span-3">
            <div className="panel h-full p-7">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-teal/15 text-brand-teal">
                  <Landmark className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-xl text-primary">A structured home for sponsorship</h3>
              </div>
              <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  This is the official SYMBIOTIX HCB account — our public sponsorship funding channel.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  Sponsorship contributions can be made through our HCB page.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  Funds support team activities and development — robotics, engineering, the innovation
                  project and competition preparation.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  Spending is organised and recorded using the HCB account's available financial tools.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-teal" />
                  Sponsors can contact the team for updates about how their support is being used.
                </li>
              </ul>
            </div>
          </Reveal>

          {/* CTA card */}
          <Reveal delay={0.08} className="lg:col-span-2">
            <div className="panel-night h-full p-7 flex flex-col">
              <p className="label-mono text-accent">Support SYMBIOTIX</p>
              <h3 className="mt-3 font-heading text-2xl text-night-foreground">Contribute through our HCB page</h3>
              <p className="mt-3 text-sm leading-relaxed night-muted">
                Every contribution goes through our official HCB account toward the team's season.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {HCB_URL ? (
                  <a
                    href={HCB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground"
                  >
                    Support SYMBIOTIX <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-amber-400/50 bg-amber-400/10 p-4">
                    <p className="flex items-center gap-2 text-xs font-bold text-amber-700">
                      <Info className="h-4 w-4" /> HCB link coming soon
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-amber-800/90">
                      Our official Hack Club Bank contribution link will be connected here once confirmed. In
                      the meantime, contact us to contribute or discuss sponsorship.
                    </p>
                    <a
                      href="#sponsor-form"
                      className="mt-3 inline-flex items-center justify-center gap-2 rounded-full border border-amber-500/60 px-5 py-2.5 text-xs font-bold text-amber-800 hover:bg-amber-500/15 transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" /> Contact the team
                    </a>
                  </div>
                )}
                <a
                  href="#sponsor-form"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-6 py-3 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <Mail className="h-4 w-4" /> Discuss sponsorship
                </a>
              </div>

              <p className="mt-5 text-[11px] leading-relaxed night-muted">
                We do not claim HCB verification, endorsement, audited finances or tax deductibility unless the account explicitly confirms it. No private banking details are published here.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}