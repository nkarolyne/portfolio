# Design System · Nicole Karolyne Portfolio

> **Fonte única de verdade:** [`design-system.css`](design-system.css). Este documento é a
> explicação humana; o CSS é o que os arquivos importam. Nunca duplique tokens nas páginas —
> sempre `var(--token)`. Arquitetura em 3 camadas: **Primitive → Semantic → Component**.

## Color Strategy: Warm + Light Throughout

Fundo quente off-white (areia) como base única. Terracota (clay) como único acento — caloroso, fashion-adjacent, evita o "tech azul" genérico. Sem seções dark. Toda a hierarquia é construída por tipografia e espaçamento, não por contraste de fundo.

## Colors (hex + contraste verificado WCAG)

> **Atualização 2026-06-15 — accent plum + dual-theme.** O acento mudou de terracota
> → **plum/orquídea** e o site agora tem **tema claro e escuro** (toggle no nav, persiste em
> localStorage, fallback = `prefers-color-scheme`). Os tokens semânticos viram por tema em
> `design-system.css` (`:root` = light, `:root[data-theme="dark"]` = dark) — essa é a verdade;
> a tabela terracota abaixo é histórica. Valores AA verificados:
> **Light** bg `#FAF8F5` · accent fill `#A23E9C` · accent-text `#8E2A86` (7:1) · botão branco/plum 7.4:1.
> **Dark** bg `#141019` · accent `#C064B8` · accent-text `#E0A6E6` (9.6:1) · botão texto-escuro/orquídea 5.15:1.
> `--on-accent` vira por tema (branco no claro, quase-preto no escuro) p/ painel e varredura dos cards.

Contraste medido contra o fundo de pior caso onde o token aparece como **texto**
(sand `#F8F6F1` / paper `#FDFCF9` / clay-pale `#F5E9E3`). Mínimo AA texto pequeno = 4.5:1.

| Token (primitive) | Semantic | Hex | Contraste (sand / pale) | Uso |
|---|---|---|---|---|
| `--c-sand` | `--bg` | `#F8F6F1` | — | fundo padrão |
| `--c-paper` | `--bg-raised` | `#FDFCF9` | — | seções levantadas (hero, intro, solução) |
| `--c-clay-50` | `--bg-tint` | `#F5E9E3` | — | tint — processo, learnings, CTA |
| `--c-clay-100` | — | `#EED4C7` | — | bordas sobre clay-50 |
| `--c-clay-500` | `--accent` | `#C4633A` | 3.74 (fill/deco) | **só** fills, bordas, acento grande/decorativo |
| `--c-clay-600` | `--accent-hover` | `#A3502E` | branco sobre = 5.6 | hover; bg escuro com texto branco |
| `--c-clay-700` | `--accent-text` / `--btn-bg` | `#9A4A28` | 5.75 / 5.21 ✓ | **texto clay** (eyebrow, num, after) + bg do botão |
| `--c-ink-900` | `--text` | `#1E1D1A` | 15.6 / 14.2 ✓ | body principal, strong |
| `--c-ink-600` | `--text-2` | `#5C594F` | 6.49 / 5.89 ✓ | subtexto, body secundário |
| `--c-ink-400` | `--text-muted` | `#6E6A60` | 4.99 / 4.53 ✓ | labels, eyebrows, meta |
| `--c-black-a08` | `--border` | `rgba(0,0,0,.08)` | — | bordas padrão |
| `--c-black-a13` | `--border-strong` | `rgba(0,0,0,.13)` | — | bordas mais definidas |

> **Correção de acessibilidade (2026-06-14):** os antigos `--ink2 #78756E`, `--ink3 #B4B0A8`,
> clay-como-texto `#C4633A` e botão branco-sobre-`#C4633A` **reprovavam** em AA (2.0–4.26:1).
> Escurecidos para os valores acima. `--accent` (`#C4633A`) agora é só preenchimento/decoração;
> texto cor-de-clay usa `--accent-text` (`#9A4A28`).

