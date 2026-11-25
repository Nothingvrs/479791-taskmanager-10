import {FILTERS} from '../state.js';

const filterLabels = {
  all: `filter__all-count`,
  overdue: `filter__overdue-count`,
  today: `filter__today-count`,
  favorites: `filter__favorites-count`,
  repeating: `filter__repeating-count`,
  tags: `filter__tags-count`,
  archive: `filter__archive-count`,
};

export const createFilterTemplate = (counts, activeFilter) => {
  const inputs = FILTERS.map(({id, label}) => {
    const count = counts[id] || 0;
    const isDisabled = count === 0 && id !== activeFilter;
    return `<input
              type="radio"
              id="filter__${id}"
              class="filter__input visually-hidden"
              name="filter"
              value="${id}"
              ${activeFilter === id ? `checked` : ``}
              ${isDisabled ? `disabled` : ``}
            />
            <label for="filter__${id}" class="filter__label">
              ${label} <span class="${filterLabels[id]}">${count}</span>
            </label>`;
  }).join(`\n`);

  return `<section class="main__filter filter container">${inputs}</section>`;
};
