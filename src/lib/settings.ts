/**
 * Тексти сторінок (src/content/settings/*.json), які редагуються в адмінці.
 * Перевіряються схемою під час збирання: помилка в даних зупинить збірку з зрозумілим повідомленням,
 * а не зламає сторінку мовчки.
 */
import { z } from 'astro/zod';
import homeJson from '../content/settings/home.json';
import siteJson from '../content/settings/site.json';
import planJson from '../content/settings/plan.json';
import methodicalJson from '../content/settings/methodical.json';
import educationJson from '../content/settings/education.json';

const text = z.string().nullish().transform((v) => (v ?? '').trim());

export const site = z.object({
  title: z.string(),
  short_title: z.string(),
  college: z.string(),
  email: text,
  description: z.string(),
  google_verification: text, // код з Google Search Console (мітка HTML)
}).parse(siteJson);

export const home = z.object({
  epigraph: z.object({ text: z.string(), author: z.string() }),
  team_photo: text,
  team_photo_alt: text,
  method_problem: z.string(),
  vykhovna_problem: z.string(),
  directions: z.array(z.string()),
  directions_text: text,
}).parse(homeJson);

export const plan = z.object({
  intro: z.string(),
  schedule: z.object({ title: z.string(), url: text }),
}).parse(planJson);

export const methodical = z.object({ intro: z.string() }).parse(methodicalJson);

export const education = z.object({ year: z.string(), intro: text }).parse(educationJson);
