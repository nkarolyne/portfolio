# CONTENT.md — Portfólio Nicole Karolyne Gomes (v2)

> **TL;DR (04/12/2026, A1, F3)**
> - **Case 1 (F3):** corpo em `src/content/work/renner-voice-system.mdx` = esqueleto completo do §6.1 (seções 1–8). Leads `[PLACEHOLDER]` verbatim; todo fato é `[TODO-NICOLE: o que mandar]`, em PT. Impact = Quote (sem número autorizado; o Problem perdeu o Quote, limite 1). Sem Stats, sem `[00]`. Lista do que a Nicole manda: `handoff/A1.md` › F3.
> - **Rótulos de UI do case** aprovados e registrados no §2.0. Única troca: aria-label do cabeçalho do case `Case` → `Case study`.
> - Leads do case 1 ainda são os do canvas (M1: antítese e tríade). Reescrever quando os fatos chegarem.

> **TL;DR anterior (03/12/2026, A1, F1)**
> - **Pronto para a F2:** textos EN da home (hero B, Selected work, How I work, About, Contact, nav, rodapé, 404), estrutura da página CV, rótulos de contato do case, metas (title ≤ 60, description ≤ 155, conferidos por script) e mapa de palavras-chave.
> - **Depende da Nicole (`[TODO-NICOLE]`):** todos os resultados, as datas e o cargo sênior, os itens da Microcopy, o conteúdo dos 3 cases, a foto e a lista de ferramentas. Lista de perguntas no fim (seção 9), em ordem de prioridade para a F3.
> - **Conflitos entre fontes (seção 8):** o PLAN diz "Santander (via Compass.uol)", mas o CV põe o trabalho para a Renner na Compass e o Santander na SX Negócios. Também há textos do canvas sem fonte, e o case 3 tem commits feitos pelo Jeff. Resolvido aqui sem afirmar nada que as fontes não sustentem.
> - **Regras:** texto do site em inglês. `[TODO-NICOLE]` = fato que só a Nicole tem. `[PLACEHOLDER]` = exemplo escrito por mim, para trocar. O build falha se sobrar `[TODO`, `[PLACEHOLDER` ou `[00` em página publicada (regex `/\[(TODO|PLACEHOLDER|00)/`; amplia o PLAN §9, regra 4, conforme o CRITIQUE C2).
> - **Pós-crítica (A9, 03/12):** C3 resolvido (selo `selfInitiated` em 4 lugares, seção 2.2a). I2, I5, I6, I8–I12 e M1–M4, M6, M7 corrigidos aqui. Hero B escolhido e About só na home (Jeff, 03/12). I3 e I4 ainda dependem de Jeff/Nicole (ver `handoff/A1.md`).

Fontes usadas: `PLAN.md`, `docs/design/` (canvas, HANDOFF, DECISOES), CV (PDF), export do LinkedIn (só fatos públicos), `legacy/`, `central-ajuda-despesas/`, `DESIGN-BRIEF.md`. Precedência do layout: canvas > tokens > HANDOFF > PLAN. Em caso de conflito sobre fatos, segui o PLAN e anotei na seção 8.

---

## 1. Posicionamento

- **Mensagem central (interna, não vai para o site):** Nicole reduz complexidade, cria consistência em escala e protege o usuário nos momentos de erro.
- **Hero: B (decisão do Jeff, 03/12/2026).** H1: `I write the words that make complex products **feel simple.**` · grifo bordô (`<em>` sem itálico) em "feel simple." · 88px, até 3 linhas (`HeroB.dc.html`).
- _Histórico:_ o Hero A ("Clarity is a design decision.", `Main.dc.html`) foi descartado. A prop A/B sai da F2.

- **Eyebrow (mono):** `SENIOR CONTENT DESIGNER · UX WRITER`
- **Subtítulo fixo (PLAN §3; o canvas tira o cargo do subtítulo porque o eyebrow já o mostra):**
  - Na tela: `Product content, voice & tone systems, and technical documentation. Based in Brazil, working in English and Portuguese.`
  - A frase completa do PLAN ("Senior Content Designer & UX Writer — product content, …") vai inteira na `meta description` da home e no JSON-LD `Person.description`, para o SEO não perder o cargo.
- **Linha de prova:** `Lojas Renner · Santander · PUCRS · English C1`. É a versão do canvas, sem o "(via Compass.uol)" do PLAN, por causa do conflito da seção 8.1.

---

## 2. Home (EN), na ordem do PLAN §5

### 2.0 Nav, skip-link e strings globais (`i18n/en.json`)

