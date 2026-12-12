import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://airportrank.blog',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
});
