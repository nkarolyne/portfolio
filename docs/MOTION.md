# MOTION.md — spec de movimento (v2)

> **TL;DR:** uma regra manda em tudo: **o HTML servido já é o estado final.** Cada animação parte de um estado inicial e chega nele, e só roda dentro de `@media (prefers-reduced-motion: no-preference)` (e de `@supports` quando o recurso de CSS é novo). Por isso, com reduced motion ou sem JS, a página aparece pronta, sem nada escondido. CSS faz quase tudo: reveal do hero, subida das seções (`view()`), varredura do `WorkRow`, zoom, View Transition e barra de progresso. JS só no Rewrite, nas abas, no menu, no tema e no contador do carrossel (~2 kB gzip estimado, orçamento total < 40 kB). Tempos e distâncias vêm de `src/styles/tokens.css` (`--dur-*`, `--rise`, `--stagger`, `--zoom-hover`, `--arrow-shift`, `--ease-out`). Dono da implementação: A4. Quem confere: A8.

Fontes: `docs/design/HANDOFF.md` (Movimento), notas m1–m6 em `docs/design/canvas/canvas.json`, PLAN §4 e §4.5. Valores no canvas ganham do PLAN.

## 1. Tabela de animações

| # | Animação | Gatilho | Duração · easing | Estado final com `prefers-reduced-motion: reduce` | Sem JS |
|---|---|---|---|---|---|
| 1 | **Reveal do hero** (Hero B, o final): o H1 sobe de dentro de uma máscara | Carregamento da página | `300ms` `--ease-out` no H1 inteiro (no Hero B as linhas quebram sozinhas, sem `<br>`). Linha a linha, com `--stagger` 80ms (nota m1/m2), só se o A4 fizer sem quebrar o leitor de tela e com ≤ 1 kB de JS; aí termina em ≤ 380ms com 2–3 linhas | H1 parado, todas as linhas visíveis | Funciona (CSS puro) |
| 2 | **Grifo do hero se desenha** da esquerda para a direita, depois do texto | Fim do texto (atraso 300ms; 380ms se linha a linha) | `200ms` `--ease-out`. **Total do hero: ≤ 580ms (< 600ms)** | Grifo já desenhado | Funciona (CSS) |
| 3 | **Seções sobem 16px + fade** | Entrar na viewport (`animation-timeline: view()`) | Faixa de rolagem, não tempo: `animation-range: entry 0% entry 160px`. `translate: 0 var(--rise)` + `opacity 0` → `none` | Nada se move; conteúdo visível | Funciona (CSS). Sem suporte a `view()`: estático e visível (`@supports`) |
| 4 | **Gallery: 3 telas sobem em sequência** | Igual à 3 | Mesma subida; a figura *n* começa `(n−1) × 40px` mais tarde na faixa de rolagem (equivale aos 80ms da nota m5) | Estático | Funciona |
| 5 | **Insight: frase entra** | Igual à 3 | Subida única da frase. Linha a linha (nota m5) só se o A4 fizer sem quebrar o leitor de tela e com ≤ 1 kB de JS; senão fica a subida única | Estático | Subida única (CSS) |
| 6 | **Varredura bordô do `WorkRow`** | `:hover` (só em `@media (hover: hover)`) e `:focus-visible` | Fundo `::before` `scaleX(0→1)`, origem à esquerda, `--dur-hover` 240ms `--ease-out`. Cores do texto trocam nos mesmos 240ms. Seta `→` anda `--arrow-shift` 8px | Fundo bordô e cores trocam na hora, sem varredura; seta parada | Funciona (CSS) |
| 7 | **Zoom da imagem do case** (`CaseThumb` dentro do `WorkRow`) | Junto com a 6 | `scale(1)→scale(var(--zoom-hover))` = 1.03, `--dur-zoom` 400ms, dentro da moldura (`overflow: clip`) | Sem zoom | Funciona |
| 8 | **View Transition home → case** | Navegar de um `WorkRow` para o case (e voltar) | `@view-transition { navigation: auto }`. Só o título tem `view-transition-name: case-<slug>` (o H3 da linha e o H1 do case). O resto faz o cross-fade padrão da raiz. Grupo e raiz: 300ms `--ease-out` (proposta A2) | Troca instantânea: a regra `@view-transition` fica só dentro de `no-preference` | Funciona (é CSS). Navegador sem suporte: navegação normal, **sem fallback em JS** |
| 9 | **Rewrite** (assinatura): risca o "antes" e digita o "depois" | 50% do bloco visível (IntersectionObserver), **1 vez** por bloco; o observer se desliga depois | Risco: linha de 1px da esquerda para a direita, `--dur-strike` 300ms. Depois, digitação: `--dur-type-char` 40ms por caractere, teto `--dur-type-max` 1,2s (por caractere = `min(40ms, 1200ms / nº de caracteres)`). Cartões lado a lado começam com 80ms de diferença | "Antes" já riscado, "depois" já grifado (é o HTML servido) | Estado final (HTML servido) |
| 10 | **Barra de progresso de leitura** (case), `aria-hidden="true"` | Rolagem da página | `animation-timeline: scroll(root block)`, `scaleX(0→1)`, origem à esquerda, `linear` | **Continua visível e acompanhando a rolagem**: ela só reflete a rolagem do próprio usuário. Diverge do PLAN §4 ("tudo desliga"): pendente com o Jeff (DESIGN §11.3); se ele preferir, esconder com reduced motion | Funciona (CSS). Sem suporte a `scroll()`: barra escondida (`@supports not`) |
| 11 | **Troca de tema** | Clique no ◐ | Cross-fade das cores em `--dur-theme` 200ms. Nada se move. Se houver `document.startViewTransition`, usar (cross-fade da raiz); se não, troca instantânea | Troca instantânea | Botão escondido (`hidden`) sem JS; site fica no tema claro |
| 12 | **Menu mobile abre/fecha** | Botão "Menu" / "Close", Esc | Fade de opacidade `--dur-menu` 200ms, sem deslizar | Abre e fecha na hora | Sem menu: os links aparecem em linha no cabeçalho (ver DESIGN.md §8.1) |
| 13 | **Abas** (DITA e Microcopy) | Clique ou ←/→ | Cross-fade do painel `--dur-fade` 150ms, sem deslizar | Troca instantânea | Todos os painéis empilhados, sem abas |
| 14 | **Carrossel** (microcopy no tablet/mobile, Gallery/Solution no mobile) | Rolagem nativa ou teclado | `scroll-snap-type: x mandatory`. `scroll-behavior: smooth` só em `no-preference`. **Sem autoplay** | Rolagem sem suavização | Rolagem nativa funciona; o contador "1 / 3" é trocado por texto fixo (ver DESIGN.md §6.12) |
| 15 | **Stats** | — | **Sem contador** (nota m6): números aparecem prontos | — | — |
| 16 | Hover de link e botão | `:hover`, `:focus-visible` | Cor/fundo em `--dur-fade` 150ms | Troca instantânea | CSS |

