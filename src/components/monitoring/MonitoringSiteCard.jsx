import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import { formatDate } from "@/lib/format";

/** One published monitoring site, linked to the project it belongs to. */
export default function MonitoringSiteCard({ site, projectTitle }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <MapPin className="h-4 w-4" />
        </span>
        {site.monitoring_status && (
          <span className="rounded-full bg-accent/25 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-primary">
            {site.monitoring_status}
          </span>
        )}
      </div>

      <p className="mt-3 font-heading text-base font-bold text-primary">{site.name}</p>

      {site.site_type && (
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-brand-teal">{site.site_type}</p>
      )}

      {site.description && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{site.description}</p>}

      {site.monitoring_since && (
        <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarDays className="h-3.5 w-3.5" /> Since {formatDate(site.monitoring_since)}
        </p>
      )}

      {site.related_project_id && projectTitle && (
        <Link
          to={`/projects/${site.related_project_id}`}
          className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-primary"
        >
          View project: {projectTitle} <ArrowRight className="h-3 w-3" />
        </Link>
      )}
    </div>
  );
}