import {createMockTasks} from './mock-data.js';
import {emptyRepeatingDays, isOverdue, isRepeating, isToday, makeId} from './utils.js';

const STORAGE_KEY = `taskmanager-tasks`;

export const PAGE_SIZE = 8;

export const FILTERS = [
  {id: `all`, label: `Все`},
  {id: `overdue`, label: `Просроченные`},
  {id: `today`, label: `Сегодня`},
  {id: `favorites`, label: `Избранные`},
  {id: `repeating`, label: `Повторяющиеся`},
  {id: `tags`, label: `Теги`},
  {id: `archive`, label: `Архив`},
];

export const SORTS = [
  {id: `default`, label: `Сортировка по умолчанию`},
  {id: `date-up`, label: `Сортировка по дате ↑`},
  {id: `date-down`, label: `Сортировка по дате ↓`},
];

const filterTasks = {
  all: (task) => !task.isArchive,
  overdue: (task) => !task.isArchive && isOverdue(task.dueDate),
  today: (task) => !task.isArchive && isToday(task.dueDate),
  favorites: (task) => !task.isArchive && task.isFavorite,
  repeating: (task) => !task.isArchive && isRepeating(task.repeatingDays),
  tags: (task) => !task.isArchive && task.hashtags.length > 0,
  archive: (task) => task.isArchive,
};

const dueTime = (task) => (task.dueDate ? new Date(task.dueDate).getTime() : Infinity);

const sortTasks = {
  default: (a, b) => 0,
  'date-up': (a, b) => dueTime(a) - dueTime(b),
  'date-down': (a, b) => dueTime(b) - dueTime(a),
};

export const createEmptyDraft = () => ({
  text: ``,
  color: `black`,
  hasDate: false,
  dueDate: ``,
  hasRepeat: false,
  repeatingDays: emptyRepeatingDays(),
  hashtags: [],
});

export const taskToDraft = (task) => ({
  text: task.text,
  color: task.color,
  hasDate: Boolean(task.dueDate),
  dueDate: task.dueDate || ``,
  hasRepeat: isRepeating(task.repeatingDays),
  repeatingDays: {...task.repeatingDays},
  hashtags: [...task.hashtags],
});

export const state = {
  tasks: [],
  filter: `all`,
  sort: `default`,
  shownCount: PAGE_SIZE,
  menu: `tasks`,
  editingId: null,
  draft: null,
};

const persist = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tasks));
  } catch (err) {
    // localStorage недоступен — работаем в памяти
  }
};

const load = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (err) {
    // повреждённые данные — берём демо-набор
  }
  return null;
};

export const resetToMock = () => {
  state.tasks = createMockTasks();
  persist();
};

export const initTasks = () => {
  const loaded = load();
  state.tasks = loaded || createMockTasks();
  if (!loaded) {
    persist();
  }
};

export const getFilteredTasks = () => {
  const filterFn = filterTasks[state.filter] || filterTasks.all;
  return state.tasks.filter(filterFn).slice().sort(sortTasks[state.sort] || sortTasks.default);
};

export const getFilterCounts = () =>
  FILTERS.reduce((acc, {id}) => {
    acc[id] = state.tasks.filter(filterTasks[id]).length;
    return acc;
  }, {});

export const openNewTask = () => {
  state.menu = `new`;
  state.editingId = `new`;
  state.draft = createEmptyDraft();
};

export const openEditTask = (id) => {
  const task = state.tasks.find((item) => item.id === id);
  if (!task) {
    return;
  }
  state.menu = `tasks`;
  state.editingId = id;
  state.draft = taskToDraft(task);
};

export const closeEditor = () => {
  state.menu = `tasks`;
  state.editingId = null;
  state.draft = null;
};

export const saveDraft = () => {
  const draft = state.draft;
  if (!draft) {
    return;
  }
  const text = draft.text.trim();
  if (!text) {
    return;
  }
  const repeatingDays = draft.hasRepeat ? draft.repeatingDays : emptyRepeatingDays();
  const dueDate = draft.hasDate && draft.dueDate ? new Date(draft.dueDate).toISOString() : null;

  if (state.editingId === `new`) {
    state.tasks.unshift({
      id: makeId(),
      text,
      color: draft.color,
      dueDate,
      repeatingDays,
      hashtags: [...draft.hashtags],
      isFavorite: false,
      isArchive: false,
    });
  } else {
    const task = state.tasks.find((item) => item.id === state.editingId);
    if (task) {
      task.text = text;
      task.color = draft.color;
      task.dueDate = dueDate;
      task.repeatingDays = repeatingDays;
      task.hashtags = [...draft.hashtags];
    }
  }
  closeEditor();
  persist();
};

export const deleteTask = (id) => {
  state.tasks = state.tasks.filter((task) => task.id !== id);
  if (state.editingId === id) {
    closeEditor();
  }
  persist();
};

export const toggleFavorite = (id) => {
  const task = state.tasks.find((item) => item.id === id);
  if (task) {
    task.isFavorite = !task.isFavorite;
    persist();
  }
};

export const toggleArchive = (id) => {
  const task = state.tasks.find((item) => item.id === id);
  if (task) {
    task.isArchive = !task.isArchive;
    persist();
  }
};

export const setFilter = (filter) => {
  state.filter = filter;
  state.shownCount = PAGE_SIZE;
};

export const setSort = (sort) => {
  state.sort = sort;
  state.shownCount = PAGE_SIZE;
};

export const showMore = () => {
  state.shownCount += PAGE_SIZE;
};
