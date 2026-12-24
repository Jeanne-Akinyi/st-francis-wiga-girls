import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.wigagirls.sc.ke',
  // One URL per page: /about (no trailing slash). Matches vercel.json trailingSlash:false.
  trailingSlash: 'never',
  vite: { plugins: [tailwindcss()] },
  // The News page was removed at the Principal's request: send old links to the homepage.
  redirects: { '/news': '/', '/news/kcse-2025-improvement': '/' },
  integrations: [react(), sitemap()],
  // Fonts are downloaded at build time and self-hosted (no third-party requests for visitors).
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Plus Jakarta Sans',
      cssVariable: '--font-jakarta',
      weights: ['400 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-fraunces',
      weights: ['500 800'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Georgia', 'serif'],
    },
  ],
});
