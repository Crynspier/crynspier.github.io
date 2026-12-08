import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://crynspier.github.io',
  output: 'static',
  build: {
    assets: '_astro',
    inlineStylesheets: 'always',
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
