import { defineCollection } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

const categorias = ['estrategia', 'gestao', 'lideranca', 'tendencias', 'radar'] as const;

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: z.object({
    titulo: z.string(),
    resumo: z.string(),
    data: z.coerce.date(),
    categoria: z.enum(categorias),
    tags: z.array(z.string()).default([]),
    destaque: z.boolean().default(false),
    rascunho: z.boolean().default(false),
    capa: z.string().optional(),
  }),
});

const leituras = defineCollection({
  loader: file('src/data/leituras.yaml'),
  schema: z.object({
    titulo: z.string(),
    autor: z.string(),
    tema: z.string(),
    porque: z.string(),
    // Código do livro na Amazon (ASIN/ISBN-10), ex.: 8535932674. Opcional.
    asin: z.string().optional(),
    capa: z.string().optional(),
    destaque: z.boolean().default(false),
    ordem: z.number().default(999),
    // Seção da estante: gestao | vendas | desenvolvimento (ver CATEGORIAS_LEITURA em src/config.ts)
    categoria: z.enum(['gestao', 'vendas', 'desenvolvimento']).default('desenvolvimento'),
    nota: z.string().optional(),
    link: z.string().optional(),
  }),
});

const podcasts = defineCollection({
  loader: file('src/data/podcasts.yaml'),
  schema: z.object({
    nome: z.string(),
    tema: z.string(),
    porque: z.string(),
    link: z.string().optional(),
  }),
});

const videos = defineCollection({
  loader: file('src/data/videos.yaml'),
  schema: z.object({
    titulo: z.string(),
    youtubeId: z.string(),
    data: z.coerce.date(),
    resumo: z.string().optional(),
  }),
});

const newsletter = defineCollection({
  loader: file('src/data/newsletter.yaml'),
  schema: z.object({
    titulo: z.string(),
    data: z.coerce.date(),
    resumo: z.string(),
    link: z.string(),
  }),
});

export const collections = { artigos, leituras, podcasts, videos, newsletter };
