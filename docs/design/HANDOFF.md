# Handoff · Portfólio Nicole Karolyne

**O canvas é a fonte da verdade para a construção.** Fonte única de valores: `tokens.css`. Conteúdo real entra depois.

Ordem de precedência quando houver diferença: 1) telas do canvas (export em `docs/design/`) · 2) `tokens.css` · 3) `HANDOFF.md` · 4) `PLAN.md`. Mudou o canvas → exportar de novo e registrar em `DECISOES.md`.

## Organização do canvas
- 00 Handoff · 01 Home · 02 Case page · 03 Blocks · 04 Style.
- Páginas longas vêm em 2 frames (limite de 8000 px): “parte 2” continua a “parte 1” e não tem H1 próprio.

## Inventário de telas
| Página | Tela | Nome | Arquivo | Largura | Notas |
|---|---|---|---|---|---|
| Home | T1 | Home desktop · Hero A | `Main.dc.html` | 1440 | Página completa da Home |
| Home | T1 | Home desktop · Hero B | `HeroB.dc.html` | 1440 | Só o hero (variação; decisão pendente) |
| Home | T1 | Home tablet | `HomeTablet.dc.html` | 834 | Página completa |
| Home | T2 | Home mobile | `Mobile.dc.html` | 390 | Página completa; menu fechado |
| Home | T6 | Home tema escuro | `Dark.dc.html` | 1440 | Hero + lista de cases; linha 02 em hover |
| Case | T4 | Case 01 desktop | `CasePage.dc.html + CasePage2.dc.html` | 1440 | Mesma página dividida em 2 frames (limite de 8000 px do canvas) |
| Case | T4 | Case 01 · overlay de grid | `CaseGrid.dc.html + CaseGrid2.dc.html` | 1440 | Igual à Tela 4 com as 12 colunas por cima |
| Case | T4 | Case 01 tablet | `CaseTablet.dc.html + CaseTablet2.dc.html` | 834 | Rótulo acima do lead |
| Case | T4 | Case 01 mobile | `CaseMobile.dc.html + CaseMobile2.dc.html` | 390 | Coluna única |
| Case | T6 | Case 01 tema escuro | `CaseDark.dc.html + CaseDark2.dc.html` | 1440 | Faixas em #16161A |
| Blocks | T3 | Linha de case · 3 estados | `CaseRowStates.dc.html` | 1440 | Normal, hover/foco, coming soon |
| Blocks | — | Imagem do case (componente) | `CaseThumb.dc.html` | 410 | Props: kind = renner, chat ou dita; dark; zoom |
| Blocks | T5 | Bloco DITA | `DitaBlock.dc.html` | 1200 | Abas Rendered e XML source (clicável) |
| Blocks | — | Biblioteca de blocos 01–06 | `CaseBlocks.dc.html` | 1440 | Prose, Insight, FullImage, ImageText, Gallery, Inverted |
| Blocks | — | Biblioteca de blocos 07–12 | `CaseBlocks2.dc.html` | 1440 | BeforeAfter, Stats, Quote, Showcase A/B, DitaSample + versões sem imagem |
| Blocks | — | Blocos novos 13–17 | `CaseBlocks3.dc.html` | 1440 + 390 | Process, Timeline, Callouts, Split, Marginalia (desktop e mobile) |
| Style | — | Prancha de estilo | `StyleBoard.dc.html` | 1440 | Paleta, escala, grid, espaços, componentes |

