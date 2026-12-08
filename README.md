# Сайт циклової комісії електричних дисциплін

ВСП «Вільногірський фаховий коледж УДУНТ».

- Сайт: https://d-almazov.github.io/vfk.ukr.education-electro/
- Адмінка для викладачів: https://d-almazov.github.io/vfk.ukr.education-electro/admin/
- Інструкція для викладачів: [INSTRUKTSIIA.md](INSTRUKTSIIA.md)

## Як це влаштовано

| Що | Де |
|---|---|
| Генератор статичного сайту | [Astro](https://astro.build) |
| Адмінка (редагування без програмування) | [Sveltia CMS](https://github.com/sveltia/sveltia-cms), налаштування в `public/admin/config.yml` |
| Пошук по сайту | власний: індекс `/search-index.json` будується з тих самих даних (`src/pages/search-index.json.ts`), працює і в `npm run dev` |
| Хостинг | GitHub Pages, публікація через `.github/workflows/deploy.yml` після кожного коміту в `main` |

Увесь вміст зберігається окремо від коду, код розкладено за відповідальністю:

```
src/content/            ВМІСТ (редагується в адмінці)
  settings/*.json       тексти головної, загальні дані, вступи сторінок
  teachers/ plans/ curriculum/ alumni/   записи у JSON
  news/ achievements/ research/          записи в Markdown
src/content.config.ts   схеми колекцій (мають збігатися з полями адмінки)
src/lib/
  settings.ts           тексти сторінок + перевірка їх схемою
  content.ts            отримання записів (сортування в одному місці)
  routes.ts             меню й адреси всіх розділів/записів
  paths.ts              url()/asset() з урахуванням base
  format.ts             дати ДД.ММ.РРРР, ініціали
  search.ts             логіка пошуку (чисті функції)
src/components/         повторювані блоки: PageHead, Portrait, DocItem, NewsCard…
src/layouts/Base.astro  каркас: шапка, меню, пошук, підвал
src/pages/              по файлу на розділ; search-index.json.ts — пошуковий індекс
src/scripts/search.ts   поведінка сторінки «Пошук» у браузері
src/styles/global.css   увесь стиль; кольори й шрифти — змінні на початку файлу
public/admin/           адмінка (config.yml — форми)
public/images, brand/   фото й логотипи; файли з адмінки — public/images/uploads
tests/                  модульні тести (node:test)
```

### Правила, яких варто дотримуватись

- **Новий тип запису:** схема в `src/content.config.ts` → форма в `public/admin/config.yml` → функція в `src/lib/content.ts` → сторінка в `src/pages/` → адреса в `src/lib/routes.ts` → рядок у `search-index.json.ts`.
- **Нове поле:** додайте і в схему, і в `config.yml` — інакше адмінка його не покаже або збірка його відкине.
- **Стилі** — лише класами в `global.css`, без `style="…"` у розмітці; кольори — через змінні `--blue`, `--navy` тощо.
- **Внутрішні посилання й файли** — завжди через `url()` / `asset()`, інакше вони зламаються на GitHub Pages.

## Локальна розробка

```bash
npm install
npm run dev       # http://localhost:4321/vfk.ukr.education-electro/
npm test          # модульні тести
npm run check     # перевірка типів і шаблонів
npm run build     # збірка в dist/
npm run preview   # перегляд зібраного сайту
```

На Windows можна просто двічі клацнути `start-local.bat`.
Потрібен Node.js 22.23.4 або новіший.
Попередження «collection … is empty» під час збірки нормальні, поки в розділі немає записів.

## Перший запуск на GitHub

1. Закомітьте й запуште вміст репозиторію в гілку `main`.
2. У репозиторії: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Через 1–2 хвилини сайт з'явиться за адресою вище. Кожна зміна в адмінці — це коміт, після якого сайт оновлюється автоматично.

## Пошукові системи

- Кожна сторінка має `<title>`, `description`, `canonical` і Open Graph (`Base.astro`).
- Карта сайту генерується автоматично: `/sitemap.xml` (`src/pages/sitemap.xml.ts`).
- Щоб Google швидше знайшов сайт: [Google Search Console](https://search.google.com/search-console) → «Префікс URL» → адреса сайту → підтвердження «HTML-файл» (покладіть файл `google….html` у `public/`) → «Файли Sitemap» → `sitemap.xml`.
- Адмінка закрита від індексації (`noindex` у `public/admin/index.html`).

## Власний домен

Якщо сайт переїде на власну адресу (напр. `electro.vfk.ukr.education`):
- в `astro.config.mjs` змініть `site` і приберіть `base`;
- в `public/admin/config.yml` змініть `site_url`, `display_url`, `logo_url` і `public_folder` (`/images/uploads`);
- додайте домен у Settings → Pages → Custom domain.

## Що варто уточнити

- Контактна пошта: dalmazov@vfk.ukr.education. Змінюється в адмінці: «Тексти сторінок → Загальні дані сайту».
- Сторінка «Освітня діяльність» перенесена як є: таблиці, схоже, належать іншій комісії. На сайті показано примітку «Потрібне уточнення»; її можна вимкнути в адмінці для кожної ОПП.
- Документи «Плану роботи» поки не мають файлів і показуються з позначкою «очікується».
