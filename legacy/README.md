# Nicole Karolyne Gomes — Portfólio

Portfólio estático (HTML + 1 CSS, sem build) de Content Designer / UX Writer.
Design system centralizado, acessível (WCAG AA verificado) e otimizado para SEO/compartilhamento.

## Arquivos

| Arquivo | O que é |
|---|---|
| [`index.html`](index.html) | Home: hero, trabalhos, sobre, contato |
| [`case-template.html`](case-template.html) | Template de case (duplicar por projeto) |
| [`case-blocks.html`](case-blocks.html) | Biblioteca de blocos reutilizáveis (referência interna) |
| [`design-system.css`](design-system.css) | **Fonte única** de tokens e componentes |
| [`DESIGN.md`](DESIGN.md) · [`PRODUCT.md`](PRODUCT.md) | Documentação de design e produto |
| `og-image.png`, `favicon.svg`, `site.webmanifest` | Social + ícone + PWA |
| `robots.txt`, `sitemap.xml` | Indexação |

## Rodar local

```bash
cd "Nicole Karolyne"
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Antes de publicar (1 passo obrigatório)

Trocar o domínio placeholder `https://nicolekarolyne.com.br` pelo domínio real em:
`index.html` (canonical, OG, JSON-LD), `case-*.html`, `robots.txt`, `sitemap.xml`.

```bash
# do diretório do projeto, troque pelo domínio real:
grep -rl "nicolekarolyne.com.br" . --include="*.html" --include="*.xml" --include="*.txt"
```

## Adicionar um case

1. `cp case-template.html case-01.html`
2. Preencher os `[PLACEHOLDERS]` e os metas (title, description, canonical, OG, JSON-LD).
3. Trocar `.ph` (placeholders de imagem) por `<img alt="…">` reais.
4. Compor blocos extras copiando de `case-blocks.html` se precisar de outro formato.
5. Em `index.html`, trocar `<span class="soon">Em breve</span>` por `<a class="project-link" href="case-01.html">Ver case →</a>`.
6. Descomentar a `<url>` correspondente em `sitemap.xml`.

## Regenerar o OG image

```bash
python3 - <<'PY'
# fontes locais em .agents/skills/ckm-ui-styling/canvas-fonts (PoiretOne, Outfit)
# ver histórico do projeto para o script completo
PY
```

## Deploy (GitHub Pages)

Subir os arquivos na raiz do repositório, ativar Pages, apontar o domínio custom (CNAME).
Tudo é estático — sem dependências de build.

## Garantias

- **Acessibilidade:** contraste AA verificado em todos os textos; skip-link, focus-visible,
  `prefers-reduced-motion`, headings em ordem, listas semânticas, `alt`/`aria` corretos.
- **SEO:** title/description únicos, canonical, Open Graph + Twitter, JSON-LD (Person + CreativeWork),
  sitemap, robots, `lang="pt-BR"`, favicon e manifest.
- **Manutenção:** zero hex duplicado nas páginas — tudo via `var(--token)` no design-system.css.
