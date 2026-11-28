import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, ExternalLink } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Image } from "@/components/ui/image";
import LoadingState from "@/components/LoadingState";
import EmptyState from "@/components/EmptyState";
import { formatDate } from "@/lib/format";

export default function ResearchDetail() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    base44.entities.ResearchArticle.get(id)
      .then((record) => {
        if (active) setArticle(record);
      })
      .catch(() => {
        if (active) setArticle(null);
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
      <div className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
        <LoadingState label="Loading article…" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-32 sm:px-8">
        <EmptyState icon={BookOpen} title="This article is not available" message="It may have been unpublished or the link may be incorrect." actionLabel="Innovation Project" actionTo="/innovation" />
      </div>
    );
  }

  return (
    <article className="pt-28 pb-20 sm:pt-36">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link to="/innovation" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-primary">
          <ArrowLeft className="h-4 w-4" /> Innovation Project
        </Link>

        <p className="mt-6 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-teal">
          {article.category}
          {article.publication_date ? ` · ${formatDate(article.publication_date)}` : ""}
        </p>
        <h1 className="text-display mt-3 text-3xl text-primary text-balance sm:text-4xl">
          {article.title}
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{article.summary}</p>

        {article.evidence_status && (
          <p className="mt-5 inline-flex rounded-full border border-border bg-secondary/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-primary">
            {article.evidence_status}
          </p>
        )}

        {article.author && (
          <p className="mt-4 text-sm text-muted-foreground">
            By <span className="font-semibold text-foreground">{article.author}</span>
          </p>
        )}

        {article.cover_image && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-border/60 depth-shadow-md">
            <Image src={article.cover_image} alt={`${article.title} — cover`} fittingType="cover" className="aspect-[16/9] w-full" />
          </div>
        )}

        {article.body && (
          <div className="mt-10 space-y-4 text-base leading-relaxed text-muted-foreground">
            {article.body.split("\n").filter(Boolean).map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        )}

        {article.references?.length > 0 && (
          <section className="mt-12 rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
            <h2 className="font-heading text-base font-bold text-primary">References and sources</h2>
            <ul className="mt-4 space-y-2">
              {article.references.map((reference) => (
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

        {article.related_project_id && (
          <Link
            to={`/projects/${article.related_project_id}`}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground btn-glow"
          >
            View the related project
          </Link>
        )}
      </div>
    </article>
  );
}