# BranchToBrowser

BranchToBrowser (https://branchtobrowser.com) is a $19 flat service that ships a public GitHub repo to a live website: paste a Vite, React, or static Next.js repo and get back a verified live link, a clean README, and a patch summary. Repos that need a database, auth, or secrets are rejected **before** checkout; if an eligible repo can't ship after 3 repair attempts, the refund is automatic.

This repository contains the BranchToBrowser website — a plain static site (HTML/CSS/JS, no build step), deployed to Vercel from the `main` branch. **No live checkout is embedded** — a payment link is sent manually only after eligibility passes.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home: hero, how it works, deliverables, scope, pricing, fit checker, FAQ. Includes title/meta description, Open Graph, canonical, robots meta, and JSON-LD (Product + FAQPage). |
| `styles.css` | Shared styles for all pages. Responsive, no external CSS dependencies (fonts only). |
| `script.js` | Fit checker only. Validates public GitHub URLs, rejects DB/auth/secret signals before any payment step, and generates a copyable/downloadable request brief. Runs entirely in the browser — no upload, no clone. |
| `terms.html` | Terms of Service. |
| `privacy.html` | Privacy Policy — includes 7-day deletion of clones/raw logs, audit-metadata retention. |
| `refund.html` | Refund Policy — automatic full $19 refund after 3 failed attempts. |
| `hosting.html` | Hosting & Ownership — customer owns their code and their deployment; guided deploy to the customer's own hosting account, live link verified together. No expiry. |
| `sitemap.xml` | All 5 pages, under `https://branchtobrowser.com/`. |
| `robots.txt` | Allows all crawlers, points to the sitemap. |
| `llms.txt` | Chatbot/LLM discovery file describing the service, scope, pricing, and exclusions accurately. |

Support route used throughout: `support@branchtobrowser.com` — labelled support, broken delivery only.

## Deploy to Vercel (static)

### Option A — Vercel CLI

```bash
cd ~/workspace/launch-site
npx vercel link        # create/link a project, e.g. branchtobrowser
npx vercel deploy --prod
```

Settings when prompted / in the dashboard:

- **Framework Preset:** Other (or "No framework")
- **Build Command:** _(leave empty — there is no build step)_
- **Output Directory:** `.` (the project root — `index.html` lives there)
- **Install Command:** _(leave empty)_

### Option B — Vercel Dashboard (Git import or drag-and-drop)

1. New Project → import this folder/repo, or use "Deploy" with a drag-and-drop of this folder.
2. Set Framework Preset to **Other**, Build Command empty, Output Directory `.`.
3. Deploy. Then, if/when the custom domain is ready, add `branchtobrowser.com` in Project → Settings → Domains and follow Vercel's DNS instructions.

> Note: deploying first on the project's `*.vercel.app` URL is fine. The canonical, Open Graph, sitemap, robots, and llms URLs already point at `https://branchtobrowser.com/` — update them in one pass if a different production domain is used.

### Option C — Any static host / local check

```bash
cd ~/workspace/launch-site
python3 -m http.server 8899
# open http://127.0.0.1:8899/
```

## Before going live — checklist

- [ ] Confirm the production domain matches the canonical/OG/sitemap/robots/llms URLs (currently `branchtobrowser.com`).
- [ ] Confirm `support@branchtobrowser.com` actually receives mail and is monitored.
- [ ] Do **not** add a live checkout/Stripe link to this site until eligibility-before-payment is wired: payment links are sent manually, only after review passes.
- [ ] Have the Terms / Privacy / Refund / Hosting pages reviewed (they are plain-language drafts, not legal advice).
- [ ] Re-check the fit checker both ways: a clean Vite/React repo (qualifying brief) and a database/auth description (rejected before checkout).

## Brand note

No legacy brand names are used anywhere in this folder. If the name changes again, do a repo-wide find/replace for `BranchToBrowser` / `branchtobrowser` / `branchtobrowser.com`, including `sitemap.xml`, `robots.txt`, and `llms.txt`.

## Deployment

This repository is connected to the Vercel project **branchtobrowser** (connected Nov 27, 2026).
Every push to `main` triggers a production deployment to https://branchtobrowser.com automatically.
