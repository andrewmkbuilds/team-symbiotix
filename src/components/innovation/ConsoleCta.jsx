import { Link } from "react-router-dom";
import { Radio, ArrowRight, ExternalLink } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

/**
 * Replaces the inline console embed and the #demo simulator on the Innovation
 * page. The full Flood Response Console now runs on its own /live-console route;
 * this section points visitors there instead of duplicating the prototype inline.
 */
export default function ConsoleCta() {
  return (
    <section id="demo" className="section warm-wash">
      <div className="shell">
        <Reveal>
          <div className="panel-night overflow-hidden">
            <div className="relative grid gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-brand-teal/15 blur-3xl" />

              <div className="relative lg:col-span-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal/20 text-brand-leaf">
                    <Radio className="h-5 w-5" />
                  </span>
                  <p className="eyebrow text-accent">Interactive Prototype</p>
                </div>
                <h2 className="mt-5 text-display text-balance text-3xl text-night-foreground sm:text-4xl">
                  The Flood Response Console
                </h2>
                <p className="mt-4 max-w-xl text-sm text-night-muted leading-relaxed">
                  The team's working software prototype — run the simulation and explore every module.
                </p>
                <p className="mt-4 text-xs leading-relaxed text-night-muted/80">
                  All readings, alerts and maps are simulated. Modules marked PROPOSED, EXPERIMENTAL or PLANNED.
                </p>
              </div>

              <div className="relative flex flex-col gap-3 lg:col-span-4">
                <Link
                  to="/live-console"
                  className="btn-glow inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-primary transition-transform hover:-translate-y-0.5"
                >
                  Open the live console <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="/prototype/index.html#/live"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-night-border px-6 py-3 text-sm font-semibold text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
                >
                  <ExternalLink className="h-4 w-4" /> Open in a new tab
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}