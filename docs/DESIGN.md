# DESIGN.md — Portfólio Nicole Karolyne (v2)

> **TL;DR (03/12/2026, A2):**
> - **Fonte da verdade:** telas do canvas em `docs/design/canvas/` › `src/styles/tokens.css` › `docs/design/HANDOFF.md` › `docs/PLAN.md`. Este arquivo traduz as telas em regras de construção e define o que o canvas não desenhou. Não redesenha.
> - **Valores só em `src/styles/tokens.css`.** O A2 acrescentou 56 tokens que as telas usam e o arquivo não tinha (ritmo, faixa escura, grão, line-height/tracking por passo, motion). Nenhum valor aprovado mudou.
> - **Grid:** mobile < 768 (1 coluna, margem 20) · tablet 768–1023 (layouts próprios, margem 40) · 1024–1279 (12 col, margem 40, display desce 1 passo) · ≥ 1280 (12 col, margem 80, como o canvas de 1440) · > 1440 (conteúdo para em 1280; só fundos full-bleed esticam).
> - **Case:** hero nas 12 colunas; depois, rótulo nas col. 1–3 e tudo a partir da col. 4. Seções a 96 + fio + 56.
> - **Movimento:** spec completa em `docs/MOTION.md`. O HTML servido já é o estado final; reduced motion e sem JS mostram a página pronta.
> - **Contraste:** tudo passa AA, menos 2 casos que este documento corrige: (1) os painéis bordô do `CaseDark` foram desenhados em #E29AA8 com texto off-white (2,13:1) e voltam para #6B0F24, como dizem os tokens e a nota m2; (2) o foco bordô dentro de faixa preta no tema claro (1,61:1) vira #E29AA8.
> - **Decisões do Jeff (03/12):** Hero B é o final (Hero A fora do escopo); case com CV + Email + ◐ no cabeçalho e linha de contato no Next case (C4); barra de progresso no escuro em #E29AA8 (`--color-progress`); sem página `/about/` (About só na Home, `#about`).
> - **Pendências para o Jeff:** §11.

> **Regra de texto (C1, vale acima de tudo):** o canvas é a fonte da verdade **só de layout e de valores visuais** (colunas, tamanhos, espaços, cores, estados). **Todo texto do site vem de `docs/CONTENT.md`.** O texto das telas é placeholder e parte dele não tem fonte (ex.: "I lead content design at Lojas Renner…", "tested with real customers before rollout", "published as docs-as-code", lista de TOOLS). **Nunca copiar texto do canvas para o build**, nem os exemplos citados neste DESIGN.md: eles só mostram a forma. Texto sem fonte no CONTENT = `[TODO-NICOLE]`.

Índice: 1 Princípios · 2 Tokens · 3 Tipografia e fontes · 4 Grid e ritmo · 5 Padrões globais · 6 Componentes · 7 Blocos 01–17 · 8 O que o canvas não desenhou · 9 Contraste · 10 Divergências · 11 Em aberto

---

## 1. Princípios

1. **A caneta de revisão.** O bordô é a marca de edição: risca, grifa e aponta. É função, nunca enfeite. O texto "depois" sempre vem com grifo (`--color-mark`) **e** rótulo "AFTER"; o "antes", com risco **e** rótulo "BEFORE". Cor nunca é o único sinal.
2. **Regra 90/8/2.** 90% preto e off-white, 8% fios e cinzas, até 2% bordô por tela. Exceções full-bleed bordô: **1 na Home** (Contato) e **2 por case** (Insight + Next case). A linha de case em hover é estado passageiro e não conta.
3. **Onde o bordô pode aparecer** (`--color-accent` como preenchimento, `--color-accent-text` como texto ou traço): painel de contato, Insight, Next case, varredura do `WorkRow`, grifo do hero, números dos cases e do How I work, rótulos STEP/DECISION, grifo do "depois", pontos de Process/Timeline, pinos e números de Callouts, fio e `sup` da Marginalia, aba ativa do DITA e etiqueta do tipo de tópico atual, hover de link, foco, `::selection`, barra de progresso. Em nenhum outro lugar.
4. **Bordô no escuro.** #6B0F24 só como preenchimento (painéis, varredura, pinos, barra de progresso). Todo texto ou traço bordô usa `--color-accent-text` (#E29AA8). #6B0F24 como texto sobre #0B0B0C dá 1,61:1.
5. **Preto é o ritmo.** Para variar o case, use faixa preta (abertura, Inverted, Showcase), não mais bordô. Nunca 2 full-bleed seguidos (bordô ou preto). Um visual a cada ~1 tela.
6. **Uma borda esquerda.** No case, depois do hero, tudo começa na col. 4. Imagem pode sair do grid; texto nunca.
7. **Sem efeito.** Sem sombra, raio ≤ 4px (exceção: telas de celular com 20px, como no canvas), fios de 1px, sem WebGL, sem cursor próprio, sem parallax, sem rolagem sequestrada.

## 2. Tokens

**Use só `var(--token)` de `src/styles/tokens.css`.** Este documento não repete valores, a não ser quando precisa explicar uma regra. `docs/design/tokens.css` é o export congelado: não editar.

### 2.1 Tokens adicionados pelo A2 (só adições)

| Grupo | Tokens | De onde veio |
|---|---|---|
| Sobre bordô | `--color-on-accent-muted` (85%), `--color-rule-on-accent` (30%) | Linha em hover (`CaseRowStates`, `Dark`), rodapé do Contato |
| Faixa escura ("ilha escura") | `--color-on-band`, `--color-on-band-muted`, `--color-accent-on-band`, `--color-mark-on-band`, `--color-rule-on-band` | Faixas pretas no tema claro usam as cores do tema escuro (`CasePage`, `CaseBlocks`) |
| Fio tracejado | `--color-rule-strong` (claro e escuro) | Blocos sem imagem (`CaseBlocks2`) |
| Grão | `--grain`, `--grain-size` | Classe `.grain` em todas as telas: pontos 7%, 3px |
| Opacidades | `--opacity-soon` (.6), `--opacity-next-num` (.75) | Coming soon, número do Next case |
| Tipo | `--lh-168/120/88/64/44/22`, `--ls-168/120/88/64/44/30`, `--lh-secondary`, `--lh-caption`, `--ls-label`, `--ls-micro`, `--fw-*` | Varredura de todas as telas + prancha de estilo |
| Espaço | `--space-after-rule(-sm)`, `--space-home-section(-tablet/-mobile)`, `--space-band(-tablet/-mobile)`, `--row-bleed`, `--header-h`, `--header-h-sm`, `--header-h-case-sm`, `--progress-h`, `--focus-offset-inset` | Medidas das telas |
| Motion | `--rise`, `--stagger`, `--arrow-shift`, `--dur-zoom`, `--dur-theme`, `--dur-menu`, `--dur-strike`, `--dur-type-char`, `--dur-type-max`, `--ease-out` | Notas m1–m6 e PLAN §4.5. `--ease-out` é proposta do A2 (o canvas não define easing) |
| Polish: escala de espaço | `--space-4 … --space-160` (nome = px: 4 8 12 16 20 24 28 32 40 48 56 64 72 80 96 112 120 160) | Valores realmente usados nos componentes; qualquer outro valor snapa (§2.3) |
| Polish: ritmo de página | `--space-hero-top/-bottom(-tablet/-mobile)`, `--space-contact-top/-bottom(…)`, `--space-case-top(…)`, `--space-open-gap/-pad(…)`, `--space-showcase(…)`, `--space-next(…)` | §4.3, §4.4, §6.14, §6.15, §7 (CaseHero, Showcase) |
| Polish: larguras | `--text-col-md` (640), `--max-sub` (600), `--max-h1` (1200), `--phone-open-a/-b(-tablet/-mobile)`, `--phone-row(-lg)`, `--btn-h`, `--btn-h-lg`, `--touch-compact`, `--rule-thick`, `--dot` | Telas do CaseHero, ScreenRow, botões |
| Polish: tipo | `--lh-solid` (1), `--lh-tight` (.9), `--lh-snug` (1.15), `--lh-insight` (1.04), `--lh-mono` (1.5), `--ls-h2` (−.03em), `--ff-display/-text/-mono` | Varredura de line-height; `--ff-*` = `--font-*` + fallback de métrica (`src/styles/fallbacks.css`) |
| Polish: sublinhado | `--ul-offset` (3), `--ul-offset-md` (6), `--ul-offset-mail-md` (10), `--ul-offset-mail-lg` (12), `--ul-hero-th/off` (4/7), `-md` (5/9), `-lg` (8/14) | §3.2, §5.1 |
| Polish: motion | `--dur-h1`, `--dur-underline`, `--delay-underline`, `--dur-vt`, `--range-rise`, `--range-stagger`, `--strike-y`, `--descent-display` | Aliases locais do A4 (`motion.css`) viram oficiais |

### 2.2 Normalizações (valor da tela trocado pelo token mais próximo)

Diferenças pequenas que não mudam o desenho e evitam tokens de uso único. Todas passam AA.

