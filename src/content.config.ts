import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    locale: z.enum(['pt', 'en']),
    kind: z.string(),
    title: z.string(),
    description: z.string(),
    tags: z.array(z.string()),
    // Tecnologias usadas, mostradas numa linha discreta no fim do estudo de caso.
    stack: z.array(z.string()).optional(),
    caseStudy: z.boolean().default(false),
    translationKey: z.string().optional(),
    demoUrl: z.string().url().startsWith('https://').optional(),
    sourceUrl: z.string().url().startsWith('https://').optional(),
    video: z.object({ src: z.string(), poster: z.string().optional(), title: z.string(), width: z.number().int().positive(), height: z.number().int().positive() }).optional(),
    images: z.array(z.object({ src: z.string(), alt: z.string(), width: z.number().int().positive().optional(), height: z.number().int().positive().optional() })).optional(),
  }),
});

export const collections = { projects };
