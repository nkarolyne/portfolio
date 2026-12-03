# CRITIQUE.md — A9, gate F1 (03/12/2026)

> **TL;DR**
> - **Contagem:** 4 CRÍTICO · 15 IMPORTANTE · 12 MENOR.
> - **CRÍTICO (bloqueiam a F1):**
>   - C1: o canvas manda no texto e tem fatos sem fonte.
>   - C2: a trava do build não pega `[PLACEHOLDER]`, `[TODO]` nem `[00]`.
>   - C3: o selo "Self-initiated project" só existe na linha da home.
>   - C4: a página de case não tem CV nem contato, contra o PLAN §1.
> - **Hero: escolher B** ("I write the words that make complex products feel simple."):
>   - O H1 diz o que ela faz. No A, quem faz isso é só o kicker de 14px cinza.
>   - Num notebook de 1366×768, o B cabe com subtítulo e botões. No A, eles caem abaixo da dobra.
>   - O B não tem o risco do A de "design decision." estourar a largura em 1280px.
> - **Teste dos 30s:** passa com o Hero B e as correções I1 e I2. Com o Hero A, passa só se o recrutador ler o kicker.
> - **Case 1:** dá para escanear em 60s. Ainda não há garantia de leitura em 4–5 min: falta orçamento de palavras (I12) e a seção Impact sem número quebra a regra de nunca ter 2 Prose seguidos (I11).

Escopo: PLAN §1/3/4/4.5/5/6/7/12, CONTENT, DESIGN, MOTION, HANDOFF, DECISOES, tokens.css, canvas Main/HeroB/Mobile/CasePage/CasePage2. Não li os handoffs A1 e A2.

---

## 1. Teste dos 30s do recrutador (home)

| Pergunta | Hero A | Hero B |
|---|---|---|
| Quem é | Só o nome no cabeçalho ("Nicole Karolyne", 19px), sem o sobrenome | Igual |
| O que faz | Só no kicker mono 14 em cinza e no subtítulo. O H1 é um manifesto | O próprio H1 diz, e o kicker e o subtítulo confirmam |
| Onde está o trabalho | Botão "See work ↓". A lista fica abaixo da dobra | Igual |
| Como falar com ela | Botões Email, LinkedIn e CV no hero, e o painel no fim | Igual |
| Dobra em 1366×768 (área visível de ~650px) | O H1 termina em ~566px. Subtítulo, prova e botões ficam entre ~650 e 740px, **fora da dobra** | O H1 tem 2 linhas de 88px e termina em ~400px. Subtítulo, prova e botões ficam **visíveis** |
| Dobra em 390×700 | H1 de 64px em 3–4 linhas, mais o kicker em 2 linhas. Os botões caem abaixo da dobra | H1 de 44px em ~4 linhas (~176px), uns 70px a menos que o A |
| Risco de estouro | "design decision." a 168px no container de 1120px (tela de 1280). O próprio DESIGN §4.1 admite o risco | Nenhum |

**Recomendação: Hero B.**
- Para SAP/enterprise, "complex products" é a palavra que o recrutador procura.
- O B passa no teste sem depender do texto menor da tela.
- O ganho do A é ser memorável. Isso não paga a perda de clareza num site cuja tese é justamente "clareza".
- Contra o B: "write the words" vende menos o trabalho de sistema (vocabulário, governança). O kicker e o subtítulo já cobrem isso.
- Não misturar as duas versões. A frase do A pode ir para a OG image da About, se quiserem guardar a ideia.

---

## 2. CRÍTICO

**C1 · O canvas pode levar texto sem fonte para o site.** `DESIGN.md` TL;DR e §1 · `HANDOFF.md` ("O canvas é a fonte da verdade")
- O `DESIGN.md` nunca cita o `CONTENT.md`, e o A3 (Sonnet) vai seguir o canvas.
- O canvas tem afirmações sem marcador:
  - "I lead content design at Lojas Renner, after years writing for banking chatbots"
  - "tested with real customers before rollout"
  - "published as docs-as-code"
  - TOOLS "Jira · Markdown · WalkMe"
  - "BA Letters–English"
- **Correção:** acrescentar 1 linha no TL;DR do DESIGN e no HANDOFF: "Canvas manda no layout. Todo texto vem do `CONTENT.md` / `i18n/en.json`. Nenhuma string do canvas é copiada, nem como valor provisório."

