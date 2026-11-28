import { ShieldCheck, Scale } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const FALLBACK_PRIVACY = [
  "This website collects only the information you choose to submit through its enquiry forms: your name, email address, organization, and your message.",
  "Enquiries are stored in the SYMBIOTIX content system and are visible only to the team and its mentors. They are used solely to respond to your message.",
  "This website uses no advertising trackers and sets no marketing cookies. Standard technical logs kept by our hosting provider may record requests for security and reliability purposes.",
  "You can ask us to delete your enquiry at any time by writing to the team email address on the contact page.",
];

const FALLBACK_TERMS = [
  "The content on this website describes student work in progress. Projects, methods, and findings are published as the team develops them, and nothing here should be treated as a validated scientific result unless it says so explicitly.",
  "Concept artwork and illustrations are labelled as such. Images may not be presented as evidence of results or of activities that did not take place.",
  "Please contact the team before quoting or republishing our content, and credit SYMBIOTIX where you do.",
];

export default function Legal() {
  const settings = useSiteSettings();
  const privacy = settings?.privacy_policy ? settings.privacy_policy.split("\n").filter(Boolean) : FALLBACK_PRIVACY;
  const terms = settings?.terms_of_use ? settings.terms_of_use.split("\n").filter(Boolean) : FALLBACK_TERMS;

  return (
    <div>
      <PageHero
        label="Privacy & terms"
        title="How we handle your information"
        subtitle="Plain-language terms covering the enquiries you send us and the content we publish."
      />

      <section className="py-14">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <div className="rounded-2xl border border-border/60 bg-card p-7 depth-shadow-sm">
            <ShieldCheck className="h-6 w-6 text-brand-teal" />
            <div className="mt-5">
              <SectionHeading label="Privacy" title="Privacy policy" />
            </div>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              {privacy.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-border/60 bg-card p-7 depth-shadow-sm">
            <Scale className="h-6 w-6 text-brand-teal" />
            <div className="mt-5">
              <SectionHeading label="Terms" title="Terms of use" />
            </div>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              {terms.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-muted-foreground">
            These statements are maintained by the team and are updated whenever our practices change.
          </p>
        </div>
      </section>
    </div>
  );
}