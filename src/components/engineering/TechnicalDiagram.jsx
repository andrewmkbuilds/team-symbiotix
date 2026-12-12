import { useState } from "react";
import { cn } from "@/lib/utils";

const HOTSPOTS = [
  {
    id: "fw",
    code: "FW-01",
    title: "Front wing",
    x: 50,
    y: 9,
    text: "Multi-element front wing. It sets the front-end downforce and conditions the airflow that everything behind it has to live with.",
  },
  {
    id: "sp",
    code: "SP-02",
    title: "Sidepods and cooling",
    x: 79,
    y: 42,
    text: "Air is captured at the inlets and routed through the sidepods to cool the powertrain, then released cleanly along the coke bottle line.",
  },
  {
    id: "fl",
    code: "FL-03",
    title: "Floor and diffuser",
    x: 21,
    y: 62,
    text: "The floor is the biggest aerodynamic surface on the car: it accelerates air underneath to create low pressure, then expands it through the diffuser.",
  },
  {
    id: "rw",
    code: "RW-04",
    title: "Rear wing",
    x: 50,
    y: 91,
    text: "The rear wing balances the car. Every change to its angle moves the aerodynamic centre, so it is tuned with the front wing, never alone.",
  },
];

const partClass = (id, active) =>
  cn("transition-colors duration-300", active === id ? "stroke-brand" : "stroke-white/35");

export default function TechnicalDiagram() {
  const [active, setActive] = useState(HOTSPOTS[0].id);
  const current = HOTSPOTS.find((item) => item.id === active) || HOTSPOTS[0];

  return (
    <div className="flex h-full flex-col border border-white/12 bg-white/[0.02] p-5 md:p-7">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-white/45">
          Technical map / top view
        </span>
        <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-signal/70">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" aria-hidden="true" />
          Interactive
        </span>
      </div>

      <div
        className="relative mt-5 flex-1 overflow-hidden border border-white/10 bg-ink"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,105,0,0.14),transparent_65%)]" aria-hidden="true" />

        <svg
          viewBox="0 0 400 250"
          className="relative mx-auto h-full w-full max-h-[340px] p-4"
          role="img"
          aria-label="Top view schematic of the Enjaz Racers car"
        >
          <g fill="none" strokeWidth="1.4" strokeLinejoin="round">
            {/* front wing */}
            <path d="M112 40h176M118 34h164" className={partClass("fw", active)} />
            {/* nose */}
            <path d="M200 22v58" className="stroke-white/25" />
            <path d="M188 44h24l6 42h-36z" className="stroke-white/30" />
            {/* monocoque */}
            <path d="M186 86h28l4 62h-36z" className="stroke-white/35" />
            {/* cockpit */}
            <ellipse cx="200" cy="112" rx="13" ry="17" className="stroke-white/45" />
            {/* sidepods */}
            <path d="M168 96h-18l-6 62 20 4zM232 96h18l6 62-20 4z" className={partClass("sp", active)} />
            {/* floor */}
            <path d="M182 148h36l6 54h-48z" className={partClass("fl", active)} />
            {/* rear wing */}
            <path d="M124 208h152M130 216h140" className={partClass("rw", active)} />
            {/* wheels */}
            <rect x="128" y="72" width="28" height="34" rx="8" className="stroke-white/25" />
            <rect x="244" y="72" width="28" height="34" rx="8" className="stroke-white/25" />
            <rect x="124" y="168" width="34" height="42" rx="9" className="stroke-white/25" />
            <rect x="242" y="168" width="34" height="42" rx="9" className="stroke-white/25" />
            {/* centre line */}
            <path d="M200 16v222" strokeDasharray="3 7" className="stroke-signal/25" />
          </g>
        </svg>

        {HOTSPOTS.map((spot) => {
          const isActive = spot.id === active;
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => setActive(spot.id)}
              onMouseEnter={() => setActive(spot.id)}
              onFocus={() => setActive(spot.id)}
              aria-pressed={isActive}
              aria-label={`${spot.code} ${spot.title}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 p-2"
              style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                <span
                  className={cn(
                    "absolute inset-0 rounded-full border transition-all duration-300",
                    isActive ? "border-brand/70 bg-brand/20" : "border-signal/50 bg-signal/10"
                  )}
                />
                <span
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors",
                    isActive ? "bg-brand" : "bg-signal"
                  )}
                />
              </span>
              <span
                className={cn(
                  "absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap font-mono text-[8px] uppercase tracking-[0.18em] transition-colors",
                  isActive ? "text-brand" : "text-white/35"
                )}
              >
                {spot.code}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 min-h-[112px] border-t border-white/10 pt-4">
        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-signal">{current.code}</span>
        <h3 className="mt-2 font-heading text-lg font-semibold uppercase tracking-tight text-white">
          {current.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/60">{current.text}</p>
      </div>
    </div>
  );
}