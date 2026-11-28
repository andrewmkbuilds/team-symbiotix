import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, FileText, CheckCircle2, Search } from "lucide-react";
import TiltCard from "@/components/TiltCard";

/**
 * Resources page opener — same cinematic band as PageHero, with a glass
 * library-status card in place of an image.
 */
export default function ResourcesHero({ totalCount, availableCount, lastChecked }) {
  return (
    <section id="top" className="cinematic relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -right-24 top-0 h-[26rem] w-[26rem] blob-leaf bg-brand-teal/10 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-72 w-72 blob-root bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-night-border/70 px-3.5 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="label-mono text-night-muted">Resources · First Canopy 2026–27</span>
          </span>

          <h1 className="mt-6 text-display text-balance text-4xl text-night-foreground sm:text-5xl lg:text-6xl">
            Official FLL resources
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed night-muted">
            Official season documents, rules and rubrics, plus our team's own documents.
            Official sources only.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#library"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-accent-foreground btn-3d"
            >
              Browse the library <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              to="/team"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border/70 px-6 py-3.5 text-sm font-semibold text-night-foreground transition-colors hover:bg-night-2/60"
            >
              <BookOpen className="h-4 w-4" /> Our team
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <TiltCard max={8} depth={30} className="panel-night p-6" contentClassName="p-0">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-night-foreground">Document library</p>
                <p className="label-mono text-night-muted">Verified official sources</p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-night-border/60 bg-night-2/50 p-3.5">
                <p className="text-display text-3xl text-night-foreground">{totalCount}</p>
                <p className="label-mono mt-1 text-night-muted">Total resources</p>
              </div>
              <div className="rounded-2xl border border-night-border/60 bg-night-2/50 p-3.5">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-accent" />
                  <p className="text-display text-3xl text-night-foreground">{availableCount}</p>
                </div>
                <p className="label-mono mt-1 text-night-muted">Available now</p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2.5 rounded-2xl border border-night-border/60 bg-night-2/50 p-3.5">
              <Search className="h-5 w-5 text-accent" />
              <div>
                <p className="label-mono text-night-muted">Last verified</p>
                <p className="text-sm font-semibold leading-tight text-night-foreground">{lastChecked}</p>
              </div>
            </div>
          </TiltCard>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}