# Deployment — Cloudflare Pages

The repo is the pipeline: Cloudflare Pages watches GitHub and deploys
on every push to `main`. Branch pushes get preview links.

## One-time setup (Viv)

1. Cloudflare dashboard → **Workers & Pages** → **Create** →
   **Pages** → **Connect to Git**.
2. Authorise GitHub and select the **`mustard-site`** repository.
3. Build settings:
   - Framework preset: **Astro** (or None — settings below are what matter)
   - Production branch: **main**
   - Build command: **`npm run build`**
   - Build output directory: **`dist`**
   - Root directory: **/** (leave blank/default)
   - Node version: **22** (also pinned in `.nvmrc`)
4. **Save and Deploy.** The site goes live on a `*.pages.dev` address.
5. Custom domain later: Pages project → **Custom domains** → add the
   domain; Cloudflare handles DNS/SSL if the domain is on Cloudflare.

## Ongoing flow

Prototype and approve changes first, commit to a branch, check the
Cloudflare preview link, merge to `main`, and Pages deploys to
production automatically. No GitHub Actions or extra CI needed.
