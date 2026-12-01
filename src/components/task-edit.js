import {
  COLORS,
  COLOR_LABELS,
  WEEK_DAYS,
  WEEK_DAY_LABELS,
  escapeHtml,
  toDatetimeLocalValue,
} from '../utils.js';

export const createTaskEditTemplate = (draft, uid, isNew) => {
  const {text, color, hasDate, dueDate, hasRepeat, repeatingDays, hashtags} = draft;

  const dateFieldset = `<fieldset class="card__date-deadline" ${
    hasDate ? `` : `disabled`
  }>
                          <label class="card__input-deadline-wrap">
                            <input
                              class="card__date"
                              type="datetime-local"
                              name="date"
                              value="${toDatetimeLocalValue(dueDate)}"
                            />
                          </label>
                        </fieldset>`;

  const repeatDays = WEEK_DAYS.map(
    (day) => `<input
                class="visually-hidden card__repeat-day-input"
                type="checkbox"
                id="repeat-${day}-${uid}"
                name="repeat"
                value="${day}"
                ${repeatingDays[day] ? `checked` : ``}
              />
              <label class="card__repeat-day" for="repeat-${day}-${uid}">${WEEK_DAY_LABELS[day]}</label>`
  ).join(`\n`);

  const hashtagItems = hashtags
    .map(
      (tag) => `<span class="card__hashtag-inner">
                  <p class="card__hashtag-name">#${escapeHtml(tag)}</p>
                  <button
                    type="button"
                    class="card__hashtag-delete"
                    data-action="hashtag-delete"
                    data-tag="${escapeHtml(tag)}"
                  >
                    удалить
                  </button>
                </span>`
    )
    .join(`\n`);

  const colorInputs = COLORS.map(
    (item) => `<input
                type="radio"
                id="color-${item}-${uid}"
                class="card__color-input card__color-input--${item} visually-hidden"
                name="color"
                value="${item}"
                ${color === item ? `checked` : ``}
              />
              <label for="color-${item}-${uid}" class="card__color card__color--${item}"
                >${COLOR_LABELS[item]}</label
              >`
  ).join(`\n`);

  return `<article class="card card--edit card--${color} ${
    hasRepeat ? `card--repeat` : ``
  }">
            <form class="card__form" method="get">
              <div class="card__inner">
                <div class="card__color-bar">
                  <svg class="card__color-bar-wave" width="100%" height="10">
                    <use xlink:href="#wave"></use>
                  </svg>
                </div>

                <div class="card__textarea-wrap">
                  <label>
                    <textarea
                      class="card__text"
                      placeholder="Введите текст задачи..."
                      name="text"
                      required
                    >${escapeHtml(text)}</textarea>
                  </label>
                </div>

                <div class="card__settings">
                  <div class="card__details">
                    <div class="card__dates">
                      <button
                        class="card__date-deadline-toggle"
                        type="button"
                        data-action="date-toggle"
                      >
                        дата: <span class="card__date-status">${hasDate ? `да` : `нет`}</span>
                      </button>

                      ${dateFieldset}

                      <button
                        class="card__repeat-toggle"
                        type="button"
                        data-action="repeat-toggle"
                      >
                        повтор:<span class="card__repeat-status">${
                          hasRepeat ? `да` : `нет`
                        }</span>
                      </button>

                      <fieldset class="card__repeat-days" ${hasRepeat ? `` : `disabled`}>
                        <div class="card__repeat-days-inner">${repeatDays}</div>
                      </fieldset>
                    </div>

                    <div class="card__hashtag">
                      <div class="card__hashtag-list">${hashtagItems}</div>

                      <label>
                        <input
                          type="text"
                          class="card__hashtag-input"
                          name="hashtag-input"
                          placeholder="Введите новый хэштег"
                        />
                      </label>
                    </div>
                  </div>

                  <div class="card__colors-inner">
                    <h3 class="card__colors-title">Цвет</h3>
                    <div class="card__colors-wrap">${colorInputs}</div>
                  </div>
                </div>

                <div class="card__status-btns">
                  <button class="card__save" type="submit">сохранить</button>
                  <button class="card__delete" type="button" data-action="delete">${
                    isNew ? `отмена` : `удалить`
                  }</button>
                </div>
              </div>
            </form>
          </article>`;
};
