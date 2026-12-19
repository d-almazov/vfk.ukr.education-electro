/**
 * robots.txt: дозволяє індексувати весь сайт, крім адмінки й пошуку, і вказує карту сайту.
 * Увага: пошуковики читають robots.txt лише з кореня домену. Поки сайт живе в підпапці
 * (d-almazov.github.io/vfk.ukr.education-electro/), цей файл не діє — запрацює на власному (під)домені.
 */
import type { APIRoute } from 'astro';
import { url } from '../lib/paths';
import { routes } from '../lib/routes';

export const GET: APIRoute = ({ site }) => {
  const body = [
    'User-agent: *',
    `Disallow: ${url('/admin/')}`,
    `Disallow: ${url(routes.search)}`,
    '',
    `Sitemap: ${new URL(url('/sitemap.xml'), site).href}`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
