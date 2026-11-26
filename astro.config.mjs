import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

const pages = new URL(process.env.PAGES_URL || 'https://symbyozis.github.io/medex-webapp/');
export default defineConfig({
  site: pages.origin,
  integrations: [react()],
  vite: { ssr: { noExternal: ["react-slick"] } },
  base: pages.pathname,
  output: 'static',
  trailingSlash: 'always'
});