| Chave | Texto |
|---|---|
| `skip` | Skip to content |
| `nav.home` (wordmark) | Nicole Karolyne |
| `nav.work` · `nav.about` · `nav.cv` | Work · About · CV (Work → `/#work`, About → `/#about`, CV → `/cv/`). Não existe página `/about/` |
| `theme.toDark` / `theme.toLight` (aria-label do ◐) | Switch to dark theme / Switch to light theme |
| `menu.open` / `menu.close` (mobile) | Menu / Close |
| `nav.label` (aria-label do `<nav>`) | Main |
| `case.back` | ← Work |
| `case.next` | Next case → |
| `case.header.cv` (cabeçalho do case, à direita) | CV (→ `/cv/`) |
| `case.header.email` | Email (mailto; nome acessível "Email Nicole") |
| `case.contact.label` (fileira de contato no painel Next case, mono 12) | GET IN TOUCH |
| `case.contact.links` | nkarolyneg@gmail.com · LinkedIn ↗ · CV → (e-mail com mailto; LinkedIn abre fora; CV → `/cv/`) |
| `case.read` | Read case · {min} min → |
| `case.soon` | Coming soon |
| `badge.self` | Self-initiated project |
| `badge.exercise` | Exercise |
| `caption.en` | EN |
| `caption.screenPt` | Screen in Portuguese. |
| `progress` | (barra decorativa, `aria-hidden`, sem texto) |
| `carousel.count` | {n} / {total} (sem "swipe": nada depende de gesto) |
| `carousel.label` (aria-label da região) | Microcopy examples |
| `carousel.noJs` | {total} examples |
| `mock.label` (aria-label de cada mock) | Example: {surface} |
| `theme.menu` (texto visível no menu mobile) | ◐ Dark theme / ◐ Light theme |
| `case.nextSingle` (Next case quando só há 1 case publicado) | MORE WORK · `Back to all work →` |
| `cv.download` | Download CV (PDF) ↓ (texto único; o DESIGN §8.5 deve usar este) |
| `case.headerLabel` (aria-label do `<nav>` do cabeçalho do case) | Case study (A3 usava "Case": ambíguo no leitor de tela, que lê "Case, navigation") |
| `case.turn` (rótulo padrão do Insight) | THE TURN |
| `case.decision` (rótulo do BeforeAfter) | DECISION {n} → "DECISION 01" |
| `case.step` (rótulo do Process) | STEP {n} → "STEP 01" |
| `case.changed` (legenda do Split) | WHAT CHANGED |
| `case.rejected` (linha do BeforeAfter, depois de `Why:`) | Rejected: |
| `case.source` (linha do Stats) | Source: |
| `caption.srEn` (só leitor de tela, antes da tradução) | English translation: |
| (sem chave: texto do frontmatter `opening.caption`, plural de `caption.screenPt`) | Screens in Portuguese. |
| `dita.tabs` | Rendered · XML source |
| `dita.types` | Concept · Task · Reference |

**Tempo de leitura:** o canvas mostra "5 min" e "4 min" como exemplo. Calcular no build pelo número de palavras do MDX (~230 palavras/min, arredondar para cima). Não fixar à mão.

### 2.1 Hero
- H1, eyebrow, subtítulo e prova: seção 1.
- CTA principal: `See work ↓` (âncora para `#work`)
- Links: `CV →` (página `/cv/`) · `LinkedIn ↗` · `Email` (mailto). "CV" sempre leva a `/cv/`; o PDF fica só no botão da página `/cv/` (CRITIQUE I10).
  - E-mail público: `nkarolyneg@gmail.com` (é o que aparece no canvas e no v1).
  - LinkedIn: `https://www.linkedin.com/in/nicole-karolyne-gomes/` Links na tela (EN) usam `?locale=en-US`; o JSON-LD usa a URL sem parâmetro. Confirmado (Jeff, 04/12). Perfil ainda sendo atualizado.
  - Nome acessível do link de e-mail: "Email Nicole" (o texto visível fica "Email").

### 2.2 Selected work
- H2: `Selected work` · contador mono: `0N CASES` (conta só os cases publicados, não os Coming soon)
- `WorkRow`: a linha inteira é um link. Resumo com 1 trecho em negrito. Resultado aparece antes do clique.

| Campo | 01 Renner | 02 Chatbot | 03 DITA |
|---|---|---|---|
| Número | 01 | 02 | 03 |
| Selo | — (trabalho real) | `Self-initiated project` **se** confirmado `[TODO-NICOLE]` | `Self-initiated project` **se** confirmado `[TODO-NICOLE]` |
| Título | Voice, tone and controlled vocabulary at scale | Conversation design for error recovery | In-app help for an expense report flow |
| Resumo (pre / **bold** / post) | A shared voice and glossary for Lojas Renner, / **checked with comprehension tests** / . `[TODO-NICOLE: confirmar que os testes foram deste projeto]` | `[TODO-NICOLE: resumo do projeto do chatbot]`. Até a Nicole confirmar que o projeto existe, a linha fica **Coming soon e sem resumo** (só título e tags). | Task-based help / **structured in DITA XML** / . `[TODO-NICOLE: confirmar autoria (P2-21)]`. "and reviewed in Git" só entra se a revisão foi dela ou de alguém nomeado. |
| Resultado (número grande) | `[TODO-NICOLE]` | `[TODO-NICOLE]` | `[TODO-NICOLE]` |
| Legenda do resultado | `[TODO-NICOLE: main result]` | `[TODO-NICOLE: outcome]` | `[TODO-NICOLE: outcome]` |
| Tags (mono) | VOICE & TONE · TERMINOLOGY · TESTING | CONVERSATION DESIGN · ERROR MESSAGES | DITA/XML · INFORMATION ARCHITECTURE · DOCS-AS-CODE |
| Papel (ficha do case) | Senior Content Designer `[TODO-NICOLE: cargo na época do projeto]` | `[TODO-NICOLE]` | `[TODO-NICOLE]` |
| Leitura | calculada no build | calculada no build | calculada no build |
| Estado provável no lançamento | Normal | Normal ou Coming soon | Coming soon até a confirmação |

Notas:
- Mudei 2 resumos do canvas que afirmavam fatos sem fonte. Case 01: "tested with real customers before rollout" virou "checked with comprehension tests", que é o que o CV diz. Case 03: "published as docs-as-code" saiu, porque não há prova de publicação; "reviewed in Git" também, até a autoria ser confirmada. Se a Nicole confirmar, voltar ao texto do canvas.
- **Resultado sem número:** se não houver número autorizado, a linha mostra uma frase curta no lugar do número grande (ex.: `[PLACEHOLDER] Adopted by [N] squads`). Pedir ao A2 o estado "resultado em texto" da linha.
- **Estado Coming soon:** a linha mantém título, resumo e tags. O link vira o rótulo `Coming soon`. Não é link e não recebe foco (CaseRowStates).

