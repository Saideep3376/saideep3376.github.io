import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    order: z.number(), // position on the home page
    period: z.string(),
    where: z.string(),
    role: z.string(),
    tools: z.array(z.string()),
    summary: z.string(), // one sentence under the title
    problem: z.string(),
    part: z.string(), // your own contribution, short version for the home page
    result: z.string(),
    demo: z.enum(['fleet', 'auv', 'dispenser', 'jetbot', 'line']),
    demoNote: z.string(), // what the simulation really runs
    loop: z.object({
      caption: z.string(),
      forward: z.array(z.string()).min(2).max(4),
      feedback: z.string(),
    }),
    links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    // Photos and videos. The section only appears once there is something in it.
    media: z
      .array(z.object({ src: z.string(), alt: z.string(), caption: z.string().optional() }))
      .default([]),
    // "What I would do differently". Hidden until written.
    lessons: z.string().optional(),
  }),
});

export const collections = { projects };
