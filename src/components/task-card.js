import {
  escapeHtml,
  formatCardDate,
  isOverdue,
  isRepeating,
} from '../utils.js';

export const createTaskCardTemplate = (task) => {
  const {text, color, dueDate, repeatingDays, hashtags, isFavorite, isArchive} = task;

  const classes = [`card`, `card--${color}`];
  if (isRepeating(repeatingDays)) {
    classes.push(`card--repeat`);
  }
  if (isOverdue(dueDate)) {
    classes.push(`card--deadline`);
  }

  const dateMarkup = dueDate
    ? (() => {
        const {date, time} = formatCardDate(dueDate);
        return `<div class="card__dates">
                  <div class="card__date-deadline">
                    <p class="card__input-deadline-wrap">
                      <span class="card__date">${date}</span>
                      <span class="card__time">${time}</span>
                    </p>
                  </div>
                </div>`;
      })()
    : ``;

  const hashtagMarkup = hashtags.length
    ? `<div class="card__hashtag">
         <div class="card__hashtag-list">
           ${hashtags
             .map(
               (tag) => `<span class="card__hashtag-inner">
                           <span class="card__hashtag-name">#${escapeHtml(tag)}</span>
                         </span>`
             )
             .join(`\n`)}
         </div>
       </div>`
    : ``;

  const details = dateMarkup || hashtagMarkup
    ? `<div class="card__details">${dateMarkup}${hashtagMarkup}</div>`
    : ``;

  return `<article class="${classes.join(` `)}" data-id="${task.id}">
            <div class="card__form">
              <div class="card__inner">
                <div class="card__control">
                  <button type="button" class="card__btn card__btn--edit" data-action="edit" data-id="${
                    task.id
                  }">
                    редактировать
                  </button>
                  <button type="button" class="card__btn card__btn--archive" data-action="archive" data-id="${
                    task.id
                  }">
                    ${isArchive ? `восстановить` : `в архив`}
                  </button>
                  <button
                    type="button"
                    class="card__btn card__btn--favorites ${isFavorite ? `` : `card__btn--disabled`}"
                    data-action="favorite"
                    data-id="${task.id}"
                  >
                    в избранное
                  </button>
                </div>

                <div class="card__color-bar">
                  <svg class="card__color-bar-wave" width="100%" height="10">
                    <use xlink:href="#wave"></use>
                  </svg>
                </div>

                <div class="card__textarea-wrap">
                  <p class="card__text">${escapeHtml(text)}</p>
                </div>

                <div class="card__settings">${details}</div>
              </div>
            </div>
          </article>`;
};
