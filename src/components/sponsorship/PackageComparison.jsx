import { Coins } from "lucide-react";
import { FLEXIBILITY_OPTIONS, PACKAGE_MATRIX, TIERS } from "@/lib/sponsorship";

const NOT_INCLUDED = "—";

const cellClass = (index) =>
  index === TIERS.length - 1
    ? "border-l border-border/60 bg-accent/[0.06] px-4 py-3.5 align-top"
    : "border-l border-border/60 px-4 py-3.5 align-top";

/**
 * Package comparison. A side-by-side table on tablet and desktop, and one card
 * per package on phones so nothing has to be read sideways.
 */
export default function PackageComparison() {
  return (
    <div>
      <div className="hidden overflow-hidden rounded-3xl panel md:block">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">
            Comparison of the Bronze, Silver, Gold and Platinum sponsorship packages.
          </caption>
          <thead>
            <tr className="border-b border-border/70 bg-secondary/50">
              <th scope="col" className="px-5 py-4 text-display text-sm text-primary">
                Benefit
              </th>
              {TIERS.map((tier) => (
                <th key={tier.id} scope="col" className="border-l border-border/60 px-4 py-4 align-bottom">
                  <span className="block text-display text-sm text-primary">{tier.name}</span>
                  <span className="mt-1 block text-sm font-semibold text-brand-teal">{tier.amount}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PACKAGE_MATRIX.map((row) => (
              <tr key={row.benefit} className="border-b border-border/50 last:border-0">
                <th scope="row" className="px-5 py-3.5 text-left text-sm font-medium text-primary">
                  {row.benefit}
                </th>
                {row.values.map((value, index) => (
                  <td key={`${row.benefit}-${TIERS[index].id}`} className={cellClass(index)}>
                    {value === NOT_INCLUDED ? (
                      <span className="text-muted-foreground/60" aria-label="Not included">
                        {NOT_INCLUDED}
                      </span>
                    ) : (
                      <span className="text-muted-foreground">{value}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-5 md:hidden">
        {TIERS.map((tier, tierIndex) => (
          <div
            key={tier.id}
            className={`rounded-3xl p-6 ${
              tier.featured ? "border border-accent/60 bg-night" : "panel"
            }`}
          >
            <div className="flex items-baseline justify-between gap-3">
              <h3 className={`text-display text-xl ${tier.featured ? "text-night-foreground" : "text-primary"}`}>
                {tier.name}
              </h3>
              <span className={`text-display text-lg ${tier.featured ? "text-accent" : "text-brand-teal"}`}>
                {tier.amount}
              </span>
            </div>
            <dl className="mt-5 space-y-3">
              {PACKAGE_MATRIX.map((row) => (
                <div key={row.benefit} className="flex items-start justify-between gap-4 border-t border-border/50 pt-3">
                  <dt className={`text-xs leading-relaxed ${tier.featured ? "night-muted" : "text-muted-foreground"}`}>
                    {row.benefit}
                  </dt>
                  <dd
                    className={`max-w-[58%] text-right text-xs leading-relaxed ${
                      row.values[tierIndex] === NOT_INCLUDED
                        ? "text-muted-foreground/60"
                        : tier.featured
                          ? "text-night-foreground"
                          : "text-foreground"
                    }`}
                  >
                    {row.values[tierIndex] === NOT_INCLUDED ? "Not included" : row.values[tierIndex]}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>

      <div className="mt-10 flex gap-4 rounded-3xl border border-border/70 bg-card p-6 sm:p-7">
        <Coins className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
        <div>
          <p className="text-display text-base text-primary">Pricing and flexibility</p>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            The four amounts are suggested contribution levels, not guaranteed valuations of
            advertising exposure. We can discuss:
          </p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {FLEXIBILITY_OPTIONS.map((option) => (
              <li key={option} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {option}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            For in-kind contributions we discuss the practical value and usefulness of what is
            offered before agreeing on a suitable package and its benefits — no package is assigned
            from an invented retail value.
          </p>
        </div>
      </div>
    </div>
  );
}