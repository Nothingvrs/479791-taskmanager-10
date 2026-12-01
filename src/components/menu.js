export const createMenuTemplate = (menu) => {
  return `<section class="control__btn-wrap">
            <input
              type="radio"
              name="control"
              id="control__new-task"
              class="control__input visually-hidden"
              value="new"
              ${menu === `new` ? `checked` : ``}
            />
            <label
              for="control__new-task"
              class="control__label control__label--new-task"
              >+ ДОБАВИТЬ ЗАДАЧУ</label
            >
            <input
              type="radio"
              name="control"
              id="control__task"
              class="control__input visually-hidden"
              value="tasks"
              ${menu === `tasks` ? `checked` : ``}
            />
            <label for="control__task" class="control__label">ЗАДАЧИ</label>
          </section>`;
};
