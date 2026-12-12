import { Suspense, lazy, useEffect, useState } from "react";
import { ClientOnly, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import ActionLink from "@/components/site/ActionLink";
import RuneMark from "@/components/site/RuneMark";
import Parallax from "@/components/motion/Parallax";
import { IMAGES, LOGO_ROUND } from "@/lib/brand";

const CarCanvas = lazy(() => import("@/components/three/CarCanvas"));

export default function Hero({ content }) {
  const lines = (content.hero_headline || "").split("\n").filter(Boolean);
  const [webgl, setWebgl] = useState(true);

  useEffect(() => {
    try {
      const probe = document.createElement("canvas");
      setWebgl(Boolean(probe.getContext("webgl2") || probe.getContext("webgl")));
    } catch (error) {
      setWebgl(false);
    }
  }, []);

  return (
    <section className="relative isolate flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink pb-10 pt-28 text-white md:pt-32">
      <Parallax speed={-34} className="absolute inset-x-0 -top-24 -bottom-24 -z-10">
        <Image
          src={IMAGES.hero}
          alt=""
          aria-hidden="true"
          className="h-full w-full opacity-25"
          fittingType="fill"
          focalPointX={0.6}
          focalPointY={0.45}
        />
      </Parallax>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/90 to-ink/45" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/20 to-ink/85" aria-hidden="true" />

      <div
        className="pointer-events-none absolute -left-24 top-1/4 -z-10 h-[26rem] w-[26rem] animate-glow rounded-full bg-brand/25 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-16 right-0 -z-10 h-[24rem] w-[24rem] animate-glow rounded-full bg-signal/20 blur-[110px]"
        style={{ animationDelay: "2.5s" }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[46%] opacity-[0.16] [transform-origin:bottom] [transform:perspective(720px)_rotateX(74deg)]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.4) 1px, transparent 1px)",
          backgroundSize: "88px 88px",
        }}
        aria-hidden="true"
      />

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        {[18, 46, 72].map((top, index) => (
          <span
            key={top}
            className="absolute h-px w-1/3 animate-speed bg-gradient-to-r from-transparent via-brand/70 to-transparent"
            style={{ top: `${top}%`, animationDelay: `${index * 1.4}s` }}
          />
        ))}
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-5 md:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6 xl:col-span-5">
            <div className="flex items-center gap-3">
              <span className="h-px w-6 bg-signal" aria-hidden="true" />
              <img src={LOGO_ROUND} alt="" aria-hidden="true" className="h-7 w-7" width="28" height="28" />
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-white/60">
                {content.hero_eyebrow}
              </span>
              <RuneMark className="ml-1 text-signal/70" runeClassName="h-3 w-3" />
            </div>

            <h1 className="mt-6 font-heading text-[clamp(2.4rem,7vw,6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.04em]">
              {lines.map((line, index) => (
                <span key={line} className="block animate-fade-up" style={{ animationDelay: `${index * 120}ms` }}>
                  {line}
                </span>
              ))}
            </h1>

            <p className="mt-7 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
              {content.hero_subheadline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ActionLink to="/team">
                Meet the Team
                <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </ActionLink>
              <ActionLink to="/about" variant="ghost">
                Explore Our Journey
              </ActionLink>
              <Link
                to="/partners"
                hash="enquire"
                className="px-2 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 underline decoration-white/30 underline-offset-[6px] transition-colors hover:text-signal hover:decoration-signal"
              >
                Partner with us
              </Link>
            </div>
          </div>

          <div className="relative lg:col-span-6 xl:col-span-7">
            <div className="relative mx-auto h-[40svh] min-h-[250px] w-full max-w-[760px] lg:h-[64svh] lg:max-w-none">
              {webgl ? (
                <ClientOnly fallback={null}>
                  <Suspense
                    fallback={<div className="h-full w-full animate-pulse rounded-full bg-white/[0.03]" aria-hidden="true" />}
                  >
                    <CarCanvas variant="hero" />
                  </Suspense>
                </ClientOnly>
              ) : (
                <Image
                  src={IMAGES.hero}
                  alt="Enjaz Racers car on the competition track"
                  className="h-full w-full"
                  fittingType="fill"
                  focalPointX={0.5}
                  focalPointY={0.55}
                />
              )}

              <span className="pointer-events-none absolute left-0 top-0 font-mono text-[9px] uppercase tracking-[0.3em] text-white/25">
                Fig. 01 — Race chassis
              </span>
              <span className="pointer-events-none absolute bottom-0 right-0 font-mono text-[9px] uppercase tracking-[0.3em] text-signal/50">
                WebGL · Live
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/15 pt-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
            {content.hero_meta_left}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45">
            {content.hero_meta_right}
          </span>
          <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-signal/85">
            <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" />
            Systems nominal
          </span>
          <span className="ml-auto hidden items-center gap-2 md:flex" aria-hidden="true">
            {[0, 1, 2].map((index) => (
              <span key={index} className="animate-arrow-slide text-brand" style={{ animationDelay: `${index * 180}ms` }}>
                ›
              </span>
            ))}
          </span>
        </div>
      </div>

      <div className="relative mx-auto mt-8 flex w-full max-w-[1400px] items-center justify-center gap-3 px-5 md:px-8">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-white/35">Scroll</span>
        <span className="relative h-9 w-px overflow-hidden bg-white/15" aria-hidden="true">
          <span className="absolute inset-x-0 top-0 h-3 animate-scroll-cue bg-signal" />
        </span>
      </div>
    </section>
  );
}