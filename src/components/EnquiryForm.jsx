import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import AdaptiveSelect from "@/components/mobile/AdaptiveSelect";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Shared enquiry form. Submissions are stored in the database so the team can
 * review them directly — nothing is emailed automatically.
 */
export default function EnquiryForm({ types, defaultType, showContribution = false, submitLabel = "Send enquiry" }) {
  const [form, setForm] = useState({
    type: defaultType || types[0],
    contact_name: "",
    email: "",
    organization_name: "",
    website_url: "",
    subject: "",
    message: "",
    contribution: "",
    consent: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [submitError, setSubmitError] = useState("");

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }));

  const validate = () => {
    const next = {};
    if (!form.contact_name.trim()) next.contact_name = "Please enter your name.";
    if (!form.email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_PATTERN.test(form.email.trim())) next.email = "Please enter a valid email address.";
    if (!form.message.trim()) next.message = "Please tell us how we can help.";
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
        type: form.type,
        contact_name: form.contact_name.trim(),
        email: form.email.trim(),
        organization_name: form.organization_name.trim(),
        website_url: form.website_url.trim(),
        subject: form.subject.trim(),
        message: form.message.trim(),
        contribution: form.contribution.trim(),
        consent: form.consent,
        handling_status: "New",
      });
      // Marketing KPIs — one event per successful submission, plus a sponsor-specific one.
      base44.analytics.track({ eventName: "enquiry_submitted", properties: { type: form.type } });
      if (form.type === "Sponsorship") {
        base44.analytics.track({ eventName: "sponsorship_enquiry_submitted", properties: { type: form.type } });
      }
      setStatus("sent");
    } catch (err) {
      setStatus("idle");
      setSubmitError(err?.message || "We could not send your enquiry. Please try again.");
    }
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl border border-brand-teal/40 bg-card p-8 text-center depth-shadow-sm">
        <CheckCircle2 className="mx-auto mb-3 h-10 w-10 text-brand-teal" />
        <p className="font-heading text-lg font-bold text-primary">Thank you — your enquiry has been received.</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          It is now with the SYMBIOTIX team, who will reply to the email address you provided.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8 depth-shadow-sm">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="enquiry-type">Type of enquiry</Label>
          <AdaptiveSelect
            id="enquiry-type"
            label="Type of enquiry"
            value={form.type}
            onChange={(next) => update("type", next)}
            options={types}
            className="mt-1.5 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground outline-none focus:ring-2 focus:ring-ring/40"
          />
        </div>

        <div>
          <Label htmlFor="enquiry-name">Your name</Label>
          <Input
            id="enquiry-name"
            value={form.contact_name}
            onChange={(e) => update("contact_name", e.target.value)}
            className="mt-1.5"
            aria-invalid={Boolean(errors.contact_name)}
          />
          {errors.contact_name && <p className="mt-1 text-xs text-destructive">{errors.contact_name}</p>}
        </div>

        <div>
          <Label htmlFor="enquiry-email">Email address</Label>
          <Input
            id="enquiry-email"
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className="mt-1.5"
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>

        <div>
          <Label htmlFor="enquiry-organization">Organization (optional)</Label>
          <Input
            id="enquiry-organization"
            value={form.organization_name}
            onChange={(e) => update("organization_name", e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor="enquiry-website">Website (optional)</Label>
          <Input
            id="enquiry-website"
            value={form.website_url}
            onChange={(e) => update("website_url", e.target.value)}
            className="mt-1.5"
          />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="enquiry-subject">Subject</Label>
          <Input
            id="enquiry-subject"
            value={form.subject}
            onChange={(e) => update("subject", e.target.value)}
            className="mt-1.5"
          />
        </div>

        {showContribution && (
          <div className="sm:col-span-2">
            <Label htmlFor="enquiry-contribution">Proposed contribution or support (optional)</Label>
            <Input
              id="enquiry-contribution"
              value={form.contribution}
              onChange={(e) => update("contribution", e.target.value)}
              placeholder="e.g. equipment, mentorship, funding, venue"
              className="mt-1.5"
            />
          </div>
        )}

        <div className="sm:col-span-2">
          <Label htmlFor="enquiry-message">Message</Label>
          <Textarea
            id="enquiry-message"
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

      <Button type="submit" disabled={status === "sending"} className="mt-6 w-full sm:w-auto btn-glow">
        {status === "sending" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
        {status === "sending" ? "Sending…" : submitLabel}
      </Button>
      <p className="mt-3 text-xs text-muted-foreground">
        Your details are stored securely and only visible to the SYMBIOTIX team.
      </p>
    </form>
  );
}