/** Сторінка «Пошук»: завантажує індекс, шукає під час набору, синхронізує ?q= в адресі. */
import { highlight, queryWords, search, snippet, type SearchEntry } from '../lib/search';

export function initSearch(): void {
  const box = document.querySelector<HTMLElement>('.search-results');
  const input = document.querySelector<HTMLInputElement>('#q');
  const status = document.querySelector<HTMLElement>('#status');
  const list = document.querySelector<HTMLElement>('#results');
  if (!box || !input || !status || !list) return;

  const base = box.dataset.base ?? '';
  let index: SearchEntry[] | null = null;

  const render = () => {
    const query = input.value.trim();
    const params = new URL(location.href);
    if (query) params.searchParams.set('q', query); else params.searchParams.delete('q');
    history.replaceState(history.state, '', params); // зберігаємо стан роутера, щоб працювала кнопка «Назад»

    list.innerHTML = '';
    if (!query) { status.textContent = ''; return; }
    if (!index) { status.textContent = 'Завантаження…'; return; }

    const words = queryWords(query);
    if (!words.length) { status.textContent = 'Введіть щонайменше дві літери.'; return; }

    const hits = search(index, query);
    status.textContent = hits.length
      ? `Знайдено результатів: ${hits.length}`
      : `Нічого не знайдено за запитом «${query}».`;
    list.innerHTML = hits.slice(0, 50).map((e) => `
      <li><a href="${base}${e.u}">
        <span class="sec">${highlight(e.s, [])}</span>
        <span class="ttl">${highlight(e.t, words)}</span>
        <span class="snip">${highlight(snippet(e.x, words), words)}</span>
      </a></li>`).join('');
  };

  let timer: number | undefined;
  input.addEventListener('input', () => { clearTimeout(timer); timer = window.setTimeout(render, 150); });
  input.form?.addEventListener('submit', (ev) => { ev.preventDefault(); render(); });
  input.value = new URLSearchParams(location.search).get('q') ?? '';
  input.focus();

  fetch(box.dataset.index!)
    .then((r) => r.json() as Promise<SearchEntry[]>)
    .then((data) => { index = data; render(); })
    .catch(() => { status.textContent = 'Не вдалося завантажити пошуковий індекс.'; });
}