## Typography

> **Atualização visual bold (2026-06-15):** a display passou de Raleway → **Bricolage Grotesque**
> (editorial, mais ousada, warm). Body segue Manrope. A tabela abaixo é a referência v1 de
> tamanhos/papéis (ainda válida para cases); na home bold os tamanhos de hero/título cresceram
> e os pesos de display agora vão até 600–700. `--font-display` no design-system.css é a verdade.

| Role | Font | Size | Weight | Notes |
|---|---|---|---|---|
| Nav logo | Raleway | 14px | 400 | letter-spacing: .02em |
| Hero headline | Raleway | clamp(52px, 7.5vw, 104px) | 200 | letter-spacing: -.03em |
| Case hero headline | Raleway | clamp(34px, 4.5vw, 60px) | 200 | letter-spacing: -.02em |
| Section title | Raleway | clamp(22px, 2.5vw, 30px) | 300 | letter-spacing: -.015em |
| Intro (case) | Raleway | clamp(18px, 2vw, 22px) | 200 | — |
| Meta values | Raleway | 13px | 400 | — |
| Body | Manrope | 15–16px | 300 | line-height: 1.8–1.85 |
| Eyebrows / labels | Manrope | 9–11px | 500 | uppercase, letter-spacing: .10–.12em |
| Process / learning nums | Raleway | 12px | 300–400 | clay accent |
| Tags (skills) | Manrope | 12px | 500 | — |

**Fonts loaded:**
```html
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,300..700&family=Manrope:wght@300;400;500;600&display=swap" rel="stylesheet">
```

## Spacing Scale
4 · 8 · 12 · 16 · 20 · 24 · 28 · 32 · 40 · 48 · 64 · 80 · 88 · 96 · 112

Max-width: `980px` | Padding lateral: `clamp(28px, 5.5vw, 80px)`

## Elevation
- Flat por padrão — sem box-shadow
- Seções levantadas: `background: --paper` (não sombra — só cor diferente)
- Tint: `background: --clay-pale`
- Nav: `backdrop-filter blur(18px)` + `border-bottom: 1px solid --line`

## Motion
- Todas as transições: `0.2s ease` ou `0.15s ease`
- Hover em cards: `opacity 0.75`
- Botões: `opacity 0.85` hover
- CTA arrow: `translateX(4px)` no hover do link
- `prefers-reduced-motion`: respeitar em todas as transições

## Components

### Project Card (homepage)
- 2-column grid: `120px` (meta column) | `1fr` (content)
- `<article>` tag
- Border-bottom: `1px solid --line`
- Padding: `52px 0`
- Hover: `opacity 0.72`

### Skill Tag (about)
- bg: `--paper`; border: `1px solid --line-mid`; color: `--ink2`
- hover: bg `--clay-pale`, border `--clay`, color `--clay`
- padding: `4px 14px`; border-radius: `20px`; font: Manrope 12px 500

### Before/After (case template)
- Grid 2col desktop, 1col mobile
- Before label: `--ink3` | After label: `--clay`
- Fonte italic Raleway 300 no copy
- Fundo das colunas: `--paper`

### Process Steps
- `.step-num`: Raleway 12px, `--clay`
- `.step-body`: Manrope 15px 300, `--ink2`
- Separados por `border-bottom: 1px solid --line`

### Highlight Box
- bg: `--clay-pale`; border: `--clay-mid`
- `.hl-label`: Manrope 10px 500, `--clay`
- `.hl-body`: Manrope 14px 300, `--ink2`

