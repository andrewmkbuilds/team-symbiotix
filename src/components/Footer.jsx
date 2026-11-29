import { Link } from "react-router-dom";
import { Mail, ArrowUpRight } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { useSiteSettings } from "@/hooks/useSiteSettings";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Team", to: "/team" },
  { label: "Robot Game", to: "/robot-game" },
  { label: "Robot Design", to: "/robot-design" },
  { label: "Innovation", to: "/innovation" },
  { label: "Journey", to: "/journey" },
  { label: "Gallery", to: "/gallery" },
  { label: "Sponsors", to: "/sponsors" },
  { label: "Contact", to: "/contact" },
  { label: "Verification & Transparency", to: "/verification" },
];

export default function Footer() {
  const settings = useSiteSettings();
  const year = new Date().getFullYear();
  const email = settings?.contact_email || "teamsymbiotix@gmail.com";

  return (
    <footer className="safe-x bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-16 pb-[calc(6rem+env(safe-area-inset-bottom))] sm:px-8 md:pb-[calc(3rem+env(safe-area-inset-bottom))]">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="flex items-center gap-3" aria-label="SYMBIOTIX — home">
              <BrandLogo variant="dark" className="h-12 w-12" />
              <span className="font-heading text-xl font-bold tracking-tight">SYMBIOTIX</span>
            </Link>
            <p className="mt-5 max-w-sm font-heading text-2xl leading-tight tracking-tight text-primary-foreground">
              Connected by Nature. Driven by Innovation.
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent/80"
            >
              <Mail className="h-4 w-4" /> {email}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-3 lg:col-span-7">
            {LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="group inline-flex items-center gap-1 text-sm text-primary-foreground/65 transition-colors hover:text-accent"
              >
                {item.label}
                <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} SYMBIOTIX</p>
          <p className="max-w-xl text-center sm:text-right">
            An independent student team — not affiliated with, sponsored by, or endorsed by FIRST® or the LEGO® Group.
          </p>
          <Link to="/privacy" className="transition-colors hover:text-accent">
            Privacy & terms
          </Link>
        </div>
      </div>
    </footer>
  );
}