## 2. Como implementar (regras para o A4)

1. **Estado final no HTML.** Nada nasce com `opacity: 0` no CSS base. O estado inicial só existe dentro do `@keyframes` (`from`), aplicado com `animation-fill-mode: both` dentro de `@media (prefers-reduced-motion: no-preference)`.
2. **Hero:** o H1 (Hero B) fica numa máscara `overflow: clip` com `padding-block` suficiente para não cortar descendentes nem o grifo. Animar `translate`, não `opacity`: o H1 é o provável LCP, e o A8 confere LCP < 2,0s. Linha a linha é opcional (MOTION #1). O grifo do estado final é o do canvas (`text-decoration`, espessura e offset na tabela do DESIGN.md §3.2). Para "desenhar", o A4 pode trocar por um sublinhado em `background-image` com a mesma espessura e posição, ou, se não ficar idêntico, fazer fade de `text-decoration-color` em 200ms.
3. **Subida das seções:** aplicar ao conteúdo, não ao fundo das faixas full-bleed (fundo nunca se move; só o conteúdo de dentro). Não aplicar no hero (ele já tem o reveal) nem no cabeçalho.
4. **Rewrite e leitor de tela:** o texto completo fica sempre no DOM. Com JS e `no-preference`, o script duplica o "depois" em uma cópia `aria-hidden="true"` (os caracteres que aparecem) e põe o texto real em `.sr-only`. Ao terminar, volta ao HTML original. **Sem piscar:** o script só "arma" (volta ao estado inicial) blocos que estão **fora** da tela no carregamento; bloco já visível ao carregar (ex.: o cartão da 404) fica no estado final e não anima. Nunca resetar um bloco que a pessoa já está vendo. O risco usa `background-image: linear-gradient(currentColor, currentColor)` com `background-size` de 0% a 100% e 1px de altura no meio da linha; o `<s>` continua no HTML.
5. **View Transition:** nomes únicos por página (1 `WorkRow` por slug). O painel Next case **não** recebe nome (PLAN: só o título da linha vira o título). Se a morfose 30px → 88/120px ficar distorcida, o A4 pode aplicar fade dentro de `::view-transition-old/new(case-*)` e registra no handoff.
6. **Tema sem flash:** script inline e bloqueante no `<head>` (antes do CSS pintar), < 400 bytes: lê `localStorage.theme`; se não houver, usa `matchMedia('(prefers-color-scheme: dark)')`; põe `data-theme` no `<html>`. Detalhes no DESIGN.md §8.6.
7. **Suporte de navegador:** tudo é melhoria progressiva. Não amarrar a versões de navegador; o A4 e o A8 conferem nos navegadores de teste.

## 3. Orçamento de JS (< 40 kB gzip, PLAN §4)

| Script | O que faz | Estimativa (gzip) |
|---|---|---|
| `theme-init` (inline no `<head>`) | Aplica o tema antes de pintar | ~0,3 kB |
| `theme-toggle` | Troca e grava o tema, atualiza `aria-label` | ~0,4 kB |
| `mobile-menu` | `dialog.showModal()`, `aria-expanded`, foco de volta | ~0,4 kB |
| `tabs` | Padrão ARIA de abas, ←/→, Home/End | ~0,6 kB |
| `carousel-counter` | Atualiza "1 / 3" | ~0,3 kB |
| `rewrite` | Observer + risco + digitação | ~0,8 kB |
| **Total** | | **~3 kB** |

Sem biblioteca de animação. Nenhum framework de UI (PLAN §8).
