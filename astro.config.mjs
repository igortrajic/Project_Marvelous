// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  build: {
    // Put the CSS inside the HTML: one less request that blocks the first paint
    inlineStylesheets: 'always',
  },
});
