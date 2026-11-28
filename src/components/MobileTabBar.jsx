import { NavLink } from "react-router-dom";
import { Bot, Home as HomeIcon, Lightbulb, Mail, Users } from "lucide-react";

/**
 * Bottom tab bar for phones (< 768px). The header menu above it still holds the
 * full navigation; these five are the shortcuts worth a thumb reach.
 *
 * Premium visual-first treatment: a single glass surface with a top hairline,
 * generous 44px tap targets, and an active state that lifts the icon into a
 * soft teal tile with an accent edge marker.
 */
const TABS = [
  { label: "Home", to: "/", icon: HomeIcon, end: true },
  { label: "Team", to: "/team", icon: Users },
  { label: "Robot", to: "/robot-game", icon: Bot },
  { label: "Innovation", to: "/innovation", icon: Lightbulb },
  { label: "Contact", to: "/contact", icon: Mail },
];

export default function MobileTabBar() {
  return (
    <nav aria-label="Quick navigation" className="safe-x fixed inset-x-0 bottom-0 z-40 md:hidden">
      <div className="relative">
        <span className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="glass-strong depth-shadow-lg rounded-t-[1.5rem] px-2.5 pt-2.5 pb-[calc(env(safe-area-inset-bottom)+0.5rem)]">
          <ul className="grid grid-cols-5 gap-0.5">
            {TABS.map((tab) => (
              <li key={tab.to}>
                <NavLink
                  to={tab.to}
                  end={tab.end}
                  className="group relative flex flex-col items-center gap-1.5 rounded-2xl py-1.5"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-brand-teal/15 text-brand-teal shadow-[0_6px_16px_-6px_hsla(164,45%,25%,0.4)]"
                            : "text-foreground/55 group-active:scale-90 group-active:text-foreground/80"
                        }`}
                      >
                        <tab.icon className="h-[1.2rem] w-[1.2rem]" strokeWidth={1.9} />
                      </span>
                      <span
                        className={`text-[10px] font-semibold leading-none tracking-tight transition-colors ${
                          isActive ? "text-primary" : "text-foreground/55"
                        }`}
                      >
                        {tab.label}
                      </span>
                      {isActive && (
                        <span className="absolute -top-px h-1 w-9 rounded-full bg-brand-teal" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}