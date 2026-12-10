// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  security: {
    // Content Security Policy, as a <meta> tag: only the scripts and <style> blocks Astro hashed can run.
    // Inline style="" attributes are allowed (avatars, level grid, progress bar): they can't run code.
    // The build warns that 'self' doesn't cover style attributes: intended. 'self' stays for style-src,
    // in case the CSS moves back to separate files (inlineStylesheets below).
    csp: {
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
  markdown: {
    // No Markdown on this site; Shiki's inline styles would also clash with the CSP
    syntaxHighlight: false,
  },
  build: {
    // Put the CSS inside the HTML: one less request that blocks the first paint
    inlineStylesheets: 'always',
  },
});
