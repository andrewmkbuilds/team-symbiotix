import { useState } from "react";
import { Download, FileText, ImageIcon, Loader2, Mail } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { Button } from "@/components/ui/button";
import { useEntityList } from "@/hooks/useEntityList";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { downloadProjectSummaryPdf } from "@/lib/pressKitPdf";

const LOGOS = [
  {
    label: "Logo — for light backgrounds",
    file: "/images/symbiotix-logo-light.jpg",
    note: "Black logo, supplied on its original white background.",
  },
  {
    label: "Logo — for dark backgrounds",
    file: "/images/symbiotix-logo-dark.jpg",
    note: "Green logo, supplied on its original black background.",
  },
];

export default function PressKit() {
  const settings = useSiteSettings();
  const { items: projects } = useEntityList("Project", { status: "published" }, { limit: 20 });
  const { items: photos } = useEntityList(
    "GalleryItem",
    { status: "published", is_illustration: { $ne: true } },
    { limit: 12 }
  );
  const [pdfState, setPdfState] = useState("idle");

  const project = projects.find((item) => item.featured) || projects[0] || null;
  const contactEmail = settings?.contact_email;

  const handleSummary = async () => {
    if (!project) return;
    setPdfState("working");
    try {
      await downloadProjectSummaryPdf(project, contactEmail);
      setPdfState("idle");
    } catch {
      setPdfState("error");
    }
  };

  return (
    <section className="py-14" id="press-kit">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Press kit"
          title="Media and brand resources"
          subtitle="SYMBIOTIX is a FIRST® LEGO® League Challenge team. Here is our logo, a summary of our Innovation Project and a selection of team photography, plus the terms for using them."
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {/* Logo downloads */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ImageIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-primary">Logo files</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              1254 × 1254 px. Each file is the artwork exactly as it was supplied, on its original solid background.
            </p>
            <div className="mt-5 space-y-3">
              {LOGOS.map((logo) => (
                <div key={logo.file} className="rounded-xl border border-border/60 p-3">
                  <p className="text-sm font-semibold text-primary">{logo.label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{logo.note}</p>
                  <a
                    href={logo.file}
                    download
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal hover:text-primary"
                  >
                    <Download className="h-3.5 w-3.5" /> Download
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Project summary PDF */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-primary">Project summary</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              A PDF summary of {project?.title || "our environmental monitoring project"}: the problem, the research
              question, the concept, and the limitations we state openly. It is built from our published project record,
              so it always matches this website.
            </p>
            <Button
              onClick={handleSummary}
              disabled={!project || pdfState === "working"}
              className="mt-5 w-full btn-glow"
            >
              {pdfState === "working" ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Download className="mr-2 h-4 w-4" />
              )}
              {pdfState === "working" ? "Preparing…" : "Download summary (PDF)"}
            </Button>
            {!project && (
              <p className="mt-3 text-xs text-muted-foreground">
                A published project record is needed before a summary can be generated.
              </p>
            )}
            {pdfState === "error" && (
              <p className="mt-3 text-xs text-destructive">
                The summary could not be prepared. Please try again.
              </p>
            )}
          </div>

          {/* Team photography */}
          <div className="rounded-2xl border border-border/60 bg-card p-6 depth-shadow-sm">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ImageIcon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 font-heading text-lg font-bold text-primary">Team photography</h3>
            {photos.length > 0 ? (
              <>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Photographs the team has published. Larger originals are available on request.
                </p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {photos.map((photo) => (
                    <a
                      key={photo.id}
                      href={photo.image_url}
                      download
                      className="group overflow-hidden rounded-xl border border-border/60"
                    >
                      <img
                        src={photo.image_url}
                        alt={photo.title || "SYMBIOTIX photograph"}
                        className="h-24 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="flex items-center gap-1 p-2 text-[11px] font-semibold text-brand-teal">
                        <Download className="h-3 w-3" /> Download
                      </span>
                    </a>
                  ))}
                </div>
              </>
            ) : (
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We have not published team photographs yet — we do not use stock or generated images as photographs of
                our team. Write to us and we will share high-resolution images directly.
              </p>
            )}
            {contactEmail && (
              <a
                href={`mailto:${contactEmail}`}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-teal hover:text-primary"
              >
                <Mail className="h-3.5 w-3.5" /> {contactEmail}
              </a>
            )}
          </div>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
          Please use the logo unaltered — not stretched, recoloured, cropped, or combined with other marks — and do not
          present concept work or student findings as validated scientific results. For interviews and anything not
          listed here, contact the team directly.
        </p>
      </div>
    </section>
  );
}