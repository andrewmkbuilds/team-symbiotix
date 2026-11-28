import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import TeamMemberCard from "@/components/TeamMemberCard";

export default function TeamPreview({ members }) {
  return (
    <section className="warm-wash section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading label="Our team" title="The students behind the work" />
          <Link
            to="/team"
            className="btn-glow inline-flex items-center gap-2 rounded-full border border-primary/15 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/60"
          >
            Meet everyone <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {members.length > 0 ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {members.map((member, index) => (
              <Reveal key={member.id} delay={index * 0.06}>
                <TeamMemberCard member={member} />
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal>
            <p className="mt-12 rounded-3xl border border-dashed border-border bg-card/60 p-10 text-center text-sm leading-relaxed text-muted-foreground">
              Team profiles appear here as each member confirms their name, role and photograph.
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}