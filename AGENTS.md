# jeetsh4h.dev

## Project

- This is Jeet Shah's personal website and diary/blog. It is both a personal archive and experimental playground and a polished, recruiter-facing portfolio. Preserve its voice and distinctive design while keeping public claims accurate, accessible, performant, and discoverable.
- This is a Next.js App Router application with local MDX diary entries. Before changing Next.js, React, or MDX behavior, inspect the installed versions in `package.json` and use the matching official documentation.
- Use `README.md` for setup, commands, content-date maintenance, diary publishing, and CV build details. Run relevant focused checks while editing and `pnpm verify` before completing code, configuration, or MDX changes; if the generated CV is absent, follow the documented CV workflow rather than creating a placeholder.
- Keep profile data in `lib/content/` and presentation in `components/`. Projects and roles use `featured` for initial visibility and `figure` for an interactive drawing from `components/figures/`. A figure is optional and must come from the real project (its output, data, test or interface), work by keyboard and touch, and rest in its finished state under reduced motion. Keep the diary chronological and use published entries only.
- Nothing here needs backwards compatibility. Rename or delete routes, files and links freely, update what points to them, and add no redirects or aliases. Run `pnpm cv:build` before verification; it builds the CV and the one public résumé, `cv/resume.tex`.

## Diary entries

- Everything in `diary/*.mdx`, including titles and descriptions, is authored by Jeet. Preserve his wording, tone, capitalization, jokes, opinions, and stylistic choices. Do not rewrite diary content for style, consistency, recruiter appeal, or SEO unless explicitly asked.
- Only flag objective suspected typos; never silently fix them. Report the location and suggested correction. Do not treat grammar, phrasing, or voice as errors unless explicitly asked.
- Keep `publishedAt` as the original publication date. Change `updatedAt` only after a meaningful human-authored content change, never merely to signal freshness.

## CV

- `public/cv.pdf` and `public/resume.pdf` are generated, ignored artifacts. Never edit or commit them as source; edit `cv/cv.tex` or `cv/resume.tex` and use the documented build scripts.
- `cv/resume-template.tex` and `cv/letter-template.tex` are reusable starter templates, not completed application documents. For a specific application, preserve the templates and tailor copies unless explicitly asked to refine the templates themselves.
- `cv/cv.tex` is the current source of truth for CV facts, but it is not exhaustive. When tailoring an application, read relevant material in `docs/` for supplemental context; if sources conflict, ask rather than silently choosing one.
- Keep every application claim accurate and supported by the available sources. Never invent experience, skills, dates, or metrics.
- Keep overlapping experience, education, research, and date information in the CV and website in sync.

## SEO-sensitive edits

- The canonical production origin is `https://jeetsh4h.dev`. When editing an indexable route, preserve accurate page-specific metadata, its self-canonical, crawlable HTML content and links, and structured data that matches visible content.
- Indexing policy: `/`, `/diary`, published diary entries, and `/cv.pdf` are indexable; `/pdf`, `/resume.pdf`, drafts, previews, and error or utility pages are not. Only canonical indexable URLs belong in `app/sitemap.ts`. Keep `noindex` pages crawlable so crawlers can read the directive.
- When a route or published diary entry changes, keep its metadata, canonical URL, robots policy, sitemap entry, RSS entry, dates, structured data, and relevant tests consistent. Do not insert keywords or alter diary prose for SEO.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
