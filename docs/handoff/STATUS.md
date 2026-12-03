# STATUS — Portfólio Nicole (v2)

> **TL;DR (03/12/2026):** F0 técnica pronta: repo `nkarolyne/portfolio` com Pages + CI, staging no ar **com noindex** (https://nkarolyne.github.io/portfolio/). **Gate F0 não passou:** faltam itens da seção 11 (material da Nicole). **Export do canvas em `docs/design/`** (03/12, versão `1796326769-b1ba`) + `DECISOES.md` + `src/styles/tokens.css`: pré-requisito da F2 cumprido. Falta escolher Hero A/B.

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
