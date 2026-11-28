import { useEffect, useState } from "react";
import { base44 } from "@/api/base44Client";

// One settings record is shared site-wide, so it is fetched once per page load
// and reused by every component that asks for it.
let cached = null;
let pending = null;

export function useSiteSettings() {
  const [settings, setSettings] = useState(cached);

  useEffect(() => {
    if (cached) return;
    let active = true;

    if (!pending) {
      pending = base44.entities.SiteSettings.list({ limit: 1 })
        .then((res) => {
          cached = (Array.isArray(res) ? res : res?.items ?? [])[0] ?? null;
          return cached;
        })
        .catch(() => null);
    }

    pending.then((value) => {
      if (active) setSettings(value);
    });

    return () => {
      active = false;
    };
  }, []);

  return settings;
}