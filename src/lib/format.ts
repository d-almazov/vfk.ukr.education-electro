/** Дата у форматі ДД.ММ.РРРР. Рядок, уже записаний у цьому форматі, повертається як є. */
export function fmtDate(d: Date | string | null | undefined): string {
  if (!d) return '';
  if (typeof d === 'string') {
    if (/^\d{2}\.\d{2}\.\d{4}$/.test(d)) return d;
    d = new Date(d);
  }
  if (Number.isNaN(d.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getUTCDate())}.${pad(d.getUTCMonth() + 1)}.${d.getUTCFullYear()}`;
}

/** «Крупій Оксана» → «КО» (заповнювач замість фото). */
export function initials(name: string): string {
  return name.trim().split(/\s+/).slice(0, 2).map((w) => w[0] ?? '').join('');
}

/**
 * Короткий опис для пошукових систем із markdown-тексту: без розмітки, до max символів, по межі слова.
 * «**Binariks** подарувала [ноутбуки](https://…)» → «Binariks подарувала ноутбуки».
 */
export function summary(md: string | undefined, max = 160): string {
  const plain = (md ?? '')
    .replace(/<[^>]+>/g, ' ')                 // HTML-теги
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')     // зображення
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')   // посилання → текст
    .replace(/^#+\s*/gm, '')                 // заголовки
    .replace(/[*_`>]/g, '')                   // виділення, цитати
    .replace(/^\s*[-+]\s+/gm, '')             // маркери списків
    .replace(/\s+/g, ' ')
    .trim();
  if (plain.length <= max) return plain;
  const cut = plain.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 0 ? cut.lastIndexOf(' ') : cut.length).replace(/[,;:—–-]$/, '')}…`;
}
