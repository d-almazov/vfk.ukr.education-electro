import { defineConfig } from 'astro/config';

// Сайт публікується на GitHub Pages: https://d-almazov.github.io/vfk.ukr.education-electro/
// Якщо з'явиться власний домен — змініть site і приберіть base.
export default defineConfig({
  site: 'https://d-almazov.github.io',
  base: '/vfk.ukr.education-electro',
  trailingSlash: 'always',
  // сторінку підвантажуємо заздалегідь, щойно курсор наводиться на посилання
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