### 2.2a Selo "Self-initiated project" (CRITIQUE C3)

Flag no frontmatter do case: `selfInitiated: boolean`. Case 1 = `false`. **Cases 2 e 3 = em aberto** (`[TODO-NICOLE: P2-18]`; tendência em 04/12: 1 e 2 de trabalho, 3 pessoal, ainda não decidido); até a resposta, tratar como `true` se forem publicados. Com `true`, o selo aparece nos 4 lugares abaixo e na OG image. Com `false`, nada muda.

| Onde | `selfInitiated: true` | `selfInitiated: false` |
|---|---|---|
| `WorkRow`: selo visível | `Self-initiated project` (Tag acima do título, como no canvas) | sem Tag |
| `WorkRow`: nome acessível | `aria-labelledby="row-{n}-title row-{n}-tag"` → lê "In-app help for an expense report flow, Self-initiated project". `aria-describedby` = resumo + resultado | `aria-labelledby="row-{n}-title"` |
| CaseHero: kicker | `CASE 03 · SELF-INITIATED PROJECT` (`CASE {n} · SELF-INITIATED PROJECT`) | `CASE 01 · LOJAS RENNER` (`CASE {n} · {CLIENT}`) |
| CaseHero: tag acima da ficha (layout do A2) | `Self-initiated project` (só a tag; a ficha não ganha linha CONTEXT). O contexto de curso, se confirmado, entra no texto do Challenge | sem tag; ficha ROLE · TEAM · TIMELINE · TOOLS · RESULT |
| Next case (painel do case anterior) | `NEXT CASE →` / `03` / `In-app help for an expense report flow` / linha mono 12: `SELF-INITIATED PROJECT` | `NEXT CASE →` / número / título |
| Meta description | começa com `Self-initiated case study:` (seção 5) | sem prefixo obrigatório (ex.: case 1 "Content design case study:") |
| OG image (A5) | mesma linha do kicker: `SELF-INITIATED PROJECT` | sem linha |

### 2.3 Microcopy in context
**Os itens vêm da Nicole. Não reaproveitar os exemplos do canvas nem os dos cases.** Os 3 mocks do canvas ("Invalid input.", "Error 500…", "cancel my thing") são `[PLACEHOLDER]` e saem do site.

- Eyebrow: `BEFORE / AFTER` · H2: `Microcopy in context`
- Abas de filtro (ARIA tabs; sem JS, tudo aparece empilhado): `Errors · Empty states · Onboarding · Confirmations · Bot messages`. Esconder a aba que ficar sem item.
- Quantidade: 4 a 6 itens (`/src/content/microcopy/*.json`).

Esquema de cada item (limites tirados do canvas):

| Campo | Limite | Conteúdo |
|---|---|---|
| `category` | 1 das 5 abas | `[TODO-NICOLE]` |
| `surface` (rótulo do mock) | 2–3 palavras | Tipo de tela/componente: "Field message", "Toast message", "Bot reply" `[TODO-NICOLE]` |
| `mock` | — | Contexto mínimo para o mock CSS (rótulo do campo, valor digitado, mensagem do usuário) `[TODO-NICOLE]` |
| `before` | ≤ 60 caracteres | Texto original exato `[TODO-NICOLE]` |
| `after` | ≤ 60 caracteres | Texto reescrito exato `[TODO-NICOLE]` |
| `lang` | `en` ou `pt-BR` | Se for PT: `before`/`after` em PT + `beforeEn`/`afterEn` com a tradução, e `lang="pt-BR"` no trecho |
| `why` | ≤ 55 caracteres, 1 frase, começa em minúscula depois de "Why:" | `[TODO-NICOLE]` (eu redijo a partir da explicação dela) |
| `source` | `real` ou `exercise` | `exercise` mostra o selo `Exercise`. `real` só se for público `[TODO-NICOLE]` |

### 2.4 How I work
- H2: `How I work`. 5 blocos: número, título e 1 frase de até ~75 caracteres. O texto é o do canvas, revisado.

| # | Título | Frase |
|---|---|---|
| 01 | Voice & tone systems | Principles and examples that let any team write like one product. |
| 02 | Terminology & glossaries | One name per thing, agreed once and used everywhere. |
| 03 | Accessibility & plain language | Short sentences, clear labels and text that screen readers can follow. |
| 04 | Localization-ready writing | Strings that hold up in both English and Portuguese. |
| 05 | Responsible AI use | AI can draft. I decide what ships, and I check every claim. `[TODO-NICOLE: confirmar se e como ela usa IA no trabalho]` |

Nota: no 05, o texto do canvas ("AI drafts, people decide…") não tinha sujeito. Pus em primeira pessoa porque o bloco tem de descrever o que ela faz. Se ela não usa IA, o bloco sai (o PLAN pede o 5º bloco, mas não dá para afirmar uma prática que ela não tem).

### 2.5 About (bloco da home)
- Foto: `[TODO-NICOLE: retrato P&B, 4:5]`. Alt: "Portrait of Nicole Karolyne Gomes."
- Rótulo: `ABOUT`
- 3 frases. A versão do canvas dizia "I lead content design" e "years writing for banking chatbots". Nenhuma das duas está nas fontes, então reescrevi:

> I trained as an English teacher, then moved into content design. Today I'm a Senior Content Designer at Lojas Renner, where I build the voice and tone guides, glossaries and controlled vocabularies that product teams share. I care most about the moments when something goes wrong. `[TODO-NICOLE: revisar as 3 frases]`