## Accessibility Targets (verificados)
- Body text (`--text` sobre `--bg`): **15.6:1** (AAA) ✓
- Subtexto (`--text-2`): ≥ 5.9:1 em qualquer fundo ✓ (AA, perto de AAA)
- Labels/eyebrows (`--text-muted`): ≥ 4.53:1 em qualquer fundo ✓ (AA texto pequeno)
- Texto clay (`--accent-text`): ≥ 5.2:1 ✓ — nunca usar `--accent` (`#C4633A`) como texto pequeno (3.7:1 ✗)
- Botão primário: branco sobre `--btn-bg` (`#9A4A28`) = **6.2:1** ✓
- Touch targets: mínimo 44×44px em mobile
- Focus rings: `2px solid var(--focus)`, offset 3px (`:focus-visible`)
- Skip link: visível ao foco, bg `--btn-bg`
- Hierarquia de headings: `h1` (hero) → `h2` (seções) → `h3` (cards) — sem pular nível
- Listas semânticas: skills = `<ul>`, processo/aprendizados = `<ol>`
- `prefers-reduced-motion`: respeitado globalmente no design-system.css

## Token Architecture (3 camadas)
```
Primitive (--c-*, valor cru)  →  Semantic (--bg, --text, --accent…)  →  Component (--btn-*, --tag-*)
```
Páginas e cases usam **só** semantic/component. Trocar de tema = mexer numa camada.
OKLCH com `@supports` para gamut mais amplo, fallback hex automático.

## File Map
| Arquivo | Papel |
|---|---|
| `design-system.css` | Tokens + base + a11y + componentes compartilhados (FONTE ÚNICA) |
| `index.html` | Home: hero, trabalhos, sobre, contato + JSON-LD Person + SEO |
| `case-template.html` | Composição padrão de um case (duplicar p/ case-01, case-02…) |
| `case-blocks.html` | Biblioteca de blocos reutilizáveis (referência, `noindex`) |
| `og-image.png` | Card social 1200×630 |
| `favicon.svg` · `site.webmanifest` | Ícone + PWA manifest |
| `robots.txt` · `sitemap.xml` | Indexação / visibilidade |

## Block Library — montar cases de várias formas
`case-blocks.html` cataloga cada bloco com "quando usar". Composições possíveis:
- **Case completo** (padrão): hero → contexto → 01 desafio → 02 processo → antes/depois → 03 solução → 04 impacto → aprendizados → CTA.
- **Estudo curto:** hero → contexto → antes/depois → CTA.
- **Guideline de tom:** hero → intro → duas-colunas (tom A vs tom B) → entregáveis → CTA.
- **Galeria/visual:** hero → galeria 2-up repetida → citação → CTA.
- **Dialogue design:** hero → processo (num-list) → antes/depois (script) → métricas → CTA.

Blocos disponíveis: `meta-row`, `intro`, `layout-2col`, `stat-grid`, `before-after`,
`num-list` (processo/timeline/aprendizados), `hl-box`, `pullquote`, `figure+ph`, `grid-2`,
`skills`/`tag-row`, `cta-band`.

## Camada visual (benchmark UX-writer portfolios → 2026-06-15)
Benchmark de portfolios de UX writer mais visuais (Reichman, Cagara, Katz, Michaelis;
guias uxfol.io / UX Design Institute). Padrões adotados — todos respeitando as anti-refs
(nada flashy, conteúdo-first, sem dark-mode-cred):
- **Tipo é o visual** — display grande + underline estratégico (já era a base).
- **Movimento sutil** — scroll-reveal + 1 elemento cinético; `prefers-reduced-motion` desliga tudo.
- **Antes→depois** ("everybody loves a before-and-after") — chip `rewrite` animado no hero.
- **Microcopy no habitat natural** — seção "Microcopy em contexto" com mocks de UI em CSS puro
  (toast, botão, estado vazio), sem precisar de screenshots.
- **Índice por projeto** — número clay grande em cada card (rastro visual coeso, à la Katz).

Componentes novos no design system (reusáveis): `rewrite`, `mock`/`mock-grid`
(`mock-toast`, `mock-btn`, `mock-empty`), `[data-reveal]` (revela via `.js-motion`).
Padrão de motion: estado escondido só aplica com `.js-motion` no `<html>` (JS adiciona apenas
quando o movimento é permitido) → sem JS / reduced-motion = tudo visível e estático.
