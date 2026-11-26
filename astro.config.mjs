import { defineConfig } from 'astro/config';

const pages = new URL(process.env.PAGES_URL || 'https://symbyozis.github.io/medex-webapp/');
export default defineConfig({
  site: pages.origin,
  base: pages.pathname,
  output: 'static',
  trailingSlash: 'always'
});
