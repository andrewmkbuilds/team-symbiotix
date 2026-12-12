import { Image } from "@/components/ui/image";
import Reveal from "@/components/site/Reveal";
import Parallax from "@/components/motion/Parallax";
import { cn } from "@/lib/utils";

export default function StageSection({ stage, index }) {
  const reversed = index % 2 === 1;
  const gallery = Array.isArray(stage.gallery) ? stage.gallery.filter(Boolean).slice(0, 3) : [];

  return (
    <section className={cn("border-t border-ink/10 py-14 md:py-20", reversed && "bg-white")}>
      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className={cn("lg:col-span-6", reversed ? "lg:order-2" : "lg:order-1")}>
            {stage.image_url ? (
              <div className="relative overflow-hidden">
                <Parallax speed={12}>
                  <Image
                    src={stage.image_url}
                    alt={stage.title}
                    className="aspect-[4/3] w-full scale-[1.1]"
                    fittingType="fill"
                  />
                </Parallax>
                <span className="absolute left-0 top-0 border-l-2 border-signal bg-ink px-3 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white">
                  Stage {stage.stage || String(index + 1).padStart(2, "0")}
                </span>
              </div>
            ) : null}

            {gallery.length > 0 ? (
              <div className="mt-3 grid grid-cols-3 gap-3">
                {gallery.map((src) => (
                  <Image key={src} src={src} alt="" className="aspect-square w-full" fittingType="fill" />
                ))}
              </div>
            ) : null}
          </Reveal>

          <Reveal
            delay={80}
            className={cn("lg:col-span-6", reversed ? "lg:order-1 lg:pr-10" : "lg:order-2 lg:pl-10")}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-brand">
              {stage.stage || String(index + 1).padStart(2, "0")} / Engineering
            </span>
            <h2 className="mt-4 font-heading text-[clamp(1.6rem,3.2vw,2.5rem)] font-semibold uppercase leading-[0.98] tracking-[-0.03em] text-ink">
              {stage.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/75">{stage.summary}</p>
            {stage.body ? (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink/55">{stage.body}</p>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}