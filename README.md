# MealFinder

MealFinder is an individual BYU–Idaho WDD 330 final project. Search and Recipe Details use TheMealDB to find meals by ingredient and show their ingredient amounts and instructions. Nutrition and favorites are planned for Week 6.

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

A separate check of `lookup.php?i=53120` returned a `meals` array with one detailed record, including category, area, instructions, and numbered ingredient and measure fields. Recipe Details uses the ID from the URL to load the record. It reads each ingredient with its matching measure and keeps the original search available through **Back to results**.

Search displays twelve results at a time and uses the small thumbnail variant. Recipe photos and search data come from [TheMealDB](https://www.themealdb.com/api.php).

The name filter narrows the ingredient results already loaded, ignoring case. Clearing the filter restores all matches. **Back to results** also restores the name filter when opening a recipe from filtered results.

**Surprise me** uses TheMealDB's random meal endpoint and opens the result in Recipe Details. The button works without an ingredient search. If a search is already active, its ingredient and name filter are available when returning from the recipe.

## USDA FoodData Central feasibility

### API checks

USDA uses a data.gov API key. The terminal tests used the public `DEMO_KEY`. On the `/fdc/v1` API, `GET` or `POST /foods/search` finds candidates by query, `GET /food/{fdcId}` looks up one record, and `GET` or `POST /foods` can look up multiple IDs. An `fdcId` identifies a specific food record. [USDA API guide](https://fdc.nal.usda.gov/api-guide/)

| Live request                                                       | Result                                                                                                                                         |
| ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /foods/search` for `egg`, `chicken`, and `tomato` (SR Legacy) | 356, 392, and 88 matches respectively. First hits included egg bagels, chicken spread, and tomato powder.                                      |
| `GET /food/171287`                                                 | Raw whole egg returned 143 kcal, 12.56 g protein, and 9.51 g fat per 100 g of edible food.                                                     |
| `GET /food/173424`                                                 | HTTP 429. The hard-boiled egg ID was verified in live search, and its nutrient values were verified separately in the USDA SR Legacy download. |
| `GET /foods/search` without a key                                  | HTTP 403 with `API_KEY_MISSING`.                                                                                                               |

The demo quota is 30 requests per hour and 50 per day per IP. USDA lists a default limit of 1,000 requests per hour per IP for registered keys. Use `X-RateLimit-Limit` and `X-RateLimit-Remaining` to monitor usage. In Week 6, handle authentication errors as configuration failures and distinguish a missing record from zero search matches. On HTTP 429, pause requests and honor `Retry-After` when provided. [USDA rate limits](https://fdc.nal.usda.gov/api-guide/#rate-limits)

### Fields and weight calculation

- Search returns `foods[]` with `fdcId`, `description`, `dataType`, and `foodCategory`. Search nutrients use `nutrientId`, `nutrientName`, `unitName`, and `value`. The full detail record uses `foodCategory.description` and `foodNutrients[]` with `nutrient.id`, `nutrient.name`, `nutrient.unitName`, and `amount`.
- For SR Legacy, use nutrient ID **1008** for energy in **kcal**, **1003** for protein in **g**, and **1004** for total fat in **g**. Energy ID 1062 is in kJ. Foundation Foods can report Atwater energy under IDs 2047 or 2048. Check the ID, unit, and reference weight before selecting one value. [USDA nutrient fields](https://fdc.nal.usda.gov/docs/Download_Field_Descriptions_Oct2020.pdf) · [Foundation Foods documentation](https://fdc.nal.usda.gov/Foundation_Foods_Documentation/)
- Raw whole egg (171287) and hard-boiled whole egg (173424) have different values. At 100 g, the SR Legacy download lists the hard-boiled record at **155 kcal, 12.58 g protein, and 10.61 g fat**. The same download lists a large egg at 50 g for both records. In the API, `foodPortions[].gramWeight` describes a portion. The nutrient values in these records are already per 100 g. Raw tomato (170457) and cooked tomato (170050) are also separate records. [USDA SR Legacy download](https://fdc.nal.usda.gov/download-datasets/)
- Start Week 6 with SR Legacy and rank candidates by ingredient, cut or edible part, and raw or cooked state. Show the USDA description. Let the user choose among credible matches when the ingredient is ambiguous. Use **Unavailable** when a nutrient or its measurement basis is missing.
- Default to **100 g** once the data are verified or normalized to a 100 g basis. Calculate `amount × requested grams ÷ reference grams`. For the tested raw egg, 50 g is 71.5 kcal and 6.28 g protein. For a value reported per serving, use that serving’s documented gram weight. A serving expressed only in milliliters needs a verified mass conversion. Convert compatible units before scaling, and reject blank, non-finite, zero, or negative weights. Round only for display. [USDA data types and weights](https://fdc.nal.usda.gov/about-us/)

### Secure hosting options for Week 6

| Option                     | Fit for GitHub Pages                                                                                                          | Complexity, cost, and quota controls                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hosted backend proxy       | Pages calls a separate HTTPS service. Keep the key in the host’s runtime environment and allow the Pages origin through CORS. | Requires a deployed server, a cache, and request throttling. A free Render web service can spin down after 15 idle minutes and is subject to usage limits. Use per-client limits and a shared upstream request budget. [Render free tier](https://render.com/docs/free)                                                                                                                                                                                                                                                                                                            |
| Serverless function        | Pages calls one HTTPS function. Keep the key in a server-side secret and allow the Pages origin through CORS.                 | A small JavaScript Cloudflare Worker avoids managing a running server. The free plan has request and CPU limits. Cache by normalized search or FDC ID and throttle requests. Cloudflare’s rate limiter is approximate and scoped to each location, so it cannot enforce a strict global USDA quota by itself. [Worker limits](https://developers.cloudflare.com/workers/platform/limits/) · [Worker secrets](https://developers.cloudflare.com/workers/configuration/secrets/) · [Worker rate limits](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/) |
| Curated USDA data download | A small, public JSON subset can be served alongside the site. It needs no key, extra hosting, or cross-origin request.        | Low runtime complexity and no live API quota to abuse. The dataset needs manual curation and refreshes and cannot cover open-ended ingredient searches. [USDA downloads](https://fdc.nal.usda.gov/download-datasets/)                                                                                                                                                                                                                                                                                                                                                              |

**Recommendation.** Use one serverless JavaScript function for live USDA searches and details. Validate query length and numeric FDC IDs, restrict upstream calls to the required USDA endpoints, and return only the fields MealFinder needs. Cache successful lookups, apply per-client limits, and handle upstream 429 responses. Recalculate grams from the data already loaded in the browser. Set CORS for the exact Pages origin and permitted local development origin, with `Vary: Origin` when responses vary by origin. CORS controls browser access and does not prevent direct requests. Keep the key out of client code, public configuration, Git history, frontend bundles, browser requests, and logs. [GitHub Pages hosting](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) · [Vite environment variables](https://vite.dev/guide/env-and-mode)

## Preview photo credits

- [Tomato shakshuka by Murat Ts.](https://unsplash.com/photos/shakshuka-in-black-skillet-breakfast-ix3nciw0FsA)
- [Avocado egg toast by David B Townsend](https://unsplash.com/photos/bread-with-egg-and-vegetable-on-white-ceramic-plate-IQSDSFO9UuI)
- [Skillet omelette by Eaters Collective](https://unsplash.com/photos/omelette-on-black-plate-6rtm6a_aVyE)
