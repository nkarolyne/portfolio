import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// Staging em subpasta até ter domínio (PLAN §8.1). Domínio: trocar site, remover base.
export default defineConfig({
  site: 'https://nkarolyne.github.io',
  base: '/portfolio',
  integrations: [mdx()],
});