- `EDUCATION`: Teaching degree in English and Literature (Licenciatura), ULBRA · Postgrad in UX Design, PUCRS.
- `LANGUAGES`: Portuguese (native) · English (C1) · Spanish (A2). O espanhol está no CV; se ela preferir, sai.
- `TOOLS`: Figma · Git · DITA/XML · `[TODO-NICOLE: confirmar Jira, Markdown, WalkMe]`. As três vêm do PLAN, mas não aparecem no CV nem no LinkedIn. Git e DITA/XML têm prova no material do case 3.
- Sem link "More about me": não há página `/about/` (decisão do Jeff, 03/12). A trajetória completa (Santander, Compass, cursos) fica na página `/cv/`.
- Âncora da seção: `id="about"` (alvo do item About da nav).
- Tamanho: as 3 frases têm ~270 caracteres, perto do slot do canvas (~230). Não acrescentar frases. "build" no lugar de "write" evita repetir o verbo do Hero B (CRITIQUE M5).

### 2.6 Contact (painel bordô, full-bleed)
- H2: `Let's talk.`
- E-mail grande: `nkarolyneg@gmail.com` (mailto)
- Links: `LinkedIn ↗` · `CV →` (página `/cv/`)
- Sem "open to work", "available" nem "hire me" (sinalização discreta, PLAN §1).

### 2.7 Rodapé
- `© {ano do build} Nicole Karolyne Gomes`. O ano é gerado no build. O canvas mostra 2026; o lançamento é em jan/2027.

### 2.8 404 (amostra de microcopy)
O canvas não desenhou o 404. Proposta para o A2: usar o padrão antes/depois (risco + grifo), que já é a assinatura do site.

- `<title>`: seção 5
- Rótulo mono: `ERROR 404`
- Antes (riscado, mono): `404 Not Found`
- H1 (grifo bordô em "doesn't exist"): `This page **doesn't exist.**`
- Texto: `The link may be old, or the address has a typo.`
- Ações: `See work →` (home `#work`) · `Go to the home page`
- O "antes" já aparece riscado no carregamento, sem animação (MOTION: bloco visível no carregamento não anima).
- **Este texto é o canônico** (CRITIQUE I9). O DESIGN §8.4 define só o layout; kicker, H1 e botões vêm daqui.

---

## 3. Página About

Removida (decisão do Jeff, 03/12/2026). About existe só como seção da home (2.5). O que era essencial na página foi para o CV (seção 4).

---

## 4. Página CV (`/cv/`)
- H1: `CV` · subtítulo: `Senior Content Designer & UX Writer · Novo Hamburgo, RS, Brazil`
- Botão: `Download CV (PDF) ↓`. Precisa do CV final em inglês com texto real `[TODO-NICOLE]`.
- Seções: Experience (cargo, empresa, mês/ano, 2–4 bullets com verbos de ação) · Education · Languages · Courses · Tools.
- Material herdado da antiga página About (fatos do CV, com `[TODO-NICOLE]` onde falta confirmar):
  - Experience: Lojas Renner — Senior Content Designer `[TODO-NICOLE: desde quando]`; Content Designer since Jul 2024 · Compass.uol — UX Writer, 2022–2024 (produtos digitais da Lojas Renner, Guia de Redação; ver seção 8.1) · SX Negócios, Grupo Santander — Dialogue Designer, 2022 (tom de voz do atendimento, roteiros telefônicos) · English teacher, até 2022 `[TODO-NICOLE: incluir ou não]` · School inclusion support, 2016–2018 `[TODO-NICOLE: ok mencionar?]`.
  - Education: Postgrad, User Experience Design and Beyond — PUCRS · Postgrad, Bilingual Education and Cognition — IENH · Teaching degree in English and Literature (Licenciatura) — ULBRA. Sem anos até resolver o conflito da PUCRS.
  - Courses (nome original em PT com `lang="pt-BR"` + tradução): Design de Conteúdo Avançado (Advanced content design) — Mergo, 2024 · Design de Conteúdo Inclusivo (Inclusive content design) — Mergo, 2022 · Design de Conversas para Assistentes Virtuais (Conversation design for virtual assistants) — Collis, 2022 · Texto Fácil (Easy-to-read writing) — UFRGS, 2021 · Arquitetura de Informação (Information architecture) — Udemy, 2021 · DITA `[TODO-NICOLE: nome oficial do curso]`.
- Os bullets saem do CV PT traduzido. Eu escrevo a partir do CV EN quando ele chegar. **Sem telefone e sem endereço.**

---

## 5. Metas por página (conferidas por script: title ≤ 60, description ≤ 155)

| Página | Title | Description |
|---|---|---|
| Home | Nicole Karolyne Gomes — Senior Content Designer & UX Writer | Senior Content Designer & UX Writer in Brazil: voice and tone systems, controlled vocabulary, microcopy and DITA help, in English and Portuguese. |
| CV | CV — Nicole Karolyne Gomes, Senior Content Designer | CV of Nicole Karolyne Gomes, Senior Content Designer & UX Writer: Lojas Renner, Santander, PUCRS UX postgrad, English C1. PDF download. |
| Case 1 | Renner voice & tone — Nicole Karolyne Gomes | Content design case study: a shared voice, glossary and controlled vocabulary for Lojas Renner's digital products, checked with comprehension tests. |
| Case 2 | Chatbot error recovery — Nicole Karolyne Gomes | `true`: Self-initiated case study: [TODO-NICOLE: resumo do chatbot em ≤ 125 caracteres]. `false`: Case study: [TODO-NICOLE: idem, ≤ 140]. |
| Case 3 | DITA in-app help — Nicole Karolyne Gomes | `true`: Self-initiated case study: in-app help for an expense report flow, written as DITA concept, task and reference topics. |
| 404 | Page not found — Nicole Karolyne Gomes | The page you tried to open doesn't exist. See Nicole Karolyne Gomes's content design work instead. |

