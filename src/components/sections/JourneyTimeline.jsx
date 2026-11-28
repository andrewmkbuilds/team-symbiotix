import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  Users, Leaf, FlaskConical, Bot, Cpu, Wrench, Calendar, Trophy, Circle, Check,
} from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const ICON_MAP = { Users, Leaf, FlaskConical, Bot, Cpu, Wrench, Calendar, Trophy, Circle };
const getIcon = (name) => ICON_MAP[name] || Circle;

/** Compact circular progress meter for the season. */
function ProgressRing({ value }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-16 w-16 shrink-0">
      <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="4" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          stroke="hsl(var(--accent))"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (value / 100) * c}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-heading text-sm font-bold text-primary">
        {value}%
      </span>
    </div>
  );
}

/**
 * The season as a visual timeline. A single rail fills as the reader scrolls;
 * milestones alternate left/right on desktop and stack on mobile, with dates
 * promoted to waypoints on the line rather than buried inside card text.
 */
export default function JourneyTimeline({ milestones }) {
  const lineRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start 70%", "end 60%"],
  });
  const height = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const done = milestones.filter((m) => m.done).length;
  const progress = milestones.length ? Math.round((done / milestones.length) * 100) : 0;

  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            label="Our season"
            title="The journey, mapped honestly"
            subtitle={`${done} of ${milestones.length} complete.`}
          />
          <Reveal delay={0.1}>
            <div className="flex items-center gap-4 panel p-6">
              <ProgressRing value={progress} />
              <div>
                <p className="label-mono text-muted-foreground">Season progress</p>
                <p className="mt-1 font-heading text-lg text-primary">
                  {done} / {milestones.length} done
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div ref={lineRef} className="relative mt-16">
          {/* rail */}
          <span className="absolute left-5 top-3 bottom-3 w-px bg-border sm:left-1/2 sm:-translate-x-px" />
          <motion.span
            className="absolute left-5 top-3 w-px origin-top bg-gradient-to-b from-brand-teal to-accent sm:left-1/2 sm:-translate-x-px"
            style={{ height: reduceMotion ? "100%" : height }}
          />

          <ol className="space-y-8 sm:space-y-0">
            {milestones.map((milestone, index) => {
              const Icon = getIcon(milestone.icon);
              const isLeft = index % 2 === 0;
              return (
                <li
                  key={milestone.id}
                  className="relative pl-16 sm:grid sm:grid-cols-2 sm:gap-x-12 sm:py-7 sm:pl-0"
                >
                  {/* node */}
                  <span
                    className={`absolute left-5 top-2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border shadow-sm sm:left-1/2 ${
                      milestone.done
                        ? "border-brand-teal/40 bg-primary text-primary-foreground"
                        : "border-border bg-card text-muted-foreground"
                    }`}
                  >
                    {milestone.done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                  </span>

                  <Reveal
                    delay={index * 0.05}
                    className={
                      isLeft
                        ? "sm:col-start-1 sm:pr-12 sm:text-right"
                        : "sm:col-start-2 sm:pl-12"
                    }
                  >
                    <div className="lift panel p-6">
                      <div
                        className={`flex flex-wrap items-center gap-2 ${
                          isLeft ? "sm:justify-end" : ""
                        }`}
                      >
                        <span className="label-mono text-brand-teal">
                          {milestone.date || "Date TBC"}
                        </span>
                        <span
                          className={`label-mono rounded-full px-2.5 py-1 ${
                            milestone.done
                              ? "bg-brand-teal/12 text-brand-teal"
                              : "bg-secondary text-muted-foreground"
                          }`}
                        >
                          {milestone.done ? "Complete" : "In progress"}
                        </span>
                      </div>
                      <h3 className="mt-3 text-display text-lg text-primary">{milestone.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {milestone.desc}
                      </p>
                    </div>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}