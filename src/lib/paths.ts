/**
 * Побудова адрес з урахуванням `base` (сайт живе в підпапці на GitHub Pages).
 * Усі внутрішні посилання й шляхи до файлів проходять через ці функції.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Внутрішня сторінка: '/novyny/' → '/vfk.ukr.education-electro/novyny/'. */
export function url(path = '/'): string {
  return BASE + (path.startsWith('/') ? path : `/${path}`);
}

export const isExternal = (href: string): boolean => /^(https?:)?\/\//.test(href);

/** Файл із /public або зовнішня адреса — як є; шлях, що вже містить base, не дублюємо. */
export function asset(src: string): string {
  if (!src || isExternal(src) || src.startsWith('data:')) return src;
  if (BASE && src.startsWith(`${BASE}/`)) return src;
  return url(src);
}

/** Документи, які відкриваються в новій вкладці (зовнішні посилання та файли). */
export const opensInNewTab = (href: string): boolean =>
  isExternal(href) || /\.(pdf|docx?|xlsx?|pptx?|zip)$/i.test(href);
