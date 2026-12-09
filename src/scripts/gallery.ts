/**
 * Перегляд фото/сканів каруселлю: клік по мініатюрі відкриває її на весь екран із гортанням
 * (стрілки на екрані, ← → на клавіатурі, свайп на телефоні).
 * Кожен елемент [data-gallery] — окремий набір: гортаються лише його посилання з атрибутом data-photo.
 * Без JavaScript кожне зображення просто відкривається окремо в новій вкладці.
 */
import { onSwipe } from './swipe';

export function initGallery(): void {
  const groups = [...document.querySelectorAll<HTMLElement>('[data-gallery]')];
  const dialog = document.querySelector<HTMLDialogElement>('dialog.photo-lb');
  if (!groups.length || !dialog) return;

  const img = dialog.querySelector<HTMLImageElement>('.lb-photo')!;
  const pos = dialog.querySelector<HTMLElement>('.lb-pos')!;
  const arrows = dialog.querySelectorAll<HTMLElement>('.lb-prev, .lb-next');
  let links: HTMLAnchorElement[] = [];
  let current = 0;

  const show = (i: number) => {
    current = (i + links.length) % links.length;
    img.src = links[current].href;
    pos.textContent = links.length > 1 ? `${current + 1} з ${links.length}` : '';
    // підвантажити сусідні зображення, щоб гортання було миттєвим
    [current - 1, current + 1].forEach((j) => { new Image().src = links[(j + links.length) % links.length].href; });
  };

  for (const group of groups) {
    const set = [...group.querySelectorAll<HTMLAnchorElement>('a[data-photo]')];
    set.forEach((a, i) => a.addEventListener('click', (ev) => {
      ev.preventDefault();
      links = set;
      arrows.forEach((b) => { b.hidden = set.length < 2; });
      show(i);
      dialog.showModal();
    }));
  }

  dialog.querySelector('.lb-close')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lb-next')?.addEventListener('click', () => show(current + 1));
  img.addEventListener('click', () => links.length > 1 && show(current + 1));
  dialog.addEventListener('click', (ev) => { if (ev.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') show(current - 1);
    if (ev.key === 'ArrowRight') show(current + 1);
  });
  onSwipe(dialog, (dir) => links.length > 1 && show(current + dir));
}
