# CRITIQUE.md — A9

---

# F3 — case 1 (Renner) + revisão do site (04/12/2026)

> **TL;DR**
> - **Contagem:** 0 CRÍTICO · 6 IMPORTANTE · 9 MENOR.
> - **Gate F3: passa.** Nenhum fato inventado sem marcador no corpo do case, nenhuma página quebrada (fora o case 03, aceito até a F4), `noindex, nofollow` nas 4 páginas, 1 `h1` por página, foco visível em todas as faixas, estado final correto com JS (Rewrite volta ao HTML original) e sem JS / reduced motion (todo movimento está dentro de `prefers-reduced-motion: no-preference`).
> - **Corrigir antes de a Nicole preencher:** F3-I1 (meta/OG/JSON-LD afirmam "checked with comprehension tests" sem marcador; a trava do CI não pega), F3-I2 (os `alt` das imagens são instruções sem marcador; se alguém puser o `src` e esquecer o `alt`, "Nicole: tela 1…" vai para o ar), F3-I3 (o marcador da linha EN não diz que a string PT precisa de aspas; sem aspas o `lang="pt-BR"` some).
> - **Teste do recrutador (case):** passa em 60s depois de preenchido. Kicker, título, resumo com resultado em negrito, ficha de 5 colunas e 8 leads de 30px dão a leitura em diagonal. Risco: no mobile o nome da Nicole não aparece em lugar nenhum do case (F3-I4).
> - **Fidelidade:** grid (rótulo col. 1–3, tudo a partir de x=406 em 1440), ritmo (96 + fio + 56; 152 até faixa; faixas 120/140/160/120), H1 88px (a 120px o título iria para 3 linhas, então 88 está certo), 2 painéis bordô (Insight + Next case), #6B0F24 nos dois temas (D1), barra escura #E29AA8. Bate com DESIGN §4.2/4.3 e com o canvas.

Escopo: telas renderizadas em http://localhost:4399/portfolio/ (home, case 1, CV, 404), 1440 e 375, claro e escuro; HTML/CSS do `dist`; teclado real (Tab) no case; links internos com curl. Não li handoffs nem relatórios dos agentes.

## O que foi conferido e passou
- **noindex:** `<meta name="robots" content="noindex, nofollow">` em `/`, `/cv/`, `/work/renner-voice-system/` e `/404.html`. Sem canonical. OK com PLAN §4.5.
- **Cabeçalhos:** 1 `h1` por página. Case: h1 → h2 (rótulos `0N — NAME`) → h3 (ImageText, passos do Process). Landmarks: `header > nav[aria-label="Case study"]`, `main#main`, skip-link funciona.
- **Teclado (case, 1440, escuro):** Skip → ← Work → CV → Email → ◐ → Next case → e-mail → LinkedIn → CV. Foco #E29AA8 no cabeçalho escuro, #FAFAF7 no painel bordô; contorno visível. Carrossel do Gallery só fica focável quando rola (mobile), com foco #E29AA8 dentro da faixa.
- **PT:** `<s>` e `<mark>` do BeforeAfter com `lang="pt-BR"`. `TranslationCaption` põe `lang="pt-BR"` nos trechos entre aspas.
- **Barra de progresso:** `aria-hidden="true"`, #6B0F24 no claro, #E29AA8 no escuro, escondida sem `scroll()` (D15 ok).
- **Foco em faixa preta no tema claro (D2):** em 375, tema claro, Tab até o carrossel do Gallery dentro do Inverted: contorno `rgb(226,154,168)` visível (print conferido).
- **lang no CV e âncoras:** cursos em PT no `/cv/` com `lang="pt-BR"`; `#work` e `#about` existem na home. Cabeçalhos de home, CV e 404 em ordem (h1 → h2 → h3), 1 `h1` cada.
- **Motion (conferido lendo CSS/HTML do `dist`, não em runtime com reduced motion ou JS desligado):** reveal, subida das seções, View Transition, varredura e menu ficam todos dentro de `@media (prefers-reduced-motion: no-preference)`; nada nasce com `opacity:0` no CSS base. Rewrite: só arma blocos fora da tela, toca 1 vez, volta ao HTML original (conferido no DOM depois da animação).
- **Sem estouro horizontal** em 375 (scrollWidth = 375).
- **Ritmo:** nunca 2 full-bleed seguidos; contagem de blocos dentro dos limites (Insight 1, Inverted 1, BeforeAfter 3, Quote 1, Stats 0).
- **Copy sem marcador (no-ai-slop, detect):** travessão (—) nos rótulos `0N — NAME`, em `Fig. N —` e nos `<title>` não conta como tique de prosa: é separador de rótulo vindo do canvas e do CONTENT. Rótulos do case (`THE TURN`, `Why:`, `Rejected:`, `Next case →`, `GET IN TOUCH`), título e 404 sem padrões de IA. Achados pequenos em F3-M8.

---

## IMPORTANTE

