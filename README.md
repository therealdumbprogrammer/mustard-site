# mustard.

Small seeds, planted in His Word, grown for His glory.

A quiet place to explore Scripture, one small seed at a time. Static
Astro site, no backend, deployed on Cloudflare Pages. See
[DEPLOYMENT.md](./DEPLOYMENT.md) to connect Cloudflare, and
[ARCHITECTURE.md](./ARCHITECTURE.md) for how content is organised.

## Run locally

```bash
npm install
npm run dev      # local preview
npm run build    # static output in dist/
```

## Add a seed

1. Add one Markdown file: `src/content/seeds/<slug>.md` with frontmatter
   (`title`, `verb`, `oneLiner`, `status`, `featured`, `order`,
   `scripture`, `shareTitle`, `shareDescription`) and visitor copy as
   the body. The slug becomes the URL: `/seeds/<slug>/`.
2. `status: draft` — never built or listed.
   `status: growing` — listed as "coming", no page is published.
   `status: live` — listed and gets its own page at `/seeds/<slug>/`.
3. Put the interactive component in `src/components/seeds/` and any
   dataset in `src/data/<slug>/`. Share-card image:
   `public/og/<slug>.png` (1200×630).
4. The landing featured slot picks the seed with `featured: true`;
   lists sort by `order`. Nothing else to wire up.

Slugs are permanent once shared. If one must change, add a redirect.
