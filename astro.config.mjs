import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// <lastmod> for blog posts, from each post's updatedDate (or publishedDate) frontmatter.
function postDate(slug) {
  try {
    const src = fs.readFileSync(`src/content/blog/${slug}.md`, 'utf-8');
    const fm = src.split(/^---\s*$/m)[1] ?? '';
    const pick = (k) => (fm.match(new RegExp(`^${k}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm')) ?? [])[1];
    return pick('updatedDate') ?? pick('publishedDate');
  } catch {
    return undefined;
  }
}

export default defineConfig({
  site: 'https://wenatcheewellpros.com',
  integrations: [sitemap({
    serialize(item) {
      const m = item.url.match(/\/blog\/([^/]+)\/$/);
      const d = m && postDate(m[1]);
      if (d) item.lastmod = new Date(`${d}T12:00:00Z`).toISOString();
      return item;
    },
  })],
});
