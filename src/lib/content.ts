import { getCollection, type CollectionEntry } from 'astro:content';
import { LOCALES, localePath, type Locale } from './i18n';

export type PostEntry = CollectionEntry<'posts'>;
export type ProjectEntry = CollectionEntry<'projects'>;
export type GalleryEntry = CollectionEntry<'gallery'>;

export async function getAllPublishedPosts(): Promise<PostEntry[]> {
  const all = await getCollection('posts', ({ data }) => !data.draft);
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getPostsForLocale(locale: Locale): Promise<{
  posts: PostEntry[];
  fallbackSlugs: Set<string>;
}> {
  const all = await getAllPublishedPosts();
  const bySlug = new Map<string, Map<Locale, PostEntry>>();

  for (const post of all) {
    let map = bySlug.get(post.data.urlSlug);
    if (!map) {
      map = new Map<Locale, PostEntry>();
      bySlug.set(post.data.urlSlug, map);
    }
    map.set(post.data.locale, post);
  }

  const posts: PostEntry[] = [];
  const fallbackSlugs = new Set<string>();

  for (const [slug, map] of bySlug.entries()) {
    const exact = map.get(locale);
    if (exact) {
      posts.push(exact);
      continue;
    }
    // Keep posts readable across locales even when only zh-cn translation exists
    const fallback = map.get('zh-cn') ?? map.get('en') ?? map.get('ja');
    if (fallback && locale === 'zh-cn') {
      posts.push(fallback);
    } else if (fallback) {
      // Only expose exact locale posts in non-default locale lists?
      // Wait: keeping zh-cn fallback visible or showing exact posts?
      // Let's include exact locale posts first, and track if zh-cn fallback exists if needed.
      void slug;
    }
  }

  // Re-evaluate: only show posts written in `locale`, PLUS expose all posts in `zh-cn`
  // Actually if a user browses `/en/posts/`, showing English posts (and noting zh-cn-only posts optionally, or showing exact locale posts)
  // Wait: let's return exact locale posts, sorted by date desc.
  const exactPosts = all
    .filter((p) => p.data.locale === locale)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

  return { posts: exactPosts, fallbackSlugs };
}

export async function getPostAlternates(slug: string): Promise<Partial<Record<Locale, string>>> {
  const all = await getAllPublishedPosts();
  const matching = all.filter((p) => p.data.urlSlug === slug);
  const alternates: Partial<Record<Locale, string>> = {};

  for (const locale of LOCALES) {
    const found = matching.find((p) => p.data.locale === locale);
    if (found) {
      alternates[locale] = localePath(locale, `/posts/${slug}/`);
    }
  }

  return alternates;
}

export async function getTagsForLocale(
  locale: Locale,
): Promise<Array<{ tag: string; count: number }>> {
  const { posts } = await getPostsForLocale(locale);
  const counts = new Map<string, number>();

  for (const post of posts) {
    for (const tag of post.data.tags) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}

export async function getRelatedPosts(
  current: PostEntry,
  limit = 3,
): Promise<PostEntry[]> {
  const { posts } = await getPostsForLocale(current.data.locale);
  const currentTags = new Set(current.data.tags);

  return posts
    .filter((p) => p.data.urlSlug !== current.data.urlSlug)
    .map((p) => {
      const overlap = p.data.tags.filter((t) => currentTags.has(t)).length;
      return { post: p, overlap };
    })
    .sort((a, b) => b.overlap - a.overlap || b.post.data.date.getTime() - a.post.data.date.getTime())
    .slice(0, limit)
    .map((x) => x.post);
}

export async function getProjectsForLocale(locale: Locale): Promise<ProjectEntry[]> {
  const all = await getCollection('projects', ({ data }) => data.locale === locale);
  return all.sort((a, b) => a.data.order - b.data.order);
}

export async function getProjectAlternates(slug: string): Promise<Partial<Record<Locale, string>>> {
  const all = await getCollection('projects', ({ data }) => data.urlSlug === slug);
  const alternates: Partial<Record<Locale, string>> = {};

  for (const locale of LOCALES) {
    if (all.some((p) => p.data.locale === locale)) {
      alternates[locale] = localePath(locale, `/projects/${slug}/`);
    }
  }

  return alternates;
}

export async function getGalleryItems(): Promise<GalleryEntry[]> {
  const all = await getCollection('gallery');
  return all.sort((a, b) => a.data.order - b.data.order || b.data.date.getTime() - a.data.date.getTime());
}
