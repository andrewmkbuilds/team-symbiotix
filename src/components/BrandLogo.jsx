import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Official SYMBIOTIX team logo.
 *
 * A single transparent PNG (the original black background removed) so the
 * logo floats cleanly over any section — light or dark, hero or navbar — with
 * no background tile behind it. The artwork is never stretched or cropped:
 * aspect ratio is preserved via object-contain.
 */
export const BRAND_LOGO_ALT = "SYMBIOTIX FIRST LEGO League team logo.";

const LOGO_URL =
  "https://base44.app/api/apps/6adba6075f7855d37862e115/files/mp/public/6adba6075f7855d37862e115/e0dc9077d05da224031fd0821cd18cbb_symbiotix-logo.png";

export default function BrandLogo({ variant: _variant = "light", className, alt = BRAND_LOGO_ALT }) {
  const [failed, setFailed] = useState(false);

  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center", className)}>
      {failed ? (
        <span
          role="img"
          aria-label={alt}
          title="SYMBIOTIX"
          className="flex h-full w-full items-center justify-center leading-none text-brand-leaf"
        >
          <span className="font-heading text-[0.8rem] font-bold tracking-[0.08em] text-balance">SX</span>
        </span>
      ) : (
        <img
          src={LOGO_URL}
          alt={alt}
          width={1254}
          height={1254}
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-contain"
        />
      )}
    </span>
  );
}