const mealsEndpoint = 'https://www.themealdb.com/api/json/v1/1/';
const mealImageOrigin = 'https://www.themealdb.com';

export async function searchMealsByIngredient(ingredient, signal) {
  const url = new URL('filter.php', mealsEndpoint);
  url.searchParams.set(
    'i',
    ingredient.trim().toLowerCase().replace(/\s+/g, '_'),
  );

  const meals = await fetchMeals(url, signal);
  return meals
    .filter(
      (meal) =>
        /^\d+$/.test(meal?.idMeal) &&
        typeof meal.strMeal === 'string' &&
        meal.strMeal.trim(),
    )
    .map((meal) => ({
      id: meal.idMeal,
      name: meal.strMeal.trim(),
      thumbnail: getMealImage(meal.strMealThumb, 'small'),
    }));
}

export async function getMealDetails(id) {
  const url = new URL('lookup.php', mealsEndpoint);
  url.searchParams.set('i', id);
  const meals = await fetchMeals(url);
  const meal = meals.find((item) => item?.idMeal === id);
  if (!meal) {
    return null;
  }

  const name = cleanText(meal.strMeal);
  if (!name) {
    throw new Error('TheMealDB returned a recipe without a name.');
  }

  const ingredients = [];
  // The numbered fields can have gaps. Keep each ingredient with its matching measure.
  for (let slot = 1; slot <= 20; slot++) {
    const ingredient = cleanText(meal[`strIngredient${slot}`]);
    if (ingredient) {
      ingredients.push({
        name: ingredient,
        measure: cleanText(meal[`strMeasure${slot}`]),
      });
    }
  }

  return {
    name,
    image: getMealImage(meal.strMealThumb, 'medium'),
    ingredients,
    instructions: cleanText(meal.strInstructions),
  };
}

export async function getRandomMealId(signal) {
  const meals = await fetchMeals(new URL('random.php', mealsEndpoint), signal);
  const id = meals[0]?.idMeal;
  if (typeof id !== 'string' || !/^\d+$/.test(id)) {
    throw new Error('TheMealDB did not return a random recipe ID.');
  }
  return id;
}

async function fetchMeals(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`TheMealDB returned HTTP ${response.status}.`);
  }

  const data = await response.json();
  if (data?.meals === null) {
    return [];
  }
  if (!Array.isArray(data?.meals)) {
    throw new Error('TheMealDB returned an unexpected response.');
  }
  return data.meals;
}

function cleanText(value) {
  return typeof value === 'string' ? value.trim() : '';
}

function getMealImage(value, size) {
  if (typeof value !== 'string' || !URL.canParse(value)) {
    return null;
  }

  const url = new URL(value);
  if (
    url.origin !== mealImageOrigin ||
    !url.pathname.startsWith('/images/media/meals/')
  ) {
    return null;
  }

  url.pathname = `${url.pathname}/${size}`;
  url.search = '';
  url.hash = '';
  return url.href;
}
