import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      urlSlug: z.string(),
      locale: z.enum(['zh-cn', 'en', 'ja']),
      categories: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      draft: z.boolean().default(false),
      math: z.boolean().default(false),
      mermaid: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      tagline: z.string(),
      description: z.string(),
      urlSlug: z.string(),
      locale: z.enum(['zh-cn', 'en', 'ja']),
      order: z.number().int().default(100),
      featured: z.boolean().default(false),
      status: z.enum(['active', 'maintained', 'experimental']).default('active'),
      category: z.enum(['desktop', 'plugin', 'cli']),
      stack: z.array(z.string()).default([]),
      repoUrl: z.url(),
      homepageUrl: z.url().optional(),
      releaseUrl: z.url().optional(),
      installLinks: z
        .array(
          z.object({
            label: z.string(),
            url: z.url(),
            primary: z.boolean().default(false),
          }),
        )
        .default([]),
      installCommand: z.string().optional(),
      icon: image().optional(),
      cover: image().optional(),
      screenshots: z
        .array(
          z.object({
            image: image(),
            alt: z.string(),
            caption: z.string().optional(),
            theme: z.enum(['light', 'dark', 'neutral']).default('neutral'),
          }),
        )
        .default([]),
      highlights: z.array(z.string()).default([]),
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/gallery' }),
  schema: ({ image }) =>
    z.object({
      title: z.object({
        'zh-cn': z.string(),
        en: z.string(),
        ja: z.string(),
      }),
      description: z.object({
        'zh-cn': z.string(),
        en: z.string(),
        ja: z.string(),
      }),
      image: image(),
      date: z.coerce.date(),
      location: z
        .object({
          'zh-cn': z.string(),
          en: z.string(),
          ja: z.string(),
        })
        .optional(),
      camera: z.string().optional(),
      lens: z.string().optional(),
      settings: z.string().optional(),
      category: z.enum(['landscape', 'artwork', 'street']).default('landscape'),
      featured: z.boolean().default(false),
      order: z.number().int().default(100),
    }),
});

export const collections = { posts, projects, gallery };
