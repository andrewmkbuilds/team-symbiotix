import { Linkedin, Instagram } from "lucide-react";
import TiltCard from "@/components/TiltCard";
import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";

/**
 * Profile card for a TeamMember record.
 *
 * A member without a confirmed photograph gets a clean monogram tile rather
 * than a stock face — we never invent people.
 */
function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export default function TeamMemberCard({ member }) {
  return (
    <Reveal>
      <TiltCard max={7} depth={26} className="h-full rounded-3xl panel" contentClassName="p-0">
        <article className="flex h-full flex-col overflow-hidden rounded-3xl">
          <div className="relative aspect-[4/5] overflow-hidden bg-secondary/60">
            {member.photo_url ? (
              <Image
                src={member.photo_url}
                alt={`${member.name} — ${member.role}`}
                fittingType="cover"
                className="h-full w-full"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center blob-leaf bg-gradient-to-br from-primary to-night">
                <span className="text-display text-4xl text-accent">{initials(member.name)}</span>
              </div>
            )}
            {member.department && (
              <span className="label-mono absolute left-3 top-3 rounded-full bg-night/70 px-3 py-1 text-accent backdrop-blur">
                {member.department}
              </span>
            )}
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-display text-base text-primary">{member.name}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{member.role}</p>
            {member.responsibilities && (
              <p className="mt-3 text-xs leading-relaxed text-muted-foreground line-clamp-2">{member.responsibilities}</p>
            )}
            {member.bio && (
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-4">{member.bio}</p>
            )}
            {!member.photo_url && (
              <p className="label-mono mt-4 text-muted-foreground/70">Photo to follow</p>
            )}
            {(member.linkedin_url || member.instagram_url) && (
              <div className="mt-4 flex items-center gap-3">
                {member.linkedin_url && (
                  <a
                    href={member.linkedin_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on LinkedIn`}
                    className="text-muted-foreground transition-colors hover:text-brand-teal"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {member.instagram_url && (
                  <a
                    href={member.instagram_url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on Instagram`}
                    className="text-muted-foreground transition-colors hover:text-brand-teal"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </article>
      </TiltCard>
    </Reveal>
  );
}