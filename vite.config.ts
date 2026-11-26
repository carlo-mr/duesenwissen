import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';

const preview = process.env.DW_PREVIEW === '1';

export default defineConfig({
  plugins: [sveltekit({
    adapter: adapter({
      pages: preview ? '.preview/site' : 'build',
      assets: preview ? '.preview/site' : 'build',
      strict: true
    }),
    paths: { origin: 'https://duesenwissen.de' },
    prerender: { entries: ['*'] }
  })]
});
