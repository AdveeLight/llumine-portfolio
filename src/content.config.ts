import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// The editor can save an unused choice as an empty string; treat that as "not set".
const blank = <T extends z.ZodTypeAny>(s: T) => z.preprocess((v) => (v === '' ? undefined : v), s.optional());

const img = z.object({
  image: z.string(),
  alt: z.string().optional(),
  caption: z.string().optional(),
  background: z.string().optional(),
});
const section = z.object({
  type: z.enum(['statement', 'text', 'media', 'gallery', 'poster', 'palette', 'quote']),
  label: z.string().optional(),
  text: z.string().optional(),
  heading: z.string().optional(),
  body: z.string().optional(),
  image: z.string().optional(),
  alt: z.string().optional(),
  caption: z.string().optional(),
  video: z.string().optional(),
  poster: z.string().optional(),
  size: blank(z.enum(['full', 'inset'])),
  ratio: blank(z.enum(['natural', 'wide', 'square', 'tall'])),
  background: z.string().optional(),
  images: z.array(img).optional(),
  layout: blank(z.enum(['two', 'three', 'collage'])),
  words: z.string().optional(),
  title: z.string().optional(),
  colors: z.array(z.object({ name: z.string(), hex: z.string(), note: z.string().optional() })).optional(),
  quote: z.string().optional(),
  name: z.string().optional(),
  role: z.string().optional(),
  photo: z.string().optional(),
});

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
    // The client's own brand colour (hex). When set, it becomes the page colour.
    brandColor: z.string().optional(),
    textMode: z.enum(['auto', 'light', 'dark']).default('auto'),
    // Optional big headline for the page (for example "Introducing Iru").
    headline: z.string().optional(),
    // Optional logo shown large at the top instead of a text headline.
    logo: z.string().optional(),
    // "Our role" lists at the end of the page.
    roles: z.array(z.object({ group: z.string(), items: z.array(z.string()).default([]) })).default([]),
    // The case study itself, built from blocks.
    sections: z.array(section).default([]),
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