- Nos titles dos cases, encurta-se o nome do case, nunca o dela (CRITIQUE M6).
- Case 3 com `false` (se não for projeto próprio): `Case study: in-app help for an expense report flow, written as DITA concept, task and reference topics.`
- As descriptions dos cases 1 e 3 dependem da confirmação dos fatos marcados na seção 2.2.

---

## 6. Cases

Regras comuns: escaneável em 60s, lido em 4–5 min. Cada seção abre com 1 frase de conclusão (lead, 30px, até ~12 palavras, 1–2 linhas em col. 4–11). Rótulo `0N — NAME`. Limites por case (HANDOFF): Insight 1 · Inverted 1–2 · BeforeAfter 3–5 · Stats 1 · Quote 1 · Timeline 1 · Showcase sem limite. Nunca 2 Prose seguidos, nunca 2 full-bleed seguidos.

**Orçamento de palavras (CRITIQUE I12, ~750 palavras + legendas ≈ 4 min a 230/min):** resumo 40 · Context 80 · Problem 100 · My role 60 + 3 passos de 15 · Research 120 · Decisions 3 × (Why 20 + Rejected 15) · Solution 50 · Impact 60 · Learnings 60. O resumo do CaseHero leva o resultado em `<b>`.

**Leads finais (CRITIQUE M1):** sem antítese "não X, mas Y" e sem tríade. Os leads `[PLACEHOLDER]` abaixo vêm do canvas e têm esses tiques; serão reescritos com os fatos da Nicole e revisados com o slop-stopper antes da F3.

### 6.1 Case 1 — Lojas Renner (Template A) · `/work/renner-voice-system/` · **F3**

**Status do corpo (04/12, F3):** esqueleto publicado em staging, 100% marcadores. Ordem: Prose · Insight · Prose (+ImageText) · Section (+Process) · Prose · ShowcaseA · Section (BeforeAfter ×3) · Inverted (Gallery ×3) · Section (Quote) · Marginalia · Next case. Contagem: Insight 1 · Inverted 1 · BeforeAfter 3 · Quote 1 · Stats 0 · Timeline 0. Passos do Process (`Audit · Test · Govern`) levam `[PLACEHOLDER]` até a Nicole confirmar as etapas. `opening.term`: proposta A1 = `controlled vocabulary`, ainda marcador até aprovação (com termo real e sem telas, o hero vira o fallback sem marcador).

**Status:** trabalho real. O projeto específico ainda não foi escolhido (§11). Os leads do canvas falam de checkout, "4 names for one action" e "customers noticed". São **exemplos do designer**, não fatos: valem como `[PLACEHOLDER]` até a Nicole contar o projeto. O que o CV sustenta: atuação cross tribos; Manuais de Tom e Voz, Glossário e Vocabulários Controlados; condução de testes de compreensão; apoio a testes de usabilidade; trabalho com POs, CX e Marketing; contribuição no Guia de Redação (na fase Compass).

**Plano B sem telas:** toda imagem tem o fallback "Without images" do canvas (`CaseBlocks2`). O case precisa funcionar só com strings.

| # | Seção | Lead (1 frase) | Bloco | Sem imagem | Material necessário da Nicole |
|---|---|---|---|---|---|
| 0 | Cabeçalho | Título: `Voice, tone and controlled vocabulary at scale`. Resumo: igual à linha da home (2.2) + `[TODO-NICOLE: result in one line]` | CaseHero + ficha de 5 colunas: ROLE · TEAM · TIMELINE · TOOLS · RESULT | Faixa preta com o termo-chave do título em mono grande | Cargo na época · time (quantos squads/tribos, com quem) · período (mês/ano) · ferramentas (o canvas diz "Figma · Jira": confirmar) · resultado-chave · 1 imagem de abertura autorizada |
| 1 | Context | `[PLACEHOLDER] The same app spoke with many voices, and customers noticed.` | Prose | — | Produto (app, site, ambos?) · quem é o usuário · quantas tribos escrevem · por que importava para o negócio |
| — | (Insight, após Context) | `[PLACEHOLDER] The problem wasn't the words. It was that nobody owned them.` | Insight (1/1, bordô) | — | A virada do projeto, em 1 frase dela |
| 2 | Problem | `[PLACEHOLDER] Inconsistent words made customers stop and guess.` | Prose + Quote (1/1) + ImageText (auditoria) | ImageText → card de tela descrita | 1 problema concreto e como foi percebido · evidência (tickets, dados, teste) · citação real de participante, se houver e se puder ser publicada. **Sem citação real, o Quote sai** · resultado da auditoria (quantos termos, quantas telas) |
| 3 | My role | `[PLACEHOLDER] I owned the voice and the vocabulary, end to end.` | Process (3 passos: Audit · Test · Govern) ou Timeline (1/1) se ela tiver datas | — | O que ela decidiu e fez (verbos) · o que foi feito com outras pessoas · etapas reais e duração |
| 4 | Research | `[PLACEHOLDER] Customers used one word for checkout. We used four.` | Prose + Showcase A (tela do teste) | Showcase A → faixa preta com 2–3 strings em mono | **Método dos testes de compreensão:** formato (preferência? compreensão? remoto?), nº de pessoas, perguntas, achados. Nada disso pode ser inventado |
| 5 | Decisions | `[PLACEHOLDER] Every rule came from a test, not a taste.` | BeforeAfter × 3–5 (Before col. 4–7, After col. 8–12, Why + Rejected) | Já é só texto | 3–5 pares antes/depois com **texto exato em PT** + tradução EN · por quê · alternativa descartada. Os 3 pares do canvas (Finalizar compra, cupom, Entrega) são `[PLACEHOLDER]` |
| 6 | Solution | `[PLACEHOLDER] One checkout, one vocabulary, one voice.` | Inverted (1/2) com Gallery de 3 telas, ou Callouts (tela com pinos) | Lista numerada de strings reais | Fluxo final · telas autorizadas (só públicas) · strings-chave para a legenda EN |
| 7 | Impact | `[TODO-NICOLE: the result in one sentence]` | Stats (1/1, até 3 números + linha de fonte) **só com número autorizado** | Se não houver número: **Quote** com feedback escrito de um squad (o Quote do Problem sai, limite 1). Se nem isso: **Process** com 3 itens "What I'd measure". Nunca Prose aqui: o Learnings é Prose e ficariam 2 seguidos (CRITIQUE I11) | Número autorizado + fonte, **ou** feedback por escrito, **ou** adoção. Nunca deixar o Stats com `[00]` |
| 8 | Learnings | `[PLACEHOLDER] A glossary only works when someone owns it.` | Marginalia (conta como Prose) ou Prose | — | O que faria diferente · como isso escala |
| 9 | Next case | `NEXT CASE →` + nº e título do case 02 (ou do próximo publicado), com a linha `SELF-INITIATED PROJECT` se o próximo tiver o flag (2.2a) | Next case (bordô, 2/2) | — | — |

