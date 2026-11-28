import { useMemo } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import LoadingState from "@/components/LoadingState";
import MonitoringMap from "@/components/monitoring/MonitoringMap";
import MonitoringSiteCard from "@/components/monitoring/MonitoringSiteCard";
import { useEntityList } from "@/hooks/useEntityList";

export default function MonitoringSitesSection() {
  const { items: sites, loading } = useEntityList(
    "MonitoringSite",
    { status: "published" },
    { sort: "order", limit: 100 }
  );
  const { items: projects } = useEntityList("Project", { status: "published" }, { limit: 100 });

  // Marker popups and site cards link to the project a site belongs to, so only
  // published projects are offered as links.
  const projectTitles = useMemo(
    () => Object.fromEntries(projects.map((project) => [project.id, project.title])),
    [projects]
  );

  return (
    <section className="mt-16 border-t border-border/60 pt-14">
      <SectionHeading
        label="Fieldwork"
        title="Where we are studying"
        subtitle="Each marker is a flood-prone zone. Open one to go to its project."
      />

      <div className="mt-10">
        {loading ? (
          <LoadingState label="Loading monitoring sites…" />
        ) : (
          <MonitoringMap sites={sites} projectTitles={projectTitles} />
        )}
      </div>

      {sites.length > 0 && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => (
            <MonitoringSiteCard key={site.id} site={site} projectTitle={projectTitles[site.related_project_id]} />
          ))}
        </div>
      )}

      <Link
        to="/journey"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/60"
      >
        See how this work has progressed
        <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}