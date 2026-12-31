import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://floridalanternproject.org',
  // Individual sponsor pages are thank-yous, not search results.
  integrations: [sitemap({ filter: (page) => !page.includes('/sponsors/') })],
  // /help/request, not /help/request/: matches the addresses already in search
  // results, and Cloudflare serves them without a redirect.
  build: { format: 'file' },
  trailingSlash: 'never',
});