### F3-I1 · Meta description, OG e JSON-LD afirmam um fato sem marcador
- **Onde:** `/work/renner-voice-system/` → `<meta name="description">`, `og:description`, JSON-LD `CreativeWork.description` (fonte: `metaDescription` em `src/content/work/renner-voice-system.mdx`).
- **O quê:** "…a shared voice, glossary and controlled vocabulary for Lojas Renner's digital products, **checked with comprehension tests**." No resumo visível o mesmo trecho vem seguido de `[TODO-NICOLE: confirmar que os testes foram deste projeto]`; nos metadados, não. O CV sustenta que ela conduz testes de compreensão na Renner, mas não que foram deste projeto.
- **Por que importa:** é exatamente o texto que o Google e o LinkedIn mostram. A trava do CI (`/\[(TODO|PLACEHOLDER|00)/`) não pega, porque o meta não tem marcador: se a Nicole disser "os testes foram de outro projeto", a página visível muda e o meta continua afirmando.
- **Por que não é CRÍTICO:** o fato não é inventado (o CV diz que ela conduz testes de compreensão na Renner) e o texto é o aprovado no CONTENT §5, que já avisa que depende de confirmação. Falta só o marcador. Se o orquestrador ler a regra (a) ao pé da letra (todo fato sem marcador = crítico), este item sobe para CRÍTICO; a correção é de 1 linha.
- **Correção:** ligar o meta à mesma confirmação. Ou incluir o marcador no `metaDescription` até a resposta (o CI segura a indexação), ou gerar o meta a partir de `summary.pre + bold` para que um único campo mude os dois.

### F3-I2 · `alt` das imagens é instrução para a Nicole, sem marcador
- **Onde:** `renner-voice-system.mdx` → `ImageText alt`, `ShowcaseA alt`, os 3 `screens[].alt` do Gallery ("Nicole: tela 1 do fluxo final, só tela pública. Sem tela? Mande a string principal em PT.").
- **O quê:** hoje o `Pic` sem `src` prefixa `[PLACEHOLDER]`, então o CI pega. Mas quando alguém puser o `src`, o `Pic` usa o `alt` cru, sem prefixo.
- **Por que importa:** basta esquecer de trocar o `alt` para o leitor de tela ler, em português, "Nicole: tela 1 do fluxo final…" num site em inglês, e a trava não avisa. Quebra PLAN §4.5 (alt descreve a tela e cita a string principal).
- **Correção:** escrever os `alt` como `[TODO-NICOLE: alt em EN — o que a tela mostra + a string principal entre aspas]`. Assim o marcador sobrevive à troca do `src` e o CI segura.

### F3-I3 · O marcador da linha EN não diz que a string PT precisa de aspas
- **Onde:** `opening.captionEn`, `ShowcaseA en`, `screens[].en`: `[TODO-NICOLE: string em PT = tradução EN]`. Renderizado em `.tc .en`.
- **O quê:** `TranslationCaption` só põe `lang="pt-BR"` em trechos entre aspas (`ptParts`). O marcador não pede aspas. Se a Nicole mandar `Finalizar compra = Complete purchase`, a string PT sai sem `lang`.
- **Por que importa:** PLAN §4.5 exige `lang="pt-BR"` em todo trecho PT; o leitor de tela lê "Finalizar compra" com pronúncia inglesa. Ninguém percebe olhando a tela.
- **Correção:** trocar o marcador por `[TODO-NICOLE: "string em PT" = English (com aspas)]`, como o padrão do CONTENT §6.1. Opcional: o build avisar quando a linha EN tiver `=` sem aspas.

### F3-I4 · No mobile, o case não mostra o nome da Nicole
- **Onde:** `/work/renner-voice-system/` em 375px → `.ch .name` tem `display:none`; a página de case não tem rodapé.
- **O quê:** para caber CV + Email (C4), o nome some do cabeçalho mobile. O canvas `CaseMobile` mostra "← Work · Nicole Karolyne". Sem rodapé, a única pista é o e-mail no painel Next case, no fim da página.
- **Por que importa:** o link do case é o que mais circula (LinkedIn, mensagem de recrutador) e boa parte abre no celular. O recrutador lê um case inteiro sem ver de quem é.
- **Correção:** manter o nome no mobile e encurtar o resto: "←" sozinho (com `aria-label="Back to work"`) ou mover o ◐ para dentro do Next case. Alternativa: kicker `CASE 01 · LOJAS RENNER · NICOLE KAROLYNE` só no mobile. Registrar em DECISOES como divergência do canvas.

### F3-I5 · "Download CV (PDF)" leva a 404
- **Onde:** `/cv/` → `a.btn-primary[href="/portfolio/cv.pdf"][download]`.
- **O quê:** `public/cv.pdf` não existe; o marcador ao lado explica, mas o botão continua ativo.
- **Por que importa:** link quebrado no staging, e é o botão principal da página que o recrutador mais procura. Não é o 404 aceito do case 03. A meta description do CV também promete "PDF download".
- **Correção:** só renderizar o botão quando o arquivo existir (checar no build) e, até lá, mostrar o marcador no lugar do botão. Ou o CI falhar se o `href` apontar para arquivo ausente.

