/** Пошуковий індекс: будується з тих самих даних, що й сторінки, тому завжди актуальний. */
import type { APIRoute } from 'astro';
import { home, plan, methodical } from '../lib/settings';
import { getAchievements, getAlumni, getNews, getPlans, getPrograms, getResearch, getTeachers } from '../lib/content';
import { NAV, routes } from '../lib/routes';
import { fmtDate } from '../lib/format';
import type { SearchEntry } from '../lib/search';

export const GET: APIRoute = async () => {
  const index: SearchEntry[] = [];
  const add = (t: string, s: string, u: string, ...parts: (string | undefined)[]) =>
    index.push({ t, s, u, x: parts.filter(Boolean).join(' · ') });

  for (const n of NAV) add(n.title, 'Розділ', n.href, n.title);

  add('Головна', 'Головна', '/', `«${home.epigraph.text}» — ${home.epigraph.author}`,
    `Методична проблема: ${home.method_problem}`, `Виховна проблема: ${home.vykhovna_problem}`,
    ...home.directions, home.directions_text);
  add('Навчально-методична діяльність', 'Розділ', '/metodychna-diialnist/', methodical.intro);
  add(plan.schedule.title, 'План роботи', routes.plans);

  for (const { id, data: t } of await getTeachers()) {
    add(t.name, 'Склад комісії', routes.teacher(id), t.position, t.category, ...t.education,
      `Дисципліни: ${t.disciplines.join('; ')}`);
    if (t.sites.length || t.materials.length)
      add(`${t.name} — методичні матеріали`, 'Навчально-методична діяльність', routes.teacherMaterials(id),
        ...t.sites.map((s) => s.title), ...t.materials.map((m) => `${m.title} ${m.year}`));
  }

  for (const { data: p } of await getPlans())
    add(`${p.year} навчальний рік`, 'План роботи', routes.plans,
      ...p.documents.map((d) => `${d.title} ${d.date}`));

  for (const { id, data: p } of await getPrograms())
    add(`ОПП «${p.program}»`, 'Освітня діяльність', routes.program(id),
      ...p.semesters.flatMap((s) => s.items.map((i) => `${s.course} курс: ${i.code} ${i.discipline} — ${i.teacher}`)));

  for (const n of await getNews())
    add(n.data.title, `Новини · ${fmtDate(n.data.date)}`, routes.newsItem(n.id), n.body,
      ...n.data.events.map((e) => `${e.day} ${fmtDate(e.date)} ${e.title} ${e.responsible}`));

  for (const a of await getAchievements())
    add(a.data.title, `Досягнення · ${a.data.date.label}`, routes.achievements, a.data.type, a.data.org, a.data.participants, a.body);

  for (const r of await getResearch())
    add(r.data.title, `Дослідження · ${r.data.year}`, routes.research,
      r.data.type, r.data.students, r.data.supervisor, r.data.result, r.body);

  for (const { id, data: a } of await getAlumni())
    add(a.name, 'Наші випускники', routes.alumnus(id), a.work,
      ...a.education.map((e) => `${e.year} ${e.institution} ${e.specialty} ${e.qualification}`));

  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
