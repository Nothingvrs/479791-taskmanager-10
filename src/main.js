import {createMenuTemplate} from './components/menu.js';
import {createFilterTemplate} from './components/filters.js';
import {createBoardTemplate} from './components/board.js';
import {
  closeEditor,
  getFilterCounts,
  getFilteredTasks,
  initTasks,
  openEditTask,
  openNewTask,
  resetToMock,
  saveDraft,
  setFilter,
  setSort,
  showMore,
  state,
  toggleArchive,
  toggleFavorite,
  deleteTask,
  PAGE_SIZE,
} from './state.js';
import {WEEK_DAYS, toDatetimeLocalValue} from './utils.js';

const mainElement = document.querySelector(`.main`);

const syncDraftFromForm = () => {
  if (!state.draft) {
    return;
  }
  const form = mainElement.querySelector(`.card--edit .card__form`);
  if (!form) {
    return;
  }
  const textArea = form.querySelector(`[name="text"]`);
  const dateInput = form.querySelector(`[name="date"]`);
  const colorInput = form.querySelector(`[name="color"]:checked`);
  const repeatInputs = form.querySelectorAll(`[name="repeat"]`);

  if (textArea) {
    state.draft.text = textArea.value;
  }
  if (dateInput && state.draft.hasDate) {
    state.draft.dueDate = dateInput.value;
  }
  if (colorInput) {
    state.draft.color = colorInput.value;
  }
  if (state.draft.hasRepeat) {
    const repeatingDays = {};
    WEEK_DAYS.forEach((day) => {
      repeatingDays[day] = false;
    });
    repeatInputs.forEach((input) => {
      if (input.checked) {
        repeatingDays[input.value] = true;
      }
    });
    state.draft.repeatingDays = repeatingDays;
  }
};

const render = () => {
  mainElement.innerHTML = `
    <section class="main__control control container">
      <h1 class="control__title">МЕНЕДЖЕР ЗАДАЧ</h1>
      ${createMenuTemplate(state.menu)}
    </section>
    ${createFilterTemplate(getFilterCounts(), state.filter)}
    ${createBoardTemplate({
      tasks: getFilteredTasks(),
      total: state.tasks.length,
      sort: state.sort,
      shownCount: state.shownCount,
      editingId: state.editingId,
      draft: state.draft,
    })}
  `;
};

const resetViewState = () => {
  state.filter = `all`;
  state.sort = `default`;
  state.shownCount = PAGE_SIZE;
  closeEditor();
};

const onActionClick = (evt) => {
  const target = evt.target.closest(`[data-action]`);
  if (!target) {
    return;
  }
  const action = target.dataset.action;

  if (action !== `edit` && action !== `reset`) {
    syncDraftFromForm();
  }

  switch (action) {
    case `edit`:
      evt.preventDefault();
      openEditTask(target.dataset.id);
      break;
    case `archive`:
      toggleArchive(target.dataset.id);
      break;
    case `favorite`:
      toggleFavorite(target.dataset.id);
      break;
    case `delete`:
      if (state.editingId === `new`) {
        closeEditor();
      } else if (state.editingId) {
        deleteTask(state.editingId);
      }
      break;
    case `load-more`:
      showMore();
      break;
    case `sort`:
      evt.preventDefault();
      closeEditor();
      setSort(target.dataset.sort);
      break;
    case `date-toggle`: {
      state.draft.hasDate = !state.draft.hasDate;
      if (state.draft.hasDate && !state.draft.dueDate) {
        state.draft.dueDate = toDatetimeLocalValue(new Date().toISOString());
      }
      break;
    }
    case `repeat-toggle`:
      state.draft.hasRepeat = !state.draft.hasRepeat;
      break;
    case `hashtag-delete`: {
      const tag = target.dataset.tag;
      state.draft.hashtags = state.draft.hashtags.filter((item) => item !== tag);
      break;
    }
    case `reset`:
      evt.preventDefault();
      resetToMock();
      resetViewState();
      break;
    default:
      return;
  }
  render();
};

const onChange = (evt) => {
  const target = evt.target;

  if (target.name === `control`) {
    if (target.value === `new`) {
      openNewTask();
    } else {
      closeEditor();
    }
    render();
    return;
  }

  if (target.name === `filter`) {
    closeEditor();
    setFilter(target.value);
    render();
    return;
  }

  if (!state.draft) {
    return;
  }

  syncDraftFromForm();

  if (target.name === `color`) {
    render();
  }
};

const onSubmit = (evt) => {
  if (!evt.target.matches(`.card__form`)) {
    return;
  }
  evt.preventDefault();
  syncDraftFromForm();
  saveDraft();
  render();
};

const onHashtagKeydown = (evt) => {
  if (evt.key !== `Enter`) {
    return;
  }
  const target = evt.target;
  if (!target.matches(`.card__hashtag-input`) || !state.draft) {
    return;
  }
  evt.preventDefault();
  syncDraftFromForm();
  const tag = target.value.trim().replace(/^#/, ``).toLowerCase();
  if (tag && !state.draft.hashtags.includes(tag)) {
    state.draft.hashtags.push(tag);
    render();
  }
};

initTasks();
render();

mainElement.addEventListener(`click`, onActionClick);
mainElement.addEventListener(`change`, onChange);
mainElement.addEventListener(`submit`, onSubmit);
mainElement.addEventListener(`keydown`, onHashtagKeydown);