Ritmo conferido: Prose → Insight (full-bleed) → Prose → … Showcase A (full-bleed) → BeforeAfter → Inverted (full-bleed) → Stats → Prose → Next case (full-bleed). Nunca 2 full-bleed seguidos. Bordô só em Insight e Next case.

**Legendas de tela (padrão):** `Fig. N — [o que a tela mostra]. Screen in Portuguese.` + linha `EN` com `"string PT" = English`. Trechos em PT com `lang="pt-BR"`.

**Sigilo (gate F3, OK da Nicole):** confirmar por escrito o que pode sair: telas, números, nomes de squads, trechos do Manual de Tom e Voz e do Glossário.

### 6.2 Case 2 — Chatbot (Template A) · `/work/chatbot-conversation-design/` · F4

**Status: aberto.** Não há material do chatbot em nenhuma fonte. O PLAN fala em "projeto que ela já fez + base Santander". O CV tem a função de Dialogue Designer (SX Negócios/Santander, fev–jun/2022, roteiros de **atendimento telefônico**) e o curso "Design de Conversas para Assistentes Virtuais" (2022). Antes de escrever, é preciso saber se o case é trabalho real (e sob qual sigilo) ou projeto próprio (leva o selo `Self-initiated project`). **Não apresentar estudo como trabalho real.**

| # | Seção | Lead | Bloco | Material necessário |
|---|---|---|---|---|
| 0 | Cabeçalho | Título: `Conversation design for error recovery` | CaseHero + ficha | Papel, período, ferramentas, se é real ou próprio |
| 1 | Context | `[TODO-NICOLE]` | Prose | Objetivo do bot, público, canal (chat, WhatsApp, URA?) |
| 2 | Problem | `[TODO-NICOLE]` | Prose + Quote (se houver) | Onde as conversas travavam; evidência |
| 3 | My role | `[TODO-NICOLE]` | Process | O que ela desenhou: fluxos, roteiros, tom |
| 4 | Research | `[TODO-NICOLE]` | Prose + Callouts (conversa com pinos) | Logs, testes, heurísticas usadas |
| 5 | Decisions | `[TODO-NICOLE]` | BeforeAfter × 3 (diálogos: erro, fallback, repetição) | 2–3 diálogos antes/depois, texto exato |
| 6 | Solution | `[TODO-NICOLE]` | Inverted com o fluxo final (mock CSS de chat) | Fluxo final (diagrama ou roteiro) |
| 7 | Impact | `[TODO-NICOLE]` ou "What I'd measure" | Stats só com número real; senão Quote ou Process (nunca Prose antes do Learnings) | Resultado ou métricas que ela mediria |
| 8 | Learnings | `[TODO-NICOLE]` | Marginalia | — |
| 9 | Next case | — | Next case | — |

O exemplo do bot na Microcopy do canvas ("cancel my thing") é placeholder. Se a Nicole usar um diálogo neste case, ele não pode aparecer na Microcopy.

### 6.3 Case 3 — DITA help (Template B) · `/work/dita-help-documentation/` · F4

**Status: condicional.** Só usa o Template B e o `DitaSample` se a Nicole confirmar que o case 3 é o projeto DITA (DECISOES, em aberto). Se não for, usa o Template A e o bloco não é construído. É projeto de curso: leva `Self-initiated project` (nunca apresentar como trabalho para cliente). **Autoria a confirmar:** os 2 commits do repositório `central-ajuda-despesas/` estão no nome do Jeff (26/11/2026: "Adiciona tópicos iniciais", "Melhora o passo de conferir o valor"). O case só pode dizer "eu escrevi" sobre o que a Nicole escreveu.

