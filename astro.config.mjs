import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import { existsSync } from 'node:fs';
import contact from './api/contact.mjs';
import news from './api/news.mjs';

const pages = new URL(process.env.PAGES_URL || 'https://symbyozis.github.io/medex-webapp/');
function mountClinicApi(server) {
  if (existsSync('.env.local')) process.loadEnvFile('.env.local');
  const routes = new Map([['contact', contact], ['news', news]]);
  server.middlewares.use((req, res, next) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    const prefix = pages.pathname.replace(/\/$/, '') + '/api/';
    const route = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname.replace(/^\/api\//, '');
    const handler = routes.get(route.replace(/\/$/, ''));
    if (handler) return handler(req, res).catch(next);
    next();
  });
}

export default defineConfig({
  site: pages.origin,
  integrations: [react(), {
    name: 'clinic-api',
    hooks: { 'astro:server:setup': ({ server }) => mountClinicApi(server) },
  }],
  vite: {
    plugins: [{ name: 'clinic-api', configurePreviewServer: mountClinicApi }],
    cacheDir: process.argv.includes('build') ? 'node_modules/.vite-build' : 'node_modules/.vite-dev',
    ssr: { external: ['react-slick'] },
  },
  base: pages.pathname,
  output: 'static',
  trailingSlash: 'always'
});
