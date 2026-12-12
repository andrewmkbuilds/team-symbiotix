import { Suspense, lazy } from "react";
import { ClientOnly } from "@tanstack/react-router";
import Reveal from "@/components/site/Reveal";
import SectionLabel from "@/components/site/SectionLabel";
import TechnicalDiagram from "@/components/engineering/TechnicalDiagram";

const CarCanvas = lazy(() => import("@/components/three/CarCanvas"));

export default function EngineeringLab() {
  return (
    <section className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
      <div
        className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-72 w-72 animate-glow rounded-full bg-brand/20 blur-[110px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-0 -z-10 h-64 w-64 animate-glow rounded-full bg-signal/15 blur-[110px]"
        style={{ animationDelay: "2s" }}
        aria-hidden="true"
      />

      <div className="mx-auto max-w-[1400px] px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <SectionLabel tone="dark">Inside the car / 01</SectionLabel>
            <h2 className="mt-6 max-w-2xl font-heading text-[clamp(1.9rem,4vw,3.2rem)] font-semibold uppercase leading-[0.95] tracking-[-0.03em]">
              Every surface has a job.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-5">
            <p className="text-base leading-relaxed text-white/60">
              Explore the main aerodynamic groups on the car. Select a point on the map to see what
              that part is doing and why it exists.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <TechnicalDiagram />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5">
            <div className="relative flex h-full min-h-[340px] flex-col overflow-hidden border border-white/12 bg-white/[0.02]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
                  Digital twin
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-signal/70">
                  Wireframe
                </span>
              </div>
              <div className="relative flex-1">
                <ClientOnly fallback={null}>
                  <Suspense
                    fallback={<div className="h-full w-full animate-pulse bg-white/[0.03]" aria-hidden="true" />}
                  >
                    <CarCanvas variant="wire" />
                  </Suspense>
                </ClientOnly>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 px-5 py-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
                  Chassis assembly
                </span>
                <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/35">
                  Rotating
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}