### F3-I6 · Três campos para o mesmo resultado, com marcadores diferentes
- **Onde:** frontmatter do case 1: `result: '[TODO-NICOLE]'`, `resultCaption`, `heroResult`, mais o lead do `07 — IMPACT`. Na tela: ficha "RESULT [TODO-NICOLE]", resumo em negrito, WorkRow da home, lead do Impact.
- **O quê:** `result` é um marcador vazio (não diz o que mandar) e os outros 3 pedem "o resultado em 1 linha" com palavras diferentes.
- **Por que importa:** a Nicole vai responder uma vez; quem preencher tende a copiar em 2 lugares e esquecer 1, e o resultado (o que o recrutador lê primeiro) fica divergente entre home, ficha e Impact.
- **Correção:** marcador `result` explicar o formato ("número ou 2–3 palavras, ex. 4 → 1 termos"); `heroResult` e lead do Impact virem do mesmo campo, ou o marcador dizer "igual a `heroResult`".

---

## MENOR

### F3-M1 · Next case aponta para o case 03 e não segue a regra de "1 case publicado"
- **Onde:** `.nc a.lnk[href="/portfolio/work/dita-help-documentation/"]`.
- **O quê:** o 404 está aceito até a F4. Mas CONTENT §2.0 define `case.nextSingle` (`MORE WORK · Back to all work →`) para quando só há 1 case publicado, e §6.1 diz "case 02 ou o próximo publicado". Na home, o case 03 conta como publicado ("02 CASES", `Read case · [00] min`), contra o CONTENT §2.2 ("Coming soon até a confirmação").
- **Correção:** se a F4 atrasar, usar `nextSingle` no staging; ao publicar o 02, apontar para ele.

### F3-M2 · `aria-label` do Showcase repete o `alt` da imagem
- **Onde:** `ShowcaseA.astro` → `<section aria-label={alt}>` e `Pic alt={alt}`.
- **O quê:** o leitor de tela anuncia a região com o texto do alt e depois a imagem com o mesmo texto.
- **Correção:** tirar o `aria-label` da `section` (é faixa visual, não região de navegação) ou usar um rótulo curto ("Test screen").

### F3-M3 · Sem JS, o contador do carrossel fica vazio
- **Onde:** Gallery mobile → `p.count[data-count]` vazio no HTML.
- **O quê:** DESIGN §6.12 / CONTENT `carousel.noJs` pedem texto fixo "{total} examples" sem JS.
- **Correção:** servir `3 examples` no HTML e o script trocar por "1 / 3".

### F3-M4 · Alvo "CV" no cabeçalho do case tem 17px de largura no mobile
- **Onde:** `.ch .right a` em 375px (17×48).
- **O quê:** passa no WCAG 2.5.8 pela exceção de espaçamento, mas fica abaixo do `--touch-min` (48) do próprio DESIGN.
- **Correção:** `min-width: var(--touch-min)` e texto centralizado.

### F3-M5 · Sem `og:image`
- **Onde:** todas as páginas.
- **O quê:** DECISOES cita "imagem OG" no visual definido pelo A2; não há `og:image`. Link de case colado no LinkedIn sai sem imagem.
- **Correção:** gerar a OG do case (kicker + título) antes da F6; com `noindex` não é urgente.

### F3-M6 · Barra de progresso continua com reduced motion
- **Onde:** `.rp` (MOTION #10).
- **O quê:** diverge do PLAN §4 ("tudo desliga"); MOTION registra como pendente com o Jeff. Não é bloqueio (reflete a rolagem da própria pessoa).
- **Correção:** Jeff decidir e fechar em DECISOES.

### F3-M7 · O marcador do termo da abertura é longo demais para a faixa
- **Onde:** `.hero .open .term .t` (mono grande, 3 linhas em 1440).
- **O quê:** o texto final é 1 termo ("controlled vocabulary"), mas o marcador traz instrução e sugestão juntos. Não quebra, só confirma que o layout aguenta 1–3 palavras.
- **Correção:** nenhuma no código; no marcador, dizer "1 a 3 palavras".

### F3-M8 · Copy sem marcador (no-ai-slop, detect)
- Título "…**at scale**": "at scale" passa no teste da portabilidade (serve para qualquer case). Trocar por algo concreto quando a Nicole disser o escopo (ex. "for N squads").
- How I work 05, "AI can draft. I decide what ships, and I check every claim.": frases curtas empilhadas, ritmo de bordão. Já tem `[TODO-NICOLE]`.
- About, "I care most about the moments when something goes wrong.": fecho que soa como aforismo e serve para qualquer pessoa. Já tem marcador de revisão; trocar por um exemplo concreto (mensagens de erro, fluxo de pagamento).
- Lembrete (não é para mexer agora): o Insight `[PLACEHOLDER]` é uma antítese clássica ("wasn't X. It was Y."), como o CONTENT M1 já anota. Não pode sobreviver à troca.

### F3-M9 · Página CV tem link "CV →" para ela mesma
- **Onde:** `/cv/` → painel de contato.
- **Correção:** esconder o link CV no `ContactPanel` quando a página for `/cv/`.

---

# F1 (03/12/2026)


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
