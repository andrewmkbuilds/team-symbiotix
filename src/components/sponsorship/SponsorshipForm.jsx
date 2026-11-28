import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AdaptiveSelect from "@/components/mobile/AdaptiveSelect";
import { PACKAGE_OPTIONS, SUPPORT_TYPE_OPTIONS } from "@/lib/sponsorship";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const selectClass =
  "mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/40";

/**
 * Sponsorship enquiry form — short by design. Submissions land in the team's
 * enquiry records, nothing is emailed automatically.
 */
export default function SponsorshipForm({ supportType, onSupportTypeChange }) {
  const [form, setForm] = useState({
    organization_name: "",
    contact_name: "",
    email: "",
    package: "",
    message: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const validate = () => {
    const next = {};
    if (!form.organization_name.trim()) next.organization_name = "Please enter your organisation.";
    if (!form.contact_name.trim()) next.contact_name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!form.package) next.package = "Please choose a package.";
    if (!form.message.trim()) next.message = "Please tell us how you would like to support us.";
    if (!form.consent) next.consent = "Please confirm we may contact you about this enquiry.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");
    if (!validate()) return;

    setStatus("sending");
    try {
      await base44.entities.Enquiry.create({
        type: "Sponsorship",
        contact_name: form.contact_name.trim(),
        email: form.email.trim(),
        organization_name: form.organization_name.trim(),
        subject: `Sponsorship enquiry · ${form.package}`,
        contribution: `${supportType} · ${form.package}`,
        message: form.message.trim(),
        consent: true,
        handling_status: "New",
      });
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setSubmitError(err?.message || "We could not send your enquiry. Please try again.");
    }
  };

  if (status === "sent") {
    return (
      <div className="panel p-8 text-center">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-brand-teal" />
        <p className="text-display text-lg text-primary">Thank you — your enquiry has been received.</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          It is with the SYMBIOTIX team, who will reply to the email address you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="panel p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="sp-org">Organisation</Label>
          <Input
            id="sp-org"
            value={form.organization_name}
            onChange={(e) => update("organization_name", e.target.value)}
            className="mt-1.5"
            aria-invalid={Boolean(errors.organization_name)}
          />
          {errors.organization_name && <p className="mt-1 text-xs text-destructive">{errors.organization_name}</p>}
        </div>

        <div>
          <Label htmlFor="sp-name">Contact person</Label>
          <Input
            id="sp-name"
            value={form.contact_name}
            onChange={(e) => update("contact_name", e.target.value)}
            className="mt-1.5"
            aria-invalid={Boolean(errors.contact_name)}
          />
          {errors.contact_name && <p className="mt-1 text-xs text-destructive">{errors.contact_name}</p>}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="sp-email">Email address</Label>
          <Input
            id="sp-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="mt-1.5"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="sp-support">Preferred support type</Label>
          <AdaptiveSelect
            id="sp-support"
            label="Preferred support type"
            value={supportType}
            onChange={onSupportTypeChange}
            options={SUPPORT_TYPE_OPTIONS}
            className={selectClass}
          />
        </div>

        <div>
          <Label htmlFor="sp-package">Preferred package</Label>
          <AdaptiveSelect
            id="sp-package"
            label="Preferred package"
            value={form.package}
            onChange={(next) => update("package", next)}
            options={PACKAGE_OPTIONS}
            placeholder="Select a package"
            className={selectClass}
            invalid={Boolean(errors.package)}
          />
          {errors.package && <p className="mt-1 text-xs text-destructive">{errors.package}</p>}
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="sp-message">Message or details of items offered</Label>
          <Textarea
            id="sp-message"
            rows={5}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
            className="mt-1.5"
            aria-invalid={Boolean(errors.message)}
          />
          {errors.message && <p className="mt-1 text-xs text-destructive">{errors.message}</p>}
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => update("consent", e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-input accent-[hsl(var(--primary))]"
              aria-invalid={Boolean(errors.consent)}
            />
            <span>I agree that SYMBIOTIX may contact me about this enquiry.</span>
          </label>
          {errors.consent && <p className="mt-1 text-xs text-destructive">{errors.consent}</p>}
        </div>
      </div>

      {submitError && <p className="mt-4 text-sm text-destructive">{submitError}</p>}

      <Button type="submit" disabled={status === "sending"} className="btn-glow mt-6 w-full sm:w-auto">
        {status === "sending" ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Send className="mr-2 h-4 w-4" />
        )}
        {status === "sending" ? "Sending…" : "Send partnership enquiry"}
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Your details are stored securely and only visible to the SYMBIOTIX team.
      </p>
    </form>
  );
}