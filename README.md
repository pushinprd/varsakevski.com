# varsakevski.com

Personal site, plain HTML, hosted for free on GitHub Pages.

## Files
- `index.html`: the whole site (text, styles, contact form)
- `CNAME`: tells GitHub Pages to serve the site on varsakevski.com
- `photo.jpg`: your portrait (add it yourself; until then the page shows "IV")
- `card.jpg`: optional 1280×800 preview image used when the link is shared

## Go-live checklist
1. **Grab your images from Carrd.** Download your header photo and save it as `photo.jpg`; optionally save the preview image as `card.jpg`.
2. **Contact form.** Sign up at formspree.io (free: 50 submissions/month), create a form, and replace `YOUR_FORM_ID` in `index.html`.
3. **Create the repo.** On GitHub make a public repo (e.g. `varsakevski.com`) and upload these files.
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
Clone the repo, run `claude` in the folder, ask for changes, then `git push`. GitHub redeploys within a minute or two.
