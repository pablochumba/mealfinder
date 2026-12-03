const ingredientEndpoint = 'https://www.themealdb.com/api/json/v1/1/filter.php';
const mealImageOrigin = 'https://www.themealdb.com';

export async function searchMealsByIngredient(ingredient, signal) {
  const url = new URL(ingredientEndpoint);
  url.searchParams.set(
    'i',
    ingredient.trim().toLowerCase().replace(/\s+/g, '_'),
  );

  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`TheMealDB returned HTTP ${response.status}.`);
  }

  const data = await response.json();
  if (data?.meals === null) {
    return [];
  }
  if (!Array.isArray(data?.meals)) {
    throw new Error('TheMealDB returned an unexpected search response.');
  }

  return data.meals
    .filter(
      (meal) =>
        /^\d+$/.test(meal?.idMeal) &&
        typeof meal.strMeal === 'string' &&
        meal.strMeal.trim(),
    )
    .map((meal) => ({
      id: meal.idMeal,
      name: meal.strMeal.trim(),
      thumbnail: getThumbnail(meal.strMealThumb),
    }));
}

function getThumbnail(value) {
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

  url.pathname = `${url.pathname}/small`;
  url.search = '';
  url.hash = '';
  return url.href;
}
