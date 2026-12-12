import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE } from '../consts';
import { getPosts } from '../lib/posts';

export async function GET(context: APIContext) {
  const blog = (await getPosts('blog')).map((p) => ({ ...p.data, link: `/blog/${p.id}/` }));
  const essays = (await getPosts('essays')).map((p) => ({ ...p.data, link: `/essays/${p.id}/` }));
  const items = [...blog, ...essays]
    .sort((a, b) => b.date.valueOf() - a.date.valueOf())
    .map(({ title, description, date, link }) => ({ title, description, pubDate: date, link }));

  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site!,
    items,
  });
}