**C2 · A trava do build só pega `TODO-NICOLE`.** `PLAN.md` §9 regra 4 · `CONTENT.md` TL;DR
- `[PLACEHOLDER]`, `[TODO]` e `[00]` passam pelo build.
- Junto passam a citação inventada de participante, os "4 names for one action", os leads do case Renner e as strings PT das decisões. São fatos inventados sobre um empregador real, sob sigilo.
- **Correção:** o CI falha se a página publicada tiver `/\[(TODO|PLACEHOLDER|00)/`. Registrar no PLAN §9.4 e no TL;DR do CONTENT.

**C3 · O selo "Self-initiated project" some fora da home.** `DESIGN.md` §6.6, §6.15, §7 CaseHero · `CONTENT.md` §5
- Quem chega direto ao case 2 ou 3 pelo Google ou pelo LinkedIn não vê o selo: ele não está no CaseHero, no NextCase, na meta description nem na OG image.
- No `WorkRow`, o selo fica fora do nome acessível: `aria-labelledby` aponta só o título, e `aria-describedby` só o resumo e o resultado.
- Isso fere o PLAN §6: "Nunca apresentar estudo como trabalho real".
- **Correção:**
  - Kicker do CaseHero: `CASE 03 · SELF-INITIATED PROJECT`.
  - MetaBar: `CONTEXT: Course project`.
  - Pôr o id do `Tag` no `aria-describedby` da linha.
  - Na meta description dos cases de estudo, começar com "Self-initiated case study:".

**C4 · A página de case não tem CV nem contato.** `DESIGN.md` §6.2, §6.14, §11.2 vs `PLAN.md` §1 (decisão fechada) e §7 meta 3
- O recrutador que vem do LinkedIn e lê o case 1 até o fim só encontra o Next case.
- O `CaseHeader` não é sticky e só tem "← Work".
- **Correção, sem quebrar a regra de 2 full-bleed bordô:**
  - No `CaseHeader`, à direita, pôr `CV` (link para `/cv/`) e `Email`, em mono 14, antes do nome.
  - Dentro do próprio painel Next case, acrescentar uma fileira de rodapé (e-mail · LinkedIn ↗ · CV), igual à do `ContactPanel`, com fio `--color-rule-on-accent`.
  - O ◐ pode continuar fora.

---

## 3. IMPORTANTE

**I1 · O cargo, o dado mais útil para o recrutador, é o texto menos visível.** `DESIGN.md` §6.5
- O kicker está em mono 14 `--color-text-muted`.
- **Correção:** kicker em `--color-text`, com o mesmo tamanho.

**I2 · "Senior" diverge do LinkedIn ("Content Designer") e do CV ("Pleno").** `CONTENT.md` §8.2 · `PLAN.md` §12
- O PLAN sustenta o cargo, mas a definição de pronto exige a mesma headline nos três lugares, e não há tarefa para isso.
- **Correção:** acrescentar ao P0 da CONTENT §9: a Nicole atualiza a headline do LinkedIn e o CV EN para "Senior Content Designer & UX Writer" antes da F6.

**I3 · A linha de prova infla o Santander.** `CONTENT.md` §1 · `DESIGN.md` §6.5
- "Lojas Renner · Santander · PUCRS · English C1" mistura empregador, cliente, escola e idioma, sem rótulos.
- "Santander" foram 5 meses de roteiros telefônicos na SX Negócios, e o recrutador lê como empregador.
- **Correção:** `Lojas Renner · Grupo Santander (SX Negócios) · UX postgrad, PUCRS · English C1`. Outra opção: tirar o Santander da prova e deixá-lo só na About.

**I4 · "technical documentation" no subtítulo se apoia só num projeto de curso.** `CONTENT.md` §1 · `PLAN.md` §3
- **Correção:** manter só se o case 3 for publicado com o selo. Se não for, trocar por "and in-app help content".

**I5 · O case 2 afirma o que nenhuma fonte sustenta.** `CONTENT.md` §2.2, §5, §6.2
- Não há material do chatbot, mas a linha diz "Chatbot flows that turn dead ends into next steps", e a meta diz "chatbot error messages and fallback flows".
- **Correção:**
  - Marcar resumo e meta inteiros como `[TODO-NICOLE]`.
  - Até a Nicole confirmar que o projeto existe, a linha fica "Coming soon", sem resumo.