| Na tela | Vira | Onde |
|---|---|---|
| © em `rgba(250,250,247,.8)` | `--color-on-accent-muted` (.85) | Contato |
| Borda da etiqueta sobre bordô `.4` | `--color-rule-on-accent` (.3) | Linha em hover |
| Borda da etiqueta coming soon `rgba(11,11,12,.2)` | `--color-rule` | Coming soon |
| Retrato `#E6E4DF` | `--color-placeholder` (#E9E6E0) | About |
| Fundo do `CaseThumb` escuro `#16161A` | `--color-placeholder` (#1E1E22 no escuro) | Só aparece enquanto não há imagem |
| H2 64px da Home sem `line-height` (herdava 1.6) | `--lh-64` (1) | Selected work, Microcopy |
| Nota g1 diz rótulo mono 13px | 14px (`--fs-14`) | As telas usam 14; a escala não tem 13 |
| H1 do hero 88px com line-height .96 (`HeroB`) | `--lh-88` (.98) | `HANDOFF.md`, `StyleBoard` e o token aprovado dizem .98 para o passo 88; .96 era exceção de um só frame (≈ 2px por linha). DESIGN §3.2 corrigido (Polish, 04/12/2026) |

Cores dos mocks de `CaseThumb` (#D6D3CC) e do overlay de grid (`rgba(107,15,36,.07/.25)`) são arte de placeholder ou ferramenta de revisão: não viram token.

### 2.3 Mapa literal → token (Polish, 04/12/2026)

Aplicar em `src/components`, `src/layouts`, `src/pages` (404, cv) e `src/styles`. **Não** tokenizar: valores de `@media` (CSS não aceita `var()` ali; 767/768/1024/1280 ficam), `border-radius: 20px` do celular (`Pic.astro:24`), tamanhos locais de layout (portrait 240/260, coluna 300 e 96 do WorkRow, cards 330/340, altura dos mocks 150/160/200, celular 170 do `Pic`), geometria de ponto/seta (`left/top -5/4/5/7/-13` em Timeline, Process, Callouts) e `1px` do `.sr-only`.

**Regras gerais** (valem para `padding`, `margin`, `gap`, `top/left`, `column-gap`, `row-gap`, `min-height` de espaçamento): `Npx` na escala → `var(--space-N)` (4 8 12 16 20 24 28 32 40 48 56 64 72 80 96 112 120 160). `48px` de alvo de toque (`height/min-height` de botão, link, aba) → `var(--touch-min)`; `44px` equivalente ≥ 768 → `var(--touch-compact)`. `2px` de raio → `var(--radius-tag)`. `font-family: var(--font-display|text|mono)` → `var(--ff-display|text|mono)` em todo lugar (inclui `global.css`). Tokens existentes por valor (`--space-after-rule` = 56 etc.) continuam; novos usos de 56/72/96/120/160 escolhem o token de ritmo da tabela abaixo quando o papel bate, senão `--space-N`.

**Valores fora da escala (snap):**

| Literal | Vira | Onde |
|---|---|---|
| 6px (espaço) | `--space-8` | `Microcopy:98` (gap da tablist), `MetaBar:24` (dd), `Timeline:19` (h3) |
| 10px | `--space-12` | `Microcopy:80` (gap k-chat), `:81` (padding do bubble) |
| 14px | `--space-16` | `Microcopy:60` (padding da aba), `:77` (toast) |
| 36px | `--space-40` | `HowIWork:39` |
| 1.5px (borda) | `--rule-thick` (2px) | `Microcopy:76` |
| 2px (borda de cima) | `--rule-thick` | `Stats:15` |
| 9px (ponto) | `--dot` | `Timeline:17,27`, `Process:22` |
| 560px (max-width) | `--max-sub` (600) | `WorkRow:59` |
| 600px | `--max-sub` | `Hero:38`, `404:32` |
| 1200px | `--max-h1` | `Hero:25` |
| 640px (max-width do texto) | `--text-col-md` | `About:26`, `CaseHero:47`, `Marginalia:21`, `Section:37` |
| `.95` | `--lh-tight` (.9) | `ContactPanel:22` (mobile 64px; 3px a menos por linha) |
| `1.06` | `--lh-insight` (1.04) | `Insight:20` (tablet e mobile) |
| `1.1` | `--lh-snug` (1.15) | `WorkRow:96` |
| `1.25` | `--lh-lead` (1.3) | `About:37` |
| `-.015em`, `.08em` | `--ls-30` (-.01em), `--ls-micro` (.1em) | `About:26`, `About:40`, `Timeline:18` |

**Line-height e letter-spacing (valor exato):**

| Literal | Token | Onde |
|---|---|---|
| `line-height: 1` | `--lh-solid` | `WorkRow:57`, `MobileMenu:34`, `Split:34`, `Process:32`, `CaseHero:46` |
| `line-height: .9` | `--lh-tight` | `WorkRow:92`, `ContactPanel:31` |
| `line-height: 1.15` | `--lh-snug` | `WorkRow:55,85`, `Quote:14`, `ImageText:18`, `CaseHero:54` |
| `line-height: 1.04` | `--lh-insight` | `Insight:25` |
| `line-height: 1.5` | `--lh-mono` | `Pic:27`, `BeforeAfter:33`, `ShowcaseA:27`, `Callouts:21`, `Marginalia:20`, `ScreenRow:56` |
| `-.01em` | `--ls-30` | `WorkRow:55`, `MobileMenu:30`, `HowIWork:25`, `Nav:33`, `CaseHeader:29` |
| `-.02em` | `--ls-44` | `WorkRow:85`, `HowIWork:22`, `WorkList:18`, `ContactPanel:23`, `Microcopy:57` |
| `-.03em` | `--ls-h2` | `WorkRow:84`, `HowIWork:29`, `WorkList:23`, `Microcopy:97`, `Insight:20` |
| `-.035em` | `--ls-64` | `CaseHero:46` |
| `-.04em` | `--ls-88` | `ContactPanel:22` |

**Sublinhado:**

| Literal | Token | Onde |
|---|---|---|
| `--th: 4px; --off: 7px` | `var(--ul-hero-th)` / `var(--ul-hero-off)` | `Hero:26`, `404:30` |
| `5px / 9px` | `--ul-hero-th-md` / `--ul-hero-off-md` | `Hero:47`, `404:38`; `MobileMenu:35` (5px / 8px, snap 8 → 9) |
| `8px / 14px` | `--ul-hero-th-lg` / `--ul-hero-off-lg` | `Hero:59`, `404:43` |
| `text-underline-offset: 3px` | `--ul-offset` | `global.css:32`, `case.css:31` |
| `6px` | `--ul-offset-md` | `Nav:37`, `NextCase:45`, `ContactPanel:23` (mobile) |
| `10px` / `12px` | `--ul-offset-mail-md` / `--ul-offset-mail-lg` | `ContactPanel:32` / `:40` |

**Ritmo de página:**

| Literal / token atual | Token novo | Onde |
|---|---|---|
| `--pt: var(--space-after-rule)`, `--pb: var(--space-band-mobile)` | `--space-hero-top-mobile`, `--space-hero-bottom-mobile` | `Hero:23` |
| `--pt: var(--space-section-tablet)` (80), `--pb: var(--space-home-section-tablet)` | `--space-hero-top-tablet` (**88**: DESIGN §4.4, +8px), `--space-hero-bottom-tablet` | `Hero:44`; igual em `404:35` |
| `--pt: var(--space-home-section-tablet)`, `--pb: var(--space-home-section)` | `--space-hero-top` (104), `--space-hero-bottom` (140) | `Hero:56` |
| `padding-block: 80px 56px` / `120px 88px` / `160px 120px` | `--space-contact-top-mobile` + `--space-contact-bottom-mobile` / `…-tablet` / base | `ContactPanel:21` / `:30` / `:38` |
| `padding-top: 56px` / `80px` / `112px` | `--space-case-top-mobile` / `-tablet` / base | `CaseHero:44` / `:58` / `:70`; `cv:108` (112) → `--space-case-top` |
| `.open` `margin 48 / padding-block 56`; `64 / 80`; `96 / 120` | `--space-open-gap-mobile` + `--space-open-pad-mobile`; `…-tablet`; base | `CaseHero:49` / `:61` / `:75` |
| `--show-pad: 56px / 96px / 160px` | `--space-showcase-mobile` / `-tablet` / base | `case.css:18` / `:23` / `:26` |
| `padding-block: 72px / 96px / 120px` | `--space-next-mobile` / `-tablet` / base | `NextCase:34` / `:53` / `:59` |
| `--blk: 40px / 56px`, `--txt-blk: 40px` | `--space-40` / `--space-56`, `--space-40` | `case.css:19,20,23` |

**Celulares e botões:**

| Literal | Token | Onde |
|---|---|---|
| `flex: 0 0 140px` / `flex-basis: 170px` | `--phone-open-a-mobile` / `--phone-open-b-mobile` | `CaseHero:51` / `:52` |
| `200px` / `250px` | `--phone-open-a-tablet` / `--phone-open-b-tablet` | `CaseHero:63` / `:64` |
| `260px` / `320px` | `--phone-open-a` / `--phone-open-b` | `CaseHero:76` / `:77` |
| `220px` / `280px` | `--phone-row` / `--phone-row-lg` | `ScreenRow:46,63` / `:68` |
| `.btn` height 48 / 52 | `--btn-h` / `--btn-h-lg` | `global.css:35`, `:38` |
| `.btn-primary` 52 | `--btn-h-lg` | `global.css:36` |
| `.btn-icon` 48 / 44 | `--touch-min` / `--touch-compact` | `global.css:37`, `:38` |
| `min-height: 96px` | `--space-96` | `MobileMenu:34` |

**Motion** (em `motion.css`): apagar as 5 linhas de aliases locais (7–9; `--dur-h1`, `--dur-underline`, `--delay-underline`, `--dur-vt`, `--range-rise`, `--range-stagger` agora vêm de `tokens.css`, mesmos valores) e o comentário da linha 6. `55%` do risco (`motion.css:20`) → `var(--strike-y)`; `.27em` (`Hero:34`) → `var(--descent-display)`.

**Fontes:** importar `src/styles/fallbacks.css` em `Base.astro` logo depois de `fonts.css`.

## 3. Tipografia e fontes

### 3.1 Fontes

| Família | Pesos usados nas telas | Uso |
|---|---|---|
| Bricolage Grotesque | 400, 600 | Display, títulos, números, quote, e-mail do contato |
| Manrope | 400, 500, 700 | Texto, lead (500), botão primário e `<b>` (700) |
| JetBrains Mono | 400, 500 | Rótulos, nav do case, abas, antes/depois, XML |

- **Self-hosted**, woff2, `font-display: swap`. Subset latin com os acentos do PT (ã õ ç é ê á à í ó ô ú) e os sinais usados nas telas: “ ” ‘ ’ — – · … ← → ↓ ↗ ● ◐ ◑. Se a fonte não tiver o glifo (◐ ◑ ●), o A3 confere se o fallback do sistema fica aceitável; se não ficar, usa SVG inline no `ThemeToggle`.
- Bricolage tem eixo `opsz` (o canvas carrega 12–96): preferir o arquivo variável (opsz + wght 400–600) se for menor que 2 estáticos. O A3 mede e escolhe.
- `preload` só da Bricolage 600 (H1 do hero, provável LCP).
- Fallback com métrica ajustada (`size-adjust`, `ascent-override`) para segurar CLS < 0,05: `src/styles/fallbacks.css` (valores calculados das fontes do repo contra Arial / Courier New; estimativa para a Bricolage 600, ver comentário do arquivo). Componentes usam `--ff-display/-text/-mono` (pilha com o fallback), não `--font-*`.
- Pesos fora da tabela não são carregados. `<b>` dentro de Bricolage (resultado no mobile) usa 600, não 700.

### 3.2 Escala → elemento, por largura

Nada fora dos 11 passos. Formato: tamanho / peso / line-height / letter-spacing. "=" repete a coluna à esquerda.

| Elemento | ≥ 1280 | 1024–1279 | Tablet 768–1023 | Mobile < 768 |
|---|---|---|---|---|
| H1 do hero (Hero B) | 88 / 600 / .98 / −.04em, máx. 1200px | = | 64 / 1 / −.035em | 44 / 1 / −.035em |
| Grifo do hero (espessura / offset) | 8px / 14px | 8 / 14 | 5 / 9 | 4 / 7 |
| "Let's talk." | 168 / 600 / .9 / −.045em | 120 | 120 / .9 | 64 / .95 / −.04em |
| E-mail do contato | 64 / 400 / — / −.02em | 44 | 44 | 22 |
| H1 do case (≤ 2 linhas) | 120 / 600 / .98 / −.04em | **88** | 64 / 1 / −.035em | 44 / 1 / −.035em |
| H1 do case (> 2 linhas) | 88 / 600 / .98 / −.04em | 88 | 64 | 44 |
| H2 da Home | 64 / 600 / 1 / −.03em | = | = | 30 / −.02em |
| Insight | 64 / 600 / 1.04 / −.035em | = | 44 / 1.06 / −.03em | 30 / 1.06 / −.03em |
| Stats (número) | 88 / 600 / 1 / −.04em | = | 64 | 64 |
| Next case (título) | 88 / 600 / .98 / −.04em | = | 64 / 1 / −.035em | 44 |
| Número do `WorkRow` | 64 / 600 / .9 / −.04em | = | 44 / 1 | 44 / 1 |
| Resultado do `WorkRow` | 44 / 600 / 1 / −.03em | = | = | 30 / 600 |
| Quote | 44 / 400 / 1.15 / −.02em | = | 30 | 30 |
| Texto do About (Home) | 30 Bricolage 400 / 1.25 / −.015em | = | = | 22 / 1.3 |
| Lead da seção do case | 30 Manrope 500 / 1.3 / −.01em | = | 30 / 1.3 | 22 / 1.3 |
| Título do `WorkRow` (H3) | 30 Bricolage 600 / 1.1 / −.02em | = | 30 / 1.15 | 22 / 1.15 / −.01em |
| H3 de bloco (ImageText, DITA) | 30 Bricolage 600 / 1.15 | = | 22 | 22 |
| H3 de passo (Process, Timeline, How I work) | 22 Bricolage 600 / 1.2 | = | = | = |
| Texto corrido | 19 Manrope 400 / 1.6, máx. `--text-col-max` | = | 19, máx. 640px | 19 |
| Subtítulo do hero | 19 / 1.55, máx. 600px | = | = | 16 / 1.6 |
| Texto secundário, legenda, ficha | 16 / 1.55 | = | = | = |
| Tradução EN | 14 Manrope / 1.45 | = | = | = |
| Rótulo mono (seção, kicker, NEXT CASE) | 14 JetBrains 400 / `--ls-label`, caixa alta | = | = | = (kicker do hero: 12 / `--ls-micro`) |
| Mono de UI ("Read case", abas, links do rodapé, "← Work") | 14 JetBrains | = | = | 14 (abas da Microcopy: 12) |
| Micro-rótulo (BEFORE, AFTER, `dt`, Fig., etiquetas) | 12 JetBrains / `--ls-micro` | = | = | = |
| STEP / DECISION | 12 JetBrains / `--ls-label`, `--color-accent-text` | = | = | = |
| Nav (Home) | 16 Manrope | = | = | — (menu) |
| Nome no cabeçalho | 19 Bricolage 600 / −.01em | = | 19 (case: 16) | 19 (case: 16) |
| Botões | 16 Manrope; primário 700 | = | = | = |

Mínimos (HANDOFF): texto ≥ 14px, mono ≥ 12px. O rótulo "[PLACEHOLDER]" de 10px do `CaseThumb` é só do canvas e não vai para o site.

## 4. Grid e ritmo

### 4.1 Container e grid

```css
.container { max-width: var(--content-max); margin-inline: auto; padding-inline: var(--m); box-sizing: content-box; }
.grid { display: grid; grid-template-columns: repeat(var(--cols), minmax(0, 1fr)); column-gap: var(--gutter); }
```

| Faixa | `--m` (margem) | Grid | Observações |
|---|---|---|---|
| Mobile < 768 | `--margin-mobile` (20) | 1 coluna | Toque ≥ `--touch-min` |
| Tablet 768–1023 | `--margin-tablet` (40) | Sem grid de 12: cada componente tem layout próprio (abaixo) | Rótulo de seção acima do lead; texto corrido até 640px |
| 1024–1279 | `--margin-tablet` (40) | 12 col, gutter 24 | Igual ao desktop, com display 1 passo abaixo (§3.2). Texto corrido do case vai até a **col. 10** (span 7) para não ficar com menos de ~55 caracteres |
| ≥ 1280 | `--margin-desktop` (80) | 12 col, gutter 24 | Igual ao canvas de 1440. Em 1440, col. 4 começa em x = 406. Atenção: em 1280 o conteúdo tem 1120px, menos que em 1279 (1199px), por causa das margens do PLAN. Não é erro, mas é por isso que o "Let's talk." de 168px precisa ser conferido em 1280 |
| > 1440 | 80, e o conteúdo para em 1280 centralizado | = | Só os **fundos** de Insight, Inverted, Showcase, abertura do case, Next case e Contato vão de ponta a ponta. O conteúdo dentro deles continua no container. O fio do cabeçalho também vai de ponta a ponta |

Media queries mobile-first: base = mobile; `min-width: 768px`; `min-width: 1024px`; `min-width: 1280px`.

**Critério de aceite (A8):** nenhum título estoura nem cria rolagem horizontal em 390, 834, 1024, 1280, 1440 e 1920. Em especial "Let's talk." a 120px em 1024 e a 168px em 1280, e o H1 do hero (88px) sem palavra cortada. Sem as fontes não dá para medir aqui; se estourar, o elemento desce mais 1 passo da escala e o A3 registra.

### 4.2 Grid editorial do case (depois do hero)

| Peça | Colunas (≥ 1024) | Tablet / mobile |
|---|---|---|
| Rótulo da seção ("01 — CONTEXT") | 1–3, alinhado pela linha de base do lead | Acima do lead, `margin-bottom: 16px` |
| Lead | 4–11 | Largura total |
| Texto corrido | 4–9 (1024–1279: 4–10) | Até 640px (tablet), largura total (mobile) |
| Blocos | 4–12 | Largura total |
| Quote | 4–11 | Largura total |
| Before / After | 4–7 / 8–12 | Tablet: igual (grid de 9); mobile: empilhado |
| Full-bleed | Fundo de ponta a ponta; rótulo 1–3 e texto a partir da col. 4 | Fundo total; texto com a margem |

Blocos dentro de 4–12 usam um **subgrid de 9 colunas** (`repeat(9, minmax(0,1fr))`, gap 24). As colunas internas aparecem nas fichas dos blocos como "9-col".

### 4.3 Ritmo vertical do case

| Medida | ≥ 1024 | Tablet | Mobile |
|---|---|---|---|
| Antes do fio de seção | `--space-block-block` (96) | `--space-section-tablet` (80) | `--space-section-mobile` (64) |
| Fio | 1px `--color-rule`, nas 12 col | largura do container | = |
| Depois do fio | `--space-after-rule` (56) | `--space-after-rule-sm` (40) | 40 |
| Conteúdo → faixa full-bleed | `--space-section` (152) | 80 | 64 |
| Faixa → próxima seção | 96 + fio + 56 (= 152) | 80 + fio + 40 | 64 + fio + 40 |
| Padding da faixa: Insight, Inverted | `--space-band` (140) | `--space-band-tablet` (96) | `--space-band-mobile` (72) |
| Padding: Showcase | 160 | 96 | 56 |
| Padding: abertura do hero | 120 (`margin-top` 96) | 80 (`margin-top` 64) | 56 (`margin-top` 48) |
| Padding: Next case | 120 | 96 | 72 |
| Lead → texto | `--space-lead-text` (24) | 24 | 24 |
| Texto → bloco | `--space-text-block` (56–64) | 40–56 | 40–56 |
| Bloco → bloco | 96 (entre BeforeAfter: 56) | 40–56 | 40 |

A biblioteca de blocos (`CaseBlocks*.dc.html`) usa 120 entre fichas e 120 no Insight: isso é espaçamento da prancha. Vale a página de case (`CasePage*`).

### 4.4 Ritmo vertical da Home

| Seção | ≥ 1024 | Tablet | Mobile |
|---|---|---|---|
| Cabeçalho | `--header-h` (72), sticky | `--header-h-sm` (64) | 64 |
| Hero (B) | padding 104 / 140 (embaixo: o canvas corta o frame; vale o 140 da Home) | 88 / 104 | 56 / 72 |
| Selected work | 0 em cima, 160 embaixo | 104 embaixo | 72 embaixo |
| Microcopy, How I work, About | `--space-home-section` (140) | `--space-home-section-tablet` (104) | `--space-home-section-mobile` (64; Microcopy 64 / 72) |
| Contato | 160 / 120 | 120 / 88 | 80 / 56 |

Microcopy e About começam com fio de 1px no topo (Microcopy também embaixo).

## 5. Padrões globais

### 5.1 Links no texto
- Cor do texto, sublinhado 1px (`text-decoration-thickness: var(--rule)`), `text-underline-offset: 3px`.
- Hover: cor `--color-accent-text` (sublinhado junto), `--dur-fade`.
- Externo: " ↗" depois do texto, dentro do link, com `aria-hidden="true"`. Abre na mesma aba (sem `target="_blank"`).
- Convenção das setas: ↓ = âncora na página ou download de arquivo · → = página interna · ↗ = site externo · ← = voltar.
- Sobre bordô: cor `--color-on-accent`, sublinhado 1px, offset 12px (e-mail desktop), 10px (tablet), 6px (mobile).

### 5.2 Foco
- Global: `:focus-visible { outline: var(--focus-width) solid var(--focus-color); outline-offset: var(--focus-offset); }`. Nunca `outline: none` sem substituto.
- Sobre bordô (Contato, Insight, linha em hover por dentro): `--focus-color: var(--focus-on-accent)`.
- Painel que é um link inteiro: `outline-offset: var(--focus-offset-inset)` (−8px, por dentro). Hoje nenhum painel usa (o Next case deixou de ser link inteiro, §6.15); o token fica para o caso.
- Dentro de faixa escura (abertura, Inverted, Showcase, XML): `--focus-color: var(--color-accent-on-band)`. **Correção A2:** o bordô sobre a faixa preta dá 1,61:1 (§9).
- `WorkRow` com foco: mesmo visual do hover + contorno `--focus-color` com offset 3px, por fora do bloco bordô.

### 5.3 Botões
| Tipo | Medidas | Claro | Escuro | Hover / foco (A2; o canvas só desenha o foco) |
|---|---|---|---|---|
| Primário ("See work ↓") | altura 52, padding 0 24, raio `--radius`, Manrope 16/700 | fundo `--color-text`, texto `--color-bg` | igual (fica off-white com texto preto) | Fundo `--color-accent`, texto `--color-on-accent`. **Nunca** só trocar a cor do texto para bordô: daria 1,61:1 sobre preto |
| Secundário ("CV ↓", "LinkedIn ↗", "Email") | altura 52 (mobile 48), padding 0 20, borda 1px `--color-rule`, raio `--radius` | texto `--color-text` | = | Borda `--color-text`, texto `--color-accent-text` |
| Ícone (◐, Menu, Close) | 44×44 desktop, 48×48 tablet/mobile; borda 1px `--color-rule`, raio `--radius` | = | = | Borda `--color-text` |

Mobile (Home): primário em largura total; os 3 secundários num grid de 3 colunas, gap 8.

### 5.4 Etiquetas (`Tag`)
Mono 12, padding 2px 8px, borda 1px `--color-rule`, raio `--radius-tag`, texto `--color-text-muted`. Variantes:
- "Self-initiated project" (estudo, PLAN §6) e "Exercise" (microcopy de exercício, PLAN §5): iguais.
- Sobre bordô (linha em hover): borda `--color-rule-on-accent`, texto `--color-on-accent`.
- Coming soon: texto `--color-text` (contraste cheio), borda `--color-rule`.

### 5.5 Seleção, imagens, idioma
- `::selection`: no claro, fundo `--color-accent`, texto `--color-on-accent` (11,68:1); no escuro, fundo `--color-accent-text`, texto `--color-bg` (8,83:1), porque #6B0F24 quase some sobre o preto. Dentro de painel bordô: fundo `--color-on-accent`, texto `--color-accent`.
- Imagens: proporção fixa por bloco (abaixo), `object-fit: cover`, raio 2px (telas de celular: 20px, como no canvas). `loading="lazy"` em tudo fora da 1ª dobra; na Home nenhuma imagem está na 1ª dobra. `alt` sempre: descreve o que a tela mostra e cita a string principal entre aspas; decorativa = `alt=""`.
- Trecho em PT dentro do site em inglês: `lang="pt-BR"` no menor elemento que contém o PT (string de tela, antes/depois, citação com termos, painel Rendered e XML do DITA). A tradução EN fica no mesmo `figure`/bloco, logo depois, na ordem de leitura.

### 5.6 Faixa escura ("ilha escura")
Abertura do case, Inverted, Showcase e o `<pre>` do DITA têm fundo `--color-band` e remapeiam as variáveis dentro deles:

```css
.band { background: var(--color-band); color: var(--color-on-band);
  --color-text: var(--color-on-band); --color-text-muted: var(--color-on-band-muted);
  --color-accent-text: var(--color-accent-on-band); --color-mark: var(--color-mark-on-band);
  --color-rule: var(--color-rule-on-band); --focus-color: var(--color-accent-on-band);
  --color-placeholder: var(--color-screen); }
```
Assim qualquer bloco dentro de uma faixa (Gallery dentro do Inverted, por exemplo) fica certo nos dois temas, inclusive as telas placeholder (#1E1E22, como no `CasePage2`).

### 5.7 Painel bordô
Fundo `--color-accent` + `background-image: var(--grain); background-size: var(--grain-size)`, texto `--color-on-accent`, apoio `--color-on-accent-muted`, fios `--color-rule-on-accent`, foco `--focus-on-accent`. Igual nos dois temas.

## 6. Componentes (`/src/components`)

Formato de cada ficha: **Para quê · Canvas · Anatomia · Layout por largura · Estados · Claro/escuro · A11y · Sem JS.**

### 6.1 `SiteHeader` (Home, CV, 404) — não está no §8, está no canvas
- **Canvas:** `Main`, `HeroB`, `Dark`, `HomeTablet`, `Mobile`.
- **Anatomia:** `<header>` com fio inferior; `<nav aria-label="Main">`: nome (link para a Home, Bricolage 600 19) à esquerda; à direita Work · About · CV (Manrope 16, sem sublinhado) + `ThemeToggle`.
- **Layout:** desktop altura 72, gap 40, **sticky** no topo com fundo `--color-bg`. Tablet altura 64, gap 28. Mobile altura 64: nome + botão "Menu" (ver `MobileMenu`).
- **Links:** Work → `${BASE_URL}#work`, About → `${BASE_URL}#about` (âncora da seção About da Home; **não existe página `/about/`**, decisão do Jeff), CV → `${BASE_URL}cv/`. Sempre montados com `import.meta.env.BASE_URL` (funciona no staging `/portfolio/` e vindo de qualquer página). Só o CV recebe `aria-current="page"` (+ sublinhado 1px) na página `/cv/`; âncoras não usam `aria-current`.
- **Estados:** hover `--color-accent-text`; foco global.
- **Sem JS:** links visíveis em todas as larguras (§8.1).

### 6.2 `CaseHeader` — não está no §8, está no canvas
- **Canvas:** `CasePage`, `CaseTablet`, `CaseMobile`, `CaseDark`.
- **Anatomia (C4, decisão do Jeff, segue o PLAN §1 e §5):** `<header>` com `<nav aria-label="Case">`: à esquerda "← Work" (mono 14, link para `${BASE_URL}#work`); no meio o nome (Bricolage 600, 19 desktop / 16 tablet, texto simples); à direita **CV** (→ `${BASE_URL}cv/`) e **Email** (`mailto:`), mono 14, + `ThemeToggle`. Fio inferior.
- **Layout:** altura 64 desktop, `--header-h-case-sm` (56) tablet/mobile. **Não é sticky** (como no canvas); quem fica fixa é a `ReadingProgress`. Grupo da direita com gap 24 (tablet 20, mobile 16). Alturas de toque: links 44 desktop / 48 tablet-mobile; ◐ 44 / 48 (§5.3).
  - ≥ 1024 e tablet: "← Work" | nome (centralizado no espaço livre) | CV · Email · ◐.
  - Mobile < 768: **com o nome** entre "← Work" e CV · Email · ◐, cortado com reticências se faltar espaço (≤ 320). Nada vai para menu: o case não tem `MobileMenu`. (Polish 04/12, CRITIQUE F3-I4; DECISOES §22.)
- **Estados:** hover `--color-accent-text`; foco global (§5.2). Links sem sublinhado, como o "← Work" do canvas.
- **Escuro:** só tokens. **Sem JS:** ◐ `hidden` (§8.6); CV e Email continuam.
- **A11y:** "Email" leva `aria-label` com o endereço ("Email Nicole: …", texto do A1) para quem navega por lista de links. Textos vêm do `CONTENT.md` (C1).

### 6.3 `SkipLink` — não desenhado
- "Skip to content" → `#main`. Primeiro elemento focável da página.
- Escondido até receber foco (`.sr-only` que vira visível em `:focus`). Visível: fixo em top 8 / left 8, altura 48, padding 0 16, fundo `--color-text`, texto `--color-bg`, mono 14, raio `--radius`, acima do cabeçalho e da barra de progresso.

### 6.4 `ThemeToggle` — §8.6.

### 6.5 `Hero` (Home)
- **Canvas:** **`HeroB`** (o hero final, decisão do Jeff). `Dark`, `HomeTablet` e `Mobile` mostram o Hero A: deles valem só cores do escuro, layout de tablet/mobile e botões. Hero A está fora do escopo: **sem prop `variant`**, um componente só.
- **Anatomia:** kicker mono 14 `--ls-label` muted ("SENIOR CONTENT DESIGNER · UX WRITER"; no mobile 12 / `--ls-micro`, em 2 linhas) · H1 (frase do `CONTENT.md`; no canvas, "I write the words that make complex products feel simple.", máx. 1200px, quebra natural) com o trecho-chave em `<em>` (sem itálico: `font-style: normal`) com grifo `text-decoration: underline` `--color-accent-text` (no claro é o mesmo #6B0F24; no escuro, #E29AA8 como em `Dark.dc.html`; espessura/offset em §3.2) · subtítulo (19/1.55, máx. 600) · prova (mono 14 muted: "Lojas Renner · Santander · PUCRS · English C1") · botões.
- **Layout ≥ 1024:** kicker `margin-bottom` 40; H1; grid de 12 com `margin-top` 72: subtítulo + prova nas col. 1–6; botões nas col. 8–12, alinhados embaixo e à direita, gap 12, quebram linha. **Tablet:** tudo em coluna; subtítulo `margin-top` 56; prova 20; botões 40, em linha com quebra. **Mobile:** subtítulo 16px, `margin-top` 32; prova 12px; botões em coluna (§5.3).
- **Escuro:** o `<em>` também muda a **cor do texto** para `--color-accent-text` (no claro o texto fica `--color-text` e só o grifo é bordô). Botão primário invertido.
- **Movimento:** reveal + grifo desenhado (MOTION #1–2).
- **A11y:** 1 `h1` por página.

### 6.6 `WorkRow` (linha de case)
- **Canvas:** `CaseRowStates` (3 estados), `Main`, `Dark` (linha 02 em hover), `HomeTablet`, `Mobile`. Lista aceita N linhas.
- **Anatomia:** a linha inteira é **um** link. Número (`01`) · etiqueta opcional (`Tag`) · título H3 · resumo (16, muted, com 1 trecho em `<b>` na cor do texto) · resultado (número grande + legenda 14 muted) · rodapé (fio em cima; tags em mono 12 muted à esquerda; "Read case · 5 min →" mono 14 à direita, sem quebra) · `CaseThumb`.
- **Layout ≥ 1024:** grid de 12, `align-items: center`, padding 48 0, fio inferior. Col. 1–8: grid interno `96px 1fr`, gap 24 (número | conteúdo). Col. 9–12: `CaseThumb`. Espaços: etiqueta → título 12; título → resumo 12; resumo → resultado 24; resultado → rodapé 24 (+ padding-top 16).
- **Tablet:** grid `1fr 300px`, gap 32, padding 40 0. Número 44 em cima, título, resumo, resultado (`margin-top` 20), rodapé (`margin-top` 20, padding-top 12).
- **Mobile:** bloco único, padding 28 0: `CaseThumb` em cima (largura total) → número 44 (`margin-top` 20) → etiqueta → título 22 → resultado 30 + legenda (`margin-top` 12) → resumo (`margin-top` 8) → "Read case · 5 min →" (mono 14, altura 48). Sem a linha de tags. Sem hover: o toque leva direto ao case (nota m3).
- **Cabeçalho da lista:** H2 "Selected work" + contador mono 14 muted ("03 CASES") na mesma linha de base, fio inferior de 1px `--color-text`, padding-bottom 20 (tablet 16, mobile 12; no mobile sem o contador).
- **Estados:**
  - *Normal:* como acima; número em `--color-accent-text`.
  - *Hover/foco:* fundo `--color-accent` entra da esquerda e vaza 32px (`--row-bleed`) para os lados da coluna. O vazamento é fixo: o fundo é um `::before` com `inset: 0 calc(-1 * var(--row-bleed))`, e o padding da linha **não muda** no hover (nada pula). O conteúdo fica no mesmo lugar; textos `--color-on-accent`; resumo, legenda e tags `--color-on-accent-muted`; fio do rodapé `--color-rule-on-accent`; seta avança `--arrow-shift`; `CaseThumb` faz zoom 1.03. Foco: + contorno (§5.2). Hover só em `@media (hover: hover)`.
  - *Ativo (clique):* igual ao hover; a View Transition leva o título (MOTION #8).
  - *Coming soon:* **não é link nem focável** (`<div>`, sem `aria-disabled`). Número e imagem com `--opacity-soon`; textos com contraste cheio; "Coming soon" no lugar de "Read case"; sem bloco de resultado (como no canvas). Sem hover.
- **Escuro:** número `--color-accent-text`; hover com `--color-accent` (#6B0F24), como em `Dark.dc.html`.
- **A11y:** `aria-labelledby` = id do título **+ id do selo** quando `selfInitiated: true` (ex.: `aria-labelledby="case-02-title case-02-badge"`, nome lido: "Conversation design… Self-initiated project"), e `aria-describedby` = resumo + resultado. O selo nunca fica fora do nome acessível. `CaseThumb` dentro do link com `alt=""` (o título já descreve). `view-transition-name: case-<slug>` no H3.
- **Sem JS:** tudo CSS.

### 6.7 `CaseThumb` (imagem do case)
- **Canvas:** `CaseThumb` (props `kind`, `dark`, `zoom`).
- Proporção 16:10, raio 2px, `overflow: clip`, fundo `--color-placeholder`. Imagem real: `astro:assets`, AVIF/WebP, `object-fit: cover`, `loading="lazy"`.
- Zoom: `transform: scale(var(--zoom-hover))` na imagem, nunca na moldura.
- Os mocks desenhados (tela Renner, bolhas do chat, tópico DITA) são **placeholder** até a Nicole mandar as capas 16:10 (PLAN §11). Se precisar mantê-los, as strings em PT levam `lang="pt-BR"`.
- Fora do `WorkRow`: `alt` descritivo (ex. do canvas: "Renner app screen with interface text highlighted").

### 6.8 `Rewrite` (animação assinatura)
- **Onde:** cartões da Microcopy (nota m1), `BeforeAfter` (nota m5), 404 (§8.4).
- **Marcação (estado final, sempre no HTML):** rótulo "BEFORE" + `<s>` em `--color-text-muted`; rótulo "AFTER" + `<mark>` com fundo `--color-mark`, texto `--color-accent-text`, padding 2px 4px. Strings PT com `lang="pt-BR"`.
- **Movimento:** MOTION #9 (1 vez, risca ~300ms, digita 40ms/caractere, máx. 1,2s).
- **A11y:** o texto real nunca some do DOM (MOTION §2.4). O sentido vem do rótulo e do risco/grifo, não só da cor.

### 6.9 `MetaBar` (ficha do case)
- **Canvas:** `CasePage` (5 colunas, exceção aceita do grid), `CaseTablet` (3), `CaseMobile` (2).
- `<dl>` em grid: ROLE · TEAM · TIMELINE · TOOLS · RESULT. Cada par num `<div>`. `dt` mono 12 `--ls-micro` muted; `dd` 16, `margin-top` 6 (tablet/mobile 4); RESULT em 700.
- Fio de 1px `--color-text` em cima, padding-top 20 (tablet/mobile 16), gap 24 (tablet/mobile 20). `margin-top` 72 (tablet/mobile 40).

### 6.10 `ReadingProgress`
- **Canvas:** `CasePage` (2px bordô no topo; o canvas mostra 6% de exemplo), nota m5.
- `position: fixed; top: 0; left: 0; width: 100%; height: var(--progress-h)`, fundo `--color-progress`, `transform-origin: left`, acima do cabeçalho. Só nas páginas de case.
- `aria-hidden="true"`. MOTION #10.
- **Escuro:** `--color-progress` = #E29AA8 (8,83:1), decisão do Jeff; no claro, #6B0F24. Diverge do `CaseDark` (que desenha #6B0F24).

### 6.11 `SectionLabel`
- `<h2>` mono 14, peso 400, `--ls-label`, caixa alta, `--color-text-muted`. Texto "01 — CONTEXT" (número, espaço, travessão, espaço, nome).
- ≥ 1024: col. 1–3, `align-self: baseline` com o lead (mesma linha do grid). Tablet/mobile: acima do lead, `margin-bottom` 16.
- Na faixa escura: `--color-on-band-muted` (via §5.6). No Insight o rótulo ("THE TURN") é `<p>`, cor `--color-on-accent`.
- Hierarquia do case: `h1` título → `h2` rótulos de seção → `h3` títulos dentro de blocos.

### 6.12 Seção "Microcopy in context" (Home) + `Mock*` + carrossel
- **Canvas:** `Main`, `HomeTablet`, `Mobile`. Trabalhos avulsos, fora dos cases (DECISOES #13).
- **Cabeçalho:** kicker "BEFORE / AFTER" (mono 14) + H2; à direita (desktop) ou abaixo (tablet `margin-top` 28; mobile 20) o filtro por tema em `Tabs` estilo pílula: botões altura 44 (tablet/mobile 48), padding 0 16 (mobile 0 14), mono 14 (mobile 12), raio `--radius-tag`, gap 4 (tablet 6, mobile 8). Ativa: fundo e borda `--color-text`, texto `--color-bg`. Inativa: borda `--color-rule`, fundo transparente. No mobile a fila de abas rola na horizontal.
- **Cartão:** borda 1px `--color-rule`, raio `--radius`, coluna flex. Área do mock em cima (altura 200 / tablet 160 / mobile 150; padding 32 / 24 / 24; fio embaixo). Área de texto (padding 28 32 32 / 24 / 20 24 24; mono 14 / 1.6): BEFORE → `<s>`; AFTER (`margin-top` 16) → `<mark>`; "Why:" (`margin-top` 20, Manrope 14 muted, "Why:" em `<b>` na cor do texto). Etiqueta "Exercise" quando for exercício.
- **Layout:** desktop grid de 3 colunas, gap 24, `margin-top` 48. Tablet: carrossel com cartões de 340px, gap 20, padding 32 40 0. Mobile: carrossel com cartões de 330px, gap 12, padding 24 20 0 (o próximo cartão aparece cortado, convidando a rolar).
- **Carrossel:** `overflow-x: auto`, `scroll-snap-type: x mandatory`, cada cartão `scroll-snap-align: start`, `scroll-padding-inline` = margem. Container com `tabindex="0"`, `role="region"` e `aria-label` (ex. "Microcopy examples"), para rolar com o teclado. Contador mono 12 muted embaixo (`margin-top` 16): "1 / 3 · swipe →" no mobile, "1–2 / 3 · swipe for more →" no tablet (texto do A1). Sem autoplay. Nenhum conteúdo depende de arrastar.
  - *Sem JS:* o contador vira texto fixo "3 examples · scroll →" `[PLACEHOLDER]` (A1).
- **`Mock*`** (`MockField`, `MockToast`, `MockChat`; `MockEmpty` e `MockConfirm` não foram desenhados e seguem o mesmo vocabulário): ilustração em CSS. Campo: altura 44 (48 tablet/mobile), borda 1.5px `--color-text`, raio 4, mono 14. Toast: fundo `--color-text`, texto `--color-bg`, raio 4, padding 14 16, ação sublinhada. Bolha do usuário: fundo `--color-text`, texto `--color-bg`; bolha do bot: borda `--color-rule`. Padding das bolhas 10 14, gap 10.
  - *A11y:* o mock é `role="img"` com `aria-label` curto do contexto (ex. "Date field with an error") `[PLACEHOLDER]`; as strings reais ficam no texto do cartão.
- **Abas sem JS:** todos os painéis empilhados, cada um com um H3 com o nome do tema (§8.9).
- **Pendência:** com 4–6 trabalhos no total, várias abas teriam 1 cartão. Ver §11.

### 6.13 Seções "How I work" e "About" (Home)
- **How I work** (`Main`): ≥ 1024, H2 nas col. 1–4; `<ol>` nas col. 5–12 em 2 colunas (gap 48). Item: fio em cima, padding 28 0 36; número mono 14 `--color-accent-text`; H3 22 (`margin` 8 0); texto 16 muted. Tablet: H2 em cima (`margin-bottom` 32), 2 colunas, gap 32, padding 24 0 28. Mobile: 1 coluna, padding 20 0, número mono 12.
- **About** (`Main`): ≥ 1024, retrato 4:5 nas col. 1–4 (fundo `--color-placeholder`, raio 2); texto nas col. 6–12: kicker "ABOUT", parágrafo Bricolage 400 30 (máx. 640), `<dl>` (`margin-top` 56) em 3 colunas (gap 32) com fio em cima de cada item, `dt` mono 12 `letter-spacing: .08em` muted, `dd` 16. Tablet: grid `260px 1fr` (gap 40), `<dl>` abaixo em largura total (`margin-top` 48, gap 24). Mobile: retrato de 240px, parágrafo 22/1.3, e os dados em 3 linhas de texto 16 muted (sem `dl`, sem kicker), como no canvas.
- Retrato P&B: `alt` com descrição real da foto (A1/A7).

### 6.14 `ContactPanel`
- **Canvas:** `Main`, `HomeTablet`, `Mobile`, `StyleBoard`. Painel bordô (§5.7). 1 por página.
- **Anatomia:** H2 "Let's talk." · e-mail grande (`mailto:`) · fileira: LinkedIn ↗, CV ↓, © à direita (`--color-on-accent-muted`).
- **Layout:** padding 160 / 120 (tablet 120 40 88; mobile 80 20 56). E-mail `margin-top` 64 (48 / 32); fileira `margin-top` 56 (48 / 32), padding-top 24 (20 / 16), fio `--color-rule-on-accent`, mono 14, gap 40 (32 / 24). Links da fileira com altura 48 no tablet/mobile. No mobile o e-mail é `display: block` e não há © (como no canvas).
- **Onde:** fim da Home, CV e 404. **Não** no case: o case termina no Next case (2 full-bleed bordô seguidos quebrariam a regra); o contato do case fica na linha de contato do Next case (§6.15).

### 6.15 `NextCase` — não está no §8, está no canvas
- **Canvas:** `CasePage2`, `CaseTablet2`, `CaseMobile2`, `CaseDark2`.
- `<section>` bordô (§5.7) com 2 partes. **Mudou com o C4:** o painel não é mais um `<a>` inteiro, porque link dentro de link é inválido.
  1. **Link do próximo case** (`<a>` em bloco, no grid de 12): rótulo "NEXT CASE →" mono 14 `--ls-label` nas col. 1–3 (baseline); título nas col. 4–12 com o número em `<span>` a `--opacity-next-num`. Tablet/mobile: rótulo acima (`margin-bottom` 16).
  2. **Linha de contato** (C4, decisão do Jeff): igual à fileira do `ContactPanel` (§6.14), nas col. 4–12 (tablet/mobile: largura total). `<ul aria-label="Contact">` com Email (o endereço, `mailto:`), LinkedIn ↗ e CV (→ `${BASE_URL}cv/`). Mono 14, `--color-on-accent`, sublinhado 1px; fio em cima `--color-rule-on-accent`. `margin-top` 56 / padding-top 24 / gap 40 (tablet 48 / 20 / 32; mobile 32 / 16 / 24, itens empilham se não couberem). Altura de toque 48 no tablet/mobile.
- Padding 120 (96 40 tablet; 72 20 mobile).
- **Hover (A2):** a seta do rótulo avança `--arrow-shift` em `--dur-hover`; links da linha de contato: sem sublinhado no hover. **Foco:** `--focus-on-accent` com offset 3px em todos os links do painel (o offset −8px só valia para o painel-link inteiro).
- Ordem: o próximo case publicado na lista da Home; o último volta para o primeiro. Se só houver 1 case publicado, o painel leva para `/#work` com texto do A1 `[PLACEHOLDER]`.
- **Escuro:** fundo `--color-accent` (#6B0F24). **Diverge do `CaseDark2`** (§10).
- Sem `view-transition-name` (só o `WorkRow` tem).
- **Selo (C3):** se o próximo case tiver `selfInitiated: true`, `Tag` "Self-initiated project" na variante sobre bordô (§5.4: borda `--color-rule-on-accent`, texto `--color-on-accent`) logo acima do título, nas col. 4–12 (tablet/mobile: entre o rótulo e o título), `margin-bottom` 12. Fica dentro do `<a>`, então entra no nome do link. Ver §6.19.

### 6.16 `TranslationCaption`
- **Canvas:** legendas de `CasePage` (abertura, Showcase), `FullImage`, `BeforeAfter`, `Split`.
- Linha 1 (legenda): mono 12 muted, "Fig. 1 — … Screens in Portuguese.". Linha 2 (tradução): Manrope 14 / `--lh-caption` muted, `margin-top` 8, começa com "EN" (mono 12 `--ls-micro`, `margin-right` 8).
- Marcação: `<span class="tc-label" aria-hidden="true">EN</span><span class="sr-only">English translation: </span>…`; cada string PT citada fica em `<span lang="pt-BR">`.
- Dentro de faixa: cores via §5.6.

### 6.17 `Tabs` — §8.9. `MobileMenu` — §8.1.

### 6.19 Selo "Self-initiated project" (C3)
- **Fonte:** flag no frontmatter do case, `selfInitiated: true` (default `false`). Nada é escrito à mão por página; todos os lugares leem a flag. PLAN §6: nunca apresentar estudo como trabalho real.
- **Onde aparece (todos obrigatórios quando a flag é `true`):**

| Lugar | Forma | Estilo | A11y |
|---|---|---|---|
| `WorkRow` (Home) | `Tag` acima do título (canvas) | §5.4 padrão; no hover, variante sobre bordô | `id` no selo, incluído no `aria-labelledby` do link (§6.6) |
| `CaseHero` | Kicker "CASE 0N · SELF-INITIATED PROJECT" + `Tag` acima da `MetaBar` | Kicker: mono 14 muted; `Tag`: §5.4 padrão | Texto real, lido na ordem; sem `aria-hidden` |
| `NextCase` | `Tag` acima do título | §5.4 variante sobre bordô | Dentro do `<a>`: entra no nome do link |
| Meta description e imagem OG | Texto "Self-initiated project" | OG: `Tag` em mono 24 abaixo do kicker | A5 implementa (§6.18) |

- **Sem JS:** tudo estático. **Claro/escuro:** só tokens. Texto do selo vem do `CONTENT.md` (C1).

### 6.18 `Seo` — dono A5, sem parte visual
A única parte visual é a imagem OG 1200×630 gerada no build (PLAN §7). Proposta A2: fundo `--color-bg`; kicker mono 24 muted "NICOLE KAROLYNE · SENIOR CONTENT DESIGNER" no alto à esquerda (margem 80); título da página em Bricolage 600 88 / .98 / −.04em (até 3 linhas); fio de 1px `--color-text` e domínio em mono 24 no rodapé; nenhum bordô além de um grifo de 8px na palavra-chave, se houver. Fontes self-hosted no gerador.

## 7. Blocos do case (`/src/components/blocks`)

**Regras de composição** (HANDOFF): nunca 2 Prose (ou Marginalia) seguidos · nunca 2 full-bleed seguidos (Insight, Inverted, Showcase, Next case) · um visual a cada ~1 tela · cada seção abre com rótulo + lead (1 frase de conclusão).

**Limites por case:** Insight 1 · Inverted 1–2 · Showcase sem limite (a abertura do hero não conta) · BeforeAfter 3–5 · Stats 1 · Quote 1 · Timeline 1 · Callouts 1–2 · DitaSample 1 (só case 3). Sugestão ao A3: validar no schema do conteúdo (build falha se passar).

**Ordem do case 01 no canvas** (referência): CaseHero → abertura → 01 Context (Prose) → Insight → 02 Problem (Prose + Quote + ImageText) → 03 My role (Prose + Process) → 04 Research (Prose) → Showcase A → 05 Decisions (lead + 3 BeforeAfter) → 06 Solution (Inverted + Gallery) → 07 Impact (lead + Stats) → 08 Learnings (Prose) → Next case.

**Sem imagem** (`CaseBlocks2`, "Without images"): quando uma tela não pode ser mostrada, o bloco vira texto no mesmo lugar. FullImage/ImageText → cartão "tela descrita" (borda 1px tracejada `--color-rule-strong`, raio 2, padding 24, rótulo mono 12 muted, texto 16/1.5). Gallery/Showcase B → o fluxo como lista numerada de strings reais. Inverted/Showcase A → a faixa preta continua, com 2–3 strings em mono no lugar das telas. Callouts → só as notas numeradas, cada uma começando pelo elemento de UI. Split → vira BeforeAfter. Abertura do hero → faixa preta com o termo-chave do título em mono grande.

Todos os blocos: claro/escuro só por tokens (§5.6 dentro de faixa). Sem JS: tudo visível; só DitaSample tem comportamento (abas). Animação padrão: subida da seção (MOTION #3).

### CaseHero (abertura do case)
- **Canvas:** `CasePage`, `CaseTablet`, `CaseMobile`, `CaseDark`; nota g1.
- **Anatomia:** kicker mono 14 muted ("CASE 01 · LOJAS RENNER") · H1 · resumo (19/1.55 muted, com o resultado em `<b>` na cor do texto) · `MetaBar` · faixa de abertura (imagem full-bleed preta + `TranslationCaption`).
- **≥ 1024:** 12 col a partir da col. 1. Padding-top 112. Kicker em 1–12; H1 em 1–10 (`margin-top` 32; 120px se couber em 2 linhas, senão 88 — no canvas, o título do case 01 está em 88 com quebra manual); resumo em 1–7 (`margin-top` 40); ficha em 1–12 (`margin-top` 72). Faixa de abertura `margin-top` 96, padding 120 0, telas centralizadas (gap 48; celulares de 260/320/260px, 9:19.5, raio 20), legenda nas col. 4–11, `margin-top` 40.
- **Tablet:** padding-top 80; kicker `margin-bottom` 16; H1 64; resumo `margin-top` 24; faixa `margin-top` 64, padding 80 0, celulares 200/250/200 (gap 32), legenda com margem 40.
- **Mobile:** padding-top 56; H1 44; faixa `margin-top` 48, padding 56 0, 2 celulares (140/170, gap 16), legenda com margem 20.
- **Selo (C3):** com `selfInitiated: true`, o kicker vira "CASE 03 · SELF-INITIATED PROJECT" (mesmo estilo mono 14 muted) **e** a `MetaBar` mostra o `Tag` "Self-initiated project" (§5.4, estilo padrão) logo acima do fio, `margin-bottom` 16, alinhado à col. 1. O kicker é texto lido normalmente (sem `aria-hidden`). Ver §6.19.
- **A11y:** imagem de abertura com `alt` (é a 1ª dobra do case: `loading="eager"`, `fetchpriority="high"` se for o LCP). `view-transition-name: case-<slug>` no H1.

### 01 Prose
- **Canvas:** `CaseBlocks` (bloco 01), `CasePage` (seções 01, 04, 08).
- Rótulo (`SectionLabel`) + lead (30 Manrope 500, col. 4–11) + texto (19/1.6, col. 4–9, `margin-top` 24). Tablet/mobile: §4.2; lead 22 no mobile.
- Nunca seguido de outra Prose ou Marginalia.

### 02 Insight
- **Canvas:** `CaseBlocks`, `CasePage`. Máx. 1 por case.
- Faixa bordô full-bleed (§5.7), padding `--space-band`. "THE TURN" (mono 14 `--ls-label`, `<p>`) nas col. 1–3; frase em Bricolage 600 64 / 1.04 nas col. 4–11, mesma linha de base. Tablet: padding 96 40, rótulo acima, frase 44. Mobile: padding 72 20, frase 30.
- Escuro: fundo `--color-accent`, **não** #E29AA8 (§10).
- Movimento: MOTION #5.

### 03 FullImage
- **Canvas:** `CaseBlocks`. `<figure>` nas col. 4–12, 16:9, raio 2, + `TranslationCaption` (`margin-top` 12). Tablet/mobile: largura total.

### 04 ImageText
- **Canvas:** `CaseBlocks` (A e B), `CasePage` (seção 02).
- 9-col, `align-items: end`. A: imagem 1–6 (= col. 4–9) + texto 7–9 (= 10–12). B: texto 1–3 (= 4–6) + imagem 4–9 (= 7–12). Usado 2 vezes: lados alternam, 64 entre eles.
- Imagem 4:3. Texto: rótulo mono 12 `--ls-micro` muted (`margin-bottom` 8) · H3 30 / 1.15 (`margin-bottom` 12) · texto 16 / 1.55 muted.
- Tablet/mobile: imagem em cima, texto `margin-top` 20, H3 22.

### 05 Gallery
- **Canvas:** `CaseBlocks`, `CasePage2` (dentro do Inverted), `CaseMobile2`.
- 2 ou 3 telas do mesmo fluxo, col. 4–12, colunas iguais, gap 24 (tablet 16), 9:16, raio 2. Legenda numerada mono 12 muted (`margin-top` 12): "01 · Cart". Tela em PT → EN na legenda.
- **Mobile:** carrossel (§6.12) com cartões de 220px, gap 12, vazando à direita (`margin-right: -20px`), contador "1 / 3 · swipe for the next screen →".

### 06 Inverted
- **Canvas:** `CaseBlocks`, `CasePage2` (06 Solution). 1–2 por case.
- Faixa escura full-bleed (§5.6), padding `--space-band`. Dentro: rótulo + lead + bloco (normalmente Gallery) no grid editorial; sem fio de seção (a faixa substitui).
- Escuro: `--color-band` = #16161A (como no `CaseDark`).

### 07 BeforeAfter
- **Canvas:** `CaseBlocks2`, `CasePage2` (05 Decisions), `CaseTablet2`, `CaseMobile2`, `CaseDark2`. 3–5 por case.
- `<figure>` nas col. 4–12: fio 1px `--color-text`, padding-top 20 · "DECISION 01" (mono 12 `--ls-label` `--color-accent-text`, `margin-bottom` 20) · 9-col, gap 24, mono 16 / 1.5: Before 1–4 (= col. 4–7), After 5–9 (= 8–12). Cada lado: rótulo mono 12 muted (`margin-bottom` 8), string (`<s>` muted ou `<mark>`), tradução EN (`TranslationCaption` linha 2, `margin-top` 8).
- `<figcaption>` (`margin-top` 24), mesmo 9-col, Manrope 16 / 1.55: "Why:" (1–4, cor do texto) e "Rejected:" (5–9, muted, rótulo em `<b>` na cor do texto).
- Decisões empilhadas com gap 56 (tablet/mobile 40). Tablet: igual ao desktop. Mobile: 1 coluna, legenda com gap 12.
- `lang="pt-BR"` nas strings. Movimento: `Rewrite` (MOTION #9).

### 08 Stats
- **Canvas:** `CaseBlocks2`, `CasePage2` (07 Impact). Máx. 1; até 3 números; **linha de fonte obrigatória**.
- Col. 4–12, 3 colunas, gap 24. Cada número: fio de 2px `--color-text` em cima, padding-top 16; número 88 (tablet/mobile 64); rótulo 16 muted (`margin-top` 8). "Source: …" mono 12 muted (`margin-top` 16; 12 no tablet/mobile). Mobile: 1 coluna.
- Sem contador animado (nota m6). Número sem fonte = `[TODO-NICOLE]` (PLAN §9 regra 4).

### 09 Quote
- **Canvas:** `CaseBlocks2`, `CasePage` (02 Problem). Máx. 1.
- `<blockquote>` nas col. 4–11: Bricolage 400 44 / 1.15; `<footer>` (`margin-top` 24) mono 14 muted "— Nome · papel". Tablet/mobile 30.
- Termos em PT dentro da citação com `lang="pt-BR"`.

### 10 Showcase A
- **Canvas:** `CaseBlocks2`, `CasePage` (depois de 04 Research). Sem limite.
- Faixa escura (§5.6), padding 160 (96 40 tablet; 56 20 mobile). Uma tela grande nas **col. 2–11** (16:10, raio 2); legenda nas col. 4–11 (`margin-top` 24; tablet/mobile 20, largura total).

### 11 Showcase B
- **Canvas:** `CaseBlocks2` (só desktop).
- Faixa escura, padding 160. 2–3 telas lado a lado, centralizadas, mesma altura, gap 56 (celulares de 280px, 9:19.5, raio 20); legenda nas col. 4–11, `margin-top` 40.
- **Tablet (A2):** igual à faixa de abertura do tablet (200–250px, gap 32). **Mobile (A2):** carrossel como o Gallery mobile (220px, contador). Não desenhado: registrado em DECISOES.

### 12 DitaSample — **CONDICIONAL**
- **Só é construído se o case 3 for o projeto DITA** (DECISOES #12, PLAN §6). Se não for, sai da biblioteca.
- **Canvas:** `DitaBlock` (1200, clicável). No case: col. 4–12. Máx. 1.
- **Anatomia:** barra com fio inferior: `Tabs` estilo sublinhado à esquerda (altura 48, padding 0 20, mono 14; ativa: sublinhado 2px `--color-accent-text`, texto `--color-text` peso 500; inativa: muted) e etiquetas de tipo de tópico à direita (Concept · Task · Reference; mono 12, padding 4 10, raio 2, borda `--color-rule`, muted; a atual com borda e texto `--color-accent-text`, peso 500, e "●" com `aria-hidden` + `.sr-only` "(this topic)").
- **Painel Rendered** (padding-top 40, `min-height` 640 no desktop para não pular ao trocar): máx. 680; título H3 30; shortdesc muted (`margin-top` 8); pré-requisito em caixa (padding 12 16, borda `--color-rule`, raio 2, 16px); passos em `<ol>` (padding-left 24, itens padding 4 0); resultado do passo muted 16; resultado final com fio em cima (`margin-top` 24, padding-top 16); bloco "EN · TRANSLATION" com fio 1px `--color-text` (`margin-top` 32, padding-top 16; rótulo mono 12; texto 14 / 1.5 muted).
- **Painel XML source:** `<pre>` com fundo `--color-band` e texto `--color-on-band` (§5.6), padding 28 32, raio 4, mono 14 / 1.7, `overflow-x: auto`, `tabindex="0"` e `aria-label="XML source"` para rolar com o teclado.
- **Tablet/mobile (A2):** etiquetas quebram para baixo das abas; `<pre>` continua em 14 com rolagem horizontal; `min-height` só no desktop.
- **A11y:** padrão de abas (§8.9). `lang="pt-BR"` no conteúdo dos dois painéis (o tópico e o XML estão em PT). Transição: cross-fade 150ms (MOTION #13).
- **Sem JS:** os dois painéis empilhados, cada um com H3 visível "Rendered" / "XML source".

### 13 Process
- **Canvas:** `CaseBlocks3` (desktop e 390), `CasePage` (03 My role).
- `<ol>` nas col. 4–12 em 3 colunas (4–6, 7–9, 10–12), gap 24; 4–6 passos quebram em 2 linhas. Item: fio 1px `--color-text` em cima, padding-top 20; seta "→" (16px, `aria-hidden`) no fim do fio (`right: -4px; top: -13px`), menos no último da linha; "STEP 01" mono 12 `--ls-label` `--color-accent-text`; H3 22 / 1.2 (`margin` 8 0); texto 16 / 1.55 muted.
- Tablet: igual (3 colunas). **Mobile:** vertical: item com padding 0 0 28 28, fio esquerdo 1px `--color-text` (transparente no último), ponto de 9px `--color-accent-text` em `left: -5px; top: 4px` (`aria-hidden`).
- **Escuro (não desenhado, A2):** pontos em `--color-accent-text` (#E29AA8; #6B0F24 some sobre o preto). As setas e os fios continuam `--color-text`, como no canvas.

### 14 Timeline
- **Canvas:** `CaseBlocks3`. Máx. 1.
- `<ol>`; cada item em 9-col: data nas 1–2 (= col. 4–5; mono 14, `letter-spacing: .08em`, muted, padding-top 2; `<time>` quando for data real) e evento nas 3–8 (= col. 6–11): padding 0 0 40 28, fio esquerdo 1px `--color-text` (transparente no último), ponto de 9px em `top: 7px`, H3 22 (`margin-bottom` 6), texto 16 muted.
- Mobile: 1 coluna; data mono 12 acima do H3; padding 0 0 28 24; ponto em `top: 5px`.
- Escuro: pontos `--color-accent-text` (A2).

### 15 Callouts
- **Canvas:** `CaseBlocks3`. 1–2 por case.
- 9-col, `align-items: start`: tela 1–6 (= col. 4–9, 4:3, raio 2) com pinos numerados (32px, círculo `--color-accent`, número mono 14 `--color-on-accent`, posição em %, `aria-hidden`); notas 7–9 (= col. 10–12): `<ol>`, item flex gap 12, padding 12 0, fio em cima; número mono 14 `--color-accent-text` (largura mín. 20); texto 16 / 1.5.
- Mobile: tela em cima, notas `margin-top` 20.
- **A11y:** o `alt` descreve a tela; cada nota começa pelo nome do elemento de UI, para fazer sentido sem ver o pino.

### 16 Split
- **Canvas:** `CaseBlocks3`.
- 9-col, `align-items: end`: tela "antes" 1–3 (= col. 4–6, 9:16) · seta "→" na 4 (= col. 7; 30px, centralizada, `margin-bottom` 40%, `aria-hidden`) · tela "depois" 5–7 (= col. 8–10) · "WHAT CHANGED" 8–9 (= col. 11–12; rótulo mono 12, texto 16 / 1.55).
- Legendas: mono 12 `--ls-micro` muted, "BEFORE · <s>…</s>" e "AFTER · <mark>…</mark>" (`margin-top` 12) + tradução EN.
- Mobile: empilhado; telas com 62% da largura; seta "↓" 22px (`margin` 12 0); "what changed" `margin-top` 20.

### 17 Marginalia
- **Canvas:** `CaseBlocks3`. **Conta como Prose** (nunca ao lado de outra Prose).
- 9-col: cada parágrafo 1–6 (= col. 4–9; 19 / 1.6, `margin-bottom` 24) com `<sup>` em `--color-accent-text`; a nota na mesma linha do grid, 7–9 (= col. 10–12): `margin-top` 4, padding-left 12, fio esquerdo 1px `--color-accent-text`, mono 14 / 1.5 muted, "1 · …".
- Mobile: a nota logo abaixo do parágrafo (parágrafo `margin-bottom` 12, nota 24).
- A11y: no DOM, a nota vem logo depois do seu parágrafo; o `sup` é texto simples (sem link).

## 8. O que o canvas não desenhou (definido pelo A2, PLAN §4.5)

Tudo aqui usa só peças e tokens que já existem. Textos são do A1 (`[PLACEHOLDER]`).

### 8.1 Menu mobile aberto (< 768)
- **Fechado (canvas `Mobile`):** nome à esquerda; botão "Menu" (altura 48, padding 0 16, borda `--color-rule`, raio 4, mono 14) com `aria-expanded="false"` e `aria-controls="site-menu"`.
- **Aberto:** `<dialog id="site-menu">` aberto com `showModal()`, tela cheia (`width/height: 100%`, `max-width/max-height: none`, sem borda), fundo `--color-bg`, `::backdrop` transparente.
  - Linha de cima igual ao cabeçalho fechado (altura 64, margem 20): nome à esquerda; botão **"Close"** em texto, mesmo estilo do "Menu", no mesmo lugar.
  - Links Work · About · CV em display grande: Bricolage 600 64 / 1 / −.035em, cada um num item com fio em cima e padding 16 0 (altura ≥ 96), `margin-top` 40. Página atual: `aria-current="page"` + grifo 5px `--color-accent-text`.
  - Abaixo, `ThemeToggle` com rótulo visível ("◐ Dark theme" / "◑ Light theme", altura 48, borda `--color-rule`), `margin-top` 40.
  - No pé (fixo embaixo, padding 20, fio em cima): e-mail e "LinkedIn ↗" em mono 14, altura 48. Contato sempre visível (PLAN §1).
- **Comportamento:** `showModal()` prende o foco e deixa o resto da página inerte; Esc fecha (nativo do `dialog`); ao fechar, o foco volta ao botão "Menu" e `aria-expanded` volta a `false`. Ao abrir, o foco vai para o primeiro link. Clicar num link fecha o menu. A rolagem da página fica travada enquanto aberto (`html:has(dialog[open]) { overflow: hidden }`).
- **Movimento:** fade 200ms (MOTION #12).
- **Sem JS:** o botão "Menu" fica `hidden` e os links Work · About · CV aparecem em linha no cabeçalho (mono 14, gap 16, altura 48). O script tira o `hidden` e esconde os links.

### 8.2 1024–1279
Ver §4.1 e §3.2: margem 40, 12 colunas, display 1 passo abaixo ("Let's talk." 120, título do case 88; o hero já é 88 e fica), texto corrido do case até a col. 10, demais regras iguais ao desktop. O `WorkRow` mantém o layout de 12 colunas.

### 8.2b Hero B no tablet e no mobile
Só o desktop foi desenhado (`HeroB`, 1440). Tablet 64 / 1 / −.035em e mobile 44 / 1 / −.035em, grifo 5/9 e 4/7; paddings, subtítulo, prova e botões seguem `HomeTablet` e `Mobile` (§3.2, §6.5). Definido pelo A2.

### 8.3 Acima de 1440
Ver §4.1: conteúdo para em 1280, centralizado. Fundos full-bleed esticam; texto e imagens internos continuam no container (Showcase A continua nas col. 2–11 do container). O fio do cabeçalho e a barra de progresso vão de ponta a ponta.

### 8.4 Página 404
- Microcopy de portfólio: a página é uma amostra do trabalho dela (PLAN §4.2).
- `SiteHeader` → seção com o ritmo do hero da Home (padding 104 / 140; tablet 88 / 104; mobile 56 / 72):
  - kicker mono 14: "404 — PAGE NOT FOUND" `[PLACEHOLDER]`;
  - H1 120 (1024–1279: 88; tablet 88; mobile 64): "This page isn't here." `[PLACEHOLDER]`;
  - cartão `Rewrite` nas col. 1–7 (no tablet/mobile, largura total), `margin-top` 56: BEFORE `<s>404 Not Found</s>` / AFTER `<mark>` com a frase do A1 / "Why:" de 1 linha. A animação roda 1 vez;
  - botões (`margin-top` 40): primário "See selected work →" para `/#work`; secundário "Email" (`mailto:`, sem seta, convenção §5.1). Textos `[PLACEHOLDER]`.
- `ContactPanel` no fim. `<title>` e `noindex` como qualquer página de staging (A5).

### 8.5 CV (rota do PLAN §5, sem tela)
- **Sem página `/about/`** (decisão do Jeff): o About existe só como seção da Home (`Main.dc.html`, §6.13), alvo da âncora `#about`.
- **`/cv/`:** `SiteHeader` → H1 88 "CV" + botão primário "Download PDF ↓" → seções no grid editorial do case: rótulo mono (`<h2>` EXPERIENCE, EDUCATION, LANGUAGES, TOOLS) nas col. 1–3; itens nas col. 4–11: cargo H3 22, empresa e datas em mono 14 muted, texto 16 / 1.55. Fio + 56 entre seções → `ContactPanel`.
- O layout do CV é proposta do A2: o Jeff confirma (§11).

### 8.6 `ThemeToggle` (◐)
- **Visual (canvas):** botão ícone (§5.3) com "◐" no tema claro e "◑" no escuro, 19px. `aria-label` "Switch to dark theme" / "Switch to light theme" (troca a cada clique).
- **Regras:** claro é o padrão. 1ª visita sem escolha gravada: segue `prefers-color-scheme`. Clique grava `localStorage.theme = "light" | "dark"`; a escolha vale nas próximas visitas e em todas as páginas. Se o usuário nunca clicou, mudar o tema do sistema com a página aberta também muda o site (`matchMedia` change).
- **Sem flash:** script inline bloqueante no `<head>`, antes do CSS, aplica `data-theme` no `<html>` (MOTION §2.6). `<meta name="color-scheme" content="light dark">` e `color-scheme` no `:root` para barras de rolagem e campos.
- **Troca:** cross-fade 200ms das cores, nada se move (MOTION #11).
- **Sem JS:** botão `hidden`; site no claro.
- **Onde:** `SiteHeader` (desktop/tablet), menu mobile (§8.1) e `CaseHeader` em todas as larguras (§6.2).

### 8.7 Foco — §5.2.

### 8.8 Links — §5.1.

### 8.9 Abas (DITA e filtro da Microcopy)
- `<div role="tablist" aria-label="…">` com `<button role="tab" aria-selected aria-controls id>`; painéis `role="tabpanel" aria-labelledby tabindex="0"`.
- Roving tabindex: só a aba ativa tem `tabindex="0"`. ←/→ trocam de aba (com volta no fim), Home/End vão para a primeira/última; a troca é automática ao mudar o foco. Tab sai da lista e entra no painel.
- Visual: pílula na Microcopy (§6.12), sublinhado no DITA (§7 bloco 12).
- **Sem JS:** o `tablist` fica `hidden` e todos os painéis aparecem empilhados, cada um com um H3 visível com o nome da aba. Com JS, o script mostra o `tablist`, esconde esses H3 (a aba já nomeia o painel) e liga as abas.

### 8.10 Carrossel
§6.12 (microcopy) e §7 bloco 05 (Gallery mobile). Rolagem nativa + `scroll-snap`, teclado no container focável, contador "1 / 3", sem autoplay, nada depende de arrastar.

## 9. Contraste (WCAG 2.2)

Calculado com a fórmula de luminância relativa do WCAG (`docs/handoff/A2.md` mostra como rodar de novo). Cores com alfa foram misturadas com o fundo real antes do cálculo. Mínimos: 4,5:1 texto · 3:1 texto grande (≥ 24px, ou ≥ 18,66px em negrito) · 3:1 foco e partes de controle.

| Tema | Par | Razão | Mín. | OK |
|---|---|---|---|---|
| claro | text / bg | 18.81:1 | 4.5 | sim |
| claro | muted / bg | 7.43:1 | 4.5 | sim |
| claro | accent-text / bg (links hover, números, STEP, pins label) | 11.68:1 | 4.5 | sim |
| claro | on-accent / accent (painel, hover row, pins) | 11.68:1 | 4.5 | sim |
| claro | on-accent / accent + grão (pior pixel) | 10.04:1 | 4.5 | sim |
| claro | on-accent 85% / accent (resumo na linha em hover) | 8.75:1 | 4.5 | sim |
| claro | on-accent 80% / accent (© no contato) | 7.85:1 | 4.5 | sim |
| claro | on-accent 75% / accent (nº no Next case, 88px) | 7.03:1 | 3.0 | sim |
| claro | accent-text / mark (grifo do depois) | 9.29:1 | 4.5 | sim |
| claro | text / mark | 14.96:1 | 4.5 | sim |
| claro | accent 60% / bg (nº coming soon, 64px) | 3.99:1 | 3.0 | sim |
| claro | muted / placeholder (rótulos placeholder) | 6.24:1 | 4.5 | sim |
| claro | muted / retrato placeholder #E6E4DF | 6.11:1 | 4.5 | sim |
| claro | on-accent / text (botão primário, aba ativa, toast) | 18.81:1 | 4.5 | sim |
| claro | band: dark-text #F4F2EE / band #0B0B0C | 17.60:1 | 4.5 | sim |
| claro | band: dark-muted #B9B5AE / band #0B0B0C (legendas) | 9.63:1 | 4.5 | sim |
| claro | dark-muted #B9B5AE / screen #1E1E22 | 8.14:1 | 4.5 | sim |
| claro | foco accent / bg | 11.68:1 | 3.0 | sim |
| claro | foco on-accent / accent | 11.68:1 | 3.0 | sim |
| claro | foco accent / band #0B0B0C (link dentro de faixa preta) | 1.61:1 | 3.0 | **NÃO** |
| claro | rule 12% / bg (borda de botão secundário, aba inativa) | 1.30:1 | n/a (1.4.11: o rótulo identifica o controle) | — |
| claro | faixa: accent-on-band #E29AA8 / band #0B0B0C | 8.83:1 | 4.5 | sim |
| claro | faixa: accent-on-band / mark-on-band | 6.89:1 | 4.5 | sim |
| claro | faixa: foco #E29AA8 / band #0B0B0C (correção proposta) | 8.83:1 | 3.0 | sim |
| claro | pin: on-accent / accent (14px mono) | 11.68:1 | 4.5 | sim |
| claro | progress bar accent / bg | 11.68:1 | decorativo (aria-hidden) | — |
| escuro | text / bg | 17.60:1 | 4.5 | sim |
| escuro | muted / bg | 9.63:1 | 4.5 | sim |
| escuro | accent-text #E29AA8 / bg | 8.83:1 | 4.5 | sim |
| escuro | accent-text / band #16161A | 8.10:1 | 4.5 | sim |
| escuro | text / band #16161A | 16.14:1 | 4.5 | sim |
| escuro | muted / band #16161A | 8.84:1 | 4.5 | sim |
| escuro | muted / screen #1E1E22 | 8.14:1 | 4.5 | sim |
| escuro | accent-text / mark | 6.89:1 | 4.5 | sim |
| escuro | on-accent / accent #6B0F24 (painel, hover row) | 11.68:1 | 4.5 | sim |
| escuro | on-accent / #E29AA8 (painel como DESENHADO em CaseDark) | 2.13:1 | 4.5 | **NÃO** |
| escuro | #6B0F24 como texto / bg (proibido) | 1.61:1 | 4.5 | **NÃO** |
| escuro | bg / text (botão primário invertido) | 17.60:1 | 4.5 | sim |
| escuro | foco #E29AA8 / bg | 8.83:1 | 3.0 | sim |
| escuro | foco #E29AA8 / band #16161A | 8.10:1 | 3.0 | sim |
| escuro | foco on-accent / accent | 11.68:1 | 3.0 | sim |
| escuro | progress bar #6B0F24 / bg | 1.61:1 | decorativo (aria-hidden) | — |
| escuro | progress bar #E29AA8 / bg (proposta) | 8.83:1 | decorativo (aria-hidden) | — |
| escuro | rule 14% / bg | 1.43:1 | n/a (1.4.11: o rótulo identifica o controle) | — |
| escuro | aba ativa / toast: bg #0B0B0C / text #F4F2EE | 17.60:1 | 4.5 | sim |
| escuro | accent-text 60% / bg (nº coming soon, 64px) | 3.78:1 | 3.0 | sim |
| escuro | accent-text / bg (STEP, DECISION, nº How I work) | 8.83:1 | 4.5 | sim |
| escuro | pontos Process/Timeline e fio Marginalia em #6B0F24 / bg | 1.61:1 | decorativo (aria-hidden) | — |
| escuro | pontos/fio em #E29AA8 / bg (proposta) | 8.83:1 | decorativo (aria-hidden) | — |
| escuro | on-accent 85% / accent (resumo hover) | 8.75:1 | 4.5 | sim |

**Leitura da tabela**
- **Reprovados e o que fazer:**
  1. *Foco bordô dentro de faixa preta, tema claro (1,61:1).* Correção já na regra §5.6: dentro da faixa, `--focus-color` = `--color-accent-on-band` (8,83:1).
  2. *Painel com fundo #E29AA8 e texto off-white, `CaseDark` (2,13:1).* Correção: fundo `--color-accent` (#6B0F24, 11,68:1). Divergência registrada (§10).
  3. *#6B0F24 como texto no escuro (1,61:1).* Não acontece se a regra §1.4 for seguida; está na tabela como lembrete para o A8.
- **Decorativos** (`aria-hidden`): a barra de progresso no escuro ficaria com 1,61:1 em #6B0F24; por decisão do Jeff ela usa #E29AA8 (8,83:1, `--color-progress`). Também os pontos de Process/Timeline e o fio da Marginalia, se ficassem em #6B0F24 no escuro. Para esses dois últimos, que não foram desenhados no escuro, o A2 define `--color-accent-text` (8,83:1).
- **Fios de 12% / 14%** (borda de botão secundário, aba inativa, cartão): 1,30:1 e 1,43:1. Não reprovam: pelo WCAG 1.4.11, a borda não é necessária para identificar o controle, porque o rótulo de texto identifica (e o foco tem ≥ 3:1).

## 10. Divergências do canvas

| # | O que o canvas mostra | O que vale | Por quê |
|---|---|---|---|
| D1 | `CaseDark` e `CaseDark2`: Insight e Next case com fundo #E29AA8 e texto #FAFAF7 | Fundo `--color-accent` (#6B0F24), igual ao claro | Acessibilidade: 2,13:1 reprova AA. O próprio canvas se contradiz: nota m2 ("o painel e o hover seguem #6B0F24"), `Dark.dc.html` (linha em hover #6B0F24) e `tokens.css` (`--color-accent` não muda no escuro). Pedido: corrigir o `CaseDark` no canvas |
| D2 | Foco bordô herdado dentro das faixas pretas no tema claro | Foco #E29AA8 dentro da faixa (§5.6) | Acessibilidade: 1,61:1. Nenhuma tela mostra foco dentro de faixa; vale como regra nova |
| D3 | `CaseDark`: barra de progresso #6B0F24 | #E29AA8 (`--color-progress`) | Decisão do Jeff (visibilidade) |
| D4 | `CasePage*`: cabeçalho só com "← Work" e nome; Next case como link inteiro, sem contato | CV + Email + ◐ no `CaseHeader`; linha de contato no Next case | Decisão do Jeff (C4): PLAN §1 "contato e CV sempre visíveis" |
| D5 | Hero A (`Main`, `Dark`, `HomeTablet`, `Mobile`) | Hero B em todas as larguras | Decisão do Jeff |
| — | Normalizações de §2.2 | Tokens mais próximos | Diferenças mínimas, sem efeito visual perceptível |

Interpretações: subida das seções por faixa de rolagem em vez de 300ms (MOTION #3); Insight linha a linha condicionado (MOTION #5). A barra de progresso mantida com reduced motion diverge do PLAN §4 e está em §11.3.

## 11. Em aberto (para o Jeff)

Resolvidos pelo Jeff em 03/12: barra de progresso no escuro (#E29AA8), CV/contato/◐ no case, Hero B, sem `/about/`.

1. **Filtro da Microcopy:** com 4–6 trabalhos no total, as 5 abas ficam com 1 cartão cada. Sugestão: só mostrar abas quando houver ≥ 2 temas com ≥ 2 cartões; senão, uma grade sem abas.
2. **CV** (§8.5) não tem tela: confirmar a proposta ou desenhar no canvas.
3. **Barra de progresso com reduced motion:** o PLAN §4 diz que tudo desliga; o A2 manteve a barra (ela só acompanha a rolagem do próprio usuário, não se move sozinha). Confirmar ou desligar (MOTION #10).
