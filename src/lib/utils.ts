const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Внутрішнє посилання з урахуванням base (GitHub Pages). */
export function url(path = '/'): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${p}`;
}

/** Шлях до файлу з /public або повна зовнішня адреса. */
export function asset(src?: string): string {
  if (!src) return '';
  if (/^(https?:)?\/\//.test(src) || src.startsWith('data:')) return src;
  if (BASE && src.startsWith(BASE + '/')) return src;
  return url(src);
}

export const isExternal = (href?: string) => !!href && /^(https?:)?\/\//.test(href);

/** Дата у форматі ДД.ММ.РРРР */
export function fmtDate(d?: Date | string | null): string {
  if (!d) return '';
  if (typeof d === 'string') {
    if (/^\d{2}\.\d{2}\.\d{4}$/.test(d)) return d;
    d = new Date(d);
  }
  if (isNaN(d.getTime())) return '';
  const dd = String(d.getUTCDate()).padStart(2, '0');
  const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
  return `${dd}.${mm}.${d.getUTCFullYear()}`;
}

/** Ініціали для заповнювача фото. */
export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? '');
}

export const NAV = [
  { href: '/', label: 'Головна', title: 'Головна' },
  { href: '/sklad-komisii/', label: 'Склад комісії', title: 'Склад комісії' },
  { href: '/plan-roboty/', label: 'План роботи', title: 'План роботи' },
  { href: '/osvitnia-diialnist/', label: 'Освітня діяльність', title: 'Освітня діяльність' },
  { href: '/metodychna-diialnist/', label: 'Методична робота', title: 'Навчально-методична діяльність' },
  { href: '/doslidnytska-diialnist/', label: 'Дослідження', title: 'Пошуково-дослідницька діяльність' },
  { href: '/novyny/', label: 'Новини', title: 'Новини циклової комісії' },
  { href: '/dosiahnennia/', label: 'Досягнення', title: 'Наші досягнення' },
  { href: '/vypusknyky/', label: 'Випускники', title: 'Наші випускники' },
];
