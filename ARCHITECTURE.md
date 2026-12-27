# Architecture

Static Astro site. Markdown holds words, code holds behaviour, data
files hold datasets. No backend, no accounts, no state — shareable
result state travels in the query string.

## URLs

| URL | What |
| --- | --- |
| `/` | Landing page (hero, garden, why mustard) |
| `/seeds/` | Quiet list of everything growing |
| `/seeds/<slug>/` | One seed (offering), only when `status: live` |
| `/why-mustard/` | The parable and posture |
| `/about/` | Welcome and blessing |

## Content

- `src/content/seeds/*.md` — one file per seed. Frontmatter schema is
  validated in `src/content.config.ts`. The featured seed drives the
  landing "start here" slot; lists sort by `order`; drafts are
  excluded everywhere; growing seeds are listed as coming but publish
  no page, so placeholders never look like fake products.
- `src/content/pages/*.md` — editorial copy: `home`, `why-mustard`,
  `about`.
- `src/data/<slug>/` — datasets a seed needs (JSON/YAML).
- `src/components/seeds/` — interactive component per seed.
- `public/og/<slug>.png` — share cards.

The landing page is generated from the seed files, one calm line per
seed, so it stays clean as offerings are added.
