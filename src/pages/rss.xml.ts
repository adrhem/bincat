import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, UI } from '../i18n/ui';
import { getBlogPosts, postSlug } from '../utils/blog';

export async function GET(context: APIContext) {
  const posts = await getBlogPosts('en');
  return rss({
    title: `${SITE.name} · ${UI.en.blog.title}`,
    description: UI.en.blog.subtitle,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${postSlug(post)}/`,
    })),
    customData: '<language>en-us</language>',
  });
}