**I6 · A autoria do case 3 é incerta e o texto não está marcado.** `CONTENT.md` §2.2, §5, §6.3
- Os commits estão no nome do Jeff, mas "structured in DITA XML and reviewed in Git" aparece sem `[TODO-NICOLE]`.
- **Correção:** marcar até a P2-21 ter resposta. "Reviewed in Git" só entra se quem revisou foi ela ou alguém nomeado.

**I7 · O estado "resultado em texto" do `WorkRow` não foi desenhado.** `CONTENT.md` §2.2 pede · `DESIGN.md` §6.6 não define
- Sem número autorizado, que é o caso provável na Renner, o A3 vai adivinhar.
- **Correção:**
  - Variante `result.kind = "text"`: frase de até 40 caracteres em Bricolage 600 30 / 1.15 (22 no mobile), com legenda igual.
  - Nunca deixar a área do número vazia.

**I8 · Strings "do A1" que não existem no CONTENT.** `DESIGN.md` §6.12, §6.15, §8.1, §8.5
- Estão no DESIGN, mas não no CONTENT:
  - os contadores "1 / 3 · swipe →" e "1–2 / 3 · swipe for more →";
  - o texto sem JS "3 examples · scroll →";
  - o texto do Next case quando só há 1 case;
  - "◐ Dark theme";
  - os aria-labels do carrossel e dos mocks.
- "Download PDF ↓" (DESIGN §8.5) ≠ "Download CV (PDF) ↓" (CONTENT §4).
- **Correção:**
  - O A1 acrescenta tudo isso ao `CONTENT.md` §2.0.
  - Trocar "swipe" por "1 / 3", sem verbo: teclado e mouse não fazem swipe, e o PLAN §4.5 diz que nada depende de gesto.

**I9 · Há duas 404.** `CONTENT.md` §2.8 vs `DESIGN.md` §8.4
- Diferem em tudo: kicker ("ERROR 404" × "404 — PAGE NOT FOUND"), H1 ("doesn't exist." × "isn't here."), estrutura (grifo no H1 × cartão Rewrite) e botões.
- O DESIGN diz que a animação "roda 1 vez", mas a MOTION §2.4 diz que um bloco visível no carregamento não anima.
- **Correção:** o texto segue o CONTENT (C1) e o DESIGN §8.4 fica só com o layout. Vale a MOTION: a 404 não anima.

**I10 · "CV" leva a dois destinos.** `CONTENT.md` §2.1, §2.6 · `DESIGN.md` §6.1
- Hero e contato: "CV ↓" = PDF, que ainda não existe. Nav: "CV" = `/cv/`.
- **Correção:** "CV" sempre leva a `/cv/` (seta →). O PDF fica só no botão da página `/cv/`.

**I11 · O case 1 quebra "nunca 2 Prose" no caminho provável.** `CONTENT.md` §6.1, linhas 7–8 · `DESIGN.md` §7
- Sem número, o Impact vira Prose e vem seguido do Learnings em Prose. Usar Marginalia não resolve, porque ela conta como Prose.
- **Correção:**
  - Impact sem número usa Quote (feedback escrito de um squad).
  - Se não houver feedback, usar Process com 3 itens "What I'd measure".
  - Outra saída: fundir Impact e Learnings numa seção só.

**I12 · Falta orçamento de palavras para os 4–5 min.** `CONTENT.md` §6 · `PLAN.md` §6
- A 230 palavras/min, 4–5 min dão ~900–1.150 palavras. O Decisions dobra, porque cada string vai em PT e EN.
- **Correção, tetos por seção (~750 palavras + legendas ≈ 4 min):**
  - resumo 40
  - Context 80
  - Problem 100
  - Role 60 + 3 passos de 15
  - Research 120
  - Decisions: 3 × (Why 20 + Rejected 15)
  - Solution 50
  - Impact 60
  - Learnings 60
- **Teste de 60s:** o resumo do CaseHero leva o resultado em `<b>`, e cada lead tem até 12 palavras (já é regra).

