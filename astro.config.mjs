import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://kindergouello.github.io',
  base: '/',
  output: 'static',
  integrations: [mdx()],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "src/styles/variables.scss" as *;`
        }
      }
    }
  }
});
