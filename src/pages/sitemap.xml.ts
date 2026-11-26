import type { APIRoute } from 'astro';
import {path,routes} from '../data/site';
export const GET: APIRoute = ({ site }) => new Response(
  '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
  routes.map(([slug]) => '<url><loc>' + new URL(path(slug),site).href + '</loc></url>').join('') + '</urlset>',
  { headers: { 'Content-Type': 'application/xml' } }
);