**O que o material já sustenta (fatos do repositório):**
- Mapa `guia.ditamap`, título "Central de Ajuda: Relatório de Despesas", com hierarquia: concept → task + reference.
- **Concept** `conceito-relatorio.dita`: o que é um relatório de despesas, os 4 status (Rascunho, Enviado, Aprovado, Recusado) e uma dica de prazo.
- **Task** `tarefa-enviar-relatorio.dita`: prereq, 4 steps com `uicontrol`, `info` no passo 2, `stepresult`, `result`.
- **Reference** `ref-limites.dita`: `simpletable` com limites diários por tipo de despesa.
- **Reúso:** `avisos.dita` guarda uma nota reutilizada por `conref` na task.
- **Saída:** HTML gerado em `docs/` (3 tópicos + index).
- **Git:** branch `revisao-tarefa` e um commit que melhora um passo. Isso prova um fluxo de revisão.
- `nota-versao.xml`: XML próprio (não DITA), exercício de nota de versão. Fica fora do case, ou entra como amostra extra.
- **Falta:** versão final, glossário SAP comentado (citado no PLAN, não está na pasta), URL publicada, guia de estilo, público e perguntas do usuário.

**Divergência com o canvas:** o XML do `DitaBlock.dc.html` omite o `<context>` com o `conref` e o `<info>` do passo 2, que estão no arquivo real. O A3 deve renderizar a partir do arquivo final da Nicole, não do texto do canvas, e mostrar o conref, porque o reúso é a prova mais forte do case.

| Seção (Template B) | Lead | Bloco | Material / status |
|---|---|---|---|
| Cabeçalho | Título: `In-app help for an expense report flow` · Resumo: `Task-based help structured in DITA XML.` `[TODO-NICOLE: autoria]` · Kicker: `CASE 03 · SELF-INITIATED PROJECT` | CaseHero + tag `Self-initiated project` acima da ficha (ROLE · TIMELINE · TOOLS · RESULT) | Ferramentas: `[TODO-NICOLE: editor, DITA-OT?, GitHub?]` · período |
| Challenge | `[PLACEHOLDER] Expense rules are strict, and people only read help when they're stuck.` | Prose | Por que este fluxo; a quem a ajuda serve `[TODO-NICOLE]` |
| Audience & questions | `[PLACEHOLDER] Each topic answers one question a user actually asks.` | Callouts ou lista: "What is an expense report?" → concept · "How do I submit one?" → task · "How much can I spend?" → reference | Perguntas reais do público `[TODO-NICOLE]`. O mapeamento pergunta → tipo de tópico vem do material |
| Information architecture | `One concept, one task, one reference, joined in one map.` (fato do material) | Process (Concept → Task → Reference) + nota de reúso (conref) | Confirmar se o mapa final cresce |
| Process | `[TODO-NICOLE]` | Timeline (1/1) ou Process: escrever → revisar em branch → gerar HTML | Quem revisou (SME? colega?), como foi a revisão |
| **Sample** | `One topic, two views: what the user reads and the XML behind it.` | **DitaSample** (Rendered · XML source, tags Concept · Task · Reference). PT com `lang="pt-BR"` + tradução EN | Tópico final escolhido pela Nicole |
| Standards | `[TODO-NICOLE]` | Prose ou Marginalia | Guia de estilo, glossário, a11y, prontidão para tradução |
| Impact | "What I'd measure" (é projeto de curso, não há uso real) | Prose. **Sem Stats** | Métricas que ela acompanharia (ex.: tickets sobre o fluxo, buscas sem resultado) `[TODO-NICOLE]` |
| Learnings | `[TODO-NICOLE]` | Prose | — |
| Next case | volta para o case 01 | Next case | — |

---

## 7. Mapa de palavras-chave (PLAN §7)

| Palavra-chave | Onde entra (sem forçar) |
|---|---|
| Nicole Karolyne Gomes | `<title>` de todas as páginas, wordmark, JSON-LD `Person.name`, `alt` da foto |
| Senior Content Designer | Eyebrow do hero, title da home e do CV, seção About da home, JSON-LD `jobTitle` |
| UX Writer | Eyebrow do hero, title da home, subtítulo do CV |
| Content Designer · UX Content Designer | Meta descriptions. "UX Content Designer" só no JSON-LD `knowsAbout`/`alternateName` do cargo, não na tela |
| voice and tone | H3 do How I work, título do case 1, description da home e do case 1 |
| microcopy | H2 da Microcopy, description da home |
| controlled vocabulary | Título do case 1, description da home |
| DITA · Technical Writer · User Assistance | Case 3 (título da página, tags, description). **Não usar "Technical Writer" como cargo dela**: ela não tem esse cargo. "User Assistance" só no texto do case 3 (ex.: "help for user assistance teams"), se a Nicole aprovar |
| Brazil | Subtítulo do hero, description da home |
| Novo Hamburgo · Porto Alegre | Subtítulo do CV ("Novo Hamburgo, in the Porto Alegre metro area, Brazil" se couber), JSON-LD `address`. Não afirmar que ela mora ou trabalha em Porto Alegre |
| PT (F5): Designer de Conteúdo, Redatora Técnica, tom de voz, vocabulário controlado, RS | Para o A6, na versão `/pt/`. "Redatora Técnica" segue a mesma regra de "Technical Writer" |

---

## 8. Conflitos entre fontes (para o orquestrador decidir com a Nicole)

