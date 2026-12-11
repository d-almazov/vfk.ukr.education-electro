/**
 * Схеми колекцій вмісту (src/content/*). Поля відповідають формам адмінки (public/admin/config.yml):
 * змінюючи одне, змініть і друге.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { fmtDate } from './lib/format';

// Адмінка може записати порожній рядок, null або взагалі пропустити поле — зводимо все до простих значень.
const text = z.string().nullish().transform((v) => (v ?? '').trim());
const textOrNumber = z.union([z.string(), z.number()]).nullish().transform((v) => (v == null ? '' : String(v).trim()));
const list = <T extends z.ZodType>(item: T) => z.array(item).nullish().transform((v) => v ?? []);
const optionalDate = z.preprocess((v) => (v === '' ? null : v), z.coerce.date().nullish());
const link = z.object({ title: z.string(), url: text });

/** Дата повністю (2026-06-29), лише рік (2026) або порожньо → { sort, label } для сортування й показу. */
const flexibleDate = z.union([z.date(), z.string(), z.number()]).nullish().transform((v) => {
  if (v == null || v === '') return { sort: 0, label: '' };
  if (typeof v === 'number' || /^\d{4}$/.test(String(v).trim())) {
    const year = Number(v);
    return { sort: Date.UTC(year, 11, 31), label: String(year) };
  }
  const d = v instanceof Date ? v : new Date(v);
  return Number.isNaN(d.getTime()) ? { sort: 0, label: String(v) } : { sort: d.getTime(), label: fmtDate(d) };
});

const json = (dir: string) => glob({ pattern: '**/*.json', base: `./src/content/${dir}` });
const markdown = (dir: string) => glob({ pattern: '**/*.md', base: `./src/content/${dir}` });

const teachers = defineCollection({
  loader: json('teachers'),
  schema: z.object({
    name: z.string(),
    order: z.number().default(100),
    position: text,
    photo: text,
    category: text,
    education: list(z.string()),
    disciplines: list(z.string()),
    sites: list(link),
    materials: list(link.extend({ year: textOrNumber })),
  }),
});

const plans = defineCollection({
  loader: json('plans'),
  schema: z.object({
    year: z.string(),
    start_year: z.number(),
    // date — рядок ДД.ММ.РРРР; url порожній, поки документа немає («очікується»)
    documents: list(z.object({ title: z.string(), date: text, url: text })),
  }),
});

const curriculum = defineCollection({
  loader: json('curriculum'),
  schema: z.object({
    program: z.string(),
    order: z.number().default(100),
    note: text,
    // курс і семестр (наскрізна нумерація: 1 курс — 1–2 семестри, 2 курс — 3–4 …)
    semesters: list(z.object({
      course: z.number(),
      semester: z.number(),
      items: list(z.object({ code: text, discipline: z.string(), teacher: text })),
    })),
  }),
});

const news = defineCollection({
  loader: markdown('news'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: text,
    excerpt: text, // короткий анонс для картки в списку
    gallery: list(z.string()), // додаткові фото під текстом
    // компанія чи організація, з якою пов'язана новина: логотип і назва з посиланням
    partner: z.object({ name: z.string(), url: text, logo: text }).nullish(),
    events: list(z.object({ date: optionalDate, day: text, title: z.string(), responsible: text })),
  }),
});

const achievements = defineCollection({
  loader: markdown('achievements'),
  schema: z.object({
    title: z.string(),
    date: flexibleDate,
    type: text,
    participants: text,
    org: text, // організатор / платформа
    hours: textOrNumber,
    image: text, // скан або фото документа
    images: list(z.string()), // ще скани, напр. сертифікати інших учасників того самого заходу
    file: text, // PDF документа
    link: text, // сторінка перевірки сертифіката або матеріали
  }),
});

const research = defineCollection({
  loader: markdown('research'),
  schema: z.object({
    title: z.string(),
    year: textOrNumber,
    type: text,
    students: text,
    supervisor: text,
    result: text,
    url: text,
    images: list(z.string()), // скани/фото: відкриваються каруселлю
  }),
});

const alumni = defineCollection({
  loader: json('alumni'),
  schema: z.object({
    name: z.string(),
    order: z.number().default(100),
    photo: text,
    education: list(z.object({ year: textOrNumber, institution: text, specialty: text, qualification: text })),
    work: text,
  }),
});

export const collections = { teachers, plans, curriculum, news, achievements, research, alumni };
