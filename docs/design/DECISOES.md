# DECISOES — design

> **TL;DR:** direção aprovada em 03/12/2026 (canvas `1796326769-b1ba`). Hero A/B pendente. `DitaSample` só se o case 3 for DITA. F1: A2 adicionou 56 tokens (só adições) e 2 divergências de contraste (D1 painéis do `CaseDark` voltam a #6B0F24; D2 foco em faixa preta = #E29AA8): canvas precisa de ajuste.

## Decisões (03/12/2026)
1. Grifo bordô no hero, sem itálico.
2. Título do case 120px; 88px quando passa de 2 linhas.
3. `Showcase` sem limite; a abertura do hero não conta como Showcase.
4. Site em inglês; telas em PT com legenda de tradução EN.
5. Sem seletor EN/PT até a versão PT existir (F5).
6. Home tablet e case no tema escuro fazem parte do escopo.
7. Lead de 22px no mobile.
8. Ficha do case em 5 colunas (exceção aceita do grid).
9. Blocos 13–17 (Process, Timeline, Callouts, Split, Marginalia) entram na biblioteca.
10. Navegação do case: só barra de progresso + Next case (sem índice).
11. Construir tudo primeiro; conteúdo real depois (`[TODO-NICOLE]`, `[PLACEHOLDER]`).
12. `DitaSample` condicional: só existe se o case 3 for o projeto DITA.
13. Microcopy in context ≠ cases: trabalhos avulsos que não aparecem em nenhum case.

## Hero
- **Pendente (Jeff + Nicole).** A: "Clarity is a design decision." (`Main.dc.html`) · B: "I write the words that make complex products feel simple." (`HeroB.dc.html`). Até a escolha, a F2 constrói os dois atrás de uma prop.

## Em aberto
- Cases 2 e 3: projetos pessoais ou não.
- Case 3 = projeto DITA? (define `DitaSample`)

## Divergências do canvas
_Nenhuma ainda. A2 registra aqui (motivo + pedido de ajuste no canvas)._

## Histórico de export
| Data | Versão do canvas | Observação |
|---|---|---|
| 03/12/2026 | `1796326769-b1ba` | Primeiro export: `design-export-2026-12-03.zip`, conferido arquivo a arquivo contra o canvas (idêntico) |

## Divergências do canvas — registradas pelo A2 (03/12/2026)
| # | Canvas | O que vale | Motivo | Pedido no canvas |
|---|---|---|---|---|
| D1 | `CaseDark.dc.html` e `CaseDark2.dc.html`: Insight e Next case com fundo #E29AA8 e texto #FAFAF7 | Fundo `--color-accent` (#6B0F24) nos dois temas | Contraste 2,13:1 (reprova AA). Contradiz a nota m2, o `Dark.dc.html` (hover #6B0F24) e o `tokens.css` | Trocar o fundo dos 2 painéis para #6B0F24 |
| D2 | Foco bordô dentro de faixa preta (tema claro), não desenhado mas herdado | Foco #E29AA8 dentro de faixas (`--color-accent-on-band`) | Contraste 1,61:1 (foco precisa de 3:1) | Nenhum (regra nova) |
| N | Normalizações pequenas (© .8 → .85, bordas de etiqueta, retrato #E6E4DF, fundo do thumb escuro, H2 sem line-height, rótulo 13 → 14px) | Token mais próximo | Evitar tokens de uso único; nenhuma muda o visual de forma perceptível | Nenhum. Lista em `docs/DESIGN.md` §2.2 |

## Tokens adicionados (A2, 03/12/2026)
Só adições em `src/styles/tokens.css` (bloco "A2 · tokens adicionados"); nenhum valor aprovado mudou e `docs/design/tokens.css` não foi tocado. 56 tokens, todos tirados das telas ou das notas m1–m6:
- **Cor:** `--color-on-accent-muted`, `--color-rule-on-accent`, `--color-on-band`, `--color-on-band-muted`, `--color-accent-on-band`, `--color-mark-on-band`, `--color-rule-on-band`, `--color-rule-strong` (claro e escuro), `--grain`, `--grain-size`, `--opacity-soon`, `--opacity-next-num`.
- **Tipo:** `--lh-168/120/88/64/44/22`, `--ls-168/120/88/64/44/30`, `--lh-secondary`, `--lh-caption`, `--ls-label`, `--ls-micro`, `--fw-regular/medium/semibold/bold`.
- **Espaço:** `--space-after-rule`, `--space-after-rule-sm`, `--space-home-section(-tablet/-mobile)`, `--space-band(-tablet/-mobile)`, `--row-bleed`, `--header-h`, `--header-h-sm`, `--header-h-case-sm`, `--progress-h`, `--focus-offset-inset`.
- **Motion:** `--rise`, `--stagger`, `--arrow-shift`, `--dur-zoom`, `--dur-theme`, `--dur-menu`, `--dur-strike`, `--dur-type-char`, `--dur-type-max`, `--ease-out` (este último é proposta: o canvas não define easing).

## Visual definido pelo A2 (o canvas não desenhou; PLAN §4.5)
Detalhes em `docs/DESIGN.md` §8. Textos são do A1 (`[PLACEHOLDER]`).
- Menu mobile aberto: `<dialog>` em tela cheia, fundo `--color-bg`, "Close" em texto no lugar do "Menu", links Work · About · CV em Bricolage 600 64px com fio entre eles, ◐ com rótulo, e-mail e LinkedIn no pé.
- 1024–1279: margem 40, 12 colunas, display 1 passo abaixo (hero 120, título do case 88), texto do case até a col. 10.
- 404: ritmo do hero da Home, H1 120, cartão Rewrite (404 Not Found riscado → frase nova), 2 botões, painel de contato.
- About e CV: propostas montadas com peças existentes (aguardam OK do Jeff).
- Showcase B no tablet/mobile, DitaSample no tablet/mobile, estados de hover de botão e Next case, pontos/fios bordô no escuro em #E29AA8, `SkipLink`, imagem OG.
- Hero B no tablet (64px) e no mobile (44px), com grifo 5/9 e 4/7: só o desktop foi desenhado.
- Barra de progresso mantida com reduced motion (diverge do PLAN §4; pendente com o Jeff).
