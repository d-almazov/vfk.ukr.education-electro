/** Свайп ліворуч/праворуч на сенсорному екрані: dir = 1 (далі) або -1 (назад). */
export function onSwipe(el: HTMLElement, go: (dir: 1 | -1) => void): void {
  let x = 0;
  let y = 0;
  el.addEventListener('touchstart', (ev) => { x = ev.touches[0].clientX; y = ev.touches[0].clientY; }, { passive: true });
  el.addEventListener('touchend', (ev) => {
    const dx = ev.changedTouches[0].clientX - x;
    const dy = ev.changedTouches[0].clientY - y;
    // горизонтальний рух, помітно більший за вертикальний (щоб не плутати з прокруткою тексту)
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? 1 : -1);
  });
}
