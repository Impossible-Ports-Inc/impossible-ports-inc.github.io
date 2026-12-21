import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
  }),
});

const ports = defineCollection({
  loader: glob({ base: './src/content/ports', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Last commit or release, whichever is newer. Drives the sort order. */
    updated: z.coerce.date(),
    game: z.string(),
    /** Platform of the version the port is based on. */
    platform: z.string(),
    authors: z.array(z.string()).min(1),
    /** upcoming = announced or in development, nothing for players to try yet. */
    stage: z.enum(['released', 'upcoming']),
    status: z.string(),
    basedOn: z.string().optional(),
    ownFiles: z.boolean().default(true),
    source: z.url().optional(),
    website: z.url().optional(),
    /** Page that builds a disc image from the player's own files, in the browser. */
    onlineBuilder: z.url().optional(),
    /** Optional image in /public. Without one, a title card is drawn. */
    image: z.string().optional(),
  }),
});

export const collections = { news, ports };
