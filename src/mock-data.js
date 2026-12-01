import {emptyRepeatingDays, makeId} from './utils.js';

const daysFromNow = (days, hours = 12, minutes = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setHours(hours, minutes, 0, 0);
  return date.toISOString();
};

const repeat = (days) => {
  const repeatingDays = emptyRepeatingDays();
  days.forEach((day) => {
    repeatingDays[day] = true;
  });
  return repeatingDays;
};

export const createMockTasks = () => [
  {
    id: makeId(),
    text: `Пример обычной задачи с цветом по умолчанию.`,
    color: `black`,
    dueDate: daysFromNow(3, 23, 15),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`дела`, `личное`, `важное`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Это карточка с просроченным сроком.`,
    color: `yellow`,
    dueDate: daysFromNow(-2, 18, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Пример повторяющейся задачи. Отмечается волной.`,
    color: `pink`,
    dueDate: daysFromNow(1, 11, 0),
    repeatingDays: repeat([`tu`, `fr`, `su`]),
    hashtags: [`кино`, `развлечения`],
    isFavorite: true,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Купить продукты: молоко, хлеб, яйца, кофе.`,
    color: `green`,
    dueDate: daysFromNow(0, 19, 30),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`дом`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Позвонить стоматологу, чтобы перенести приём.`,
    color: `blue`,
    dueDate: daysFromNow(0, 9, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: true,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Подготовить презентацию к понедельнику.`,
    color: `black`,
    dueDate: daysFromNow(2, 10, 0),
    repeatingDays: repeat([`mo`]),
    hashtags: [`работа`, `важное`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Прочитать главу из «Чистого кода».`,
    color: `yellow`,
    dueDate: daysFromNow(5, 21, 0),
    repeatingDays: repeat([`we`, `sa`]),
    hashtags: [`учёба`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Полить растения на балконе.`,
    color: `green`,
    dueDate: daysFromNow(1, 8, 30),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`дом`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Ревью пул-реквестов проекта портфолио.`,
    color: `blue`,
    dueDate: daysFromNow(-5, 16, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`работа`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Пример задачи без даты и хэштегов.`,
    color: `black`,
    dueDate: null,
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Спланировать поездку на выходные: купить билеты на поезд.`,
    color: `pink`,
    dueDate: daysFromNow(7, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`путешествия`, `личное`],
    isFavorite: true,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Утренняя тренировка (отжимания, приседания, растяжка).`,
    color: `yellow`,
    dueDate: daysFromNow(1, 7, 0),
    repeatingDays: repeat([`mo`, `tu`, `we`, `th`, `fr`]),
    hashtags: [`спорт`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Оплатить интернет до 25-го числа.`,
    color: `green`,
    dueDate: daysFromNow(4, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`дом`, `важное`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `В архиве: старые правки лендинга.`,
    color: `blue`,
    dueDate: daysFromNow(-14, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`работа`],
    isFavorite: false,
    isArchive: true,
  },
  {
    id: makeId(),
    text: `В архиве: продлить абонемент в библиотеку.`,
    color: `black`,
    dueDate: daysFromNow(-20, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: true,
    isArchive: true,
  },
];
