export interface Profile {
  name: string;
  shortName: string;
  role: string;
  specialization: string;
  location: string;
  bio: string;
  tagline: string;
  heroHeading: string;
  portrait: string;
}

export interface Contact {
  email: string;
  phone: string;
}

export interface Social {
  github: string;
  instagram: string;
  linkedin: string;
  website: string;
}

export interface Education {
  degree: string;
  institution: string;
  status: string;
  period: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  technologies: string[];
  role: string;
  year: string;
  highlight: boolean;
  gallery: string[];
}

export interface PortfolioData {
  profile: Profile;
  contact: Contact;
  social: Social;
  education: Education[];
  skills: SkillGroup[];
  marquee: string[];
  projects: Project[];
}
