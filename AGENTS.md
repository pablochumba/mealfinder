# MealFinder development instructions

## Scope and references

- Apply these instructions in `wdd330/mealfinder`. MealFinder is an individual BYU–Idaho WDD 330 final project. Keep its files, Git history, dependencies, and deployment separate from Sleep Outside.
- Use the [WDD 330 final project requirements](https://byui-cse.github.io/wdd330-ww-course/week07/final-project-requirements.html) and [BYU–Idaho Web Frontend Development Standards](https://byui-cse.github.io/cse-ww-program/student/dev-standards.html) for technical and quality requirements.
- Use the W04 proposal for functionality and graphic identity, the original Excalidraw wireframes for visual structure, and the [MealFinder Trello board](https://trello.com/b/yeiCjawn/wdd-330) for task status and scheduling. Use the separate mobile export for Search and Favorites where the main Excalidraw wireframe does not show those mobile views.
- The [W01 Team Project Setup](https://byui-cse.github.io/wdd330-ww-course/week01/team.html) informs the npm, linting, formatting, and small-commit workflow. Its team collaboration, starter repository, and Render setup belong to Sleep Outside.
- Explain any conflict between the references before changing the project. Follow the user's currently authorized stage, wait for explicit direction before advancing, and get approval for redesigns or new features. Apply relevant quality checks as the work is built.

## Application and file organization

- Use HTML5, CSS3, and vanilla JavaScript ES modules. Use npm and Vite for development and building. Keep JavaScript frameworks, runtime libraries, and CSS frameworks out of MealFinder.
- Use lowercase, meaningful names without spaces or special characters apart from hyphens and normal file extensions. Keep the established structure and add files only when needed.
- Keep the Search, Recipe Details, and Favorites entry pages in `index.html`, `recipe.html`, and `favorites.html`. Keep shared styles in `css/styles.css` and images in `assets/`.
- Keep TheMealDB requests in `js/meals.js`, USDA lookup and calculations in `js/nutrition.js`, search controls and result rendering in `js/search.js`, recipe details and ingredient selection in `js/recipe.js`, and favorites storage and display in `js/favorites.js`. Keep storage logic separate from DOM updates within the favorites module.
- The final site must use at least two external APIs, including one other than OpenWeatherMap. MealFinder uses TheMealDB and USDA FoodData Central. Include static HTML, dynamically generated markup, and meaningful CSS animation. Every feature exposed as functional must work. Clearly label any unfinished feature shown in a staged prototype.

## HTML, CSS, and accessibility

- Put `<!DOCTYPE html>` first, declare English on `<html>`, put `<meta charset="utf-8">` first inside `<head>`, and include the responsive viewport meta tag. Give every page a unique descriptive title, a page-specific meta description, and accurate author metadata. Load CSS from external stylesheets in the intended order.
- Use semantic elements and exactly one descriptive `<h1>` per page. Make it consistent with the page title and keep the remaining headings in order. Keep IDs unique on each page. Give form controls accessible labels, keep keyboard focus visible, and verify link destinations.
- Use mobile-first layouts, with Flexbox or Grid where appropriate. Prefer class selectors and keep specificity and repetition low. Check spacing, alignment, typography, and consistency across pages. Prevent horizontal overflow and unintended blank space at narrow and wide widths.
- Define the design colors as CSS custom properties. Use deep green `#245C3B`, warm orange `#F28C28`, white `#FFFFFF`, charcoal `#252D27`, and DM Sans. Use white for the main background, green for navigation and primary actions, and orange for secondary actions and saved states. Measure WCAG AA contrast, with at least 4.5:1 for normal text and 3:1 for large text. Respect `prefers-reduced-motion` in animations.
- Write interface text in English and proofread it. Give informative images useful alt text and decorative images `alt=""`. Preserve aspect ratios, size and compress images for their display dimensions, prefer WebP or AVIF where suitable, and lazy-load below-the-fold images when appropriate. Reuse the original MealFinder logo and retain its design when optimizing it.
- Keep each page below **500 kB transferred**, as measured in the browser DevTools Network panel. Check actual page loads with representative content, including recipe thumbnails. Minimize dependencies and requests.

## JavaScript and data

- Use meaningful camelCase names, `const` by default, and `let` for reassignment. Keep functions focused, avoid unnecessary globals and abstractions, and comment where the reason for a decision would otherwise be unclear. Remove unused code and debugging console output before publishing.
- Use `fetch` with `async`/`await`, check HTTP responses, and handle loading, empty results, invalid input, and errors. Treat external responses as untrusted. Insert text through safe DOM APIs and handle missing fields explicitly.
- Use `localStorage` for favorite recipe IDs, names, and image URLs. Handle unavailable or malformed stored data. Saving must keep the reader on the current recipe page. Validate USDA food descriptions and nutrient units before calculating values for a selected weight. Display missing nutrients as unavailable.
- Keep private API keys server-side. Keep credentials out of source, Git history, browser-visible requests, and production assets. Frontend `VITE_` variables are public. Use the Week 5 USDA feasibility work to evaluate server-side options before introducing infrastructure.

## Workflow and verification

- Configure ESLint and Prettier as development dependencies in the next authorized stage that changes tooling or application code. Provide npm scripts for development, formatting, linting, and production builds. Before each commit, run formatting, ESLint, and the checks relevant to the changes. Keep commits small and descriptive.
- Keep the Week 5 scope focused on the three-page prototype, ingredient search, dynamic recipe cards, TheMealDB checks, USDA feasibility, and a testable deployment. Week 6 covers full recipe details, the name filter, Surprise me, nutrition and grams, and favorites. Week 7 covers final refinement, validation, and deployment verification. Check the existing Trello cards for the latest schedule.
- At the end of each authorized stage, run applicable checks using ESLint, the [W3C HTML Validator](https://validator.w3.org/), the [W3C CSS Validator](https://jigsaw.w3.org/css-validator/), browser DevTools, and Lighthouse for accessibility, performance, best practices, and SEO. Check desktop and mobile layouts, keyboard navigation, console errors, and transferred size. Address accessibility findings and review warnings. Verify all three production pages and their assets under the intended deployment path when testing a build or release.
- Record the checks actually run, their results, and anything pending or blocked. Verify source and live URLs before including them in a submission. Update existing Trello cards based on verified progress and keep unfinished work open. Record real learning experiences with evidence the student can review and personalize.
