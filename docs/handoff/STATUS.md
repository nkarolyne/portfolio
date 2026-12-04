# STATUS — Portfólio Nicole (v2)

> **TL;DR (04/12/2026, polish):** tokens oficiais (A2) aplicados (A3), ajustes do A9, OG image padrão, QA A8: 0 crítico, 4 importantes corrigidos, 11 menores abertos (`QA.md`). Falta teste humano com VoiceOver/NVDA e Safari real.
>
> **F3:** **F3 no ar (staging, placeholder):** case 1 Renner em `/work/renner-voice-system/` com os 13 pedidos para a Nicole visíveis na página; 16 animações (A4); JSON-LD dos cases (A5). A9: 0 crítico. **Gate F3 = OK Nicole** (conteúdo e sigilo). **Pausado (Jeff, 04/12):** F4 não começa; esperar conteúdo da Nicole. Ordem/seções do case 1 podem mudar.
>
> Anterior (03/12): **F2 no ar (staging, placeholder):** home EN + /cv/ + 404, Lighthouse 100/100/100 (SEO 60 por causa do noindex proposital; 100 no build indexável local). Casos 404 até F3.
>
> Anterior: F0 técnica pronta (staging com noindex: https://nkarolyne.github.io/portfolio/). **F1 entregue:** `CONTENT.md` (A1), `DESIGN.md` v2 + `MOTION.md` (A2), crítica A9 com 4 críticos **todos resolvidos**. Hero B escolhido. **Gate F1: OK do Jeff (03/12); Nicole pendente. F2 iniciada por decisão do Jeff com conteúdo placeholder** (`[TODO-NICOLE]` visível, alimentado depois). Gate F0 ainda pendente: material da Nicole (§11).

## F0 Intake

| Item | Status |
|---|---|
| Repo na conta `nkarolyne`, remote `origin` | Feito. Antigo vira `legacy-jeff` |
| Site v1 em `/legacy` | Feito (`git mv`, histórico mantido) |
| Pages via GitHub Actions | Feito (`.github/workflows/deploy.yml`, `withastro/action@v6`) |
| `astro.config`: `site` + `base: '/portfolio'` | Feito |
| `PUBLIC_INDEXABLE=false` → `noindex, nofollow` | Feito e conferido no HTML servido. Sem sitemap (404) |
| Branch `v2` | Criada |
| `main` protegida (check `build` obrigatório) | Feito. CI também roda em PR |
| Autoria dos commits = Nicole (noreply) | Feito, config local do repo |
| Checklist seção 11 ≥ 80% | **Pendente** (0 de 9 itens gerais confirmados) |

## Desvios do plano (registrar)
- **Pasta do repo:** o trabalho agora fica em `Nicole Karolyne/portfolio/` (clone do repo antigo). A pasta-mãe tem material privado (`Profile.pdf`, `estudos/`, `central-ajuda-despesas/`) e o repo é público: o clone isola isso. A pasta-mãe não foi alterada.
- **`main` tem um scaffold Astro mínimo** (1 página placeholder), senão o deploy da F0 falharia. Componentes e home real são F2 (A3).
- **Push por HTTPS** com a credencial `gh` da conta `nkarolyne` (não há alias SSH dela). Nenhum token gravado.
- Trabalho mecânico do A7 (mover v1) feito pelo orquestrador direto.
- `estudos/` ainda não copiado para `public/estudos` (F2).

## Bloqueios
1. ~~Export do canvas~~ resolvido 03/12: `design-export-2026-12-03.zip` descompactado em `docs/design/`, idêntico ao canvas versão `1796326769-b1ba`.
2. **Material da Nicole** (§11): foto, cargo/data, CV EN, hero A/B, cases 2–3 pessoais?, case 3 = DITA?, domínio.

## Próximo
- F1 (A1 ∥ A2: `CONTENT.md`, `DESIGN.md` v2 conferido contra o canvas) → gate humano. F2 (A3 ∥ A7) pode começar com conteúdo `[TODO-NICOLE]`.

## F1 Estratégia + direção (03/12/2026)

| Entrega | Dono | Status |
|---|---|---|
| `docs/CONTENT.md` (home, CV, metas, roteiro dos 3 cases, 25 perguntas para a Nicole) | A1 | Pronto; 56 `[TODO-NICOLE]` |
| `docs/DESIGN.md` v2 + `docs/MOTION.md` | A2 | Pronto |
| Tokens adicionados em `src/styles/tokens.css` (só adições) | A2 | Pronto |
| `docs/handoff/CRITIQUE.md` | A9 | 4 CRÍTICO resolvidos · 15 IMPORTANTE · 12 MENOR (A1 resolveu os de texto) |

**Críticos A9:** C1 (canvas só manda no layout; texto vem do CONTENT) · C2 (CI checa marcadores) · C3 (selo "Self-initiated" em todos os lugares) · C4 (CV + contato no case). Decisões em `docs/design/DECISOES.md` §14–18.

**Ajustes pendentes no canvas:** D1 (painéis do CaseDark em #6B0F24), D2 (foco em faixa preta #E29AA8), C4 (CV/contato no case), barra de progresso escura #E29AA8.

**Perguntas críticas para a Nicole (CONTENT §9):** cargo e data; Compass.uol × Santander; projeto do case 1; testes de compreensão; o que pode ser mostrado.

**Próximo:** gate F1 (OK Jeff + Nicole) → F2 (A3 ∥ A7, A5): Astro, home EN completa.

## F2 Fundação (início 03/12/2026)

- Decisão Jeff: construir com placeholder e alimentar depois. Nicole ainda não aprovou a F1.
- `estudos/` no repo privado `nkarolyne/estudos` (Pages grátis exige repo público; decisão Jeff 04/12). Fora do histórico deste repo.
- A7 quase sem trabalho na F2 (fontes via npm, favicon do v1): feito pelo orquestrador/A3.

| Entrega | Dono | Status |
|---|---|---|
| Base layout, home EN (Hero B, Work, Microcopy, How I work, About, Contact), /cv/, 404, collections `work` + `microcopy`, fontes self-hosted, favicon N | A3 | Pronto (`handoff/A3.md`) |
| `Seo.astro`: title/description, noindex, canonical/og:url só se indexável, OG básico, JSON-LD ProfilePage+Person (sem marcadores) | A5 | Pronto (`handoff/A5.md`) |

**Gate F2 (conferido pelo O):** build e `astro check` sem erro · noindex em 3/3 páginas · links com `/portfolio/` · zero fonte externa · sem sitemap · Lighthouse home e cv, mobile e desktop: Perf 100, A11y 100, BP 100, SEO 60 (só `is-crawlable`, esperado) / 100 no build `PUBLIC_INDEXABLE=true` local (nunca publicado) · visual 375 e 1440, claro e escuro ok.

**Pendências F2 → Nicole/Jeff:** `cv.pdf` não existe (botão com marcador) · escopos do CV só em PT no CONTENT (A1 precisa EN) · case 3 aparece como link até Nicole confirmar · `estudos/` fora do repo público.
**Pedidos de token para A2:** escala de espaçamento, padding hero/contato, sublinhado (espessura/offset), `--lh-88` .98 vs .96, métricas de fallback das fontes (CLS).
**Rotas de case** (`/work/...`) dão 404 até a F3.

### 04/12 — respostas do Jeff
- Cargo **Senior** confirmado (CV e LinkedIn sendo atualizados).
- LinkedIn: `https://www.linkedin.com/in/nicole-karolyne-gomes/?locale=en-US` nos links da tela; JSON-LD sem parâmetro.
- Cases: tendência 1 e 2 de trabalho, 3 pessoal. **Não decidido: tudo segue placeholder** (selos atuais mantidos).

## F3 Case 1 + movimento (04/12/2026)

| Entrega | Dono | Status |
|---|---|---|
| Layout do case, CaseHeader, MetaBar, NextCase, 17 blocos (sem DitaSample), MDX | A3 | Pronto |
| Corpo do case 1 com `[TODO-NICOLE]` dizendo o que mandar; rótulos UI no CONTENT §2.0 | A1 | Pronto (lista de 13 pedidos em `handoff/A1.md`) |
| 16 animações do MOTION.md, Rewrite JS 0,75 kB, ~1,7 kB JS total | A4 | Pronto (`handoff/A4.md`) |
| JSON-LD CreativeWork + BreadcrumbList, og:type article | A5 | Pronto |
| Crítica | A9 | 0 crítico · 6 importante · 9 menor (`CRITIQUE.md` F3) |

**Conferido pelo O:** build/check 0 erro · noindex 4/4 · paths `/portfolio/` · Lighthouse case mobile+desktop 100/100/100, SEO 60 só `is-crawlable`.
**Corrigido pelo O após A9:** alts das imagens agora são `[TODO-NICOLE: …]` (F3-I2, CI pega) · case 3 → `status: soon` (some o link 404; Next case vira "Back to all work").
**Em aberto:** F3-I1 "checked with comprehension tests" nos metadados depende da Nicole confirmar · F3-I4 nome some no mobile do case · F3-I5 cv.pdf · F3-I6 resultado em 3 campos · token requests do A3/A4 para A2 · bug do minificador CSS com `animation-timeline` (ver A4.md, não "limpar").

**Decisões Jeff 04/12:** barra de progresso fica visível com reduced motion (DECISOES §19). F4 em espera; estrutura do case 1 pode mudar com o material da Nicole (DECISOES §20).

## Polish (04/12/2026) — sem depender da Nicole

| Entrega | Dono | Status |
|---|---|---|
| Tokens oficiais (espaço, paddings, motion, sublinhado, fallbacks de fonte p/ CLS) | A2 | Pronto (DESIGN §2.1/§2.3, `fallbacks.css`) |
| Literais → tokens, nome no case mobile, alvos ≥ 24px, OG `og/default.png`, sem auto-link no /cv/ | A3 | Pronto |
| QA completo (axe, contraste, teclado, 3 engines, 8 larguras, reduced motion, sem JS, links, Lighthouse) | A8 | 0 crítico · 4 importante (corrigidos pelo O) · 11 menor |

Decisões: DECISOES §21 (conteúdo manda nos cases), §22 (nome no cabeçalho do case no mobile). Bricolage fallback `size-adjust` 110% (O, recomendação do A3).
**Formato do material da Nicole:** .docx (ou Google Doc baixado como .docx) + pasta `imagens/` com originais `fig-NN`, fora do repo (`Nicole Karolyne/material/case-1/`).
