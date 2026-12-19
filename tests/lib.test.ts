/** Модульні тести чистих функцій: `npm test`. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fmtDate, initials, summary } from '../src/lib/format.ts';
import { highlight, queryWords, search, snippet, type SearchEntry } from '../src/lib/search.ts';

test('fmtDate: ДД.ММ.РРРР', () => {
  assert.equal(fmtDate(new Date('2025-12-08')), '08.12.2025');
  assert.equal(fmtDate('2026-09-02'), '02.09.2026');
  assert.equal(fmtDate('09.12.2026'), '09.12.2026');
  assert.equal(fmtDate(''), '');
  assert.equal(fmtDate('не дата'), '');
});

test('initials', () => {
  assert.equal(initials('Крупій Оксана Володимирівна'), 'КО');
  assert.equal(initials(' Шишко '), 'Ш');
});

const index: SearchEntry[] = [
  { t: 'Шишко Андрій Петрович', s: 'Склад комісії', u: '/a', x: 'Електричні та технічні вимірювання' },
  { t: '2026–2027 навчальний рік', s: 'План роботи', u: '/b', x: 'Протокол №3 07.10.2026 · Протокол №4' },
  { t: 'Новина про Шишко', s: 'Новини', u: '/c', x: 'відкритий урок' },
];

test('search: усі слова, заголовок важливіший', () => {
  assert.deepEqual(search(index, 'шишко').map((e) => e.u), ['/a', '/c']);
  assert.deepEqual(search(index, 'протокол 3').map((e) => e.u), ['/b']);
  assert.deepEqual(search(index, 'шишко вимірювання').map((e) => e.u), ['/a']);
  assert.deepEqual(search(index, 'а'), []);
});

test('queryWords: апострофи й регістр', () => {
  assert.deepEqual(queryWords("П’ятниця  3"), ["п'ятниця", '3']);
});

test('highlight екранує HTML', () => {
  assert.equal(highlight('<b>Шишко</b>', ['шишко']), '&lt;b&gt;<mark>Шишко</mark>&lt;/b&gt;');
});

test('snippet: уривок довкола збігу', () => {
  const s = snippet('x'.repeat(300) + ' електропривод ' + 'y'.repeat(300), ['електропривод']);
  assert.ok(s.startsWith('…') && s.includes('електропривод') && s.endsWith('…'));
});

test('summary: опис для пошуковиків без markdown-розмітки', () => {
  assert.equal(summary('Компанія [**Binariks**](https://binariks.com/) подарувала\n\n- три ноутбуки'), 'Компанія Binariks подарувала три ноутбуки');
  assert.equal(summary('## Заголовок\nТекст'), 'Заголовок Текст');
  const long = summary('слово '.repeat(100), 40);
  assert.ok(long.length <= 40 && long.endsWith('…'));
  assert.equal(summary(undefined), '');
});
