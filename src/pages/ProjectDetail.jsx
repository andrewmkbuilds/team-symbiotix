import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, FolderOpen } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import LoadingState from "@/components/LoadingState";
import EmptyState from "@/components/EmptyState";

const SECTIONS = [
  { key: "problem", label: "Problem statement" },
  { key: "research_question", label: "Research question" },
  { key: "background", label: "Scientific background" },
  { key: "concept", label: "Proposed solution / concept" },
  { key: "development_process", label: "Design and development process" },
  { key: "materials", label: "Materials, sensors and equipment" },
  { key: "methodology", label: "Experimental methodology" },
  { key: "observations", label: "Testing and observations" },
  { key: "results", label: "Results" },
  { key: "limitations", label: "Limitations" },
  { key: "next_steps", label: "Next steps" },
];

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    base44.entities.Project.get(id)
      .then((record) => {
        if (!active) return;
        setProject(record);
      })
      .catch(() => {
        if (active) setProject(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-32 sm:px-8">
        <LoadingState label="Loading project…" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-32 sm:px-8">
        <EmptyState icon={FolderOpen} title="This project is not available" message="It may be unpublished, archived, or the link may be incorrect." actionLabel="Innovation Project" actionTo="/innovation" />
      </div>
    );
  }

  return (
    <article className="pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Link to="/innovation" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Innovation Project
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {project.stage && (
            <span className="rounded-full bg-primary/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide text-primary">
              {project.stage}
            </span>
          )}
          {project.category && (
            <span className="rounded-full border border-border px-3 py-1 font-mono text-[10px] uppercase tracking-wide text-muted-foreground">
              {project.category}
            </span>
          )}
        </div>

        <h1 className="text-display mt-4 text-3xl text-primary text-balance sm:text-4xl lg:text-5xl">
          {project.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{project.summary}</p>

        <div className="mt-8 overflow-hidden rounded-3xl border border-border/60 depth-shadow-lg">
          <Image
            src={project.cover_image || "/images/placeholder.png"}
            alt={`${project.title} — project cover`}
            fittingType="cover"
            className="aspect-[16/9] w-full"
          />
        </div>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((section) => {
            const value = project[section.key];
            if (!value) return null;
            return (
              <section key={section.key}>
                <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-teal">
                  {section.label}
                </h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-muted-foreground">
                  {String(value).split("\n").filter(Boolean).map((paragraph, i) => (
                    <p key={i}>{paragraph}</p>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        <p className="mt-10 rounded-xl border border-dashed border-border bg-secondary/30 p-4 text-xs leading-relaxed text-muted-foreground">
          This project is documented as it develops. Sections we cannot yet fill in honestly are left out rather than
          guessed at.
        </p>

        {project.gallery?.length > 0 && (
          <section className="mt-12">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-teal">
              Image gallery
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.gallery.map((image, i) => (
                <div key={`${image}-${i}`} className="overflow-hidden rounded-2xl border border-border/60 depth-shadow-sm">
                  <Image src={image} alt={`${project.title} — project image ${i + 1}`} fittingType="cover" className="aspect-[4/3] w-full" />
                </div>
              ))}
            </div>
          </section>
        )}

        {project.contributors?.length > 0 && (
          <section className="mt-12">
            <h2 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-teal">
              Team contributors
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.contributors.map((name) => (
                <span key={name} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground">
                  {name}
                </span>
              ))}
            </div>
          </section>
        )}

        {project.references?.length > 0 && (
          <section className="mt-12 rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
            <h2 className="font-heading text-base font-bold text-primary">References</h2>
            <ul className="mt-4 space-y-2">
              {project.references.map((reference) => (
                <li key={reference} className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground">
                  <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-teal" />
                  {reference.startsWith("http") ? (
                    <a href={reference} target="_blank" rel="noreferrer" className="break-all hover:text-primary hover:underline">
                      {reference}
                    </a>
                  ) : (
                    <span>{reference}</span>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-14 flex flex-wrap items-center gap-4 rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
            Interested in this project — as a mentor, research collaborator, or sponsor? Get in touch.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground btn-glow">
            Start a conversation
          </Link>
        </div>
      </div>
    </article>
  );
}