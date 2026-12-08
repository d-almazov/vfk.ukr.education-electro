/** Типізований доступ до вмісту: сортування задається тут один раз для всіх сторінок. */
import { getCollection, type CollectionEntry } from 'astro:content';

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;
const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) => +b.data.date - +a.data.date;

export const getTeachers = async () => (await getCollection('teachers')).sort(byOrder);
export const getAlumni = async () => (await getCollection('alumni')).sort(byOrder);
export const getPrograms = async () => (await getCollection('curriculum')).sort(byOrder);
export const getNews = async () => (await getCollection('news')).sort(byDateDesc);
export const getAchievements = async () =>
  (await getCollection('achievements')).sort((a, b) => b.data.date.sort - a.data.date.sort);
export const getResearch = async () =>
  (await getCollection('research')).sort((a, b) => b.data.year.localeCompare(a.data.year));
export const getPlans = async () =>
  (await getCollection('plans')).sort((a, b) => b.data.start_year - a.data.start_year);

export type Teacher = CollectionEntry<'teachers'>;
export type News = CollectionEntry<'news'>;
export type Achievement = CollectionEntry<'achievements'>;
