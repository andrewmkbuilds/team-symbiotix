import { useRef } from "react";
import { cn } from "@/lib/utils";

export default function TiltCard({ children, className, max = 6 }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    el.style.transform = `rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg)`;
    el.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
    el.dataset.tilt = "active";
  };

  const handleLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    delete el.dataset.tilt;
  };

  return (
    <div
      className={cn("[perspective:1200px]", className)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
    >
      <div
        ref={ref}
        className="relative h-full transition-transform duration-300 ease-out will-change-transform [transform-style:preserve-3d]"
      >
        {children}
        <span className="tilt-glare pointer-events-none absolute inset-0" aria-hidden="true" />
      </div>
    </div>
  );
}