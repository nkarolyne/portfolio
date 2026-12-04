import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Frontmatter dos cases (corpo vem na F3). Texto: docs/CONTENT.md §2.2. Fato sem fonte = marcador.
const work = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/work' }),
  schema: ({ image }) => z.object({
    number: z.string(),
    title: z.string(),
    status: z.enum(['published', 'soon']).default('published'),
    selfInitiated: z.boolean().default(false),
    summary: z.object({ pre: z.string(), bold: z.string(), post: z.string() }).optional(),
    result: z.string().optional(),
    resultCaption: z.string().optional(),
    tags: z.array(z.string()),
    role: z.string(),
    // Calculado no build a partir do corpo (F3). Sem corpo = marcador [00] na tela.
    readingMinutes: z.number().optional(),
    // F3 — página do case (só entradas com corpo MDX geram página). Valor = CONTENT.md ou marcador.
    client: z.string().optional(), // kicker "CASE 01 · {CLIENT}" quando selfInitiated = false
    team: z.string().optional(),
    timeline: z.string().optional(),
    tools: z.string().optional(),
    heroResult: z.string().optional(), // resultado em 1 linha, vai em <b> no resumo do hero
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    // Faixa de abertura: até 3 telas (sem telas = faixa preta com o termo-chave em mono)
    opening: z.object({
      term: z.string().optional(),
      caption: z.string().optional(),
      captionEn: z.string().optional(),
      images: z.array(z.object({ src: image(), alt: z.string() })).max(3).optional(),
    }).optional(),
  }),
});

// Trabalhos avulsos fora dos cases (CONTENT §2.3). Campos sem fonte = [TODO-NICOLE].
const microcopy = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/microcopy' }),
  schema: z.object({
    category: z.enum(['errors', 'empty-states', 'onboarding', 'confirmations', 'bot-messages']),
    surface: z.string(),
    mock: z.object({ kind: z.enum(['field', 'toast', 'chat']), label: z.string(), text: z.string() }),
    before: z.string(),
    after: z.string(),
    lang: z.enum(['en', 'pt-BR']).default('en'),
    beforeEn: z.string().optional(),
    afterEn: z.string().optional(),
    why: z.string(),
    source: z.enum(['real', 'exercise']),
  }),
});

export const collections = { work, microcopy };
