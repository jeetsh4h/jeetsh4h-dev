import type { SeoContent } from "./types";

export const SITE_TITLE_TEMPLATE = "%s | Jeet Shah";

export function applySiteTitleTemplate(title: string) {
  return SITE_TITLE_TEMPLATE.replace("%s", title);
}

export const SEO: SeoContent = {
  title: "Jeet Shah | Software Engineer, Columbia MSCS",
  description:
    "I am Jeet Shah, a software engineer studying computer science at Columbia University. Here are my projects, my research on rainfall and my diary.",
  url: "https://jeetsh4h.dev",
  updatedAt: "2026-12-25",
  areas: [
    "Software engineering",
    "Columbia University",
    "FLAME University",
    "Computer science",
    "Programming languages",
    "Developer tools",
    "React Native",
    "Convex",
    "FastAPI",
    "Supabase",
    "Weather4Cast",
    "NeurIPS",
    "Precipitation nowcasting",
    "Distributed systems",
    "Database systems",
  ],
};
