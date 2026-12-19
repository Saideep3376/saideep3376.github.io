import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const media = z.object({
  src: z.string().optional(), // leave empty to show a placeholder
  alt: z.string(),
  caption: z.string().optional(),
  type: z.enum(['image', 'video']).default('image'),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    period: z.string(), // shown as-is, e.g. "Jul 2024 – Jun 2025"
    date: z.coerce.date(), // used for sorting (end or most recent date)
    context: z.string(), // where / with whom
    role: z.string().optional(),
    category: z.enum(['Robotics', 'Control', 'Embedded', 'Automation', 'AI']),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    highlights: z.array(z.string()).default([]), // short metric chips
    cover: media.optional(),
    gallery: z.array(media).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
  }),
});

const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '**/[^_]*.md' }),
  schema: z.object({
    role: z.string(),
    org: z.string(),
    orgShort: z.string().optional(),
    location: z.string(),
    period: z.string(),
    date: z.coerce.date(),
    kind: z.enum(['Research', 'Industry', 'Leadership']),
    url: z.string().optional(),
  }),
});

export const collections = { projects, experience };
