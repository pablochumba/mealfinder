# MealFinder

MealFinder is an individual BYU–Idaho WDD 330 final project. Search finds recipes by ingredient through TheMealDB. Recipe details, nutrition, and favorites are planned for Week 6.

## Run locally

Use Node.js 20.19+ in the 20.x series, 22.13+ in the 22.x series, or 24 and later. From the MealFinder folder, run:

```sh
npm ci
npm run dev
```

Run `npm run format` to format the source, `npm run format:check` to verify formatting, and `npm run lint` to check JavaScript before committing.

Open the URL Vite prints and search for an ingredient such as chicken or egg. Search results link to the Recipe Details page with the meal ID. Favorites still shows sample cards for layout review.

To build and preview the production files locally:

```sh
npm run build
npm run preview
```

## Project structure

- index.html, recipe.html, and favorites.html are the three page entry points.
- css/styles.css contains shared styles and the proposal palette.
- js/search.js, js/recipe.js, and js/favorites.js are page modules.
- js/meals.js handles TheMealDB requests. js/nutrition.js is reserved for USDA lookup and calculation logic.
- assets/ contains the original logo, the DM Sans font with its license, and temporary sample recipe photos.
- vite.config.js builds the three pages into dist/ with relative asset paths for future GitHub Pages hosting.

Keep any future private API key server-side. Vite exposes variables prefixed with VITE_ to the browser.

## TheMealDB response notes

Ingredient search uses `filter.php?i=egg`. A successful response contains a `meals` array with `idMeal`, `strMeal`, and `strMealThumb` for each card. In the Stage 3 checks, chicken returned 20 records (including Brown Stew Chicken, ID `52940`), egg returned 111 (including Æbleskiver, ID `53120`), and an unknown ingredient returned HTTP 200 with `{"meals":null}`. Counts can change as TheMealDB updates its data.

A separate check of `lookup.php?i=53120` returned a `meals` array with one detailed record, including category, area, instructions, and numbered ingredient and measure fields. The Recipe Details page reads the ID from the URL so that Week 6 can use it to request that record.

Search displays twelve results at a time and uses the small thumbnail variant. Recipe photos and search data come from [TheMealDB](https://www.themealdb.com/api.php).

## Preview photo credits

- [Tomato shakshuka by Murat Ts.](https://unsplash.com/photos/shakshuka-in-black-skillet-breakfast-ix3nciw0FsA)
- [Avocado egg toast by David B Townsend](https://unsplash.com/photos/bread-with-egg-and-vegetable-on-white-ceramic-plate-IQSDSFO9UuI)
- [Skillet omelette by Eaters Collective](https://unsplash.com/photos/omelette-on-black-plate-6rtm6a_aVyE)
