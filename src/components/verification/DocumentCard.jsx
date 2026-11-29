import { useState } from "react";
import { Link } from "react-router-dom";
import { FileText, Download, Eye, Lock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadPdf, getRestrictedUrl } from "@/lib/verificationDocs";

export default function DocumentCard({ doc }) {
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  const run = async (mode) => {
    setError("");
    setBusy(mode);
    try {
      const url = doc.restricted ? await getRestrictedUrl(doc.key) : doc.url;
      if (mode === "view") window.open(url, "_blank", "noopener,noreferrer");
      else await downloadPdf(url, doc.filename);
    } catch {
      setError("This file is restricted to SYMBIOTIX team admins. Request a copy and we will reply.");
    }
    setBusy("");
  };

  return (
    <article className="panel lift flex h-full flex-col p-6">
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-accent">
          <FileText className="h-6 w-6" />
        </span>
        {doc.restricted && (
          <span className="label-mono inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-muted-foreground">
            <Lock className="h-3 w-3" /> Restricted
          </span>
        )}
      </div>
      <h3 className="mt-5 font-heading text-lg font-semibold text-primary">{doc.title}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{doc.description}</p>

      {doc.restricted && (
        <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
          The original contains private account and personal details, so it is not published. Sponsors can request a copy.
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        {doc.restricted && (
          <Button asChild size="sm">
            <Link to="/contact">Request access</Link>
          </Button>
        )}
        <Button size="sm" variant={doc.restricted ? "outline" : "default"} onClick={() => run("view")} disabled={!!busy}>
          {busy === "view" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Eye className="h-4 w-4" />}
          View Document
        </Button>
        <Button size="sm" variant="outline" onClick={() => run("download")} disabled={!!busy}>
          {busy === "download" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
          Download PDF
        </Button>
      </div>
      {doc.restricted && <p className="mt-2 text-[11px] text-muted-foreground">View and download: team admins only.</p>}
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </article>
  );
}