import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects', generateId: ({ entry }) => entry.replace(/\\/g, '/').replace(/\.md$/, '') }),
  schema: z.object({
    slug: z.string(),
    index: z.string(),
    title: z.string(),
    tagline: z.string(),
    category: z.string(),
    year: z.number(),
    status: z.enum(['draft', 'published']),
    featured: z.boolean().default(false),
    client: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    links: z
      .object({
        github: z.string().optional().default(''),
        demo: z.string().optional().default(''),
        notebook: z.string().optional().default('')
      })
      .default({}),
    cover: z.string(),
    coverAlt: z.string(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional()
        })
      )
      .default([]),
    metrics: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
          note: z.string().optional()
        })
      )
      .default([]),
    seo: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        ogImage: z.string().optional()
      })
      .default({}),
    cardSummary: z.string(),
    locale: z.enum(['en', 'es'])
  })
});

export const collections = { projects };
