/**
 * Схеми колекцій вмісту (src/content/*). Поля відповідають формам адмінки (public/admin/config.yml):
 * змінюючи одне, змініть і друге.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Адмінка може записати порожній рядок, null або взагалі пропустити поле — зводимо все до простих значень.
const text = z.string().nullish().transform((v) => (v ?? '').trim());
const textOrNumber = z.union([z.string(), z.number()]).nullish().transform((v) => (v == null ? '' : String(v).trim()));
const list = <T extends z.ZodType>(item: T) => z.array(item).nullish().transform((v) => v ?? []);
const optionalDate = z.preprocess((v) => (v === '' ? null : v), z.coerce.date().nullish());
const link = z.object({ title: z.string(), url: text });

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
    events: list(z.object({ date: optionalDate, day: text, title: z.string(), responsible: text })),
  }),
});

const achievements = defineCollection({
  loader: markdown('achievements'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: text,
    participants: text,
    image: text,
    file: text,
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
