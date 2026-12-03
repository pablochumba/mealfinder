import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset URLs work at the root and under a GitHub Pages repository path.
  base: './',
  build: {
    rolldownOptions: {
      input: {
        search: fileURLToPath(new URL('./index.html', import.meta.url)),
        recipe: fileURLToPath(new URL('./recipe.html', import.meta.url)),
        favorites: fileURLToPath(new URL('./favorites.html', import.meta.url)),
      },
    },
  },
});
