import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-brand text-white shadow-[inset_0_-2px_0_0_hsl(var(--signal))] hover:bg-brand/90",
  outline: "border border-ink/25 text-ink hover:border-signal hover:bg-ink hover:text-paper",
  ghost: "border border-white/30 text-white hover:border-signal hover:text-signal",
  signal: "bg-signal text-ink hover:bg-signal/90",
};

export default function ActionLink({ to, href, variant = "primary", className, children, ...rest }) {
  const ref = useRef(null);

  const handleMove = (event) => {
    const el = ref.current;
    if (!el || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    el.style.transform = `translate3d(${(x * 7).toFixed(2)}px, ${(y * 5).toFixed(2)}px, 0)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };

  const shared = {
    ref,
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
    className: cn(
      "group relative inline-flex items-center justify-center gap-3 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] will-change-transform transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out",
      VARIANTS[variant] || VARIANTS.primary,
      className
    ),
    ...rest,
  };

  if (href) {
    return <a href={href} {...shared}>{children}</a>;
  }

  return (
    <Link to={to} {...shared}>
      {children}
    </Link>
  );
}