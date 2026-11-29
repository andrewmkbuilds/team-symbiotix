import { Building2, Landmark, CalendarCheck, FileCheck2, BadgeCheck } from "lucide-react";

const ROWS = [
  { icon: Building2, label: "Organization", value: "Team SYMBIOTIX" },
  { icon: Landmark, label: "Fiscal sponsor", value: "The Hack Foundation, doing business as Hack Club" },
  { icon: CalendarCheck, label: "Fiscal sponsorship established", value: "November 23, 2026" },
  { icon: FileCheck2, label: "Verification documents dated", value: "November 28, 2026" },
  { icon: BadgeCheck, label: "Nonprofit fiscal sponsor", value: "501(c)(3) public charity" },
];

export default function VerificationStatusCard() {
  return (
    <div className="panel overflow-hidden">
      <dl className="divide-y divide-border/70">
        {ROWS.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-6 sm:px-7">
            <dt className="flex items-center gap-3 text-sm text-muted-foreground sm:w-80">
              <Icon className="h-4 w-4 shrink-0 text-brand-teal" /> {label}
            </dt>
            <dd className="font-heading text-sm font-semibold text-primary sm:text-base">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-border/70 bg-secondary/50 px-5 py-3 text-xs text-muted-foreground sm:px-7">
        Verification details are based on the official documents provided by Hack Club.
      </p>
    </div>
  );
}