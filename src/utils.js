export const COLORS = [`black`, `yellow`, `blue`, `green`, `pink`];

export const COLOR_LABELS = {
  black: `чёрный`,
  yellow: `жёлтый`,
  blue: `синий`,
  green: `зелёный`,
  pink: `розовый`,
};

export const WEEK_DAYS = [`mo`, `tu`, `we`, `th`, `fr`, `sa`, `su`];

export const WEEK_DAY_LABELS = {
  mo: `пн`,
  tu: `вт`,
  we: `ср`,
  th: `чт`,
  fr: `пт`,
  sa: `сб`,
  su: `вс`,
};

export const makeId = () =>
  Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

export const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, `&amp;`)
    .replace(/</g, `&lt;`)
    .replace(/>/g, `&gt;`)
    .replace(/"/g, `&quot;`)
    .replace(/'/g, `&#039;`);

export const isRepeating = (repeatingDays) =>
  Object.values(repeatingDays || {}).some(Boolean);

export const startOfToday = () => {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
};

export const isSameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

export const isOverdue = (dueDate) =>
  Boolean(dueDate) && new Date(dueDate) < new Date() && !isSameDay(new Date(dueDate), new Date());

export const isToday = (dueDate) =>
  Boolean(dueDate) && isSameDay(new Date(dueDate), new Date());

export const formatCardDate = (dueDate) => {
  const date = new Date(dueDate);
  return {
    date: date.toLocaleDateString(`ru-RU`, {day: `numeric`, month: `long`}),
    time: date.toLocaleTimeString(`ru-RU`, {hour: `numeric`, minute: `2-digit`}),
  };
};

export const toDatetimeLocalValue = (dueDate) => {
  if (!dueDate) {
    return ``;
  }
  const date = new Date(dueDate);
  const pad = (n) => String(n).padStart(2, `0`);
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours()
  )}:${pad(date.getMinutes())}`;
};

export const emptyRepeatingDays = () =>
  WEEK_DAYS.reduce((acc, day) => {
    acc[day] = false;
    return acc;
  }, {});
