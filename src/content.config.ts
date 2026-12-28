import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per seed (offering). The file drives the landing
// featured slot, the /seeds/ list, and — once status is "live" —
// the seed's own page at /seeds/<slug>/.
const seeds = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/seeds' }),
  schema: z.object({
    title: z.string(),
    verb: z.string(),
    oneLiner: z.string(),
    // draft: never built or listed. growing: listed as coming, no page.
    // live: listed and gets /seeds/<slug>/.
    status: z.enum(['draft', 'growing', 'live']),
    featured: z.boolean().default(false),
    order: z.number(),
    scripture: z.array(z.string()).default([]),
    shareTitle: z.string(),
    shareDescription: z.string(),
  }),
});

// Editorial pages: home copy, why-mustard, about.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tagline: z.string().optional(),
    subline: z.string().optional(),
  }),
});

// Simulators: one Markdown file per chunk/collection. The file drives
// /simulators/<slug>/; view markup and beats live in src/data/simulators/.
const simulators = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/simulators' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    type: z.enum(['chunk', 'collection']),
    category: z.enum(['feasts', 'temple', 'ordinary', 'collections']),
    catLabel: z.string(),
    oneLiner: z.string(),
    meta: z.string(),
    order: z.number(),
    status: z.enum(['draft', 'live']),
    shareTitle: z.string(),
    shareDescription: z.string(),
  }),
});

export const collections = { seeds, pages, simulators };
