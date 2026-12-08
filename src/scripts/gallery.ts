/**
 * Фотогалерея новини: клік по фото відкриває перегляд на весь екран із гортанням
 * (стрілки на екрані, ← → на клавіатурі, свайп на телефоні).
 * Без JavaScript кожне фото просто відкривається окремо в новій вкладці.
 */
export function initGallery(): void {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-gallery] a:has(> img)')];
  const dialog = document.querySelector<HTMLDialogElement>('dialog.photo-lb');
  if (!links.length || !dialog) return;

  const img = dialog.querySelector<HTMLImageElement>('.lb-photo')!;
  const pos = dialog.querySelector<HTMLElement>('.lb-pos')!;
  const many = links.length > 1;
  let current = 0;

  dialog.querySelectorAll<HTMLElement>('.lb-prev, .lb-next').forEach((b) => { b.hidden = !many; });

  const show = (i: number) => {
    current = (i + links.length) % links.length;
    img.src = links[current].href;
    pos.textContent = many ? `${current + 1} з ${links.length}` : '';
    // підвантажити сусідні фото, щоб гортання було миттєвим
    [current - 1, current + 1].forEach((j) => { new Image().src = links[(j + links.length) % links.length].href; });
  };

  links.forEach((a, i) => a.addEventListener('click', (ev) => {
    ev.preventDefault();
    show(i);
    dialog.showModal();
  }));
  dialog.querySelector('.lb-close')?.addEventListener('click', () => dialog.close());
  dialog.querySelector('.lb-prev')?.addEventListener('click', () => show(current - 1));
  dialog.querySelector('.lb-next')?.addEventListener('click', () => show(current + 1));
  img.addEventListener('click', () => many && show(current + 1));
  dialog.addEventListener('click', (ev) => { if (ev.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (ev) => {
    if (ev.key === 'ArrowLeft') show(current - 1);
    if (ev.key === 'ArrowRight') show(current + 1);
  });

  // Свайп
  let startX = 0;
  dialog.addEventListener('touchstart', (ev) => { startX = ev.touches[0].clientX; }, { passive: true });
  dialog.addEventListener('touchend', (ev) => {
    const dx = ev.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });
}
