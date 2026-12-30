import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { SITE, UI } from '../../i18n/ui';
import { getBlogPosts, postSlug } from '../../utils/blog';

export async function GET(context: APIContext) {
  const posts = await getBlogPosts('es');
  return rss({
    title: `${SITE.name} · ${UI.es.blog.title}`,
    description: UI.es.blog.subtitle,
    site: context.site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/es/blog/${postSlug(post)}/`,
    })),
    customData: '<language>es-mx</language>',
  });
}
