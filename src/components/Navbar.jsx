import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { HCB_URL } from "@/lib/hcb";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Team", to: "/team" },
  { label: "Robot Game", to: "/robot-game" },
  { label: "Robot Design", to: "/robot-design" },
  { label: "Innovation", to: "/innovation" },
  { label: "Journey", to: "/journey" },
  { label: "Gallery", to: "/gallery" },
  { label: "Sponsors", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const settings = useSiteSettings();

  const announcement = settings?.announcement_active && settings?.announcement_text ? settings : null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // When the bar sits over the dark hero (not scrolled) its text is light; once
  // the glass bar appears on scroll the text switches to the dark ink colour.
  const light = !scrolled;

  return (
    <header className="safe-top safe-x fixed inset-x-0 top-0 z-50">
      {announcement && (
        <div className="bg-primary text-primary-foreground">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center">
            {announcement.announcement_label && (
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-accent sm:inline">
                {announcement.announcement_label}
              </span>
            )}
            <span className="text-xs sm:text-sm">{announcement.announcement_text}</span>
            {announcement.announcement_link && (
              <Link to={announcement.announcement_link} className="text-xs font-semibold text-accent underline-offset-4 hover:underline">
                Learn more
              </Link>
            )}
          </div>
        </div>
      )}

      <div className={`transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}>
        <nav
          className={`mx-3 rounded-[1.4rem] px-4 transition-all duration-500 sm:mx-auto sm:max-w-6xl sm:px-5 ${
            scrolled ? "glass-strong depth-shadow-md" : "bg-transparent"
          }`}
        >
          <div className="flex h-14 items-center justify-between gap-4">
            <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="SYMBIOTIX — home">
              <BrandLogo
                variant="light"
                className="h-9 w-9 transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
              />
              <span className="flex flex-col leading-none">
                <span className={`font-heading text-sm font-bold tracking-[0.08em] sm:text-base ${light ? "text-night-foreground" : "text-primary"}`}>
                  SYMBIOTIX
                </span>
                <span className={`text-[9px] uppercase tracking-[0.22em] ${light ? "text-night-muted" : "text-muted-foreground"}`}>
                  Dubai · FLL
                </span>
              </span>
            </Link>

            <div className="hidden items-center gap-1 lg:flex">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `relative rounded-full px-2.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] transition-colors ${
                      isActive
                        ? light
                          ? "text-accent"
                          : "text-primary"
                        : light
                        ? "text-night-foreground/70 hover:text-night-foreground"
                        : "text-foreground/55 hover:text-primary"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className={`absolute inset-0 rounded-full ${light ? "bg-white/10" : "bg-secondary/80"}`}
                          transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {HCB_URL ? (
                <a
                  href={HCB_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden rounded-full bg-accent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary transition-transform hover:-translate-y-0.5 xl:inline-flex"
                >
                  Support us
                </a>
              ) : (
                <Link
                  to="/sponsors"
                  className="hidden rounded-full bg-accent px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-primary transition-transform hover:-translate-y-0.5 xl:inline-flex"
                >
                  Support us
                </Link>
              )}
              <button
                className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors lg:hidden ${
                  light ? "text-night-foreground hover:bg-white/10" : "text-primary hover:bg-secondary/60"
                }`}
                onClick={() => setOpen((value) => !value)}
                aria-label="Toggle navigation"
                aria-expanded={open}
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </nav>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="glass-strong depth-shadow-lg mx-3 mt-2 overflow-hidden rounded-[1.4rem] lg:hidden"
          >
            <div className="flex flex-col gap-0.5 px-4 py-3">
              {NAV.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive ? "bg-secondary/60 text-primary" : "text-foreground/70 hover:bg-secondary/30 hover:text-primary"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </header>
  );
}