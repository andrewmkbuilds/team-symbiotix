import { useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Drawer, DrawerContent, DrawerTitle } from "@/components/ui/drawer";
import { useIsMobile } from "@/hooks/use-mobile";

const rowClass = (active) =>
  `flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-sm transition-colors ${
    active ? "bg-accent/15 font-semibold text-primary" : "text-foreground/80 hover:bg-secondary/60"
  }`;

/**
 * A dropdown that becomes a slide-up sheet on phones: iOS draws its own picker
 * over a native <select> and that overlay cannot be styled or dismissed
 * reliably inside a WebView, so small screens get a drawer instead. From 768px
 * up it renders the same plain <select> the site has always used.
 */
export default function AdaptiveSelect({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  className = "",
  invalid = false,
}) {
  const isMobile = useIsMobile();
  const [open, setOpen] = useState(false);

  const select = (next) => {
    onChange(next);
    setOpen(false);
  };

  if (!isMobile) {
    return (
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={className}
        aria-invalid={invalid || undefined}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }

  return (
    <>
      <button
        type="button"
        id={id}
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-invalid={invalid || undefined}
        className={`flex items-center justify-between gap-3 text-left ${className}`}
      >
        <span className={value ? "" : "text-muted-foreground"}>{value || placeholder || "Choose…"}</span>
        <ChevronDown className="h-4 w-4 shrink-0 opacity-60" />
      </button>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent className="pb-[env(safe-area-inset-bottom)]">
          <DrawerTitle className="px-6 pt-1 text-display text-base text-primary">
            {label || "Choose an option"}
          </DrawerTitle>
          <ul className="mt-4 max-h-[55vh] overflow-y-auto overscroll-contain px-3 pb-6">
            {placeholder && (
              <li>
                <button type="button" onClick={() => select("")} className={rowClass(value === "")}>
                  <span className="text-muted-foreground">{placeholder}</span>
                  {value === "" && <Check className="h-4 w-4 shrink-0 text-brand-teal" />}
                </button>
              </li>
            )}
            {options.map((option) => (
              <li key={option}>
                <button type="button" onClick={() => select(option)} className={rowClass(option === value)}>
                  {option}
                  {option === value && <Check className="h-4 w-4 shrink-0 text-brand-teal" />}
                </button>
              </li>
            ))}
          </ul>
        </DrawerContent>
      </Drawer>
    </>
  );
}