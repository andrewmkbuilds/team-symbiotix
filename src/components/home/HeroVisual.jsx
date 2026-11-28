import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const NatureTechScene = lazy(() => import("@/components/three/NatureTechScene"));

/**
 * The hero focal object.
 *
 * The still concept render loads first so nothing blocks the first paint. The
 * interactive 3D scene is code-split, only fetched once the hero is in view,
 * only on devices that can actually render WebGL, and never for visitors who
 * prefer reduced motion — they keep the still.
 */
export default function HeroVisual() {
  const holderRef = useRef(null);
  const [canRender3d, setCanRender3d] = useState(false);
  const [inView, setInView] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      const probe = document.createElement("canvas");
      const gl = probe.getContext("webgl2") || probe.getContext("webgl");
      setCanRender3d(Boolean(gl));
    } catch {
      setCanRender3d(false);
    }
  }, []);

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder || !canRender3d) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(holder);
    return () => observer.disconnect();
  }, [canRender3d]);

  const showScene = canRender3d && inView;

  return (
    <div ref={holderRef} className="relative">
      <div className="overflow-hidden rounded-[1.75rem] border border-night-border/70 bg-night shadow-[0_50px_120px_-50px_rgba(0,0,0,0.85)]">
        <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5]">
          <Image
            src={VISUALS.tree}
            alt="Concept render: a sculptural tree whose roots become circuit traces, with a sensor module among them."
            fittingType="cover"
            loading="eager"
            className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
              sceneReady ? "opacity-0" : "opacity-100"
            }`}
          />
          {showScene && (
            <Suspense fallback={null}>
              <NatureTechScene
                className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${
                  sceneReady ? "opacity-100" : "opacity-0"
                }`}
                onReady={() => setSceneReady(true)}
              />
            </Suspense>
          )}
          <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] ring-1 ring-inset ring-accent/10" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-night-border/70 px-5 py-3">
          <p className="label-mono text-night-muted">{CAPTIONS.conceptRender}</p>
          <p className="label-mono text-accent/75">
            {showScene ? "Interactive 3D · pointer-responsive" : "3D model loads in view"}
          </p>
        </div>
      </div>
    </div>
  );
}