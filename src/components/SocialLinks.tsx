import { Github, Instagram, Linkedin, Globe } from "lucide-react";
import type { ComponentType } from "react";
import { usePortfolio, type SocialKey } from "../hooks/usePortfolio";

const ICONS: Record<SocialKey, ComponentType<{ size?: number }>> = {
  github: Github,
  instagram: Instagram,
  linkedin: Linkedin,
  website: Globe,
};

const LABELS: Record<SocialKey, string> = {
  github: "GitHub",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  website: "Website",
};

export default function SocialLinks({
  className = "",
  iconSize = 18,
}: {
  className?: string;
  iconSize?: number;
}) {
  const { activeSocials } = usePortfolio();
  if (activeSocials.length === 0) return null;

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {activeSocials.map(({ key, url }) => {
        const Icon = ICONS[key];
        return (
          <li key={key}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={LABELS[key]}
              className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-white/70 transition-all hover:text-white hover:-translate-y-0.5 hover:border-white/20"
            >
              <Icon size={iconSize} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
