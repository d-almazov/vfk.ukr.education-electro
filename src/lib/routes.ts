/** Єдине місце, де описані розділи сайту та адреси записів. */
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
] as const;

export const routes = {
  search: '/poshuk/',
  teacher: (id: string) => `/sklad-komisii/#${id}`,
  teacherMaterials: (id: string) => `/metodychna-diialnist/#${id}`,
  plans: '/plan-roboty/',
  program: (id: string) => `/osvitnia-diialnist/#${id}`,
  news: '/novyny/',
  newsItem: (id: string) => `/novyny/${id}/`,
  achievements: '/dosiahnennia/',
  research: '/doslidnytska-diialnist/',
  alumnus: (id: string) => `/vypusknyky/#${id}`,
};
