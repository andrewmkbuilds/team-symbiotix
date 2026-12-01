import { Link } from "react-router-dom";
import { Handshake } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import LoadingState from "@/components/LoadingState";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import SponsorshipHero from "@/components/sponsorship/SponsorshipHero";
import SponsorshipTypes from "@/components/sponsorship/SponsorshipTypes";
import SponsorBenefits from "@/components/sponsorship/SponsorBenefits";
import PackageTiers from "@/components/sponsorship/PackageTiers";
import PackageComparison from "@/components/sponsorship/PackageComparison";
import HcbTrustSection from "@/components/sponsorship/HcbTrustSection";
import FundingFlow from "@/components/sponsorship/FundingFlow";
import WhereFundsGo from "@/components/sponsorship/WhereFundsGo";
import AccountableSupport from "@/components/sponsorship/AccountableSupport";
import TransparencySteps from "@/components/sponsorship/TransparencySteps";
import SupportWorkflow from "@/components/sponsorship/SupportWorkflow";
import SponsorshipCTA from "@/components/sponsorship/SponsorshipCTA";
import { useEntityList } from "@/hooks/useEntityList";
import { useSiteSettings } from "@/hooks/useSiteSettings";

/**
 * Sponsorship page.
 *
 * Packages, amounts and benefits come from src/lib/sponsorship.js: Bronze
 * AED 1,000, Silver AED 2,500, Gold AED 3,000, Platinum AED 5,000. Nothing on this
 * page describes support as already received.
 */
export default function Sponsors() {
  const settings = useSiteSettings();
  const email = settings?.contact_email || "teamsymbiotix@gmail.com";
  const { items: sponsors, loading: loadingSponsors } = useEntityList(
    "Sponsor",
    { status: "published" },
    { sort: "order", limit: 24 }
  );

  return (
    <div>
      <SponsorshipHero />
      <SponsorshipTypes />
      <SponsorBenefits />

      <section id="packages" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            label="Partnership packages"
            title="Four packages, one cumulative structure"
            subtitle="Each tier includes everything before it, plus more."
          />
          <div className="mt-14">
            <PackageTiers />
          </div>
          <div className="mt-16">
            <PackageComparison />
          </div>
        </div>
      </section>

      <HcbTrustSection />
      <FundingFlow />
      <WhereFundsGo />
      <AccountableSupport />
      <TransparencySteps />
      <SupportWorkflow />

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="Current partners" title="Who supports us today" />
          <div className="mt-12">
            {loadingSponsors ? (
              <LoadingState label="Loading partners…" />
            ) : sponsors.length === 0 ? (
              <p className="panel p-8 text-sm leading-relaxed text-muted-foreground">
                No partners yet. A partner is listed only once an agreement is in place — no placeholder logos. This is where your logo would sit.
              </p>
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {sponsors.map((sponsor) => (
                  <div key={sponsor.id} className="lift panel flex h-full flex-col items-center p-6 text-center">
                    <div className="flex h-20 w-full items-center justify-center">
                      <Image
                        src={sponsor.logo_url || "/images/placeholder.png"}
                        alt={`${sponsor.name} logo`}
                        fittingType="fit"
                        className="h-16 w-auto max-w-full"
                      />
                    </div>
                    <p className="text-display mt-4 text-sm text-primary">{sponsor.name}</p>
                    {sponsor.tier && <p className="label-mono mt-1 text-brand-teal">{sponsor.tier}</p>}
                    {sponsor.description && (
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{sponsor.description}</p>
                    )}
                    {sponsor.website_url && (
                      <a
                        href={sponsor.website_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 text-xs font-semibold text-brand-teal hover:underline"
                      >
                        Visit website
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Reveal>
            <div className="panel mt-10 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-start gap-3">
                <Handshake className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Want the team context first? The{" "}
                  <Link to="/team" className="font-semibold text-brand-teal hover:text-primary">team page</Link>{" "}
                  and{" "}
                  <Link to="/journey" className="font-semibold text-brand-teal hover:text-primary">season journey</Link>{" "}
                  show what we're working on.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <SponsorshipCTA email={email} />
    </div>
  );
}