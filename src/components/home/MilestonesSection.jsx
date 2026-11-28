import { useEntityList } from "@/hooks/useEntityList";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { Trophy, Calendar, ExternalLink, Sparkles, TrendingUp, CheckCircle2, Clock, Circle } from "lucide-react";

const CATEGORY_STYLE = {
  Award: { classes: "bg-amber-500/15 text-amber-700 border-amber-500/30", dot: "bg-amber-500" },
  "Competition participation": { classes: "bg-brand-teal/15 text-brand-teal border-brand-teal/30", dot: "bg-brand-teal" },
  Presentation: { classes: "bg-sky-500/15 text-sky-700 border-sky-500/30", dot: "bg-sky-500" },
  Publication: { classes: "bg-indigo-500/15 text-indigo-700 border-indigo-500/30", dot: "bg-indigo-500" },
  Certification: { classes: "bg-emerald-500/15 text-emerald-700 border-emerald-500/30", dot: "bg-emerald-500" },
  Outreach: { classes: "bg-purple-500/15 text-purple-700 border-purple-500/30", dot: "bg-purple-500" },
  "Research milestone": { classes: "bg-brand-leaf/20 text-brand-teal border-brand-leaf/30", dot: "bg-brand-leaf" },
  "Project development": { classes: "bg-primary/10 text-primary border-primary/20", dot: "bg-primary" },
};

const PROGRESS_META = {
  Complete: { label: "Complete", color: "#438B78", icon: CheckCircle2 },
  "In progress": { label: "In progress", color: "#C08552", icon: Clock },
  Planned: { label: "Planned", color: "#9ABF82", icon: Circle },
};

function formatDate(d) {
  if (!d) return "—";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

/**
 * Home milestones — live team growth: season/competition progress (TimelineMilestone
 * records) plus verified achievements (Achievement records). Honest empty states
 * when nothing is confirmed yet.
 */
export default function MilestonesSection() {
  const { items: achievements, loading: loadingAch } = useEntityList(
    "Achievement",
    { status: "published" },
    { sort: "-date", limit: 6 }
  );
  const { items: progress, loading: loadingProgress } = useEntityList(
    "TimelineMilestone",
    { status: "published" },
    { sort: "order", limit: 12 }
  );

  const hasProgress = progress.length > 0;
  const hasAchievements = achievements.length > 0;

  return (
    <section className="warm-wash section">
      <div className="shell">
        <SectionHeading
          label="Milestones"
          title="Achievements & progress"
          subtitle="Live from the team's records — only confirmed progress is shown."
        />

        {/* Season / competition progress */}
        <div className="mt-12">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-brand-teal" />
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">Season progress</h3>
          </div>

          {loadingProgress ? (
            <div className="mt-4 flex gap-3 overflow-hidden">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="frame h-20 w-44 shrink-0 animate-pulse" />
              ))}
            </div>
          ) : hasProgress ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {progress.map((m, i) => {
                const meta = PROGRESS_META[m.milestone_status] || PROGRESS_META.Planned;
                const Icon = meta.icon;
                return (
                  <Reveal key={m.id} delay={i * 0.04}>
                    <div className="frame bg-card flex items-center gap-3 p-5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: `${meta.color}1a`, color: meta.color }}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-heading text-sm font-semibold text-primary">{m.title}</p>
                        <p className="mt-0.5 text-[11px] font-mono text-muted-foreground">
                          {m.phase ? `${m.phase} · ` : ""}{meta.label}{m.date ? ` · ${formatDate(m.date)}` : ""}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal className="mt-4">
              <div className="frame bg-card p-6 text-sm text-muted-foreground leading-relaxed">
                Season milestones appear here once confirmed — no placeholder timelines.
              </div>
            </Reveal>
          )}
        </div>

        {/* Key achievements */}
        <div className="mt-14">
          <div className="flex items-center gap-2">
            <Trophy className="h-4 w-4 text-brand-teal" />
            <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.12em] text-brand-teal">Key achievements</h3>
          </div>

          {loadingAch ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="frame h-40 animate-pulse" />
              ))}
            </div>
          ) : hasAchievements ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {achievements.map((a, i) => {
                const cat = CATEGORY_STYLE[a.category] || CATEGORY_STYLE["Project development"];
                return (
                  <Reveal key={a.id} delay={i * 0.06}>
                    <article className="frame bg-card flex h-full flex-col p-6 card-hover-lift">
                      <div className="flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${cat.classes}`}>
                          <span className={`h-1.5 w-1.5 rounded-full ${cat.dot}`} /> {a.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-mono text-muted-foreground">
                          <Calendar className="h-3 w-3" /> {formatDate(a.date)}
                        </span>
                      </div>
                      <h4 className="mt-4 font-heading text-lg text-primary leading-snug">{a.title}</h4>
                      {a.description && (
                        <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">{a.description}</p>
                      )}
                      {a.external_url && (
                        <a
                          href={a.external_url}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-teal hover:text-primary transition-colors"
                        >
                          View evidence <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </article>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal className="mt-5">
              <div className="frame bg-card p-10 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-leaf/15 text-brand-teal">
                  <Trophy className="h-6 w-6" />
                </div>
                <h4 className="mt-4 font-heading text-lg text-primary">No verified achievements yet</h4>
                <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground leading-relaxed">
                  Results and milestones appear here as soon as they are confirmed.
                </p>
              </div>
            </Reveal>
          )}
        </div>

        {(hasProgress || hasAchievements) && (
          <Reveal className="mt-10 flex items-center justify-center gap-2 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-brand-leaf" />
            Pulled live — only confirmed progress is shown.
          </Reveal>
        )}
      </div>
    </section>
  );
}