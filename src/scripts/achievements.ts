/**
 * Сторінка «Наші досягнення»: фільтр за типом і перегляд документа на весь екран.
 * Без JavaScript сторінка лишається робочою: усі картки видно, клік відкриває скан.
 */
import { onSwipe } from './swipe';

export function initAchievements(): void {
  const cards = [...document.querySelectorAll<HTMLElement>('.ach-grid .ach')];
  const filters = document.querySelector<HTMLElement>('.ach-filters');
  const count = document.querySelector<HTMLElement>('.ach-count');
  const dialog = document.querySelector<HTMLDialogElement>('dialog.lightbox');
  if (!cards.length || !dialog) return;

  const content = dialog.querySelector<HTMLElement>('.lb-content')!;
  const pos = dialog.querySelector<HTMLElement>('.lb-pos')!;
  let visible = cards;
  let current = 0;

  // Фільтр
  if (filters) {
    filters.hidden = false;
    filters.addEventListener('click', (ev) => {
      const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('button[data-filter]');
      if (!btn) return;
      const type = btn.dataset.filter ?? '';
      filters.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      visible = cards.filter((c) => !type || c.dataset.type === type);
      cards.forEach((c) => { c.hidden = !visible.includes(c); });
      if (count) count.textContent = `Записів: ${visible.length}`;
    });
  }

  // Перегляд на весь екран
  const show = (i: number) => {
    current = (i + visible.length) % visible.length;
    const detail = visible[current].querySelector('.ach-detail');
    content.replaceChildren(...(detail ? [...detail.cloneNode(true).childNodes] : []));
    pos.textContent = `${current + 1} з ${visible.length}`;
    content.scrollTop = 0; // новий документ — з початку
  };
  cards.forEach((card) => {
    card.querySelector('.ach-open')?.addEventListener('click', (ev) => {
      ev.preventDefault();
      show(visible.indexOf(card));
      dialog.showModal();
    });
  });
  // Кілька документів в одному записі: мініатюра підставляє скан у велике зображення
  content.addEventListener('click', (ev) => {
    const btn = (ev.target as HTMLElement).closest<HTMLButtonElement>('.ach-scans button');
    const full = content.querySelector<HTMLImageElement>('img.ach-full');
    if (!btn || !full || !btn.dataset.src) return;
    full.src = btn.dataset.src;
    content.querySelectorAll('.ach-scans button').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
  });
  dialog.querySelector('.lb-close')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lb-next')?.addEventListener('click', () => show(current + 1));
  dialog.addEventListener('click', (ev) => { if (ev.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') show(current - 1);
    if (ev.key === 'ArrowRight') show(current + 1);
  });
  onSwipe(dialog, (dir) => show(current + dir));
}
