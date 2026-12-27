import { defineConfig } from 'astro/config';

// After your first deploy, replace this with your real address
// (for example https://llumine-portfolio.deuwel.workers.dev). It is used for
// link previews (Open Graph images) and the canonical URL.
export default defineConfig({
  site: 'https://llumine-portfolio.deuwel.workers.dev',
  build: { format: 'directory' },
});
