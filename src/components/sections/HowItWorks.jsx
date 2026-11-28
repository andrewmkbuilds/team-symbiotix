import { motion } from "framer-motion";
import { Footprints, Flower2, ShieldCheck, Sprout, Leaf, ArrowRight } from "lucide-react";
import TiltCard from "@/components/TiltCard";

const COMPONENTS = [
  { id: "pathways", name: "Smart Glowing Pathways", icon: Footprints, accent: "#9ABF82", tag: "Component A", body: "Sensors detect floodwater and switch on low-intensity wildlife-friendly lights marking escape routes. Solar + battery powered.", points: ["Water-level threshold detection", "Automatic low-intensity lighting", "Solar + battery, minimal disturbance"] },
  { id: "scent", name: "Scent-Based Guidance", icon: Flower2, accent: "#438B78", tag: "Component B · experimental", body: "Non-toxic scent markers may help guide particular species. Experimental — requires research and testing.", points: ["Non-toxic, species-specific", "Must not attract predators", "Requires further testing"] },
  { id: "vegetation", name: "Vegetation & Soil Protection", icon: ShieldCheck, accent: "#173F32", tag: "Component C", body: "Root mats, erosion-control barriers and bio-buffers stabilise soil and protect vegetation from strong currents.", points: ["Root mats stabilise soil", "Erosion-control barriers", "Elevated bio-buffers"] },
  { id: "restoration", name: "Habitat Restoration", icon: Sprout, accent: "#C08552", tag: "Component D · proposed", body: "Biodegradable seed capsules placed after floods recede to support vegetation recovery. Automatic dispersal not yet tested.", points: ["Biodegradable seed capsules", "Post-flood placement", "Supports recovery (proposed)"] },
  { id: "equipment", name: "Flood-Resistant Equipment", icon: Leaf, accent: "#438B78", tag: "Component E", body: "Wet/mud-rated hardware, anchored securely without blocking migration routes. Regular inspections and manual controls.", points: ["Wet/mud-rated hardware", "Non-blocking placement", "Manual oversight"] },
];

const FLOW = ["Water rises", "Sensors detect", "Lights guide", "Wildlife escapes", "Habitat restored"];

export default function HowItWorks() {
  return (
    <section id="solution" className="relative overflow-hidden py-20 sm:py-28">
      <div className="bg-mesh absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="label-mono text-brand-teal">05 / Our Proposed Solution</p>
          <h2 className="mt-4 text-display text-3xl text-primary sm:text-4xl lg:text-[3rem]">
            Five integrated components, one connected response
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Smart technology meets nature-based protection. All components are proposed or experimental until tested.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPONENTS.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="[perspective:1000px]"
            >
              <TiltCard max={8} depth={35} className="group relative flex h-full flex-col panel p-6" contentClassName="p-0">
                <div className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: `${m.accent}22`, color: m.accent }}>
                    <m.icon className="h-6 w-6" strokeWidth={1.6} />
                  </span>
                  <span className="label-mono text-muted-foreground">{m.tag}</span>
                </div>
                <h3 className="text-display mt-5 text-xl text-primary">{m.name}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{m.body}</p>
                <ul className="mt-5 space-y-2">
                  {m.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-sm text-foreground/80">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: m.accent }} />
                      {pt}
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 panel p-6 sm:p-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-2">
            {FLOW.map((step, i) => (
              <div key={step} className="flex flex-1 flex-col items-center gap-4 md:flex-row md:gap-2">
                <div className="flex-1">
                  <span className="inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-2 text-sm font-medium text-primary">
                    {step}
                  </span>
                </div>
                {i < FLOW.length - 1 && <ArrowRight className="h-5 w-5 text-brand-teal rotate-90 md:rotate-0" />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}