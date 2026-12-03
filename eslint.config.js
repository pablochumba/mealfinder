import js from '@eslint/js';

export default [
  { ignores: ['dist/'] },
  js.configs.recommended,
  {
    files: ['js/**/*.js'],
    languageOptions: {
      globals: {
        AbortController: 'readonly',
        document: 'readonly',
        fetch: 'readonly',
        URL: 'readonly',
        URLSearchParams: 'readonly',
        window: 'readonly',
      },
    },
  },
];
