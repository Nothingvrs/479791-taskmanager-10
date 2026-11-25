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
    text: `Example default task with default color.`,
    color: `black`,
    dueDate: daysFromNow(3, 23, 15),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`todo`, `personal`, `important`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `This is card with missing deadline.`,
    color: `yellow`,
    dueDate: daysFromNow(-2, 18, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `It is example of repeating task. It marks by wave.`,
    color: `pink`,
    dueDate: daysFromNow(1, 11, 0),
    repeatingDays: repeat([`tu`, `fr`, `su`]),
    hashtags: [`cinema`, `entertaiment`],
    isFavorite: true,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Buy groceries: milk, bread, eggs, coffee.`,
    color: `green`,
    dueDate: daysFromNow(0, 19, 30),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`home`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Call the dentist to reschedule appointment.`,
    color: `blue`,
    dueDate: daysFromNow(0, 9, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: true,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Prepare presentation for Monday standup.`,
    color: `black`,
    dueDate: daysFromNow(2, 10, 0),
    repeatingDays: repeat([`mo`]),
    hashtags: [`work`, `important`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Read one chapter of "Clean Code".`,
    color: `yellow`,
    dueDate: daysFromNow(5, 21, 0),
    repeatingDays: repeat([`we`, `sa`]),
    hashtags: [`study`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Water the plants on the balcony.`,
    color: `green`,
    dueDate: daysFromNow(1, 8, 30),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`home`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Review pull requests for the portfolio project.`,
    color: `blue`,
    dueDate: daysFromNow(-5, 16, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`work`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Example default task without date and hashtags.`,
    color: `black`,
    dueDate: null,
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Plan weekend trip: book train tickets.`,
    color: `pink`,
    dueDate: daysFromNow(7, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`travel`, `personal`],
    isFavorite: true,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Morning workout (push-ups, squats, stretch).`,
    color: `yellow`,
    dueDate: daysFromNow(1, 7, 0),
    repeatingDays: repeat([`mo`, `tu`, `we`, `th`, `fr`]),
    hashtags: [`sport`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Pay the internet bill before the 25th.`,
    color: `green`,
    dueDate: daysFromNow(4, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`home`, `important`],
    isFavorite: false,
    isArchive: false,
  },
  {
    id: makeId(),
    text: `Archived: old landing page fixes.`,
    color: `blue`,
    dueDate: daysFromNow(-14, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [`work`],
    isFavorite: false,
    isArchive: true,
  },
  {
    id: makeId(),
    text: `Archived: renew library subscription.`,
    color: `black`,
    dueDate: daysFromNow(-20, 12, 0),
    repeatingDays: emptyRepeatingDays(),
    hashtags: [],
    isFavorite: true,
    isArchive: true,
  },
];
