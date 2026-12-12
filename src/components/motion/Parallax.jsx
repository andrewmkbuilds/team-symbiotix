import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const items = new Set();
let frame = 0;
let listening = false;

function tick() {
  frame = 0;
  const vh = window.innerHeight || 1;

  items.forEach((item) => {
    const { el, speed } = item;
    if (!el.isConnected) return;
    const rect = el.getBoundingClientRect();
    if (rect.bottom < -vh || rect.top > vh * 2) return;
    const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
    el.style.transform = `translate3d(0, ${(progress * speed).toFixed(2)}px, 0)`;
  });
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(tick);
}

function listen() {
  if (listening) return;
  listening = true;
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  schedule();
}

export default function Parallax({ speed = 26, className, children, as: Tag = "div", ...rest }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const item = { el, speed };
    items.add(item);
    listen();
    schedule();

    return () => {
      items.delete(item);
      el.style.transform = "";
    };
  }, [speed]);

  return (
    <Tag ref={ref} className={cn("will-change-transform", className)} {...rest}>
      {children}
    </Tag>
  );
}