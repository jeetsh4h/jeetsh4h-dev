# jeetsh4h.dev

## How to change things

1. Add a project in `lib/content/projects.ts` or a role in `lib/content/experience.ts`. Array order controls display order. Set `featured: true` to show it before the disclosure. Featured items can name a `figure`, a small interactive drawing. Leave it out unless there is something real to show.
2. Edit the introduction, bio links and availability in `lib/content/about.ts`. The other profile data lives beside it. Keep overlapping claims in sync with the documents below.
3. Run `pnpm diary:new` for a draft. Follow [Diary Entries](#diary-entries) to publish. The latest published entry appears on the homepage automatically.
4. Change the palette in `app/globals.css`, section headings in `components/ui/section.tsx`, or one section in its matching component. Figures live in `components/figures/`: add the file, list it in `index.tsx` and add its name to `FigureName` in `lib/content/types.ts`. Their motion is in `app/figures.css`. The Mumbai to New York drawing is `components/bridge-drawing.ts`: landmarks are typed out in characters, so changing a character changes a pixel. Order sections in `app/page.tsx`.
5. Review [content dates](#manual-date-maintenance), build the documents and run `pnpm verify`.

## Attribution

**Diary cat**

- https://luizmelo.itch.io/pet-cat-pack

**Figure sources**

- `public/forecast.webp` and the errors in `components/figures/forecast.tsx`: figures 6 and 11 to 13 of [the thesis](https://github.com/jeetsh4h/DISS384)
- `public/movynn/`: the Movynn App Store listing
- Cache prompt and guesses: `project-shadows/results/raw/`

**Color scheme**

- https://catppuccin.com

## Local Development

```bash
pnpm install --frozen-lockfile
pnpm cv:build
pnpm resumes:build
pnpm dev
```

## CV Build

Requires a local TeX Live installation with `latexmk`, `xelatex`, and the
OpenType fonts used by `cv/cv.tex`.

```bash
pnpm cv:check-deps
pnpm cv:build
```

The generated PDF is copied to `public/cv.pdf` for local preview.

On CachyOS/Arch with `fish` and `paru`, install the required TeX Live packages
with:

```fish
pnpm cv:install-deps:cachyos
```

The installer wraps:

```fish
paru -S --needed texlive-bin texlive-binextra texlive-basic texlive-xetex texlive-latex texlive-latexrecommended texlive-latexextra texlive-fontsrecommended
```

## Role-specific Resumes

Role-specific resume sources live in `cv/resumes/`.

```bash
pnpm resumes:build
```

This uses the CV’s TeX Live installation. The command discovers resume sources,
rejects multiple pages or overflowing content, and publishes the PDFs to
`public/resumes/`. Temporary TeX build files are removed automatically. Generated
PDFs remain ignored, like `public/cv.pdf`, and both deploy workflows regenerate
them from source. Build the CV and resumes before running `pnpm verify`.

Edit `cv/resumes/resume-layout.tex` for shared content and styling. The
`systemsresume` conditional selects PowerToys for systems and ISRO for software.
Each wrapper (`software.tex` or `systems.tex`) declares its catalog metadata.

```tex
\resumemetadata{Role Title}{2026-12-25}{Relevant experience for this role.}
```

Keep each field on one line without TeX commands or nested braces. Update the
dates of both wrappers when shared content changes. Review the PDFs after
rebuilding.

## Merge PDFs

The Fish CLI requires `pdfunite`, provided by Poppler. By default it prompts
for the PDF order and output path:

```fish
pnpm pdf:merge resume.pdf letter.pdf transcript.pdf
```

At the order prompt, press Enter to keep the displayed order or enter every
item number in the desired order, such as `2 1 3`.

For automation, skip either or both prompts:

```fish
pnpm pdf:merge --current-order resume.pdf letter.pdf
pnpm pdf:merge --output application.pdf resume.pdf letter.pdf
pnpm pdf:merge --current-order --output application.pdf resume.pdf letter.pdf
```

An explicit `--output` path replaces an existing file. The interactive path
asks before replacing one.

## CI LaTeX Image

Deploy workflows build `public/cv.pdf` and `public/resumes/*.pdf` with a slim GHCR image:

`ghcr.io/jeetsh4h/jeetsh4h-dev/latex-cv:latest`

If the image dependencies change, update `.github/docker/latex-cv/Dockerfile`
and run the `Build LaTeX CV Image` workflow before relying on deploy workflows.

## Checks

```bash
pnpm lint
pnpm test
pnpm build
pnpm verify
```

## Manual Date Maintenance

Some dates are content decisions and must be reviewed by hand when changing the
site:

- `diary/*.mdx`: keep `publishedAt` as the original publish date and set
  `updatedAt` only when the entry content meaningfully changes.
- `lib/content/seo.ts`: update `SEO.updatedAt` when the homepage/site content has
  a meaningful content update; it feeds sitemap freshness for the canonical
  homepage.
- `lib/content/experience.ts`, `lib/content/education.ts`, and
  `lib/content/research.ts`: review date ranges, `Present` entries, research
  years, and any revisit notes whenever profile content changes.
- `cv/cv.tex`: keep experience, publication, and education dates in sync with
  the site content and LinkedIn. Update the explicit footer date after meaningful
  CV changes; rebuilding alone must not claim a fresh content date.
- `cv/resumes/*.tex`: update `\resumemetadata` dates after content edits and run
  `pnpm resumes:build` to refresh the public downloads.
- Ensure the footer copyright years and License copyright year is updated.

## Diary Entries

```bash
pnpm diary:new
```

Creates `diary/change-this-diary-entry-slug.mdx` with placeholder
title/description and today's date. The placeholders are intentionally loud;
change the slug, title, and description before publishing.

Useful variants:

```bash
pnpm diary:new -- "Entry Title"
pnpm diary:new -- "Entry Title" --slug custom-slug --date YYYY-MM-DD
pnpm diary:new -- "Entry Title" --published
```

- Pass the title as one quoted argument.
- Drafts include `draft: true` and stay out of the diary index, RSS, and sitemap.
- Published entries need a non-empty `description` and `publishedAt`.
- Slugs must be lowercase letters/numbers with single hyphens.
