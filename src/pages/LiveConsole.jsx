import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/**
 * Live Console. The full SYMBIOTIX Flood Response Console prototype runs as a
 * standalone HTML/JS app under /prototype (self-origin iframe, allowed by the
 * site's embedding policy). This page hosts it at full bleed; a slim strip at
 * the top carries a small "Back to site" control so visitors can leave the
 * standalone console without relying on the (hidden) site navbar.
 */
export default function LiveConsole() {
  return (
    <div className="safe-top safe-bottom flex h-dvh w-full flex-col bg-[#0a1f1a]">
      <div className="flex shrink-0 items-center px-3 py-2 sm:px-4">
        <Link
          to="/"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-night-foreground/85 backdrop-blur transition-colors hover:border-brand-leaf/50 hover:text-brand-leaf"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          Back to site
        </Link>
      </div>
      <iframe
        src="/prototype/index.html"
        title="SYMBIOTIX Flood Response Console — interactive simulation prototype"
        className="min-h-0 flex-1 w-full border-0 bg-[#0a1f1a]"
        loading="eager"
      />
    </div>
  );
}