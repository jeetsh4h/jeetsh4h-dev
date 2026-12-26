# jeetsh4h.dev

## How to change things

1. Add a project in `lib/content/projects.ts` or a role in `lib/content/experience.ts`. Array order controls display order. Set `featured: true` to show it before the disclosure. Featured items can name a `figure`, a small interactive drawing. Leave it out unless there is something real to show.
2. Edit the introduction, bio links and availability in `lib/content/about.ts`. The other profile data lives beside it. Keep overlapping claims in sync with the documents below.
3. Run `pnpm diary:new` for a draft. Follow [Diary Entries](#diary-entries) to publish. The latest published entry appears on the homepage automatically.
4. Change the palette in `app/globals.css`, `scripts/art/palette.ts` (the drawings) and `app/opengraph-image.tsx` (the share image), section headings in `components/ui/section.tsx`, or one section in its matching component. Figures live in `components/figures/`: add the file, list it in `index.tsx` and add its name to `FigureName` in `lib/content/types.ts`. Their motion is in `app/figures.css`. For anything in pixels, see [Drawings](#drawings). Order sections in `app/page.tsx`.
5. Review [content dates](#manual-date-maintenance), build the documents and run `pnpm verify`.

## Attribution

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
pnpm dev
```

## Drawings

Everything in pixels is cut from one sheet, `app/art/dark.png` or
`app/art/light.png`. The drawings themselves are typed out in `scripts/art`,
and the colours for each theme are in `scripts/art/palette.ts`. After changing
either, or a mouse pointer in `scripts/draw-pointers.mjs`:

```sh
pnpm art
```

It also draws the browser tab and phone icons from the same cat. Commit the
files it writes. A test fails when the sheets are out of date.

## CV Build

Requires a local TeX Live installation with `latexmk`, `xelatex`, and the
packages listed in `scripts/check-cv-deps.sh`. The CV and the résumé share one
look, `cv/style.sty`, and its fonts are in `cv/fonts`.

```bash
pnpm cv:check-deps
pnpm cv:build
```

The generated PDFs are copied to `public/cv.pdf` and `public/resume.pdf` for
local preview.

On CachyOS/Arch with `fish` and `paru`, install the required TeX Live packages
with:

```fish
pnpm cv:install-deps:cachyos
```

The installer wraps:

```fish
paru -S --needed texlive-bin texlive-binextra texlive-basic texlive-xetex texlive-latex texlive-latexrecommended texlive-latexextra texlive-fontsrecommended
```

## Résumé

`cv/resume.tex` is the one public résumé. `pnpm cv:build` builds it with the CV,
copies it to `public/resume.pdf` and fails if it runs over one page. Tailored
versions belong with the application, not here. Defining `\projectsfirst` before
`\input{resume.tex}` moves projects above experience.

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

Deploy workflows build `public/cv.pdf` and `public/resume.pdf` with a slim GHCR image:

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
  CV changes; rebuilding alone must not claim a fresh content date. The
  sitemap reads it.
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
