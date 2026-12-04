import { getMealDetails } from './meals.js';

const params = new URLSearchParams(window.location.search);
const mealId = params.get('id');
const ingredient = params.get('ingredient');
const backLink = document.querySelector('#back-to-results');
const status = document.querySelector('#recipe-status');

if (ingredient?.trim()) {
  const searchParams = new URLSearchParams({ ingredient });
  const nameFilter = params.get('name')?.trim();
  if (nameFilter) {
    searchParams.set('name', nameFilter);
  }
  backLink.href = `./index.html?${searchParams}`;
} else {
  document.querySelector('#recipe-back-label').textContent = 'Back to search';
}

async function loadRecipe() {
  if (mealId === null) {
    status.textContent = 'Choose a recipe from Search to see its details.';
    return;
  }
  if (!/^\d+$/.test(mealId)) {
    status.textContent =
      'This recipe link is invalid. Choose a recipe from Search.';
    return;
  }

  status.textContent = 'Loading recipe…';
  try {
    const meal = await getMealDetails(mealId);
    if (!meal) {
      status.textContent =
        'Recipe not found. Choose another recipe from Search.';
      return;
    }

    renderRecipe(meal);
    status.textContent = `Loaded ${meal.name}.`;
    status.classList.add('visually-hidden');
  } catch {
    status.textContent =
      'Couldn’t load this recipe. Reload the page to try again.';
  }
}

function renderRecipe(meal) {
  document.querySelector('#recipe-title').textContent = meal.name;
  document.title = `${meal.name} | MealFinder`;
  renderImage(meal);

  const ingredientList = document.querySelector('#recipe-ingredients');
  for (const ingredient of meal.ingredients) {
    const row = document.createElement('li');
    row.className = 'ingredient-row';
    const name = document.createElement('span');
    name.textContent = ingredient.name;
    row.append(name);
    if (ingredient.measure) {
      const measure = document.createElement('span');
      measure.className = 'ingredient-measure';
      measure.textContent = ingredient.measure;
      row.append(' ', measure);
    }
    ingredientList.append(row);
  }
  ingredientList.hidden = meal.ingredients.length === 0;
  document.querySelector('#ingredients-unavailable').hidden =
    !ingredientList.hidden;

  const instructions = document.querySelector('#recipe-steps');
  for (const line of meal.instructions.split(/\r\n?|\n/)) {
    if (line.trim()) {
      const step = document.createElement('p');
      step.textContent = line.trim();
      instructions.append(step);
    }
  }
  if (!instructions.children.length) {
    instructions.textContent =
      'Cooking instructions are unavailable for this recipe.';
  }

  for (const element of document.querySelectorAll('[data-recipe-content]')) {
    element.hidden = false;
  }
}

function renderImage(meal) {
  if (!meal.image) {
    return;
  }

  const placeholder = document.querySelector('#recipe-photo-placeholder');
  const image = document.createElement('img');
  image.className = 'food-photo';
  image.alt = meal.name;
  image.width = 320;
  image.height = 240;
  image.addEventListener('error', () => image.replaceWith(placeholder), {
    once: true,
  });
  placeholder.replaceWith(image);
  image.src = meal.image;
}

loadRecipe();
