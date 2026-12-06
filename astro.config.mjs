// @ts-check
import { defineConfig } from 'astro/config';
import { copySampleChapters } from './scripts/copy-chapters.mjs';

// GitHub Pages project site:
// https://lf-lang.github.io/deterministic-concurrency/
// For a custom domain, set `site` to that origin and remove `base`.
copySampleChapters();

export default defineConfig({
  site: 'https://lf-lang.github.io',
  base: '/deterministic-concurrency',
});
