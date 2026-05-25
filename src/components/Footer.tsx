import { Mail, Phone } from "lucide-react";
import { usePortfolio } from "../hooks/usePortfolio";
import SocialLinks from "./SocialLinks";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const { profile, contact } = usePortfolio();
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-16 border-t border-border bg-card/30">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-bold tracking-tight hero-heading no-break">
            {profile.name}
          </p>
          <p className="mt-2 text-sm text-white/60 no-break">{profile.role}</p>
          <div className="mt-5">
            <SocialLinks />
          </div>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Navigation
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="text-sm text-white/70 transition-colors hover:text-white"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Contact
          </p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2 break-all">
              <Mail size={14} className="text-fuchsia-400" />
              <a
                href={`mailto:${contact.email}`}
                className="hover:text-white transition-colors"
              >
                {contact.email}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={14} className="text-violet-400" />
              <a
                href={`tel:${contact.phone}`}
                className="hover:text-white transition-colors"
              >
                {contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 sm:px-8 py-5 text-xs text-white/40 sm:flex-row">
          <p>© {year} {profile.name}</p>
          <p>Built with React, TypeScript &amp; Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