## Cores
| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--color-bg` | #FAFAF7 | #0B0B0C | Fundo |
| `--color-text` | #0B0B0C | #F4F2EE | Texto |
| `--color-text-muted` | #55524E | #B9B5AE | Texto de apoio |
| `--color-rule` | rgba(11,11,12,.12) | rgba(255,255,255,.14) | Fios |
| `--color-accent` | #6B0F24 | #6B0F24 | Bordô: painéis e preenchimentos |
| `--color-accent-text` | #6B0F24 | #E29AA8 | Bordô como texto, link e foco |
| `--color-on-accent` | #FAFAF7 | #FAFAF7 | Texto sobre bordô |
| `--color-band` | #0B0B0C | #16161A | Faixas Inverted e Showcase |
| `--color-screen` | #1E1E22 | #1E1E22 | Telas placeholder em faixa preta |
| `--color-placeholder` | #E9E6E0 | #1E1E22 | Imagem placeholder |
| `--color-mark` | rgba(107,15,36,.12) | rgba(226,154,168,.16) | Grifo do “depois” |

## Tipografia (11 passos)
| px | Fonte | Uso |
|---|---|---|
| 168 | Bricolage 600 · lh .92 · −4.5% | Hero da Home, “Let's talk.” |
| 120 | Bricolage 600 · lh .98 · −4% | Título do case até 2 linhas |
| 88 | Bricolage 600 · lh .98 · −4% | Título longo do case, Stats, Next case, Hero B |
| 64 | Bricolage 600 · lh 1 · −3.5% | H2 da Home, Insight, hero mobile |
| 44 | Bricolage 400–600 · lh 1.15 | Quote, resultado do case |
| 30 | Manrope 500 · lh 1.3 | Lead da seção do case, título da linha de case |
| 22 | Bricolage 600 / Manrope 500 | Títulos de passo/tópico, lead mobile |
| 19 | Manrope 400 · lh 1.6 · ~66 car. | Texto corrido |
| 16 | Manrope 400 | Texto secundário, legendas, ficha |
| 14 | JetBrains Mono / Manrope | Rótulos mono, nav, links, tradução EN |
| 12 | JetBrains Mono · tracking .1em | Micro-rótulos (mínimo) |

## Regras
- Desktop: conteúdo 1280 px, 12 colunas, gutter 24, margem 80. Tablet: margem 40. Mobile: margem 20.
- Hero do case usa as 12 colunas a partir da col. 1. Depois dele: rótulo “01 — CONTEXT” (H2 mono) nas col. 1–3 e tudo a partir da col. 4.
- Lead col. 4–11 · texto col. 4–9 · blocos col. 4–12 · quote col. 4–11 · Before col. 4–7 / After col. 8–12.
- Full-bleed (Insight, Inverted, Showcase, Next case): fundo de ponta a ponta, texto interno na col. 4. Imagens podem sair do grid; texto nunca.
- Ficha do case em 5 colunas: exceção aceita do grid.
- Espaço entre seções: 152 px (96 + fio + 56), sempre. Lead → texto 24. Texto → bloco 56–64. Bloco → bloco 96.
- Nunca 2 Prose (ou Marginalia) seguidos. Nunca 2 full-bleed seguidos. Um visual a cada ~1 tela.
- Limites por case: Insight 1 · Inverted 1–2 · Showcase sem limite · BeforeAfter 3–5 · Stats 1 · Quote 1 · Timeline 1. A abertura do hero não é Showcase.
- Bordô: 1 área full-bleed na Home (Contato) e 2 por case (Insight + Next case). Regra 90/8/2. No escuro, #6B0F24 nunca como texto.
- Textos do site em inglês. Telas/prints em PT, sempre com legenda de tradução “EN”.
- Acessibilidade: AA em todo texto; foco 2 px (bordô / #E29AA8 / off-white sobre bordô); toque ≥ 48 px no mobile; texto ≥ 14 px, mono ≥ 12 px; antes/depois com risco + grifo + rótulo.
- Movimento: reveal do hero < 600 ms; seções sobem 16 px; hover bordô 240 ms; zoom da imagem 1.03; sem parallax, sem scroll sequestrado; tudo funciona com reduced motion.

## Marcações
- `[TODO-NICOLE]` conteúdo da Nicole · `[PLACEHOLDER]` exemplo para trocar · `[TODO]`/`[00]` número sem valor.

## Decisões tomadas (03/12/2026)
- Grifo bordô no hero, sem itálico.
- Título do case 120 px; 88 px quando passa de 2 linhas.
- Showcase sem limite; abertura do hero não conta.
- Site em inglês; telas em PT com legenda EN.
- Sem seletor EN/PT por enquanto.
- Home tablet e case no tema escuro incluídos.
- Lead 22 px no mobile.
- Ficha do case em 5 colunas (exceção do grid).
- Os 5 blocos novos (13 Process, 14 Timeline, 15 Callouts, 16 Split, 17 Marginalia) entram na biblioteca.
- Case sem índice: barra de progresso + Next case.
- Construir tudo primeiro; conteúdo depois.

## Em aberto
1. Hero A ou B (Jeff + Nicole).
2. Cases 2 e 3 pessoais ou não; pode haver mais de 3 cases (a lista da Home aceita N linhas).
3. Conteúdo real: resultados, textos das seções, foto P&B, microcopy, About, imagens. Marcados como [TODO-NICOLE] e [PLACEHOLDER].
