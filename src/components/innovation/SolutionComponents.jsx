import Reveal from "@/components/ui/Reveal";
import { Image } from "@/components/ui/image";
import { CAPTIONS, VISUALS } from "@/lib/visuals";

const SECTIONS = [
  {
    id: "pathways", n: "A", title: "Smart, Glowing Wildlife Pathways",
    image: VISUALS.glowingPath, status: "Proposed",
    copy: "Sensors detect dangerous floodwater and switch on low-intensity, wildlife-friendly lights marking escape routes toward elevated ground. Solar + battery powered; micro-hydropower may be explored later.",
    points: ["Water-level threshold detection", "Automatic low-intensity lighting", "Solar + battery, minimal disturbance"],
  },
  {
    id: "scent", n: "B", title: "Safe Scent-Based Guidance",
    image: VISUALS.wildlifePathway, status: "Experimental · requires testing",
    copy: "Non-toxic scent markers may help guide particular species toward safer ground. Experimental — requires research and testing, and must not attract predators or disturb natural behaviour.",
    points: ["Non-toxic, species-specific", "Must not attract predators", "Requires further testing"],
  },
  {
    id: "vegetation", n: "C", title: "Vegetation and Soil Protection",
    image: VISUALS.soilProtection, status: "Proposed",
    copy: "Native-plant root mats help stabilise soil, erosion-control barriers reduce topsoil loss, and elevated bio-buffers help protect vulnerable vegetation from strong currents.",
    points: ["Root mats stabilise soil", "Erosion-control barriers", "Elevated bio-buffers"],
  },
  {
    id: "restoration", n: "D", title: "Automatic Habitat Restoration",
    image: VISUALS.seedCapsules, status: "Proposed · not yet tested",
    copy: "Biodegradable seed capsules placed after floods recede to support vegetation recovery and soil stability. Automatic dispersal has not yet been tested.",
    points: ["Biodegradable seed capsules", "Post-flood placement", "Supports recovery (proposed)"],
  },
  {
    id: "equipment", n: "E", title: "Strong and Flood-Resistant Equipment",
    image: VISUALS.waterSensor, status: "Design guidance",
    copy: "Wet and mud-rated hardware, securely anchored without blocking migration routes. Regular inspections and manual controls.",
    points: ["Wet and mud-rated hardware", "Non-blocking placement", "Manual oversight"],
  },
];

export default function SolutionComponents() {
  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-20 sm:space-y-28">
        {SECTIONS.map((s, i) => (
          <Reveal key={s.id}>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <figure className="overflow-hidden rounded-3xl panel p-2">
                  <Image src={s.image} alt={`Concept illustration — ${s.title}.`} fittingType="fill" className="w-full aspect-[4/3]" />
                  <p className="label-mono mt-2 px-2 text-muted-foreground">{CAPTIONS.conceptIllustration}</p>
                </figure>
              </div>
              <div className={`lg:col-span-6 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-primary/10 font-heading text-lg font-bold text-primary">{s.n}</span>
                  <span className="label-mono rounded-full border border-border px-3 py-1 text-muted-foreground">{s.status}</span>
                </div>
                <h3 className="mt-5 text-display text-2xl text-primary sm:text-3xl">{s.title}</h3>
                <p className="mt-4 text-muted-foreground leading-relaxed">{s.copy}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {s.points.map((pt) => (
                    <li key={pt} className="label-mono rounded-full bg-secondary/60 px-3 py-1.5 text-foreground/80">{pt}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}