# varsakevski.com

Personal site, plain HTML, hosted for free on GitHub Pages.

## Files
- `index.html`: the page; `styles.css`: styles; `main.js`: behaviour
- `404.html`: shown for missing pages
- `fonts/`: self-hosted Mona Sans and its license
- `favicon.svg`, `robots.txt`, `sitemap.xml`
- `CNAME`: tells GitHub Pages to serve the site on varsakevski.com
- `photo.jpg`: your portrait (add it yourself; until then the page shows "IV")
- `card.jpg`: optional 1280×800 preview image used when the link is shared
- `.github/workflows/checks.yml`: automatic checks on every push (HTML, links, accessibility)

## Go-live checklist
1. **Grab your images from Carrd.** Download your header photo and save it as `photo.jpg`; optionally save the preview image as `card.jpg`.
2. **Contact form.** Done: the form posts to Formspree form `meakzkky`. Send one test message after go-live and confirm it in Formspree.
3. **Repo visibility.** GitHub Pages works on a **private** repo only with a paid plan (GitHub Pro or higher). On GitHub Free, make the repo public first.
4. **Turn on Pages.** Repo → Settings → Pages → Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Under Custom domain enter `varsakevski.com` and save.
5. **(Recommended) Verify the domain** in your GitHub account settings → Pages → Add a domain. This prevents takeovers.
6. **Change DNS at your registrar** (only after step 4):
   - Remove the old Carrd A/CNAME records.
   - `A` records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - Optional `AAAA` for `@`: 2606:50c0:8000::153, 2606:50c0:8001::153, 2606:50c0:8002::153, 2606:50c0:8003::153
   - `CNAME` for `www` → `<your-github-username>.github.io`
7. Wait for DNS (up to 24 h), then tick **Enforce HTTPS** in Settings → Pages.
8. Check the site works on https://varsakevski.com, then cancel Carrd Pro.

## Editing with Claude Code
Clone the repo, run `claude` in the folder and ask for changes on a branch. Merge to `main` once the checks pass; GitHub redeploys within a minute or two.
