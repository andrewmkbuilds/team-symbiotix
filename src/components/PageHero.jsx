import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";

/**
 * Cinematic page opener. One label, a tight headline, at most one short line,
 * and an optional large visual. The dark forest band does the work — copy is
 * kept to a minimum so the page reads visually.
 */
export default function PageHero({ label, title, subtitle, image, imageAlt, imageCaption, children }) {
  return (
    <section className="cinematic relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="absolute -right-24 top-0 h-[26rem] w-[26rem] blob-leaf bg-brand-teal/10 blur-3xl" />
      <div className="absolute -left-20 bottom-0 h-72 w-72 blob-root bg-accent/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className={image ? "grid items-end gap-12 lg:grid-cols-12" : ""}>
          <div className={image ? "lg:col-span-7" : "max-w-3xl"}>
            {label && (
              <Reveal>
                <p className="eyebrow text-accent">{label}</p>
              </Reveal>
            )}
            <Reveal delay={0.06}>
              <h1 className="mt-6 text-display text-balance text-4xl text-night-foreground sm:text-5xl lg:text-6xl">
                {title}
              </h1>
            </Reveal>
            {subtitle && (
              <Reveal delay={0.12}>
                <p className="mt-5 max-w-xl text-base leading-snug night-muted">{subtitle}</p>
              </Reveal>
            )}
            {children && <Reveal delay={0.18}>{children}</Reveal>}
          </div>

          {image && (
            <Reveal delay={0.15} className="lg:col-span-5">
              <figure className="lift frame-night overflow-hidden bg-night shadow-2xl">
                <Image
                  src={image}
                  alt={imageAlt || ""}
                  fittingType="cover"
                  className="aspect-[4/5] w-full sm:aspect-[4/3] lg:aspect-[4/5]"
                />
                {imageCaption && (
                  <figcaption className="label-mono border-t border-night-border/70 px-5 py-3 text-night-muted">
                    {imageCaption}
                  </figcaption>
                )}
              </figure>
            </Reveal>
          )}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}