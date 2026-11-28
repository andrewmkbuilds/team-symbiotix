import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/lib/sponsorship";

export default function TransparencySteps() {
  return (
    <section className="warm-wash border-y border-border/60 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="label-mono text-brand-teal">Transparency and accountability</p>
          <h2 className="text-display mt-4 text-3xl text-primary sm:text-4xl lg:text-[2.6rem]">
            Your support. Accounted for.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Four steps, the same every time — so you always know what was agreed and what happened next.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, index) => (
            <Reveal key={item.step} delay={index * 0.06}>
              <div className="lift flex h-full flex-col panel p-6">
                <span className="text-display text-4xl text-accent">{item.step}</span>
                <p className="text-display mt-5 text-lg text-primary">{item.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          We never describe a purchase, prototype, test or report as complete unless the team has confirmed it.
        </p>
      </div>
    </section>
  );
}