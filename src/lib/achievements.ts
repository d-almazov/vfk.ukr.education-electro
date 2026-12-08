/** Типи записів на сторінці «Наші досягнення» (мають збігатися з options у public/admin/config.yml). */
export const ACHIEVEMENT_TYPES = [
  { value: 'Олімпіада', filter: 'Олімпіади', kind: 'Диплом' },
  { value: 'Конкурс', filter: 'Конкурси', kind: 'Грамота' },
  { value: 'Публікація', filter: 'Публікації', kind: 'Сертифікат' },
  { value: 'Нагорода', filter: 'Нагороди', kind: 'Грамота' },
  { value: 'Атестація', filter: 'Атестація', kind: 'Свідоцтво' },
  { value: 'Підвищення кваліфікації', filter: 'Підвищення кваліфікації', kind: 'Сертифікат' },
] as const;

export const isTraining = (type: string) => type === 'Підвищення кваліфікації';

/** Підпис на бланку-заглушці, коли скану немає. */
export const kindOf = (type: string) => ACHIEVEMENT_TYPES.find((t) => t.value === type)?.kind ?? 'Документ';
