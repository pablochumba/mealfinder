import { getRandomMealId, searchMealsByIngredient } from './meals.js';

const batchSize = 12;
const form = document.querySelector('.ingredient-form');
const ingredientInput = document.querySelector('#ingredient');
const nameFilter = document.querySelector('#recipe-filter');
const surpriseButton = document.querySelector('#surprise-me');
const surpriseStatus = document.querySelector('#surprise-status');
const status = document.querySelector('#search-status');
const results = document.querySelector('#recipe-results');
const showMore = document.querySelector('#show-more');

let activeSearch;
let activeSurprise;
let meals = [];
let filteredMeals = [];
let shownCount = 0;
let ingredient = '';

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  activeSurprise?.abort();
  surpriseStatus.textContent = '';
  activeSearch?.abort();
  activeSearch = null;
  meals = [];
  filteredMeals = [];
  shownCount = 0;
  nameFilter.disabled = true;
  results.replaceChildren();
  results.removeAttribute('aria-busy');
  showMore.hidden = true;

  const nextIngredient = ingredientInput.value.trim();
  if (nextIngredient.toLowerCase() !== ingredient.toLowerCase()) {
    nameFilter.value = '';
  }
  ingredient = nextIngredient;
  if (!ingredient) {
    ingredientInput.setAttribute('aria-invalid', 'true');
    ingredientInput.setAttribute('aria-describedby', 'search-status');
    setStatus('Enter an ingredient before searching.', 'invalid');
    ingredientInput.focus();
    return;
  }

  ingredientInput.value = ingredient;
  ingredientInput.removeAttribute('aria-invalid');
  ingredientInput.removeAttribute('aria-describedby');
  const controller = new AbortController();
  activeSearch = controller;
  results.setAttribute('aria-busy', 'true');
  setStatus(`Looking for recipes with “${ingredient}”…`, 'loading');

  try {
    const matches = await searchMealsByIngredient(
      ingredient,
      controller.signal,
    );
    // A response can finish just before a new search aborts the previous request.
    if (controller.signal.aborted) {
      return;
    }

    meals = matches;
    if (meals.length === 0) {
      setStatus(
        `No recipes found for “${ingredient}”. Try another ingredient.`,
        'empty',
      );
      return;
    }

    nameFilter.disabled = false;
    applyNameFilter();
  } catch {
    if (!controller.signal.aborted) {
      setStatus('Recipes couldn’t load. Please try again.', 'error');
    }
  } finally {
    if (activeSearch === controller) {
      results.removeAttribute('aria-busy');
      activeSearch = null;
    }
  }
});

surpriseButton.addEventListener('click', async () => {
  if (activeSurprise) {
    return;
  }

  const controller = new AbortController();
  activeSurprise = controller;
  surpriseButton.setAttribute('aria-disabled', 'true');
  surpriseStatus.textContent = 'Finding a random recipe…';

  try {
    const id = await getRandomMealId(controller.signal);
    if (!controller.signal.aborted) {
      surpriseStatus.textContent = '';
      window.location.assign(recipeUrl(id));
    }
  } catch {
    if (!controller.signal.aborted) {
      surpriseStatus.textContent =
        'Couldn’t find a random recipe. Please try again.';
    }
  } finally {
    activeSurprise = null;
    surpriseButton.removeAttribute('aria-disabled');
  }
});

nameFilter.addEventListener('input', applyNameFilter);

showMore.addEventListener('click', () => {
  const firstNewCard = shownCount;
  displayNextBatch();
  results.children[firstNewCard]?.querySelector('a').focus();
});

function setStatus(message, state) {
  status.textContent = message;
  status.dataset.state = state;
}

function applyNameFilter() {
  const query = nameFilter.value.trim();
  const needle = query.toLowerCase();
  filteredMeals = needle
    ? meals.filter((meal) => meal.name.toLowerCase().includes(needle))
    : meals;
  shownCount = 0;
  results.replaceChildren();

  if (filteredMeals.length === 0) {
    showMore.hidden = true;
    setStatus(`No recipe names match “${query}”.`, 'filter-empty');
    return;
  }
  displayNextBatch();
}

function displayNextBatch() {
  const batch = filteredMeals.slice(shownCount, shownCount + batchSize);
  for (const meal of batch) {
    results.append(createCard(meal));
  }

  shownCount += batch.length;
  showMore.hidden = shownCount >= filteredMeals.length;
  const unit = filteredMeals.length === 1 ? 'recipe' : 'recipes';
  const query = nameFilter.value.trim();
  const match = query ? ` matching “${query}”` : '';
  setStatus(
    `Showing ${shownCount} of ${filteredMeals.length} ${unit} for “${ingredient}”${match}.`,
    'success',
  );
}

function createCard(meal) {
  const card = document.createElement('article');
  card.className = 'recipe-card';

  if (meal.thumbnail) {
    const image = document.createElement('img');
    image.className = 'food-photo';
    image.alt = '';
    image.width = 320;
    image.height = 240;
    image.loading = 'lazy';
    image.addEventListener(
      'error',
      () => image.replaceWith(createPhotoPlaceholder()),
      { once: true },
    );
    image.src = meal.thumbnail;
    card.append(image);
  } else {
    card.append(createPhotoPlaceholder());
  }

  const body = document.createElement('div');
  body.className = 'card-body';
  const title = document.createElement('h3');
  title.textContent = meal.name;
  const actions = document.createElement('div');
  actions.className = 'card-actions';
  const link = document.createElement('a');
  link.className = 'button';
  link.textContent = 'View recipe';
  link.setAttribute('aria-label', `View recipe: ${meal.name}`);
  link.href = recipeUrl(meal.id);

  actions.append(link);
  body.append(title, actions);
  card.append(body);
  return card;
}

function recipeUrl(id) {
  const params = new URLSearchParams({ id });
  if (ingredient) {
    params.set('ingredient', ingredient);
    const query = nameFilter.value.trim();
    if (query) {
      params.set('name', query);
    }
  }
  return `./recipe.html?${params}`;
}

function createPhotoPlaceholder() {
  const placeholder = document.createElement('div');
  placeholder.className = 'food-photo photo-placeholder';
  placeholder.textContent = 'Photo unavailable';
  return placeholder;
}

const searchParams = new URLSearchParams(window.location.search);
const previousIngredient = searchParams.get('ingredient')?.trim();
if (previousIngredient) {
  ingredient = previousIngredient;
  ingredientInput.value = ingredient;
  nameFilter.value = searchParams.get('name') ?? '';
  form.requestSubmit();
}
