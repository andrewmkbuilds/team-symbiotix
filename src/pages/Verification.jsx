import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import VerificationStatusCard from "@/components/verification/VerificationStatusCard";
import DocumentCard from "@/components/verification/DocumentCard";
import HowFundingWorks from "@/components/verification/HowFundingWorks";
import TransparencyCommitment from "@/components/verification/TransparencyCommitment";
import { DOCUMENTS } from "@/lib/verificationDocs";

export default function Verification() {
  return (
    <>
      <PageHero
        label="Transparency"
        title="VERIFICATION & TRANSPARENCY"
        subtitle="Official documentation confirming SYMBIOTIX's fiscal sponsorship and funding structure through Hack Club."
      />

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <p className="lead max-w-3xl text-muted-foreground">
              SYMBIOTIX is a student-led FIRST LEGO League team supported through Hack Club's nonprofit fiscal sponsorship
              program. The Hack Foundation, doing business as Hack Club, maintains a restricted fund for our team's charitable
              and educational activities.
            </p>
          </Reveal>
          <div className="mt-10">
            <SectionHeading label="Status" title="Verification status" size="sm" />
            <Reveal delay={0.05}>
              <div className="mt-6">
                <VerificationStatusCard />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading label="Documents" title="Official documents" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DOCUMENTS.map((doc, i) => (
              <Reveal key={doc.key} delay={i * 0.07}>
                <DocumentCard doc={doc} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <HowFundingWorks />
      <TransparencyCommitment />
    </>
  );
}