1. **Compass.uol e Santander.** O PLAN §3 (prova: "Santander (via Compass.uol)") e o DESIGN-BRIEF ("UX Writer na Compass.uol (atendimento Santander)") contradizem o CV. No CV, as funções da Compass são sobre os produtos digitais da Lojas Renner e o Guia de Redação. As do Santander estão na SX Negócios (Grupo Santander), como Dialogue Designer. O card 02 do v1, que o PLAN §2 lista como erro, bate com o CV. **Decisão provisória:** prova sem "via" (`Lojas Renner · Santander · …`, como no canvas) e About escrita conforme o CV, com `[TODO-NICOLE]`.
2. **Cargo.** CV: "Content Designer Pleno, jul/2024–presente". LinkedIn: "Content Designer". PLAN: Senior Content Designer desde ~set/2026. **Confirmado Senior (Jeff, 04/12).** CV e LinkedIn sendo atualizados; falta a data exata.
3. **Pós PUCRS.** CV: 2023–2025. LinkedIn: out/2022–out/2023. **Site sem anos** até a confirmação.
4. **Graduação.** O canvas diz "BA Letters–English"; o LinkedIn diz "Licentiate degree". Usei "Teaching degree in English and Literature (Licenciatura)" (CRITIQUE M2).
5. **Textos do canvas sem fonte:** "I lead content design", "years writing for banking chatbots" (no CV: 5 meses de Dialogue Designer com roteiros de telefone), "tested with real customers before rollout", "published as docs-as-code", ferramentas Jira/Markdown/WalkMe, tempos de leitura e os leads do case 1. Todos foram reescritos ou marcados.
6. **Case 3: autoria.** Os commits do `central-ajuda-despesas` estão no nome do Jeff. O curso ("DITA do zero") tem como projeto final "uma central de ajuda publicada para o portfólio".
7. **DitaBlock vs. arquivo real:** o canvas omite o conref e o `<info>` (seção 6.3).
8. **Nome completo.** No CV aparece um sobrenome a mais que no site e no LinkedIn. O site usa "Nicole Karolyne Gomes" (PLAN). Confirmar qual nome ela quer que o Google associe.
9. **URL do LinkedIn.** O v1 usa `/in/nicole-karolyne-gomes/`. O texto do export do LinkedIn sugere outra grafia, sem um hífen. Confirmar.
10. **Rodapé:** o canvas diz © 2026; o ano vem do build.

---

## 9. Perguntas para a Nicole (PT-BR, em ordem de prioridade para a F3)

**P0: bloqueiam a home e a F3 (case Renner)**
1. (§11 Geral · cargo) Qual é seu cargo hoje e desde quando? "Senior Content Designer" está certo? É empregada direta da Renner desde jul/2024?
2. (§11 Geral · cargo) Na Compass.uol (2022–2024), você trabalhava para a Renner ou para o Santander? E a SX Negócios era o Santander? (Define a linha de prova do hero e a página CV.)
3. (§11 Case 1) Qual projeto específico da Renner vamos contar? Um só.
4. (§11 Case 1) Qual era o problema no início e como ele foi percebido (ticket, dado, reclamação, auditoria)?
5. (§11 Case 1) Como foram os testes de compreensão: formato, quantas pessoas, o que perguntaram, o que descobriram? Foram com clientes reais? Foram antes do lançamento?
6. (§11 Case 1) Pode mandar 3 a 5 antes/depois com o texto exato em PT, o porquê de cada um e a alternativa que vocês descartaram?
7. (§11 Case 1) Qual resultado pode ser publicado: um número autorizado, um feedback por escrito ou a adoção (quantos squads/tribos usam o glossário)? Se nada puder sair, que métricas você acompanharia?
8. (§11 Case 1) Quais telas podem aparecer (só públicas)? E quais trechos do Manual de Tom e Voz e do Glossário?
9. (§11 Case 1) Ficha do case: com quem você trabalhou (time), em que período, com quais ferramentas (Figma? Jira?)?
10. (§12 · CRITIQUE I2) Antes da F6, você atualiza a headline do LinkedIn e o CV EN para "Senior Content Designer & UX Writer"? O site, o LinkedIn e o CV precisam dizer a mesma coisa.

**P1: necessárias na F2/F3**
11. (§11 Microcopy) Quais 4 a 6 microcopies você quer mostrar, fora dos cases? Para cada um: texto antes, texto depois, tipo de tela, 1 frase de por quê, e se é trabalho real público ou exercício.
12. (§11 Geral) Foto: retrato com boa luz e fundo neutro (P&B funciona melhor).
13. (§5 About) As 3 frases da About (seção 2.5) estão certas? E, no CV, tudo bem mencionar o apoio à inclusão na escola?
14. (§5 About) Ferramentas: você usa Jira, Markdown e WalkMe? Falta alguma?
15. (§5 How I work) Você usa IA no trabalho? Como? (Define o 5º bloco.)
16. (§11 Geral) CV final em inglês, em PDF com texto real. E os anos certos da pós na PUCRS.
17. (§11 Geral) URL do LinkedIn e nome público ("Nicole Karolyne Gomes" está bom?).

**P2: F4 (cases 2 e 3)**
18. (§11 Geral) O case do chatbot é trabalho real ou projeto próprio? E o case 3?
19. (§11 Case 2) Material do chatbot: objetivo, público, canal, fluxos, roteiros, prints e 2–3 diálogos antes/depois (erro e fallback).
20. (§11 Case 3) O case 3 vai ser o projeto DITA (Central de Ajuda: Relatório de Despesas)?
21. (§11 Case 3) Quem escreveu os tópicos que estão hoje no repositório (os commits estão no nome do Jeff)? Quando sai a versão final?
22. (§11 Case 3) Onde estão o repositório Git final e o glossário SAP comentado? A ajuda vai ser publicada (URL)?
23. (§11 Case 3) Quem revisou os tópicos e como? Que guia de estilo você seguiu?

**P3: depois**
24. (§11 Geral) Domínio escolhido.
25. (§11 Imagens) 1 capa 16:10 por case.
