import { defineConfig } from 'astro/config';
import unocss from '@unocss/astro';
import mdx from '@astrojs/mdx';
import remarkMath from 'remark-math';
import remarkGfm from 'remark-gfm';
import rehypeTypst from '@myriaddreamin/rehype-typst';
import { rehypeWrapMath } from './src/plugins/rehype-wrap-math.mjs';

import vercel from '@astrojs/vercel';

export default defineConfig({
  integrations: [
    unocss(),
    mdx({
      remarkPlugins: [remarkGfm, remarkMath],
      rehypePlugins: [rehypeTypst, rehypeWrapMath],
    }),
  ],

  adapter: vercel(),
});