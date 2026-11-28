import { Compass, Globe2, Handshake, Lightbulb, Smile, Users } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { CORE_VALUES } from "@/lib/bioglowData";

// Official order, as published by FIRST®.
const ORDER = ["Discovery", "Innovation", "Impact", "Inclusion", "Teamwork", "Fun"];

const ICONS = {
  Discovery: Compass,
  Innovation: Lightbulb,
  Impact: Globe2,
  Inclusion: Users,
  Teamwork: Handshake,
  Fun: Smile,
};

/**
 * The six FIRST® LEGO® League Core Values, in FIRST's own words.
 * Wording lives in src/lib/bioglowData.js.
 */
export default function CoreValuesSection({
  label = "FIRST® Core Values",
  title = "The six Core Values",
  subtitle = "Judged alongside the Innovation Project, Robot Design, and Robot Game.",
}) {
  const values = ORDER.map((name) => {
    const value = CORE_VALUES.find((item) => item.name === name);
    return value ? { ...value, Icon: ICONS[name] } : null;
  }).filter(Boolean);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading label={label} title={title} subtitle={subtitle} />

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.name} className="rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <value.Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-primary">{value.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.desc}</p>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          FIRST® also asks teams to practise{" "}
          <span className="font-semibold text-primary">Gracious Professionalism®</span> — competing while respecting
          everyone involved — and <span className="font-semibold text-primary">Coopertition®</span>, helping other
          teams even while competing against them.
        </p>
      </div>
    </section>
  );
}