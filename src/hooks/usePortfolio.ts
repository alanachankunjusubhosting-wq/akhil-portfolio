import data from "../data/portfolio.json";
import type { PortfolioData, Social } from "../types/portfolio";

const portfolio = data as PortfolioData;

export type SocialKey = keyof Social;

export interface ActiveSocial {
  key: SocialKey;
  url: string;
}

export function usePortfolio(): PortfolioData & {
  activeSocials: ActiveSocial[];
  featuredProject: PortfolioData["projects"][number] | undefined;
} {
  const activeSocials: ActiveSocial[] = (
    Object.entries(portfolio.social) as [SocialKey, string][]
  )
    .filter(([, url]) => url && url.trim().length > 0)
    .map(([key, url]) => ({ key, url }));

  const featuredProject =
    portfolio.projects.find((p) => p.highlight) ?? portfolio.projects[0];

  return { ...portfolio, activeSocials, featuredProject };
}
