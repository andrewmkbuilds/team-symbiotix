import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Handshake, Mail, Package } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import SponsorshipForm from "@/components/sponsorship/SponsorshipForm";

/**
 * Final call to action. The three buttons all lead somewhere real: the enquiry
 * form below, or the team's season timeline.
 */
export default function SponsorshipCTA({ email }) {
  const [supportType, setSupportType] = useState("Financial");
  const formRef = useRef(null);

  const goToForm = (type) => {
    if (type) setSupportType(type);
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => document.getElementById("sp-org")?.focus({ preventScroll: true }), 400);
  };

  return (
    <section id="sponsor-form" className="warm-wash border-t border-border/60 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="label-mono text-brand-teal">Custom partnership</p>
            <h2 className="text-display mt-4 text-3xl text-primary text-balance sm:text-4xl">
              Let's build something meaningful together.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              Whether it's AED 1,000, an ESP32 board, robotics equipment, prototype materials, or a custom partnership — let's explore working together.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We'll talk through your goals, agree recognition and keep you informed throughout.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => goToForm()}
                className="btn-3d inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground"
              >
                <Handshake className="h-4 w-4" /> Become a sponsor
              </button>
              <button
                type="button"
                onClick={() => goToForm("In-Kind")}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/60"
              >
                <Package className="h-4 w-4" /> Discuss in-kind support
              </button>
              <Link
                to="/journey"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-6 py-3.5 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/60"
              >
                Explore our season
              </Link>
            </div>

            <a
              href={`mailto:${email}`}
              className="panel mt-8 inline-flex items-center gap-3 px-5 py-4 text-sm font-semibold text-primary transition-colors hover:border-brand-teal/50"
            >
              <Mail className="h-4 w-4 text-brand-teal" /> {email}
            </a>

            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-teal hover:text-primary"
            >
              All contact options <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <div ref={formRef} className="lg:col-span-7">
          <SponsorshipForm supportType={supportType} onSupportTypeChange={setSupportType} />
        </div>
      </div>
    </section>
  );
}