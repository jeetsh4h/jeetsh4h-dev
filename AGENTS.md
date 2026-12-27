# jeetsh4h.dev

Jeet Shah's website and diary. It is personal first, and recruiters read it too.

- Run `pnpm verify` before finishing. There are no tests; add none unless asked.
- Never add co-author trailers, "Generated with" lines or other tool attribution to commits, pull requests or issues.
- Rename and delete freely. Nothing needs redirects or backwards compatibility.
- Keep `README.md` short, with nothing a reader could see from the files.
- Figures must come from the real project, work by keyboard and touch, and rest finished under reduced motion.
- After changing `scripts/art` or `scripts/draw-pointers.mjs`, run `pnpm art` and commit the images. Nothing checks that they are up to date.

## Diary

Jeet writes everything in `diary/*.mdx`, titles and descriptions included. Never reword it, for style, grammar or SEO. Report clear typos instead of fixing them. Change `updatedAt` only when Jeet changes the writing, and never change `publishedAt`.

## CV and claims

- Never invent experience, skills, dates or numbers. `cv/cv.tex` is the source of truth. `docs/`, when present, has more; if the two disagree, ask.
- The same facts appear in `lib/content/`, `cv/cv.tex` and `cv/resume.tex`. Change them together.
- When homepage content changes, update `updatedAt` in `lib/content/seo.ts`. When the CV changes, update the "Last updated" line in `cv/cv.tex` or `cv/resume.tex`, which the sitemap reads.
- `cv/resume-template.tex` and `cv/letter-template.tex` are for copying. Tailored versions don't go in this repo.
- CI builds the PDFs in the image from `.github/docker/latex-cv`. After changing it, let "Build LaTeX CV Image" finish on `main`, then rerun the deploy.

## Search

Every page is indexed and in the sitemap, except the 404. Drafts are never built. Structured data must match what the page shows.

Google learns about changes from the dates in the sitemap, so keep them right. Each deploy tells Bing and the other IndexNow search engines which pages changed (`scripts/tell-search-engines.mjs`). Brave only has a form: https://search.brave.com/submit-url.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