**I13 · O cabeçalho sticky cobre âncora e foco.** `DESIGN.md` §6.1
- "See work ↓" (#work), o skip link (#main) e o foco por Tab ficam sob os 72px do cabeçalho. Isso fere o WCAG 2.2, critério 2.4.11.
- **Correção:** `html { scroll-padding-top: calc(var(--header-h) + 16px); }`.

**I14 · O layout quebra em 320px (WCAG 1.4.10).** `DESIGN.md` §6.12, §3.2
- Cartões de 330/340px no carrossel.
- "Clarity is a" a 64px fica perto de 350px.
- **Correção:**
  - Cartões com `width: min(330px, 85vw)`.
  - H1 do mobile com `clamp()` e piso de 44.

**I15 · O Rewrite está em excesso.** `MOTION.md` #9 · `DESIGN.md` §6.8
- Ele roda em 3–5 BeforeAfter por case e em 4–6 cartões. Cada um leva até 1,5s, o que atrasa o scan de 60s e gasta o efeito de "única assinatura" (PLAN §4).
- **Correção:** no case, só o DECISION 01 anima. Na Microcopy, só o 1º cartão. O resto já aparece no estado final.

---

## 4. MENOR

- **M1 · Tiques de IA nos leads provisórios.** `CONTENT.md` §6.1, §3
  - Antíteses: "The problem wasn't the words. It was…", "a test, not a taste".
  - Tríade: "One checkout, one vocabulary, one voice."
  - "clear and human".
  - **Correção:** proibir "não X, mas Y" e tríades nos leads finais, e passar o slop-stopper antes da F3.
- **M2 · "Licentiate in Letters" não soa natural em inglês.** `CONTENT.md` §2.5, §3
  - **Correção:** "Teaching degree in English and Literature (Licenciatura), ULBRA".
- **M3 · "tribes" é jargão.** `CONTENT.md` §3
  - **Correção:** "across product teams".
- **M4 · "a glossary" × "glossaries".** `CONTENT.md` §3 vs §2.4
  - **Correção:** unificar.
- **M5 · O lead da About repete o Hero B quase igual.** `CONTENT.md` §3
  - **Correção:** se o B for escolhido, trocar o lead da About.
- **M6 · O nome completo não aparece na 1ª dobra, e os titles dos cases usam "Nicole K. Gomes".** `CONTENT.md` §5 · PLAN §7, meta 1
  - **Correção:**
    - Wordmark "Nicole Karolyne Gomes".
    - Nos titles, encurtar o nome do case, não o dela. Ex.: `Renner voice & tone — Nicole Karolyne Gomes` (43 caracteres).
- **M7 · O contador "03 CASES" conta linhas Coming soon.** `CONTENT.md` §2.2
  - **Correção:** contar só os cases publicados.
- **M8 · São 5 abas para 4–6 cartões.** `DESIGN.md` §6.12, §11.3
  - **Correção:** grade sem abas. Isso tira JS e o risco de ARIA.
- **M9 · São 6–7 arquivos de fonte.** `DESIGN.md` §3.1
  - **Correção:** Manrope variável e JetBrains Mono só em 400, pela Lighthouse ≥ 95 e LCP < 2s.
- **M10 · As seções sobem com `opacity: 0`.** `MOTION.md` #3
  - O conteúdo na borda da dobra fica semitransparente parado.
  - **Correção:** animar só o `translate` de 16px, sem fade. O PLAN §4.5 também não pede fade.
- **M11 · Sobras nos arquivos.** `DECISOES.md` · `tokens.css` · `MOTION.md` #8
  - O `DECISOES.md` ainda tem a seção "Divergências do canvas: Nenhuma ainda", acima da tabela D1/D2. **Correção:** apagar.
  - O `--dur-reveal: 600ms` do `tokens.css` não é usado pela MOTION. **Correção:** anotar que é teto, ou remover.
  - O MOTION #8 não diz o que evitar. **Correção:** 1 linha: "não usar `<ClientRouter />` do Astro, só CSS `@view-transition`", para proteger o orçamento de JS.
- **M12 · Tamanhos em px.** `tokens.css`
  - Com px, o texto não acompanha o tamanho de fonte escolhido no navegador.
  - **Correção:** mesmos valores em rem (ex.: 19px → 1.1875rem). Nenhum valor visual muda.

---

## 5. Sem achado

- Orçamento de JS (~3 kB contra 40 kB): realista.
- Nada de scroll sequestrado, parallax ou autoplay. O estado final já vem no HTML.
- Reduced motion bem resolvido. A barra de progresso que continua com reduced motion é aceitável: ela só reflete a rolagem da própria pessoa.
- Contraste: as correções D1 e D2 estão certas.
- Metas: title e description dentro dos limites. O title da home tem 59 caracteres.
- Regras de sigilo do Renner, o plano B sem imagens e o `lang="pt-BR"` estão bem especificados.
