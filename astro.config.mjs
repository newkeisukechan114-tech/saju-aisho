import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeCtaMid from './src/lib/rehype-cta-mid.mjs';

// ドメインを取得したら site を書き換えてください（sitemap と canonical に使われます）
export default defineConfig({
  site: 'https://saju-aisho.com',
  integrations: [sitemap({ filter: (page) => !page.includes('/th/') })],
  trailingSlash: 'ignore',
  // 記事の本文中の案内（PR）を差し込む（対象の記事と文章は src/data/cta-mid.mjs）
  markdown: { rehypePlugins: [rehypeCtaMid] },
});
