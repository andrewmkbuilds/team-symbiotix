import { motion } from "framer-motion";
import { Bot, Wrench, Code, BookOpen, Award } from "lucide-react";
import RobotDesignHero from "@/components/sections/RobotDesignHero";
import BlueprintExplorer from "@/components/robot/BlueprintExplorer";
import OfficialSources from "@/components/OfficialSources";
import JudgingSessionFlow from "@/components/JudgingSessionFlow";
import { ROBOT_DESIGN_RUBRIC, OFFICIAL_LINKS, SEASON_INFO } from "@/lib/bioglowData";
import { BUILD_ILLUSTRATIONS } from "@/lib/conceptIllustrations";
import { Image } from "@/components/ui/image";

const BUILD_IMAGES = BUILD_ILLUSTRATIONS;

// What the official rubrics ask us to document, plus the limits we work within.
const DESIGN_DECISIONS = [
  { title: "Chassis", body: "Must fit inside the launch areas and under 12 in. / 305 mm. Drive base and wheel layout documented as we settle them." },
  { title: "Attachments", body: "Up to 4 motors and 1 controller. Each attachment's purpose, mechanism and missions documented as our design firms up." },
  { title: "Sensors & code", body: "Touch/force, colour, distance and gyro sensors only. Sensors, programs and mission strategy documented here." },
  { title: "Testing & improvements", body: "What judges look for: changes made and lessons learned. Build changes and test results documented as we go." },
];

export default function RobotDesign() {
  return (
    <div>
      <RobotDesignHero technology={SEASON_INFO.technology} />

      {/* Interactive technical exploration */}
      <BlueprintExplorer />

      {/* Official rubric */}
      <section className="pb-16 sm:pb-20" id="rubric">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center gap-2 mb-2">
            <Award className="h-5 w-5 text-brand-teal" />
            <p className="text-xs uppercase tracking-[0.22em] text-brand-teal font-semibold font-mono">Official Judging Rubric</p>
          </div>
          <h2 className="text-display mb-3 text-2xl text-primary sm:text-3xl">Robot Design Rubric</h2>
          <p className="text-sm text-muted-foreground mb-4 max-w-3xl">
            Five categories, each rated Beginning (1) to Exceeds (4). Five minutes to present, five minutes of questions.
          </p>
          <p className="text-xs text-amber-700 bg-amber-500/5 border border-amber-500/20 rounded-lg p-2.5 mb-6 max-w-3xl leading-relaxed">
            Names and levels match the audited materials. Read the linked rubric PDF for definitive wording.
          </p>

          <div className="space-y-4">
            {ROBOT_DESIGN_RUBRIC.categories.map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className="panel p-6"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold font-mono">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-lg font-bold text-primary">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground">{cat.desc}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {cat.rows.map((row, j) => (
                    <div key={j} className="rounded-xl border border-border/60 bg-secondary/30 p-3">
                      <p className="text-sm font-semibold text-primary mb-2">{row.criterion}</p>
                      <div className="grid sm:grid-cols-4 gap-1.5">
                        {row.levels.map((level, k) => (
                          <div key={k} className={`min-w-0 break-words rounded-lg p-2 text-xs leading-snug ${k === 0 ? "bg-red-500/5 text-red-700" : k === 1 ? "bg-amber-500/5 text-amber-700" : k === 2 ? "bg-brand-teal/5 text-brand-teal" : "bg-primary/5 text-primary"}`}>
                            <span className="font-bold">{ROBOT_DESIGN_RUBRIC.levels[k]}</span>
                            <p className="mt-0.5">{level}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <JudgingSessionFlow />

        </div>
      </section>

      {/* SYMBIOTIX practice tips */}
      <section className="warm-wash py-16 sm:py-20 border-y border-border/60">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-2xl border border-brand-teal/30 bg-brand-teal/5 p-4 mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-brand-teal font-bold font-mono">Optional advice · Team Meeting Guide</p>
            <p className="text-sm text-muted-foreground mt-1">
              Tips from the official Team Meeting Guide — suggestions, not judging requirements.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: BookOpen, title: "Record your changes", body: "Judges will want to hear what changes you made along the way to understand your design and testing process (TMG Session 8 tip)." },
              { icon: Wrench, title: "Test repeatedly, change one thing", body: "Test missions multiple times and change one thing at a time to see what caused an improvement (TMG Session 8 tips)." },
              { icon: Code, title: "Name and back up programs", body: "Clearly name and organize programs so they can be found quickly, and keep a backup on an external drive or online storage (TMG Sessions 8–9 tips)." },
            ].map((t) => (
              <div key={t.title} className="panel p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3">
                  <t.icon className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-base font-bold text-primary">{t.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SYMBIOTIX robot content (clearly separated) ── */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-2xl border border-brand-teal/30 bg-brand-teal/5 p-4 mb-6">
            <p className="text-xs uppercase tracking-[0.22em] text-brand-teal font-bold font-mono">SYMBIOTIX Team Content</p>
            <p className="text-sm text-muted-foreground mt-1">
              Our robot build — not official FLL information. Concept illustrations show how it works; real photos go in as the robot develops.
            </p>
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Bot className="h-5 w-5" />
            </span>
            <h2 className="text-display text-xl text-primary">Our Robot Overview</h2>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-3xl">
            Built with {SEASON_INFO.technology}, following Identify → Design → Create → Iterate → Communicate.
          </p>

          <p className="text-xs uppercase tracking-[0.22em] text-brand-teal font-semibold font-mono mb-2">Build Gallery</p>
          <p className="text-sm text-muted-foreground mb-4">
            Concept illustrations — not photos of our actual robot. Real build photos replace these as the season goes on.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            {BUILD_IMAGES.map((img) => (
              <figure key={img.url} className="panel overflow-hidden p-2">
                <div className="aspect-square overflow-hidden bg-secondary/40">
                  <Image src={img.url} alt={`${img.caption} — concept illustration`} fittingType="cover" className="h-full w-full" />
                </div>
                <figcaption className="p-3">
                  <p className="text-xs font-semibold text-primary leading-snug">{img.caption}</p>
                  <p className="mt-1 text-[10px] uppercase tracking-wide text-muted-foreground font-mono">Concept illustration</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {DESIGN_DECISIONS.map((d, i) => (
              <div key={d.title} className="panel p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10 text-primary text-xs font-bold font-mono">{i + 1}</span>
                  <h3 className="font-heading text-base font-bold text-primary">{d.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{d.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <OfficialSources
        sources={[
          { label: "Challenge Judging Rubric (UAE)", url: OFFICIAL_LINKS.uaeJudgingRubric },
          { label: "Judging Session Flowchart (UAE)", url: OFFICIAL_LINKS.uaeJudgingFlowchart },
          { label: "Engineering Notebook (UAE)", url: OFFICIAL_LINKS.uaeEngineeringNotebook },
          { label: "Team Meeting Guide (UAE)", url: OFFICIAL_LINKS.uaeTmg },
          { label: "Challenge Overview (UAE)", url: OFFICIAL_LINKS.uaeChallengeOverview },
          { label: "FLL UAE Resources", url: OFFICIAL_LINKS.fllUaeResources },
          { label: "FIRST® Inspires Season Materials", url: OFFICIAL_LINKS.firstinspiresSeasonMaterials },
        ]}
      />
    </div>
  );
}