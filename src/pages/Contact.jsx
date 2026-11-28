import { useState } from "react";
import { Mail, Building2 } from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import EnquiryForm from "@/components/EnquiryForm";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const PATHWAYS = [
  { icon: Mail, type: "General enquiry", title: "General" },
  { icon: Building2, type: "Sponsorship", title: "Sponsorship" },
  { icon: Building2, type: "Research collaboration", title: "Research" },
  { icon: Building2, type: "Mentorship", title: "Mentorship" },
  { icon: Building2, type: "Educational partnership", title: "Education" },
  { icon: Building2, type: "Media & events", title: "Media" },
];

const TYPES = PATHWAYS.map((p) => p.type);

export default function Contact() {
  const settings = useSiteSettings();
  const [selected, setSelected] = useState("General enquiry");
  const email = settings?.contact_email || "teamsymbiotix@gmail.com";

  return (
    <div>
      <PageHero
        label="Contact"
        title="Talk to the team"
      />

      <section className="section">
        <div className="shell">
          <Reveal delay={0.06}>
            <div className="flex flex-wrap gap-2">
              {PATHWAYS.map((p) => (
                <button
                  key={p.type}
                  type="button"
                  onClick={() => setSelected(p.type)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    selected === p.type
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:border-brand-teal/50 hover:text-primary"
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading label="Send a message" title="Enquiry form" />
              <div className="mt-8">
                <EnquiryForm key={selected} defaultType={selected} types={TYPES} />
              </div>
            </div>

            <aside className="lg:col-span-5">
              <SectionHeading label="Direct contact" title="Other ways" />
              <div className="mt-8 space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="flex items-start gap-3 rounded-3xl frame bg-card p-6 transition-colors hover:border-brand-teal/50"
                >
                  <Mail className="mt-0.5 h-5 w-5 text-brand-teal" />
                  <span>
                    <span className="label-mono block text-muted-foreground">Email</span>
                    <span className="mt-1 block text-sm font-semibold text-primary">{email}</span>
                  </span>
                </a>

                {(settings?.instagram_url || settings?.linkedin_url || settings?.youtube_url) && (
                  <div className="rounded-3xl frame bg-card p-6">
                    <p className="label-mono text-muted-foreground">Official accounts</p>
                    <div className="mt-4 flex flex-col gap-2">
                      {[
                        { label: "Instagram", url: settings?.instagram_url },
                        { label: "LinkedIn", url: settings?.linkedin_url },
                        { label: "YouTube", url: settings?.youtube_url },
                      ]
                        .filter((account) => account.url)
                        .map((account) => (
                          <a
                            key={account.label}
                            href={account.url}
                            target="_blank"
                            rel="noreferrer"
                            className="text-sm font-semibold text-brand-teal hover:underline"
                          >
                            {account.label}
                          </a>
                        ))}
                    </div>
                  </div>
                )}

                <div className="rounded-3xl frame bg-card p-6">
                  <Building2 className="h-5 w-5 text-brand-teal" />
                  <p className="mt-4 label-mono text-muted-foreground">Where we are</p>
                  <p className="mt-2 text-sm font-semibold text-primary">
                    {settings?.location || "Dubai, United Arab Emirates"}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}