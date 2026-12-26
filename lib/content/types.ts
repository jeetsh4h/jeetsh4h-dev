import type { TablerIcon } from "@tabler/icons-react";
import type { DateString } from "@/lib/diary/metadata";

export interface AboutContent {
  name: string;
  role: string;
  location: string;
  availability: string;
  bio: string;
  textLinks?: LinkItem[];
}

export interface SeoContent {
  title: string;
  description: string;
  /** Sits under the title when the link is shared, so it need not repeat it. */
  shareDescription: string;
  url: string;
  updatedAt: DateString;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: TablerIcon;
}

export interface LinkItem {
  label: string;
  href: string;
}

/** Interactive figures live in `components/figures`, keyed by these names. */
export type FigureName =
  | "apostrophe"
  | "cache"
  | "context-menu"
  | "spotlight"
  | "forecast"
  | "movynn"
  | "registration";

export interface ResearchItem {
  title: string;
  year: string;
  citationAuthors?: string;
  kind: "preprint" | "thesis" | "presentation" | "paper";
  summary: string;
  figure?: FigureName;
  links?: LinkItem[];
}

export interface EducationItem {
  institution: string;
  period: string;
  location: string;
  degree: string;
  details: string[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  description: string[];
  featured?: boolean;
  /** Featured, but in a short row after the others. */
  compact?: boolean;
  figure?: FigureName;
  textLinks?: LinkItem[];
}

export interface ProjectItem {
  title: string;
  summary?: string;
  description: string;
  stack: string[];
  links: LinkItem[];
  featured?: boolean;
  figure?: FigureName;
}
