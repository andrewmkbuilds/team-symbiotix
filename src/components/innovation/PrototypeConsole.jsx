import { useState } from "react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { ExternalLink, Maximize2, Loader2, Radio } from "lucide-react";

// The imported software prototype is served as static files from /prototype/
// (the actual repository code, preserved 1:1). It runs fully client-side with
// no separate server required.
const PROTOTYPE_URL = "/prototype/index.html#/live";

/**
 * Embeds the actual Flood Response Console prototype — imported from the
 * team's development repository — directly inside the Innovation page. The
 * prototype is isolated in a same-origin iframe so its own styles, scripts and
 * hash router run unchanged, with zero conflict with the surrounding website.
 */
export default function PrototypeConsole() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="py-20 sm:py-24 bg-secondary/30 border-y border-border/50">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Interactive Prototype"
          title="The Flood Response Console"
          subtitle="This is the actual working software prototype the team built — imported directly from our development repository, not a mockup. Run the simulation, step through the guided demo, and explore every module."
        />

        <Reveal className="mt-10">
          <div className="panel-night overflow-hidden">
            {/* console header bar */}
            <div className="flex items-center justify-between gap-3 border-b border-night-border/60 px-4 sm:px-5 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-teal/20 text-brand-leaf">
                  <Radio className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-semibold text-night-foreground truncate">
                    SYMBIOTIX · Flood Response Console
                  </p>
                  <p className="text-[11px] text-night-muted truncate">
                    Imported prototype · all readings SIMULATED · no real sensors connected
                  </p>
                </div>
              </div>
              <a
                href={PROTOTYPE_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 px-3 py-1.5 text-xs font-semibold text-night-foreground transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" /> Open full screen
              </a>
            </div>

            {/* iframe stage */}
            <div className="relative bg-[#08100d]">
              {!loaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-night-muted">
                  <Loader2 className="h-7 w-7 animate-spin text-brand-leaf" />
                  <p className="text-xs font-mono">Loading the prototype console…</p>
                </div>
              )}
              <iframe
                src={PROTOTYPE_URL}
                title="SYMBIOTIX Flood Response Console — interactive prototype"
                onLoad={() => setLoaded(true)}
                className="block w-full"
                style={{ height: "85vh", minHeight: "640px", border: 0 }}
                loading="lazy"
              />
            </div>
          </div>
        </Reveal>

        <Reveal className="mt-6">
          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3">
            <p className="text-xs text-amber-800 leading-relaxed">
              <strong>Scientific honesty:</strong> Every sensor reading, alert, map, animation, and restoration
              timeline inside this prototype is <strong>simulated</strong>. No physical sensors are connected, and
              no wildlife trials or flood-resistance tests have been performed. The modules are marked PROPOSED,
              EXPERIMENTAL, or PLANNED — none are marked TESTED or VALIDATED.
            </p>
          </div>
        </Reveal>

        <Reveal className="mt-5 flex items-center justify-center">
          <a
            href={PROTOTYPE_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground btn-3d btn-glow"
          >
            <ExternalLink className="h-4 w-4" /> Launch the prototype in a new tab
          </a>
        </Reveal>
      </div>
    </section>
  );
}