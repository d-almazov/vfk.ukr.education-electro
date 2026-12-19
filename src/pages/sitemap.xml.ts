/** Карта сайту для пошукових систем: усі розділи й новини. Додається в Google Search Console. */
import type { APIRoute } from 'astro';
import { getNews } from '../lib/content';
import { NAV, routes } from '../lib/routes';
import { url } from '../lib/paths';

export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(url(path), site).href;
  const news = await getNews(); // від найновішої
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const latest = news[0] ? day(news[0].data.date) : '';
  // головна й стрічка новин оновлюються разом із найсвіжішою новиною
  const sectionDate = (href: string) => (href === '/' || href === routes.news ? latest : '');
  const entries = [
    ...NAV.map((n) => ({ loc: abs(n.href), lastmod: sectionDate(n.href) })),
    ...news.map((n) => ({ loc: abs(routes.newsItem(n.id)), lastmod: day(n.data.date) })),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
