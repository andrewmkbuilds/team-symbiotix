import { useState } from "react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import TeamMemberCard from "@/components/TeamMemberCard";
import LoadingState from "@/components/LoadingState";
import Reveal from "@/components/ui/Reveal";
import CoreValuesSection from "@/components/fll/CoreValuesSection";
import FllFaq from "@/components/fll/FllFaq";
import { useEntityList } from "@/hooks/useEntityList";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const DEPARTMENTS = [
  "All",
  "Leadership",
  "Research",
  "Engineering",
  "Media & Outreach",
  "Operations",
  "Mentors",
];

export default function Team() {
  const [department, setDepartment] = useState("All");
  const settings = useSiteSettings();
  const { items: members, loading } = useEntityList("TeamMember", { status: "published" }, { sort: "order" });

  const filtered = department === "All" ? members : members.filter((m) => m.department === department);
  const departments = DEPARTMENTS.filter((d) => d === "All" || members.some((m) => m.department === d));

  return (
    <div>
      <PageHero
        label="Our Team"
        title="People behind the work"
        subtitle="A FIRST® LEGO® League Challenge team in Dubai."
      />

      <section className="section">
        <div className="shell">
          <SectionHeading label="Team directory" title="Members & roles" />

          {loading ? (
            <div className="mt-12">
              <LoadingState label="Loading team profiles…" />
            </div>
          ) : members.length === 0 ? (
            <Reveal>
              <p className="mt-12 rounded-3xl border border-dashed border-border bg-card/60 p-10 text-center text-sm leading-relaxed text-muted-foreground">
                Team profiles are being prepared. We publish no placeholder names, roles or biographies.
              </p>
            </Reveal>
          ) : (
            <>
              {departments.length > 2 && (
                <Reveal delay={0.06}>
                  <div className="mt-10 flex flex-wrap gap-2">
                    {departments.map((dept) => (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setDepartment(dept)}
                        className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                          department === dept
                            ? "bg-primary text-primary-foreground"
                            : "border border-border bg-card text-muted-foreground hover:border-brand-teal/50 hover:text-primary"
                        }`}
                      >
                        {dept}
                      </button>
                    ))}
                  </div>
                </Reveal>
              )}

              <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filtered.map((member) => (
                  <TeamMemberCard key={member.id} member={member} />
                ))}
              </div>

              {filtered.length === 0 && (
                <p className="mt-8 text-sm text-muted-foreground">No profiles in this department yet.</p>
              )}
            </>
          )}
        </div>
      </section>

      <CoreValuesSection />
      <FllFaq />
    </div>
  );
}