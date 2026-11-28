import { useState } from "react";
import { motion } from "framer-motion";
import { Droplets, Footprints, ShieldCheck, Sprout, ClipboardCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

/**
 * How the Smart Wildlife Escape Pathways system fits together: from rising
 * water to restored habitat, with a person closing the loop. Each node opens
 * to explain its own part — and what it does not yet do.
 */

const NODES = [
  { id: "detect", icon: Droplets, name: "Detect rising water", role: "Water-level sensors", summary: "Sensors detect when floodwater reaches a dangerous threshold.", detail: "Low-cost water-level sensors are proposed at flood-prone zones. When water crosses a threshold they trigger the pathway lights. Sensor accuracy and placement still need testing." },
  { id: "guide", icon: Footprints, name: "Guide wildlife to safe ground", role: "Pathway lights + scent", summary: "Low-intensity lights mark escape routes; scent guidance is experimental.", detail: "Wildlife-friendly lights switch on to show routes toward naturally elevated ground. Non-toxic scent markers are an experimental addition that requires research and must not attract predators or disturb behaviour." },
  { id: "escape", icon: ShieldCheck, name: "Reach elevated ground", role: "Natural safe ground", summary: "Animals follow the marked routes to higher, safer ground.", detail: "The aim is to support the natural movement animals already make — not to replace it. The system is designed to minimise disturbance, especially at night." },
  { id: "protect", icon: Sprout, name: "Protect soil & vegetation", role: "Root mats · barriers · bio-buffers", summary: "Nature-based measures reduce topsoil loss and vegetation damage.", detail: "Native-plant root mats, erosion-control barriers and elevated bio-buffers are designed to hold soil and shield vegetation from strong currents." },
  { id: "restore", icon: ClipboardCheck, name: "Restore & inspect", role: "Seed capsules + manual review", summary: "After floods recede, restoration is proposed and a person inspects the system.", detail: "Biodegradable seed capsules are proposed to support recovery. A person checks equipment and decides what to do next — the system never acts without human oversight." },
];

function FlowNode({ node, open, onToggle }) {
  const Icon = node.icon;
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      className="w-full rounded-3xl border border-night-border/70 bg-night/60 p-5 text-left transition-all duration-500 hover:border-accent/40"
    >
      <span className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-night-border/40 text-brand-teal">
          <Icon className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-display text-base text-night-foreground">{node.name}</span>
          <span className="label-mono block text-night-muted">{node.role}</span>
        </span>
      </span>
      <span className="mt-4 block text-sm leading-relaxed night-muted">{node.summary}</span>
      {open && (
        <motion.span
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="mt-4 block overflow-hidden border-t border-night-border/70 pt-4 text-sm leading-relaxed text-night-foreground/85"
        >
          {node.detail}
        </motion.span>
      )}
      <span className="label-mono mt-4 block text-accent/70">{open ? "Close" : "What this does"}</span>
    </button>
  );
}

function Trace() {
  return (
    <div className="flex items-center justify-center py-2 lg:py-0 lg:px-1" aria-hidden="true">
      <span className="block h-10 w-px bg-gradient-to-b from-brand-teal/40 to-accent/70 lg:h-px lg:w-full lg:bg-gradient-to-r" />
    </div>
  );
}

export default function EcosystemDiagram() {
  const [open, setOpen] = useState(null);
  const toggle = (id) => setOpen((c) => (c === id ? null : id));

  return (
    <section id="ecosystem" className="cinematic relative overflow-hidden py-20 sm:py-28">
      <div className="cinematic-grid absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <p className="label-mono text-accent">The system, end to end</p>
          <h2 className="mt-4 max-w-2xl text-display text-3xl text-night-foreground sm:text-4xl">
            From rising water to restored habitat
          </h2>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed night-muted">
            Open any step to see what it does — and what it does not yet do.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-14 flex flex-col items-stretch gap-4 lg:flex-row lg:items-center">
            {NODES.map((n, i) => (
              <div key={n.id} className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center">
                <div className="flex-1">
                  <FlowNode node={n} open={open === n.id} onToggle={() => toggle(n.id)} />
                </div>
                {i < NODES.length - 1 && <Trace />}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mt-10 label-mono border-t border-night-border/70 pt-6 text-night-muted">
            Detect → guide → escape → protect → restore · with a person at the end
          </p>
        </Reveal>
      </div>
    </section>
  );
}