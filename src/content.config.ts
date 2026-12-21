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
    /** Latest release, not last commit. For upcoming ports, the latest announcement. Sets the order. */
    updated: z.coerce.date(),
    game: z.string(),
    /** Platform of the version the port is based on. Leave out if the author has not said. */
    platform: z.string().optional(),
    authors: z.array(z.string()).min(1),
    /** upcoming = announced, or still early in development. */
    stage: z.enum(['released', 'upcoming']),
    status: z.string(),
    basedOn: z.string().optional(),
    /** Does it need the player's own game files? Leave out if the author has not said. */
    ownFiles: z.boolean().optional(),
    source: z.url().optional(),
    website: z.url().optional(),
    video: z.url().optional(),
    /** Up to 3 videos of the port. Put the author's own first, then press coverage. */
    youtube: z
      .array(
        z.object({
          url: z.string().regex(/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/),
          title: z.string(),
          channel: z.string(),
        }),
      )
      .max(3)
      .default([]),
    /** Page that builds a disc image from the player's own files, in the browser. */
    onlineBuilder: z.url().optional(),
    /** Optional image in /public. Without one, a title card is drawn. */
    image: z.string().optional(),
    /** Who made the image, and the page it comes from. */
    imageCredit: z.object({ name: z.string(), url: z.url() }).optional(),
  }),
});

export const collections = { news, ports };
