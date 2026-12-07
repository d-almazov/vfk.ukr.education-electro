/**
 * Пошук по індексу сайту (чисті функції, без DOM — їх легко тестувати).
 * Індекс будується в src/pages/search-index.json.ts.
 */
export interface SearchEntry {
  /** заголовок */ t: string;
  /** розділ */ s: string;
  /** адреса без base */ u: string;
  /** текст для пошуку */ x: string;
}

export const normalize = (s: string): string => s.toLowerCase().replace(/[’ʼ`]/g, "'");

/** Слова запиту; одиночні літери відкидаємо (крім цифр: «протокол 3»). */
export const queryWords = (query: string): string[] =>
  normalize(query).split(/\s+/).filter((w) => w.length > 1 || /\d/.test(w));

/** Записи, що містять усі слова запиту; збіги в заголовку важать більше. */
export function search(index: SearchEntry[], query: string): SearchEntry[] {
  const words = queryWords(query);
  if (!words.length) return [];
  return index
    .map((e) => {
      const title = normalize(e.t);
      const text = normalize(e.x);
      if (!words.every((w) => title.includes(w) || text.includes(w))) return null;
      const score = words.reduce(
        (sum, w) => sum + (title.startsWith(w) ? 15 : title.includes(w) ? 10 : 0) + (text.includes(w) ? 1 : 0), 0);
      return { e, score };
    })
    .filter((h): h is { e: SearchEntry; score: number } => h !== null)
    .sort((a, b) => b.score - a.score)
    .map((h) => h.e);
}

/** Уривок тексту довкола першого збігу. */
export function snippet(text: string, words: string[], radius = 80, length = 220): string {
  const n = normalize(text);
  const first = Math.min(...words.map((w) => n.indexOf(w)).filter((i) => i >= 0));
  const start = Number.isFinite(first) ? Math.max(0, first - radius) : 0;
  return (start > 0 ? '…' : '') + text.slice(start, start + length) + (start + length < text.length ? '…' : '');
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Безпечний HTML із підсвіченими словами (<mark>). */
export function highlight(text: string, words: string[]): string {
  const html = escapeHtml(text);
  if (!words.length) return html;
  const re = new RegExp(`(${words.map((w) => escapeRegExp(escapeHtml(w))).join('|')})`, 'gi');
  return html.replace(re, '<mark>$1</mark>');
}
