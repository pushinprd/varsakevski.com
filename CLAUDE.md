# CLAUDE.md: varsakevski.com

Instructions for Claude Code working in this repo.

## What this is
Personal profile website for Ivo Varsakevski, ITIL 4 Master, 10+ years in IT support and IT service management, Amsterdam. It replaces a former Carrd site. Visitors are peers, hiring managers and recruiters. The site should look professional, calm and credible, not flashy.

Hosted for free on **GitHub Pages** at https://varsakevski.com (served from the `main` branch, root folder). Every push to `main` goes live within a minute or two.

## Stack and rules
- **Plain static HTML/CSS/JS only.** No frameworks, no build step, no npm in the site itself, no Jekyll features (`.nojekyll` turns Jekyll off). GitHub Pages serves the files as they are. npm tools are used only in CI.
- Do not rename or delete `CNAME`. It must contain exactly `varsakevski.com`. Removing it breaks the custom domain.
- **No external resources** except Formspree (form posts only). Fonts are self-hosted. Don't add CDNs, trackers, analytics or third-party scripts without asking Ivo.
- **No inline scripts, styles, `style="..."` attributes or `on...=` handlers.** The Content-Security-Policy meta tag (in `index.html` and `404.html`) only allows files from this site plus Formspree. If you ever add an outside service, update the CSP in both files. (JSON-LD data blocks are fine.)
- Outside links get `rel="noopener noreferrer"`.
- Images: compress before committing (photos under ~300 KB, max ~1600 px wide), always set `width`/`height` and meaningful `alt`. Use `loading="lazy"` for images below the fold, never for the photo at the top.

## Files
- `index.html`: the page (content and markup only)
- `styles.css`: all styles; `main.js`: all behaviour (loaded with `defer`)
- `404.html`: not-found page (uses absolute `/` paths because Pages serves it at any URL)
- `fonts/`: Mona Sans woff2 files (Google Fonts' latin and latin-ext subsets) and `OFL.txt` (their license, keep it)
- `favicon.svg`, `robots.txt`, `sitemap.xml`, `CNAME`, `.nojekyll`
- `.github/workflows/checks.yml` + `.htmlvalidate.json`, `.pa11yci.json`, `.lycheeignore`: CI checks

## Design system: "the value chain"
The page's one bold element is an original diagram of the ITIL 4 service value chain (Plan, Engage, Design & transition, Obtain/build, Deliver & support, Improve), with the services listed under the activity they serve. Everything else stays quiet: plain text on paper. The diagram is our own drawing built from HTML lists and CSS, never a copy of PeopleCert's official graphic.

Colours are CSS variables in `:root`. Reuse them rather than hard-coding new colours.
- Background `--paper` #eceee9 (cool grey-green), form surface `--sheet` #fafbf8, hairlines `--rule` #c9cec6, form field borders `--field` #767d84
- Text `--ink` #1f2428 (13.4:1), secondary `--slate` #545c64 (5.8:1)
- `--flow` #24479c (7.3:1): chain line, links, button
- `--amber` #9c4a06 (5.3:1): only the Improve activity, the improvement loop line and the border of an invalid form field
- Every text pair must pass WCAG AA (4.5:1). Calculate it; don't guess.

Type: one family, **Mona Sans** (variable, widths 75–125%, self-hosted in `fonts/`). The width axis carries the personality:
- Expanded (`font-stretch: 125%`), semibold: "Hello" and section headings
- Normal width: body text at 17px, line-height 1.6, lines under ~70 characters
- Condensed (`font-stretch: 82%`): activity names in the chain
- Sentence case everywhere.

Layout: left-aligned, max width 1120px. The chain runs horizontally in six columns at 960px and wider, and turns into a vertical line under 960px. Work intro and Contact use two columns above 800px and one column below. Light mode only.

Motion: one moment only. When the chain scrolls into view, the flow line draws once (~1.2s) and the dots fill in. It's skipped for `prefers-reduced-motion` and when JS is off (the chain is then shown complete). No hover lifts or other decoration.

Avoid these templated defaults: cream + serif + clay-red palettes, grids of identical rounded cards, ALL-CAPS eyebrow labels, numbering things that aren't a sequence, big-stat heroes ("12+ years"), arrows in buttons.

## Page structure
1. Skip link, then sticky nav: name + anchor links (Home / Work / Writing / Contact; "Home" is hidden on phones because the name links home)
2. `#home`: small round photo (`photo.jpg`, falls back to "IV" initials) next to "Hello", intro, a second paragraph, credentials as a plain list
3. `#work`: intro paragraph, "Tools I work with" list, then "What I work on" as the value chain. Each item appears under one activity, with an optional `<small>` detail line; to move one, move its `<li>`.
4. `#writing`: list of pieces (title, one line, link to a file in the repo)
5. `#contact`: intro and reply-time line on the left, Formspree form `meakzkky` (name, email, message, `_gotcha` honeypot) on the right, submitted via fetch with an inline status message that shows Formspree's own error messages. The plain `action`/`POST` stays as the no-JavaScript fallback; don't add Formspree's `@formspree/ajax` script.
6. Footer: auto-updating year and the ITIL® trademark acknowledgement

When adding a section, also add it to the nav and give it an `id` plus a matching anchor link.

## Content and tone
- English, first person, plain and concrete.
- Spelling is American (matches Ivo's LinkedIn).
- Use ® on the first mention of ITIL on the page; keep the trademark line in the footer (PeopleCert's marks usage policy).
- Don't invent facts about Ivo (clients, numbers, certifications, testimonials). If content is needed, leave a clearly marked placeholder like `<!-- TODO: ... -->` and say so.
- Keep the ITIL/ITSM terminology accurate (e.g. "Incident Management", "Change Enablement" in ITIL 4).

## Open TODOs
- [ ] Add `photo.jpg` (same photo as LinkedIn, square), then remove the `photo` line from `.lycheeignore` and add `"image"` to the JSON-LD
- [ ] Add `card.jpg` (1280×800 social preview image, referenced in the `og:image` meta tag)
- [ ] Add `first-hour-playbook.pdf`, then uncomment the "Read the PDF" link in `#writing`
- [ ] Confirm the LinkedIn URL, then uncomment the link in `#contact` and add it as `"sameAs"` in the JSON-LD

## Workflow
1. Work on a branch and open a pull request. Merge to `main` **only when Ivo asks**: pushing to `main` publishes the live site.
2. Check it locally: `python3 -m http.server 8000`, then open http://localhost:8000. Check desktop and a ~390px-wide phone view.
3. Make sure there are no console errors or CSP violations (a missing `photo.jpg` is expected until it's added).
4. The "Site checks" GitHub Action must pass: HTML validation (html-validate), local links and #anchors (lychee), CNAME content, and accessibility at WCAG 2 AA (pa11y-ci with axe and HTML_CodeSniffer, desktop and 390px). Never skip or loosen a check to get green.
5. When adding a page, add it to `sitemap.xml`, the pa11y and lychee checks, and give it the same CSP meta tag.

## Checks before merging
- CI is green
- Page reads well at 390px width
- Every image has meaningful `alt` text
- `CNAME` is unchanged
