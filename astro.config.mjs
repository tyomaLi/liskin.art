import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://liskin.art',
  output: 'static',
  trailingSlash: 'always',
  build: { inlineStylesheets: 'never' },
  vite: { build: { sourcemap: false } },
});
