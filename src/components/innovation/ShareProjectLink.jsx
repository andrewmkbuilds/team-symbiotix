import { useState } from "react";
import { Check, Link2 } from "lucide-react";

const PROJECT_PATH = "/innovation";

/**
 * One-tap copy of the Innovation Project page address, so the team can paste
 * the link into FLL forums, directories and coach groups.
 */
export default function ShareProjectLink() {
  const [copied, setCopied] = useState(false);
  const url = `${window.location.origin}${PROJECT_PATH}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link:", url);
      return;
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-teal px-5 py-2.5 text-xs font-semibold text-brand-cream transition-colors hover:bg-brand-teal/90"
      >
        {copied ? <Check className="h-4 w-4" /> : <Link2 className="h-4 w-4" />}
        {copied ? "Link copied" : "Share this page"}
      </button>
      <span className="label-mono text-night-muted">For forums, groups and directories</span>
    </div>
  );
}