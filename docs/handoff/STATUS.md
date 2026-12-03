# STATUS — Portfólio Nicole (v2)

> **TL;DR (03/12/2026):** F0 técnica pronta (staging com noindex: https://nkarolyne.github.io/portfolio/). **F1 entregue:** `CONTENT.md` (A1), `DESIGN.md` v2 + `MOTION.md` (A2), crítica A9 com 4 críticos **todos resolvidos**. Hero B escolhido. **Aguardando gate F1: OK Jeff + Nicole.** Gate F0 ainda pendente: material da Nicole (§11).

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
