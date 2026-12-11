// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://zgzzgz31.github.io',
  devToolbar: {
    enabled: false,
  },
  markdown: {
    shikiConfig: {
      theme: 'github-dark-default',
      wrap: false,
    },
  },
});
