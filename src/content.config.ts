import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One file per project in src/content/projects/.
// The markdown body of each file is the "What I did" section.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    year: z.string(),
    role: z.string(),
    link: z.string().optional(),
    summary: z.string(),
    outcome: z.string().optional(),
    cover: z.string().optional(),
    gallery: z
      .array(z.object({ image: z.string(), caption: z.string().optional() }))
      .default([]),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    published: z.boolean().default(true),
    // Shown as a tag on tiles and used for the filter buttons on the Work page.
    category: z.string().optional(),
    // The colour field of this project's page.
    tone: z.enum(['cream', 'ink', 'blue', 'violet', 'orange']).default('cream'),
  }),
});

const testimonials = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/testimonials' }),
  schema: z.object({
    name: z.string(),
    role: z.string().optional(),
    quote: z.string(),
    order: z.number().default(100),
    published: z.boolean().default(true),
  }),
});

export const collections = { projects, testimonials };
