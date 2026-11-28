import Reveal from "@/components/ui/Reveal";

/**
 * Minimal section label + heading + concise lead. Visual-first: the eyebrow,
 * the headline, and at most one short line of copy. Supports a `night` tone
 * for dark cinematic bands and a `center` alignment.
 */
export default function SectionHeading({
  label,
  title,
  subtitle,
  align = "left",
  tone = "day",
  size = "md",
  children,
}) {
  const centered = align === "center";
  const night = tone === "night";
  const titleSize =
    size === "lg"
      ? "text-3xl sm:text-4xl lg:text-[3.25rem]"
      : size === "sm"
      ? "text-xl sm:text-2xl"
      : "text-2xl sm:text-3xl lg:text-[2.6rem]";

  return (
    <div className={centered ? "text-center" : ""}>
      <Reveal>
        {label && (
          <p
            className={`eyebrow ${centered ? "center" : ""} ${
              night ? "text-accent" : "text-brand-teal"
            }`}
          >
            {label}
          </p>
        )}
        <h2
          className={`mt-5 text-display text-balance ${titleSize} ${
            night ? "text-night-foreground" : "text-primary"
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p
            className={`mt-4 lead ${centered ? "mx-auto" : ""} ${
              night ? "text-night-muted" : "text-muted-foreground"
            }`}
          >
            {subtitle}
          </p>
        )}
        {children}
      </Reveal>
    </div>
  );
}