import { defineConfig } from 'astro/config';

// Static output for Cloudflare Pages. No backend, no adapter needed.
export default defineConfig({
  output: 'static',
  trailingSlash: 'always',
});
