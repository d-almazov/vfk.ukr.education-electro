/** Карта сайту для пошукових систем: усі розділи й новини. Додається в Google Search Console. */
import type { APIRoute } from 'astro';
import { getNews } from '../lib/content';
import { NAV, routes } from '../lib/routes';
import { url } from '../lib/paths';

export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(url(path), site).href;
  const entries = [
    ...NAV.map((n) => ({ loc: abs(n.href), lastmod: '' })),
    ...(await getNews()).map((n) => ({ loc: abs(routes.newsItem(n.id)), lastmod: n.data.date.toISOString().slice(0, 10) })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
