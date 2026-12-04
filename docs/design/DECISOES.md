# DECISOES — design

> **TL;DR:** direção aprovada 03/12/2026 (canvas `1796326769-b1ba`). **Hero B escolhido.** Case mostra CV + contato. Sem página /about/ (só seção na home). Barra de progresso escura = #E29AA8. `DitaSample` só se o case 3 for DITA. A2 adicionou tokens (só adições) e 2 divergências de contraste (D1, D2): canvas precisa de ajuste.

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
- **Hero B (03/12/2026, Jeff, após crítica A9):** "I write the words that make complex products feel simple." (`HeroB.dc.html`). Hero A ("Clarity is a design decision.") descartado: o H1 do B diz o que ela faz e cabe com subtítulo e botões em 1366×768.

## Decisões pós-crítica A9 (03/12/2026, Jeff)
14. **C4:** página de case mostra CV + Email no cabeçalho (sempre visíveis, PLAN §1) e fileira de contato no painel Next case. Diverge do canvas: ajustar o canvas.
15. Barra de progresso no tema escuro = #E29AA8 (bordô sobre preto dava 1,61:1).
16. **Sem página /about/:** About fica só como seção da home. Nav "About" → `#about` da home. Página CV segue a proposta do A2 (DESIGN §8.5).
17. **C2:** CI checa marcadores `[TODO…]`, `[PLACEHOLDER]`, `[00]` no `dist`: avisa no staging, falha com `PUBLIC_INDEXABLE=true`.
18. **C1:** canvas manda só em layout e valores visuais; todo texto do site vem de `docs/CONTENT.md`.
19. **Barra de progresso com reduced motion:** continua visível e acompanhando a rolagem (Jeff, 04/12). Fecha DESIGN §11.3.
20. **Cases 2 e 3 e estrutura do case 1 em espera:** nada de F4 até a Nicole trazer o conteúdo. Ordem e seções do case 1 podem mudar para caber o material dela (Jeff, 04/12).
21. **Conteúdo manda nos cases:** a Nicole escreve o case num doc próprio (.docx + pasta de imagens originais, fora do repo). O site se adapta ao texto dela: repetir seções, mudar ordem, criar variações de bloco (A2, registradas aqui). Roteiro do CONTENT §6 é só ponto de partida. Edição de texto só leve e com OK dela (Jeff, 04/12).
22. **Nome no cabeçalho do case no mobile:** aparece (com reticências se não couber), para o nome da Nicole estar em toda tela (A9 F3-I4). Substitui o "sem nome no mobile" do canvas `CaseMobile` (04/12).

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

## Correções da crítica (A9) — A2, 03/12/2026
- **C1 · Texto:** o canvas é a fonte da verdade só de layout e valores visuais. Todo texto do site vem de `docs/CONTENT.md`. Texto do canvas é placeholder (parte sem fonte) e nunca é copiado para o build. Regra no topo do `docs/DESIGN.md`.
- **C3 · Selo "Self-initiated project":** controlado por `selfInitiated: true` no frontmatter. Aparece no `WorkRow` (dentro do nome acessível do link), no `CaseHero` (kicker + `Tag` acima da ficha), no `NextCase` (dentro do link) e na meta description/OG. Spec em `docs/DESIGN.md` §6.19.
- C4 (CV/contato no case) aguarda decisão do Jeff; não mexido.

## Polish — valores que mudam em relação ao canvas (A2, 04/12/2026)
Só adições em `src/styles/tokens.css`; nada aprovado mudou. Diferenças visuais pequenas, todas por consolidar valores soltos num token:
| # | Canvas | Vale | Motivo |
|---|---|---|---|
| P1 | `HeroB`: H1 88px com line-height .96 | `--lh-88` (.98) | `HANDOFF.md`, `StyleBoard` e o token aprovado dizem .98; evita token de uso único (≈ 2px por linha) |
| P2 | Hero tablet padding-top 88 (DESIGN §4.4); A3 tinha usado 80 | 88 (`--space-hero-top-tablet`) | O código estava 8px abaixo do canvas |
| P3 | Contato mobile 64px com .95; Insight tablet/mobile 1.06; About 1.25; WorkRow h3 ≥ 1024 1.1 | `--lh-tight` .9; `--lh-insight` 1.04; `--lh-lead` 1.3; `--lh-snug` 1.15 | Snap ao token mais próximo (≤ .05) |
| P4 | Valores de 6, 10, 14, 36px e borda de 1,5px em Microcopy/Timeline/HowIWork | 8, 12, 16, 40px e 2px | Escala `--space-*`; lista em `DESIGN.md` §2.3 |
