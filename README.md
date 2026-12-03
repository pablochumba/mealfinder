# MealFinder

MealFinder is an individual BYU–Idaho WDD 330 final project. It will help home cooks find recipes by ingredient, look up ingredient nutrition, and save recipes. Stage 1 sets up the project and page navigation.

## Run locally

Use Node.js 20.19+ in the 20.x series, 22.13+ in the 22.x series, or 24 and later. From the MealFinder folder, run:

```sh
npm ci
npm run dev
```

Run `npm run format` to format the source, `npm run format:check` to verify formatting, and `npm run lint` to check JavaScript before committing.

Open the URL Vite prints. Search is the home page, Favorites is in the header, and the Recipe Details shell is available at /recipe.html.

To build and preview the production files locally:

```sh
npm run build
npm run preview
```

## Project structure

- index.html, recipe.html, and favorites.html are the three page entry points.
- css/styles.css contains shared styles and the proposal palette.
- js/search.js, js/recipe.js, and js/favorites.js are page modules.
- js/meals.js and js/nutrition.js are reserved for the external API logic.
- assets/ contains the optimized logo from the W04 proposal.
- vite.config.js builds the three pages into dist/ with relative asset paths for future GitHub Pages hosting.

Keep any future private API key server-side. Vite exposes variables prefixed with VITE_ to the browser.
