import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getPostsForLocale } from '@/lib/content';
import { localePath, type Locale } from '@/lib/i18n';
import { PERSONA, SITE } from '@/lib/site';

export async function createLocaleRssResponse(locale: Locale, site: URL | undefined) {
  const { posts } = await getPostsForLocale(locale);
  const persona = PERSONA[locale];

  return rss({
    title: `${SITE.brand} · ${persona.name}`,
    description: persona.bio,
    site: site ?? SITE.url,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.date,
      description: post.data.description,
      link: localePath(locale, `/posts/${post.data.urlSlug}/`),
      categories: [...post.data.categories, ...post.data.tags],
    })),
    customData: `<language>${locale}</language>`,
  });
}

export const GET: APIRoute = async ({ site }) => createLocaleRssResponse('zh-cn', site);
