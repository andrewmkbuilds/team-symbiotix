import { motion } from "framer-motion";
import { AlertTriangle, Clock, Waves } from "lucide-react";
import { Image } from "@/components/ui/image";
import TiltCard from "@/components/TiltCard";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const POINTS = [
  { icon: Clock, title: "Very little warning", body: "Flash floods can rise in minutes, leaving animals almost no time to reach higher ground." },
  { icon: AlertTriangle, title: "Young animals at risk", body: "Floodwater can separate young animals from their mothers, destroy nests and overwhelm weaker individuals." },
  { icon: Waves, title: "Habitat washed away", body: "Strong currents uproot plants, damage habitats and wash away the fertile topsoil ecosystems depend on." },
];

export default function Problem() {
  return (
    <section id="problem" className="warm-wash py-20 sm:py-28 border-y border-border/60">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="panel overflow-hidden mb-7 p-2">
              <Image
                src={VISUALS.floodEcosystem}
                alt="Concept illustration of a flood-prone forest ecosystem beside a rising river."
                fittingType="fill"
                className="w-full aspect-[3/2]"
              />
              <p className="label-mono mt-2 px-2 text-muted-foreground">{CAPTIONS.conceptIllustration}</p>
            </div>
            <p className="label-mono text-brand-teal">01 / The Problem</p>
            <h2 className="mt-4 text-display text-3xl text-primary sm:text-4xl lg:text-[3rem]">
              Flash floods give wildlife almost no time to escape.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              In flood-prone ecosystems like Kaziranga, Assam, animals normally move to higher ground as water
              rises. When floods arrive too fast, that escape fails — and wildlife, vegetation and soil suffer together.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-1 gap-4">
            {POINTS.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="[perspective:1000px]"
              >
                <TiltCard max={6} depth={25} className="group h-full panel p-6 lift" contentClassName="flex items-start gap-4 h-full">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <p.icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-display text-lg text-primary">{p.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.body}</p>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}