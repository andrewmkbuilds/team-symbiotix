import { useEffect } from "react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { formatDate } from "@/lib/format";

/**
 * Full-screen image viewer: arrow keys, on-screen controls, and the honest
 * label for what the visitor is looking at.
 */
export default function GalleryLightbox({ item, onClose, onNext, onPrevious }) {
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrevious();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrevious]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-night/95 p-4 backdrop-blur-xl sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4" onClick={(event) => event.stopPropagation()}>
        <p className="label-mono text-night-muted">
          {item.is_illustration ? "Concept illustration" : item.category}
        </p>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image"
          className="rounded-full border border-night-border p-2.5 text-night-foreground transition-colors hover:border-accent/60 hover:text-accent"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div
        className="mt-4 flex min-h-0 flex-1 items-center justify-center gap-4"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onPrevious}
          aria-label="Previous image"
          className="hidden rounded-full border border-night-border p-3 text-night-foreground transition-colors hover:border-accent/60 hover:text-accent sm:block"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <figure className="flex min-h-0 flex-1 flex-col items-center">
          <Image
            src={item.image_url}
            alt={item.title}
            fittingType="fit"
            className="max-h-[66vh] w-full rounded-2xl object-contain"
          />
          <figcaption className="mt-5 max-w-2xl text-center">
            <p className="text-display text-lg text-night-foreground">{item.title}</p>
            {item.description ? (
              <p className="mt-3 text-sm leading-relaxed night-muted">{item.description}</p>
            ) : item.caption ? (
              <p className="mt-2 text-sm leading-relaxed night-muted">{item.caption}</p>
            ) : null}
            <p className="label-mono mt-3 text-night-muted/80">
              {item.category}
              {item.date ? ` · ${formatDate(item.date)}` : ""}
              {item.is_illustration ? " · not a photograph" : ""}
            </p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="hidden rounded-full border border-night-border p-3 text-night-foreground transition-colors hover:border-accent/60 hover:text-accent sm:block"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 sm:hidden" onClick={(event) => event.stopPropagation()}>
        <button
          type="button"
          onClick={onPrevious}
          className="rounded-full border border-night-border p-3 text-night-foreground"
          aria-label="Previous image"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={onNext}
          className="rounded-full border border-night-border p-3 text-night-foreground"
          aria-label="Next image"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}