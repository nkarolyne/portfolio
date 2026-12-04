// Quebra o texto em trechos "normais" e trechos entre aspas (“…” ou "…") = strings PT, que saem em <span lang="pt-BR">.
export const ptParts = (s: string) => s.split(/(“[^”]*”|"[^"]*")/).map((text, i) => ({ text, pt: i % 2 === 1 }));
