import type { CollectionEntry } from 'astro:content';

// Minutos de leitura a 230 palavras/min, arredondado para cima (CONTENT §2.0). Só existe com corpo MDX.
// Conta o texto do corpo sem imports, comentários {/* */}, nomes de tag e nomes de prop; props de texto (lead, label) entram na conta.
export const readingMinutes = (entry: CollectionEntry<'work'>): number | undefined => {
  const body = entry.body?.trim();
  if (!body) return undefined;
  const words = body.replace(/^import .*$/gm, '').replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/\b[a-zA-Z]+=(?=["'{])/g, ' ').replace(/<\/?[A-Z][\w.]*/g, ' ').split(/\s+/).filter((w) => /\w/.test(w)).length;
  return Math.max(1, Math.ceil(words / 230));
};
