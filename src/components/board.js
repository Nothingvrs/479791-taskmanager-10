import {SORTS} from '../state.js';
import {createTaskCardTemplate} from './task-card.js';
import {createTaskEditTemplate} from './task-edit.js';

export const createBoardTemplate = ({tasks, total, sort, shownCount, editingId, draft}) => {
  const sortLinks = SORTS.map(
    ({id, label}) =>
      `<a
        href="#"
        class="board__filter ${sort === id ? `board__filter--active` : ``}"
        data-action="sort"
        data-sort="${id}"
        >${label}</a
      >`
  ).join(`\n`);

  const isNew = editingId === `new`;

  const cards = tasks
    .slice(0, shownCount)
    .map((task) => {
      if (task.id === editingId) {
        return createTaskEditTemplate(draft, task.id, false);
      }
      return createTaskCardTemplate(task);
    })
    .join(`\n`);

  const newTaskCard = isNew ? createTaskEditTemplate(draft, `new`, true) : ``;

  const emptyMessage =
    !isNew && tasks.length === 0
      ? `<p class="board__no-tasks">
           ${
             total === 0
               ? `Нажмите «+ ДОБАВИТЬ ЗАДАЧУ», чтобы создать свою первую задачу.`
               : `Нет задач по этому фильтру.`
           }
         </p>`
      : ``;

  const loadMore =
    shownCount < tasks.length
      ? `<button class="load-more" type="button" data-action="load-more">показать ещё</button>`
      : ``;

  return `<section class="board container">
            <div class="board__filter-list">${sortLinks}</div>
            <div class="board__tasks">${newTaskCard}${cards}${emptyMessage}</div>
            ${loadMore}
            <p class="board__reset">
              <a href="#" data-action="reset">сбросить демо-данные</a>
            </p>
          </section>`;
};
