import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { useEntityList } from "@/hooks/useEntityList";

// Only fields the team has actually recorded are shown — empty ones stay off the page.
const FIELDS = [
  { key: "problem", label: "Problem" },
  { key: "research_question", label: "Research question" },
  { key: "concept", label: "Proposed solution" },
  { key: "development_process", label: "Method so far" },
  { key: "materials", label: "Materials" },
  { key: "limitations", label: "Limitations" },
  { key: "next_steps", label: "Next steps" },
];

const STAGES = ["Concept", "Research", "Prototyping", "Testing", "Field pilot", "Complete"];

export default function ProjectRecord() {
  const { items: projects, loading } = useEntityList("Project", { status: "published" }, { sort: "order", limit: 3 });
  const project = projects.find((item) => item.featured) || projects[0] || null;

  if (loading || !project) return null;

  const currentStage = project.stage || "Research";

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Project record"
          title={`${project.title}: status`}
          subtitle="Our own record — nothing is a validated result yet."
        />

        <Reveal>
          <div className="mt-10 overflow-hidden rounded-3xl panel">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/70 px-6 py-5">
              <p className="label-mono text-muted-foreground">Prototype status</p>
              <p className="text-sm font-semibold text-primary">{currentStage}</p>
            </div>
            <ol className="grid gap-px bg-border/60 sm:grid-cols-3 lg:grid-cols-6">
              {STAGES.map((stage) => {
                const reachedIndex = STAGES.indexOf(currentStage);
                const index = STAGES.indexOf(stage);
                const isCurrent = index === reachedIndex;
                const isPast = index < reachedIndex;
                return (
                  <li key={stage} className="bg-card px-5 py-4">
                    <span
                      className={`block h-1 w-8 rounded-full ${
                        isCurrent ? "bg-accent" : isPast ? "bg-brand-teal/50" : "bg-border"
                      }`}
                    />
                    <span
                      className={`mt-3 block text-sm ${
                        isCurrent ? "font-semibold text-primary" : "text-muted-foreground"
                      }`}
                    >
                      {stage}
                    </span>
                    <span className="label-mono mt-1 block text-muted-foreground/70">
                      {isCurrent ? "Now" : isPast ? "Done" : "Not yet"}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {FIELDS.map((field, index) =>
            project[field.key] ? (
              <Reveal key={field.key} delay={index * 0.04}>
                <div className="h-full rounded-3xl border border-border/70 bg-card p-6">
                  <p className="label-mono text-brand-teal">{field.label}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project[field.key]}</p>
                </div>
              </Reveal>
            ) : null
          )}
        </div>

        <Link
          to={`/projects/${project.id}`}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal hover:text-primary"
        >
          Full project record <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}