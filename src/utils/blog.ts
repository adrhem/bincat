import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/ui';

export type BlogEntry = CollectionEntry<'blog'>;

export function postLocale(entry: BlogEntry): Locale {
  return entry.id.startsWith('es/') ? 'es' : 'en';
}

export function postSlug(entry: BlogEntry): string {
  return entry.id.replace(/^(en|es)\//, '');
}

export async function getBlogPosts(locale: Locale): Promise<BlogEntry[]> {
  const entries = await getCollection('blog', (entry) => {
    if (entry.data.draft && import.meta.env.PROD) return false;
    return postLocale(entry) === locale;
  });
  return entries.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}
