import { base44 } from "@/api/base44Client";

// Only the Fiscal Sponsorship Confirmation is public: it holds no account,
// address, phone or ID details. The other two are private originals served
// to team admins through a backend function.
export const DOCUMENTS = [
  {
    key: "letter",
    title: "Team Symbiotix Verification Letter",
    filename: "Team-Symbiotix-Verification-Letter.pdf",
    description:
      "Official letter from Hack Club confirming that Team SYMBIOTIX maintains a fund through The Hack Foundation and identifying its fiscal sponsorship and account status.",
    restricted: true,
  },
  {
    key: "confirmation",
    title: "Fiscal Sponsorship Confirmation",
    filename: "Team-Symbiotix-Fiscal-Sponsorship-Confirmation.pdf",
    description:
      "Official confirmation that The Hack Foundation, doing business as Hack Club, serves as the nonprofit fiscal sponsor for Team SYMBIOTIX and maintains a restricted fund for its activities.",
    restricted: false,
    url: "https://base44.app/api/apps/6adba6075f7855d37862e115/files/mp/public/6adba6075f7855d37862e115/e7f4382068d734d576835201449d6ef5_confirmation.pdf",
  },
  {
    key: "agreement",
    title: "Fiscal Sponsorship Agreement",
    filename: "Team-Symbiotix-Fiscal-Sponsorship-Agreement.pdf",
    description:
      "Fiscal sponsorship agreement outlining the relationship between Team SYMBIOTIX and The Hack Foundation, including fund management, project responsibilities, eligible expenses and sponsorship protocols.",
    restricted: true,
  },
];

export async function getRestrictedUrl(key) {
  const res = await base44.functions.invoke("verificationDocument", { doc: key });
  return res.data.signed_url;
}

export async function downloadPdf(url, filename) {
  try {
    const blob = await (await fetch(url)).blob();
    const href = URL.createObjectURL(new Blob([blob], { type: "application/pdf" }));
    const a = document.createElement("a");
    a.href = href;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(href);
  } catch {
    window.open(url, "_blank", "noopener,noreferrer");
  }
}