# CLAUDE.md: varsakevski.com

Instructions for Claude Code working in this repo.

## What this is
Personal / consulting website for Ivo Varsakevski, an ITSM consultant (ITIL 4 Managing Professional & ITIL 4 Leader, 12+ years' experience, Amsterdam). It replaces a former Carrd site. Visitors are potential clients and recruiters. The site should look professional, calm and credible, not flashy.

Hosted for free on **GitHub Pages** at https://varsakevski.com (served from the `main` branch, root folder). Every push to `main` goes live within a minute or two.

## Stack and rules
- **Plain static HTML/CSS/JS only.** No frameworks, no build step, no npm, no Jekyll features. GitHub Pages serves the files as they are.
- Everything currently lives in `index.html` (inline `<style>` and `<script>`). Keep it that way unless the site grows past a single page. Then move the CSS to `styles.css`, but still use no build step.
- Do not rename or delete `CNAME`. It must contain exactly `varsakevski.com`. Removing it breaks the custom domain.
- Images go in the repo root (or `images/` if there are many). Compress them before committing: photos under ~300 KB, max ~1600 px wide.
- The only external resources are Google Fonts (Mona Sans) and Formspree for the form. Don't add trackers, analytics or third-party scripts without asking.

## Design system: "the value chain"
The page's one bold element is an original diagram of the ITIL 4 service value chain (Plan, Engage, Design & transition, Obtain/build, Deliver & support, Improve), with the services listed under the activity they serve. Everything else stays quiet: plain text on paper. The diagram is our own drawing built from HTML lists and CSS, never a copy of PeopleCert's official graphic.

Colours are CSS variables in `:root`. Reuse them rather than hard-coding new colours.
- Background `--paper` #eceee9 (cool grey-green), form surface `--sheet` #fafbf8, hairlines `--rule` #c9cec6, form field borders `--field` #767d84
- Text `--ink` #1f2428 (13.4:1), secondary `--slate` #545c64 (5.8:1)
- `--flow` #24479c (7.3:1): chain line, links, button
- `--amber` #9c4a06 (5.3:1): only the Improve activity, the improvement loop line and the border of an invalid form field
- Every text pair must pass WCAG AA (4.5:1). Calculate it; don't guess.

Type: one family, **Mona Sans** (variable, widths 75–125%). The width axis carries the personality:
- Expanded (`font-stretch: 125%`), semibold: "Hello" and section headings
- Normal width: body text at 17px, line-height 1.6, lines under ~70 characters
- Condensed (`font-stretch: 82%`): activity names in the chain
- Sentence case everywhere.

Layout: left-aligned, max width 1120px. The chain runs horizontally in six columns at 960px and wider, and turns into a vertical line under 960px. Work intro and Contact use two columns above 800px and one column below. Light mode only.

Motion: one moment only. When the chain scrolls into view, the flow line draws once (~1.2s) and the dots fill in. It's skipped for `prefers-reduced-motion` and when JS is off (the chain is then shown complete). No hover lifts or other decoration.

Avoid these templated defaults: cream + serif + clay-red palettes, grids of identical rounded cards, ALL-CAPS eyebrow labels, numbering things that aren't a sequence, big-stat heroes ("12+ years"), arrows in buttons.

## Page structure
1. Skip link, then sticky nav: name + anchor links (Home / Work / Contact)
2. `#home`: small round photo (`photo.jpg`, falls back to "IV" initials) next to "Hello", intro, credentials as a plain list
3. `#work`: intro paragraph, "Platforms" list (ServiceNow, Jira Service Management, Freshservice), then "What I can help you with" as the value chain. Each service appears under one activity; to move one, move its `<li>`.
4. `#contact`: short intro on the left, Formspree form `meakzkky` (name, email, message, `_gotcha` honeypot) on the right, submitted via fetch with an inline status message that shows Formspree's own error messages. The plain `action`/`POST` stays as the no-JavaScript fallback; don't add Formspree's `@formspree/ajax` script.
5. Footer with auto-updating year (and a TODO for an ITIL® trademark note)

When adding a section, also add it to the nav and give it an `id` plus a matching anchor link.

## Content and tone
- English, first person, plain and concrete. British/International spelling is fine, but be consistent within the page.
- Don't invent facts about Ivo (clients, numbers, certifications, testimonials). If content is needed, leave a clearly marked placeholder like `<!-- TODO: ... -->` and say so.
- Keep the ITIL/ITSM terminology accurate (e.g. "Incident Management", "Change Enablement" in ITIL 4).

## Open TODOs
- [ ] Add `photo.jpg` (portrait, square crop works best)
- [ ] Add `card.jpg` (1280×800 social preview image, referenced in the `og:image` meta tag)
- [ ] Optional: LinkedIn link (commented-out placeholder at the bottom of the Contact section)
- [ ] Contact panel: add a reply-time promise (TODO comment in `#contact`)
- [ ] Footer: confirm PeopleCert's trademark wording, then make the note visible
- [ ] Optional: favicon (`favicon.svg` or `favicon.ico` + `<link rel="icon">`)

## Workflow
1. Make the change.
2. Check it locally: `python3 -m http.server 8000`, then open http://localhost:8000. Check both desktop and a ~390px-wide mobile view.
3. Make sure there are no console errors (a missing `photo.jpg` is expected until it's added).
4. Commit with a short, clear message and push to `main` **only when Ivo asks**. Pushing publishes to the live site.

## Checks before pushing
- HTML is valid (no unclosed tags); all nav anchors still work
- Page still reads well at 390px width
- Every image has meaningful `alt` text
- `CNAME` is unchanged
