import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postura = z.object({
  letra: z.string(),
  titulo: z.string(),
});

const ronda = z.object({
  numero: z.number(),
  apertura: z.string(),
  cierre: z.string(),
});

const debateEntry = z.object({
  entryType: z.literal('debate'),
  titulo: z.string(),
  slug: z.string(),
  fecha: z.string(),
  descripcion: z.string().optional(),
  posturas: z.array(postura).min(2).max(2),
  rondas: z.array(ronda),
});

const ponenciaEntry = z.object({
  entryType: z.literal('ponencia'),
  debate: z.string(),
  postura: z.string(),
  intervencion: z.string(),
  tipo: z.string(),
  orden: z.number(),
  titulo: z.string().optional(),
});

const debate = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: 'src/content/debate' }),
  schema: z.discriminatedUnion('entryType', [debateEntry, ponenciaEntry]),
});

export const collections = { debate };
