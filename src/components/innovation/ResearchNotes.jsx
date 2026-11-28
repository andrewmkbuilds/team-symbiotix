import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { useEntityList } from "@/hooks/useEntityList";
import { formatDate } from "@/lib/format";

export default function ResearchNotes() {
  const { items: notes, loading } = useEntityList(
    "ResearchArticle",
    { status: "published" },
    { sort: "-publication_date", limit: 6 }
  );

  if (loading || notes.length === 0) return null;

  return (
    <section className="py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Research notes"
          title="What we read before we designed"
          subtitle="Background reading and method notes, labelled by evidence status."
        />

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {notes.map((note) => (
            <Link
              key={note.id}
              to={`/research/${note.id}`}
              className="group flex flex-col rounded-2xl border border-border/60 bg-card p-5 depth-shadow-sm transition-all hover:-translate-y-1 hover:border-brand-teal/50"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-brand-teal">
                {[note.category, note.evidence_status].filter(Boolean).join(" · ")}
              </p>
              <h3 className="mt-2 font-heading text-base font-bold text-primary">{note.title}</h3>
              {note.summary && (
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{note.summary}</p>
              )}
              {note.publication_date && (
                <p className="mt-3 font-mono text-[10px] text-muted-foreground">{formatDate(note.publication_date)}</p>
              )}
              <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal">
                Read the note
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}