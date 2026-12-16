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
- The only external resources are Google Fonts (Inter + Fraunces) and Formspree for the form. Don't add trackers, analytics or third-party scripts without asking.

## Design system
Colours are defined as CSS variables in `:root`. Reuse them rather than hard-coding new colours.
- Background `--bg` #f6f4ef (warm off-white), cards `--card` #fff, borders `--line` #e4e0d6
- Text `--ink` #1d2327, secondary `--muted` #5b646b
- Accent `--accent` #1f5f5b (deep teal), soft accent `--accent-soft` #e3efed
- Headings: Fraunces (serif). Body: Inter (sans).
- Content column max-width 760px; layout is mobile-first and collapses to a single column under 640px.
- Light mode only.

## Page structure
1. Sticky nav: name + anchor links (Home / Work / Contact)
2. `#home`: round photo (`photo.jpg`, falls back to "IV" initials if missing), "Hello", intro, badges
3. `#work`: intro paragraph, tool chips (ServiceNow, Jira Service Management, Freshservice), "What I can help you with" grid of 10 services
4. `#contact`: Formspree form (name, email, message, `_gotcha` honeypot), submitted via fetch with an inline status message
5. Footer with auto-updating year

When adding a section, also add it to the nav and give it an `id` plus a matching anchor link.

## Content and tone
- English, first person, plain and concrete. British/International spelling is fine, but be consistent within the page.
- Don't invent facts about Ivo (clients, numbers, certifications, testimonials). If content is needed, leave a clearly marked placeholder like `<!-- TODO: ... -->` and say so.
- Keep the ITIL/ITSM terminology accurate (e.g. "Incident Management", "Change Enablement" in ITIL 4).

## Open TODOs
- [ ] Add `photo.jpg` (portrait, square crop works best)
- [ ] Add `card.jpg` (1280×800 social preview image, referenced in the `og:image` meta tag)
- [ ] Replace `YOUR_FORM_ID` in the form `action` with the real Formspree form ID
- [ ] Optional: LinkedIn link (commented-out placeholder at the bottom of the Contact section)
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
