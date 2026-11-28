import { Link } from "react-router-dom";
import { ArrowRight, Inbox } from "lucide-react";

/**
 * Consistent empty state for sections that have no published content yet.
 */
export default function EmptyState({ icon: Icon = Inbox, title, message, actionLabel, actionTo }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-border bg-card/70 p-10 text-center">
      <Icon className="mx-auto mb-3 h-9 w-9 text-muted-foreground/50" />
      <p className="font-heading text-base font-bold text-primary">{title}</p>
      {message && <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">{message}</p>}
      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {actionLabel}
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      )}
    </div>
  );
}