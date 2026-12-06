import { defineConfig } from 'vite';
import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';

const preview = process.env.DW_PREVIEW === '1';
const candidate = process.env.DW_CANDIDATE === '1';
const output = candidate ? '.candidate/site' : preview ? '.preview/site' : 'build';

export default defineConfig({
  plugins: [sveltekit({
    adapter: adapter({
      pages: output,
      assets: output,
      strict: true
    }),
    paths: { origin: 'https://duesenwissen.de' },
    prerender: { entries: ['*'] }
  })]
});
