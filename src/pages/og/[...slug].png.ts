import type { APIRoute } from 'astro';
import { LOCALES, UI } from '@/lib/i18n';
import { PERSONA, SITE } from '@/lib/site';
import { getAllPublishedPosts } from '@/lib/content';
import { getCollection } from 'astro:content';
import { renderOgImagePng, type OgCardInput } from '@/lib/og';

export async function getStaticPaths() {
  const paths: Array<{ params: { slug: string }; props: OgCardInput }> = [];

  for (const locale of LOCALES) {
    const persona = PERSONA[locale];
    const ui = UI[locale];
    paths.push({
      params: { slug: `default-${locale}` },
      props: {
        title: `${SITE.brand} · ${persona.name}`,
        subtitle: persona.tagline,
        badge: ui.nav.home,
        locale,
      },
    });
  }

  const projects = await getCollection('projects');
  for (const project of projects) {
    const ui = UI[project.data.locale];
    paths.push({
      params: { slug: `projects-${project.data.locale}-${project.data.urlSlug}` },
      props: {
        title: project.data.title,
        subtitle: project.data.tagline,
        badge: ui.nav.projects,
        locale: project.data.locale,
      },
    });
  }

  const posts = await getAllPublishedPosts();
  for (const post of posts) {
    const ui = UI[post.data.locale];
    paths.push({
      params: { slug: `posts-${post.data.locale}-${post.data.urlSlug}` },
      props: {
        title: post.data.title,
        subtitle: post.data.description,
        badge: ui.nav.posts,
        locale: post.data.locale,
      },
    });
  }

  return paths;
}

export const GET: APIRoute = async ({ props }) => {
  const input = props as unknown as OgCardInput;
  const png = renderOgImagePng(input);
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
