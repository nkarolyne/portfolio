# PLAN.md — Portfólio Nicole Karolyne Gomes (v2)

> Documento de orquestração. O **Opus** lê este arquivo, dispara os agentes na ordem das fases e só avança quando o gate da fase passa.
> Data: 16/11/2026 · Atualizado: 03/12/2026 (direção visual aprovada, seção 4.4; regras de motion, responsivo, acessibilidade e SEO que o canvas não cobre, seção 4.5) · Prazo final: **15/01/2027** · Repo: `github.com/nkarolyne/portfolio` (ver seção 8.1)

---

## 1. Decisões fechadas (briefing com Jeff)

| Tema | Decisão |
|---|---|
| Idioma | **EN na raiz** + **PT-BR em `/pt/`** (hreflang). O seletor EN/PT só aparece na nav quando a versão PT existir (F5) |
| Stack | **Refazer em Astro** (build estático, deploy GitHub Pages via Actions) |
| Case Renner | Telas e números reais onde houver autorização; no resto, só telas públicas e impacto qualitativo |
| Sinalização | **Discreta**: sem "open to work". Só contato e CV sempre visíveis |
| Visual | Preto e branco + **bordô** como único acento. Imersivo pela tipografia e movimento, não por efeitos |
| Direção visual | **Aprovada no Claude Design em 03/12/2026.** Telas, tokens e handoff na seção 4.4 |
| Cases | 3: (1) Renner, (2) Chatbot, (3) Technical Writing/DITA. A lista da home aceita mais cases no futuro |

## 2. Diagnóstico do que existe

- **Site v1** (HTML estático, acento plum, Bricolage + Manrope, tema claro/escuro, a11y AA): boa base de componentes de case (`case-blocks.html`), mas só PT, sem cases, com `noindex`.
- **Erros de conteúdo no v1:** card 02 mistura Renner com Compass; cargo desatualizado (Nicole é **Senior Content Designer** desde ~set/2026); "Disponível para projetos" contradiz a decisão de discrição; rodapé 2025.
- **Lacunas da Nicole (análise de out/2026):** sem resultados quantificados, sem portfólio, headline genérica.
- **Diferenciais reais:** tom de voz e vocabulário controlado em escala (Renner), dialogue design (Santander), Letras-Inglês + pós em Educação Bilíngue + inglês C1, pós em UX (PUCRS), conteúdo inclusivo, estudos de DITA/XML/Git.
- **Tensão a respeitar:** `PRODUCT.md` proíbe site "flashy" e dark mode de enfeite. "Imersivo" aqui = tipografia grande, ritmo de scroll e transições suaves. **Sem WebGL, sem cursor customizado, sem scroll sequestrado.**

## 3. Posicionamento e mensagem

- **Mensagem central:** Nicole reduz complexidade, cria consistência em escala e protege o usuário nos momentos de erro.
- **Headline (EN, decisão pendente com a Nicole; as duas estão desenhadas):**
  - A: "Clarity is a design decision."
  - B: "I write the words that make complex products feel simple."
- **Subtítulo fixo (SEO + recrutador):** "Senior Content Designer & UX Writer — product content, voice & tone systems, and technical documentation. Based in Brazil, working in English and Portuguese."
- **Prova logo abaixo:** Lojas Renner · Santander (via Compass.uol) · PUCRS UX · English C1.
- **Tom:** direto, claro, sem superlativo. O site precisa praticar o que ela vende.

## 4. Direção visual

**Conceito: "a caneta de revisão".** O bordô é a marca de edição: sublinha, risca e destaca o texto reescrito. Cor com função, não decoração.

> **Fonte da verdade visual: o canvas** (seção 4.2). Valores de cor, tipo e espaço estão só em `tokens.css`. Esta seção guarda os princípios, não os valores.

- Bordô nunca como texto no tema escuro (usar o token de acento para texto). O agente de QA recalcula todos os pares.
- **Regra 90/8/2:** 90% preto e branco, 8% fios e cinzas, até 2% bordô por tela. Exceção: áreas full-bleed bordô: 1 por página na home; **no máximo 2 por case** (Insight + Next case).
- **Preto é a ferramenta de ritmo, bordô é o destaque.** Para variar o case, usar seções invertidas (fundo preto), não mais bordô.

### Aplicações modernas do bordô (tendência 2026)
1. **Color drench:** uma seção inteira em bordô (contato / próximo case), texto off-white.
2. **Marca de edição:** no antes/depois, o "antes" riscado e o "depois" sublinhado em bordô. No hero, a expressão-chave leva **só o grifo bordô, sem itálico**.
3. **Varredura no hover:** linhas da lista de cases preenchem de bordô.
4. **Detalhes:** `::selection`, foco de teclado, numeração dos cases, barra de progresso de leitura.
5. **Textura:** grão sutil (SVG noise 3–4% de opacidade) só no painel bordô.

### Tipografia
- Bricolage Grotesque (display), Manrope (texto), JetBrains Mono (rótulos, strings de UI, DITA/XML). Escala e tamanhos: `tokens.css` e página 04 Style do canvas.
- Fontes **self-hosted** (woff2, subset latin), `font-display: swap`.

### Movimento (tudo desliga com `prefers-reduced-motion`)
- Revelação de título por linha no carregamento (CSS, ≤ 600ms).
- Scroll-driven animations em CSS (`animation-timeline: view()`), com fallback estático.
- View Transitions entre home e case (título do card vira título do case).
- Componente **Rewrite**: texto "antes" é riscado e o "depois" é digitado. É a única animação "assinatura".
- Proibido: parallax pesado, scroll-jacking, loaders, autoplay de vídeo.
- Detalhes de cada animação e o estado sem movimento: seção 4.5.

### Orçamento de qualidade
Lighthouse ≥ 95 nas 4 categorias · LCP < 2,0s (4G) · CLS < 0,05 · JS total < 40 kB gzip · WCAG 2.2 AA.

## 4.1 Benchmarks → decisões de UI

Fonte: pesquisa do Jeff (`Portfolio_Nicole_Benchmarking_SAP.pdf`). Análise feita pela estrutura e pelo texto de cada site (16/11/2026), não por captura de tela. `petergustafson.com` bloqueia leitura automática e não foi analisado; as curadorias (UX Writing Hub, JobRoadmaps) ficam como consulta do A2.

| Referência | O que funciona | O que evitar | Vira o quê no site da Nicole |
|---|---|---|---|
| **Nicole Roberts** | Blocos de projeto em largura total com empresa, resumo de 1 frase, tags e **métricas no próprio card**; contato no hero e no rodapé; "Resume" no menu | Seção "Why me?" genérica | **Modelo do `WorkRow`**: resultado visível antes do clique. CV no menu. Contato em 2 lugares |
| **Andrew Schmidt** | Intro em texto puro; trabalhos agrupados por tema; cada item = título + 1–2 frases com **trecho-chave em negrito** | Links que jogam para fora do site | Resumo do case com 1 trecho em negrito. Mini-cases agrupados por tema |
| **Marina Posniak** | Menu de 2 itens; tagline curta; **prev/next** entre cases | Card só com miniatura e título, sem contexto | Menu mínimo. Navegação "Next case" no fim de cada case |
| **Sarah Ann** | Uma frase-manifesto forte como hero | 24 projetos só com miniatura: volume sem contexto | Hero de 1 frase. **Só 3 cases**, todos com contexto |
| **Andrew Webb** | CTA de currículo e contato fechando a página | Trabalho escondido atrás de cliques | Painel de contato no fim de todas as páginas. Trabalho na primeira rolagem |
| **Karen Rempel** | Amostras organizadas **por tipo de entrega**, cada uma com 1 linha de resultado e ferramenta | Sidebar cheia, visual datado, muitos níveis de menu | Case 3 organizado por tipo de tópico (concept / task / reference), com ferramenta em cada amostra |

**Síntese:** os melhores mostram contexto e resultado **antes** do clique e têm pouco menu. Nenhum deles é forte em tipografia e movimento: é aí que o site da Nicole se diferencia.

## 4.2 Especificação de UI → no canvas

**O canvas aprovado é a fonte da verdade para a construção.** Este plano não descreve telas, layouts, componentes nem valores: para isso, abrir o canvas.

**Ordem de precedência quando houver diferença:** 1) telas do canvas (export em `docs/design/`) · 2) `tokens.css` · 3) `HANDOFF.md` · 4) este plano.

| Preciso de… | Onde está |
|---|---|
| Layout da home (desktop, tablet, mobile, escuro) | Canvas › 01 Home |
| Linha de case (`WorkRow`) e seus estados, imagem do case | Canvas › 03 Blocks (T3 e componente) |
| Página de case: hero, grid editorial, ordem das seções, responsivo, escuro | Canvas › 02 Case page (inclui overlay das 12 colunas) |
| Blocos do case (17), regras de uso, limites por case, versões sem imagem | Canvas › 03 Blocks |
| Paleta, escala tipográfica, grid, espaços, foco | Canvas › 04 Style + `tokens.css` |
| Inventário de telas, regras resumidas, decisões | Canvas › 00 Handoff + `HANDOFF.md` |

**Como o Claude Code usa o canvas**
- O Claude Code trabalha com o **export** do canvas em `docs/design/`, não com o canvas ao vivo.
- Mudou algo no canvas → exportar de novo para `docs/design/` e registrar a mudança em `docs/design/DECISOES.md`. Ninguém muda layout direto no código sem passar pelo canvas.
- Se o A2 precisar divergir do canvas (limite técnico, acessibilidade), registra o motivo no handoff e pede ajuste no canvas.

### Comportamento (o canvas não mostra; vale este plano)
- **Breakpoints:** mobile < 768 · tablet 768–1023 · desktop ≥ 1024. Mobile-first.
- **Tema:** claro é o padrão. Escuro pelo botão ◐; segue o sistema na 1ª visita.
- **Links no texto:** sublinhado de 1px, vira bordô no hover. Externos com "↗".
- **Imagens:** proporção fixa, `loading="lazy"` fora da 1ª dobra, `alt` em todas.
- **Carrosséis (mobile):** `scroll-snap`, 1 card por vez, sem autoplay.
- **Vazio / erro:** página 404 escrita como microcopy de portfólio (é uma amostra do trabalho dela).
- **Sem JS:** tudo visível e navegável; animações são só melhoria.
- **Conteúdo:** a mesma frase de resumo por case em todas as telas; telas em PT sempre com legenda EN.
- Regras de motion, larguras intermediárias, acessibilidade de componentes interativos e indexação do staging: seção 4.5.

## 4.3 Etapa no Claude Design (concluída em 03/12/2026)

- **Onde:** Claude Design, com o briefing `DESIGN-BRIEF.md`.
- **Resultado:** direção visual aprovada (seção 4.4). O escopo cresceu durante a etapa: home em desktop, tablet e mobile; case 01 em desktop, tablet, mobile e tema escuro; biblioteca de 17 blocos; prancha de estilo; handoff.
- **Regra (mantida):** o Claude Code **não começa a F2** sem `docs/design/DECISOES.md`. As telas são referência visual; a fonte única de valores é `tokens.css`.
- O canvas é a fonte da verdade visual (seção 4.2). Este plano só registra princípios, comportamento e decisões.

## 4.4 Direção visual aprovada e handoff (03/12/2026)

**Onde estão as coisas**

| O quê | Onde |
|---|---|
| Canvas aprovado (fonte da verdade, ao vivo) | https://claude.ai/artifact/4sYthEV3Wfr6t2v5CFSPLW · slug `1f5a4217-a792-40f0-8cf6-143d1e4f08ab` · abre na página **00 Handoff** |
| Export do canvas no repo (o que o Claude Code usa) | `docs/design/` → `HANDOFF.md`, `tokens.css`, `README.md` e `canvas/` (23 telas `.dc.html` + `canvas.json`) |
| Pacote do export (03/12/2026) | `design-export-2026-12-03.zip`: descompactar na raiz do repo |
| Cópia do handoff no Project | `claude/HANDOFF-design.md` |

> **Se `docs/design/` não existir no repo, ou estiver sem `HANDOFF.md`, `tokens.css` ou `canvas/`: parar e pedir ao Jeff o export do canvas.** Não reconstruir as telas a partir deste plano nem do link.

| Página do canvas | O que tem |
|---|---|
| 00 Handoff | Quadro "Comece por aqui": inventário de telas, tokens, regras, decisões e pendências |
| 01 Home | Desktop (Hero A e B), tablet 834, mobile 390, tema escuro |
| 02 Case page | Case 01 em desktop, overlay de grid, tablet, mobile e tema escuro. Páginas longas vêm em 2 frames ("parte 1" e "parte 2") por causa do limite de 8000px do canvas: é a mesma página |
| 03 Blocks | Blocos 01–17 (desktop e mobile), linha de case em 3 estados, imagem do case, bloco DITA |
| 04 Style | Paleta, escala tipográfica, grid, espaços, componentes |

**Arquivos de handoff (junto com as telas do canvas):**
- `HANDOFF.md`: inventário de telas, tokens, regras, decisões e pendências. Cópia no Project: `claude/HANDOFF-design.md`.
- `tokens.css`: todos os valores em variáveis CSS, claro e escuro. **Fonte única de valores.**

**Decisões tomadas na etapa de design**
- Grifo bordô no hero, sem itálico.
- Título do case a 120px; 88px quando passa de 2 linhas.
- `Showcase` sem limite; a abertura do hero não conta como Showcase.
- Site em inglês; telas em PT com legenda de tradução EN.
- Sem seletor EN/PT até a versão PT existir.
- Home tablet e case no tema escuro fazem parte do escopo.
- Lead de 22px no mobile.
- Ficha do case em 5 colunas (exceção aceita do grid).
- Os 5 blocos novos (Process, Timeline, Callouts, Split, Marginalia) entram na biblioteca.
- Navegação do case: só barra de progresso + Next case (sem índice).
- Construir tudo primeiro; o conteúdo real entra depois (marcado como `[TODO-NICOLE]` e `[PLACEHOLDER]`).
- **Bloco DITA (`DitaSample`) é condicional:** só é construído se o case 3 for de documentação técnica em DITA. Se não for, sai da biblioteca (ver seção 6).
- **Microcopy in context ≠ cases:** são trabalhos menores e avulsos da Nicole, que não aparecem em nenhum case (ver seção 5).

**Ainda em aberto**
1. ~~Hero A ou B~~ → **B** (03/12, ver DECISOES.md).
2. Cases 2 e 3 como projetos pessoais ou não; pode haver mais de 3 cases.
3. Case 3 vai mesmo ser o projeto DITA (Central de Ajuda: Relatório de Despesas)? Define se o `DitaSample` é construído.

**O que o Claude Code faz com isso (antes da F2)**
1. Conferir que `docs/design/` existe com `HANDOFF.md`, `tokens.css` e `canvas/` (vem do zip do export). Se não existir, parar e pedir ao Jeff.
2. Copiar `docs/design/tokens.css` para `src/styles/tokens.css` (dono: A2). `HANDOFF.md` fica em `docs/design/`.
3. Criar `docs/design/DECISOES.md` a partir da lista acima, com o hero escolhido quando houver.
4. A2 confere `DESIGN.md` v2 contra o canvas; A3 monta os componentes a partir dos blocos 01–17 (o `DitaSample` só se o item 3 de "Ainda em aberto" for "sim").

## 4.5 Regras que o canvas não cobre (motion, responsivo, acessibilidade, SEO)

Lacunas encontradas na revisão de 03/12/2026. Valem junto com o canvas e o `HANDOFF.md`.

### Motion
- **Tempos:** os do `HANDOFF.md` (reveal do hero < 600ms, seções sobem 16px, hover bordô 240ms, zoom da imagem 1.03).
- **View Transition home → case:** só o título da linha de case vira o título do case (`view-transition-name` único por case); o resto da página faz cross-fade simples. Navegador sem suporte: navegação normal, sem fallback em JS.
- **Rewrite (animação assinatura):** dispara 1 vez quando o bloco entra na tela; risca o "antes" (~300ms) e digita o "depois" (~40ms por caractere, máx. 1,2s). Não repete ao rolar de volta.
- **Com `prefers-reduced-motion`:** cada animação mostra direto o **estado final**. Rewrite já aparece com o "antes" riscado e o "depois" grifado; reveal e subida das seções não acontecem; hover troca a cor sem varredura; View Transition vira troca instantânea.
- **A4 entrega** uma tabela: animação · gatilho · duração · estado final sem movimento.

### Responsividade
- **Larguras intermediárias (1024–1279px):** o canvas só desenhou 1440. Nessa faixa, usar margem lateral de 40px (igual ao tablet) e manter as 12 colunas. Se o texto corrido ficar com menos de ~55 caracteres por linha, estender o texto até a col. 10.
- **Telas acima de 1440px:** conteúdo para em 1280px, centralizado. Só fundos full-bleed (Insight, Inverted, Showcase, Next case, Contato) e a imagem de abertura vão de ponta a ponta.
- **Menu mobile aberto:** não foi desenhado. A2 define seguindo o canvas (tela cheia, fundo `--color-bg`, links em display grande, fechar com "Close" em texto). Se mudar algo visual, registrar em `DECISOES.md`.
- **A8 testa** em 390, 834, 1024, 1280, 1440 e 1920px.

### Acessibilidade
- **Abas (bloco DITA e filtro da Microcopy):** padrão ARIA de tabs (`role="tablist"`, `tab`, `tabpanel`), setas ←/→ trocam de aba, Tab entra no painel. Sem JS: todos os painéis aparecem empilhados.
- **Menu mobile:** botão com `aria-expanded`; foco preso dentro do menu aberto; Esc fecha e devolve o foco ao botão.
- **Carrossel mobile:** funciona só com rolagem nativa e teclado; mostra "1 / 4"; nenhum conteúdo depende de gesto de arrastar.
- **Textos em PT dentro do site em inglês:** todo trecho em português (strings de tela, antes/depois, XML do DITA) leva `lang="pt-BR"`, para o leitor de tela pronunciar certo. A legenda EN fica ligada ao trecho.
- **Imagens de tela:** `alt` descreve o que a tela mostra e cita a string principal; imagem decorativa com `alt=""`.
- **Barra de progresso:** decorativa (`aria-hidden="true"`).
- **A8 testa** teclado em todas as páginas, VoiceOver (Safari) e NVDA (Firefox), e os dois temas.

### SEO
- **Staging não indexável:** enquanto o site estiver em `nkarolyne.github.io/portfolio/`, todas as páginas levam `<meta name="robots" content="noindex, nofollow">` e o `sitemap` não é publicado. Controlado por variável de ambiente no build (`PUBLIC_INDEXABLE=false`), para a F6 só virar a chave.
- **Canonical** só é gerado quando o domínio final existir.
- **A5 confirma** antes de cada deploy de staging que o `noindex` está presente.

## 5. Esqueleto do site

```
/                      Home (EN)
/work/renner-voice-system/
/work/chatbot-conversation-design/
/work/dita-help-documentation/
/cv/                   página HTML do CV + botão PDF
/404
/pt/…                  espelho PT-BR das mesmas rotas
(estudos/ fica no repo privado nkarolyne/estudos, fora deste repo e do site. Decisão Jeff 04/12)
```

### Home (ordem das seções)
1. **Hero:** headline + subtítulo fixo + CTA "See work" + links CV / LinkedIn / e-mail.
2. **Selected work:** 3 linhas grandes: número, título orientado a problema, resultado em 1 linha, papel, tempo de leitura.
3. **Microcopy in context:** 4–6 **trabalhos menores e avulsos** da Nicole, que **não fazem parte de nenhum case** (ex.: uma mensagem de erro, um estado vazio, um onboarding, uma confirmação, uma mensagem de bot). Cada um em mock CSS com antes/depois e 1 linha de "por quê". Podem ser trabalho real (só o que é público) ou exercício; exercício leva o selo "Exercise". Não repetir exemplos que já aparecem nos cases.
4. **How I work:** 4 blocos curtos: Voice & tone systems · Terminology & glossary · Accessibility & plain language · Localization-ready writing. Um 5º bloco: uso responsável de IA.
5. **About:** foto, 3 frases, formação, idiomas, ferramentas (Figma, Jira, Git, Markdown, DITA/XML, WalkMe).
6. **Contact (painel bordô):** e-mail grande, LinkedIn, CV.

### Navegação
Fixa e mínima: `Work · About (âncora #about da home) · CV · tema` (+ `EN/PT` quando a versão PT existir). Skip-link. No case: barra de progresso e "Next case" no fim. Sem menu de seções.

## 6. Esqueleto dos cases

Regra geral: **escaneável em 60s, lido em 4–5 min.** Cada seção abre com 1 frase de conclusão em destaque. A forma visual de cada seção sai da **biblioteca de blocos** do canvas (página 03 Blocks).

### Template A — UX Writing / Content Design (cases 1 e 2)
| # | Seção | Conteúdo |
|---|---|---|
| 0 | **Cabeçalho** | Título (problema → resultado), resumo de 2 linhas, ficha: papel, time, período, ferramentas, resultado-chave |
| 1 | Context | Produto, usuário, por que importava para o negócio |
| 2 | Problem | 1 problema concreto, com evidência |
| 3 | My role | O que ela decidiu e fez (verbos de ação) |
| 4 | Research | Testes de compreensão, dados, tickets, heurísticas |
| 5 | **Decisions** | 3–5 decisões com antes/depois + justificativa + alternativa descartada |
| 6 | Solution | Fluxo final, telas com o texto em destaque |
| 7 | Impact | Número, ou feedback, ou "o que eu mediria" |
| 8 | Learnings | O que faria diferente, como escala |
| 9 | Next case | Painel bordô |

### Template B — Technical Writing (case 3)
Cabeçalho → Challenge → Audience & questions → Information architecture (mapa de tópicos, concept/task/reference, reuso) → Process (SME, revisão, Git) → **Sample** (tópico DITA renderizado + fonte XML lado a lado) → Standards (guia de estilo, glossário, a11y, localização) → Impact → Learnings.

**Bloco DITA (`DitaSample`, canvas › 03 Blocks › `DitaBlock.dc.html`):** mostra um tópico real do projeto em duas abas, **Rendered** (como o usuário vê a ajuda) e **XML source** (o código DITA), com etiquetas Concept · Task · Reference. Prova para vagas de User Assistance que ela escreve e estrutura em DITA. **Só existe se o case 3 for o projeto DITA.** Se o case 3 mudar, o case usa o Template A e o bloco não é construído.

### Os 3 cases
| Case | Fonte | Ângulo para SAP/enterprise | Status |
|---|---|---|---|
| **1. Renner: voice, tone and controlled vocabulary at scale** | Trabalho real | Consistência entre squads, terminologia, testes de compreensão | Falta material da Nicole |
| **2. Chatbot: conversation design and error recovery** | Projeto que ela já fez + base Santander | Mensagens de erro, fallback, tom em momentos críticos | Falta material |
| **3. DITA help for an enterprise flow** | Projeto do curso: pasta `central-ajuda-despesas/` (Central de Ajuda: Relatório de Despesas — concept, task, reference, conref, ditamap, HTML gerado) + glossário SAP comentado | In-app help, DITA, docs-as-code | **A confirmar** (seção 4.4). Material inicial existe; falta versão final. Telas em PT com legenda EN |

Cases de estudo levam o selo **"Self-initiated project"**. Nunca apresentar estudo como trabalho real. Se os cases 2 e 3 são de estudo ou não ainda está em aberto (seção 4.4).

## 7. SEO e descoberta por recrutadores

**Expectativa honesta:** recrutador acha a pessoa pelo LinkedIn e depois busca o nome. Metas: (1) dominar a busca pelo nome, (2) aparecer em buscas de cargo + local, (3) converter quem chega pelo LinkedIn.

### Palavras-chave
- **EN:** UX Writer, Content Designer, Senior Content Designer, UX Content Designer, Technical Writer, User Assistance, DITA, voice and tone, microcopy, Brazil, Porto Alegre.
- **PT:** UX Writer, Content Designer, Designer de Conteúdo, Redatora Técnica, tom de voz, vocabulário controlado, Novo Hamburgo, Porto Alegre, RS.

### Checklist técnico
- Domínio com o nome (sugestão: `nicolekarolyne.com` ou `.com.br`). Uma URL canônica por página.
- **Staging sempre com `noindex`** até a F6 (seção 4.5).
- `<title>` ≤ 60: `Nicole Karolyne Gomes — Senior Content Designer & UX Writer`. Description ≤ 155, única por página.
- 1 `h1` por página, headings em ordem, texto real em HTML (nada de texto em imagem).
- `hreflang` en / pt-BR / x-default em todas as páginas. `lang` correto, inclusive nos trechos em PT dentro das páginas EN.
- JSON-LD: `Person` + `ProfilePage` (home), `CreativeWork` + `BreadcrumbList` (cases). `sameAs` → LinkedIn.
- `sitemap-index.xml` (@astrojs/sitemap), `robots.txt` liberado no lançamento, remover todos os `noindex`.
- OG image 1200×630 **por página** (gerada no build), alt em todas as imagens, nomes de arquivo descritivos.
- CV em página HTML indexável + PDF com texto real.
- Pós-lançamento: Google Search Console + Bing, enviar sitemap, link no LinkedIn (Featured + Contact info), assinatura de e-mail, CV.
- Consistência: mesmo título e mesmas palavras em LinkedIn, CV e site.

## 8. Arquitetura técnica

```
/src
  /content/work/{en,pt}/*.mdx     cases (frontmatter tipado)
  /content/microcopy/*.json       mini-cases (trabalhos avulsos, fora dos cases)
  /i18n/{en,pt}.json              strings de UI
  /components/                    Hero, WorkRow, CaseThumb, Rewrite, MetaBar, ReadingProgress, SectionLabel, Mock*, Tabs, MobileMenu, ContactPanel, TranslationCaption, Seo
  /components/blocks/             CaseHero, Prose, Insight, FullImage, ImageText, Gallery, Inverted, BeforeAfter, Stats, Quote, Showcase, Process, Timeline, Callouts, Split, Marginalia, DitaSample (condicional)
  /layouts/                       Base.astro, Case.astro
  /pages/                         index, cv, work/[slug], 404, pt/…
  /styles/tokens.css              única fonte de tokens (vem do handoff do Claude Design)
/public                           fontes, favicon, cv.pdf
/docs                             PLAN.md, DESIGN.md, CONTENT.md, design/ (telas, HANDOFF.md, DECISOES.md), handoff/
/legacy                           site v1 (referência)
```
- Astro 5+, zero framework de UI, TypeScript estrito, MDX, `astro:assets` (AVIF/WebP), `@astrojs/sitemap`, i18n nativo do Astro.
- Deploy: GitHub Actions → Pages. Branch `main` protegida; cada agente trabalha em branch/worktree própria.
- `/estudos` fica no repo **privado** `nkarolyne/estudos`, fora deste repo (público) e do site. Decisão Jeff 04/12.

### 8.1 Repositório e publicação (feito pelo Claude Code)

O repo é da **Nicole**: `https://github.com/nkarolyne/portfolio.git` (já criado). O Claude Code sobe e publica. Ninguém faz push manual.

- **Staging:** `https://nkarolyne.github.io/portfolio/`. Como fica em subpasta, o Astro usa `base: '/portfolio'` até o domínio. **Todo link interno e asset passa por `import.meta.env.BASE_URL`** (nada de `/` fixo), senão quebra no staging. **Sempre com `noindex`** (seção 4.5).
- **Domínio:** ainda não comprado. Quando for: `site` = domínio, remover `base`, adicionar `public/CNAME`, configurar DNS e HTTPS no Pages.
- **Acesso:** antes do primeiro push, testar `git ls-remote origin` e `gh auth status`. Se a conta `nkarolyne` não estiver autenticada, **parar e pedir login** (`gh auth login` na conta dela, ou convite de colaborador Admin para `jefsilvanh88`). Nunca gravar token em arquivo do repo.
- **Autoria dos commits:** `git config user.name "Nicole Karolyne Gomes"` e o e-mail *noreply* do GitHub dela, para os commits contarem no perfil dela.
- **Passos do Claude Code na F0:**
  1. `git remote rename origin legacy-jeff` e `git remote add origin https://github.com/nkarolyne/portfolio.git`
  2. Push de `main` e criação da branch `v2` para o Astro.
  3. Ativar Pages com fonte **GitHub Actions** (`gh api` ou tela de Settings se a API negar).
  4. Workflow `.github/workflows/deploy.yml` (`withastro/action`): build e deploy a cada push em `main`, com `PUBLIC_INDEXABLE=false`.
  5. `astro.config`: `site: 'https://nkarolyne.github.io'` + `base: '/portfolio'` até o domínio.
- **Proteções:** `main` só recebe merge com build verde. `Profile.pdf`, `.agents/` e material bruto da Renner ficam fora do repo (`.gitignore`), porque o repo é **público**.
- **Repo antigo** `jefsilvanh88/nicolegomesux`: arquivar depois do lançamento, para não duplicar conteúdo no Google.

## 9. Agentes

| ID | Agente | Modelo | Faz | Entrega | Skills sugeridas |
|---|---|---|---|---|---|
| **O** | Orquestrador | **Opus** | Lê o plano, escreve o brief de cada agente, valida gates, resolve conflitos, faz merge | `docs/handoff/STATUS.md` | — |
| **A1** | Estrategista de conteúdo | **Opus** | Posicionamento, textos EN da home/about, roteiro e redação dos 3 cases a partir do material bruto | `docs/CONTENT.md`, MDX EN | ux-writing, ux-strategy, slop-stopper |
| **A2** | Diretor de design | **Opus** | Lê `docs/design/` (telas aprovadas no Claude Design, `HANDOFF.md`, `tokens.css`) e transforma em `DESIGN.md` e spec de movimento. Define o que o canvas não desenhou (menu mobile aberto, 1024–1279px) seguindo a seção 4.5. Não redesenha: diverge só com justificativa no handoff | `docs/DESIGN.md` v2, `tokens.css` | frontend-design, impeccable, design-taste-frontend |
| **A3** | Builder Astro | **Sonnet** | Scaffold, layouts, componentes, content collections, i18n, deploy, `lang` nos trechos PT | código em `/src`, CI | frontend-design |
| **A4** | Motion e interação | **Sonnet** | Rewrite, scroll-driven, View Transitions, barra de progresso, tabs, menu mobile, carrossel, estado final sem movimento (seção 4.5) | componentes animados + tabela de animações | ui-animation, interaction-design |
| **A5** | SEO e dados estruturados | **Sonnet** | Componente `Seo`, JSON-LD, hreflang, sitemap, OG por página, `noindex` do staging | `Seo.astro`, relatório | — |
| **A6** | Localização PT-BR | **Sonnet** | Traduz EN → PT-BR mantendo a voz; lista dúvidas para a Nicole | MDX PT, `pt.json` | ux-writing |
| **A7** | Assets e tarefas mecânicas | **Haiku** | Otimizar imagens, renomear, rascunho de alt, favicon, checagem de links, migração `/legacy` | `/src/assets`, relatório de links | — |
| **A8** | QA | **Sonnet** (+ Haiku para varreduras) | Lighthouse, axe, contraste de todos os pares, teclado, leitor de tela (VoiceOver e NVDA), larguras da seção 4.5, 2 temas, 2 idiomas, reduced-motion | `docs/handoff/QA.md` | accessibility-audit, web-design-guidelines |
| **A9** | Crítico independente | **Opus** (contexto limpo) | Crítica de design, "teste dos 30s do recrutador", revisão final de texto e fatos | `docs/handoff/CRITIQUE.md` | design-critique, slop-stopper |

### Regras de orquestração
1. **Um dono por arquivo.** A2 é dono de `tokens.css`; A3 dos componentes; A1/A6 do conteúdo. Ninguém edita arquivo de outro agente: pede mudança no handoff.
2. **Contrato de handoff:** cada agente termina escrevendo `docs/handoff/<ID>.md` com: o que fez, arquivos tocados, decisões, pendências, como testar.
3. **Paralelismo permitido:** A1 ∥ A2 (F1) · A3 ∥ A7 (F2) · A4 ∥ A5 (F3) · A6 só depois do EN aprovado.
4. **Nada inventado:** número, citação ou resultado sem fonte da Nicole vira `[TODO-NICOLE]`. O build falha se sobrar `TODO-NICOLE` em página publicada.
5. **A9 nunca vê o processo**, só o resultado. Achados "críticos" bloqueiam o gate.
6. **Gates humanos:** F1 (direção), F3 (case Renner) e F6 (lançamento) precisam do OK de Jeff + Nicole.

## 10. Fases e cronograma

| Fase | Datas | Agentes | Entrega | Gate |
|---|---|---|---|---|
| **F0 Intake** | 16–23/11 | O, A7 | Material da Nicole coletado (seção 11), v1 movido para `/legacy`, repo na conta `nkarolyne` com Pages + CI (seção 8.1) | Checklist da seção 11 ≥ 80% e push de teste publicado **com `noindex`** |
| **F1 Estratégia + direção** | 24–30/11 (direção aprovada em 03/12) | A1 ∥ A2, depois A9 | `CONTENT.md`, `DESIGN.md` v2. **A direção visual foi feita no Claude Design** (seções 4.3 e 4.4) | **OK Jeff + Nicole** nas telas do Claude Design (falta só escolher o hero) |
| **F2 Fundação** | 01–07/12 | A3 ∥ A7, A5 | Astro no ar em staging, home EN completa, CI | Lighthouse ≥ 95, sem erro de build, `noindex` no staging |
| **F3 Case 1 + movimento** | 08–14/12 | A1, A3, A4 ∥ A5, A9 | Case Renner publicado em staging, tabela de animações (seção 4.5) | **OK Nicole** (conteúdo e sigilo) |
| **F4 Cases 2 e 3** | 15–28/12 | A1, A3, A7 | Chatbot e case 3 em staging (`DitaSample` só se o case 3 for DITA) | Sem `TODO-NICOLE` |
| **F5 PT-BR + QA** | 29/12–08/01 | A6, A8, A9 | Espelho `/pt/`, seletor EN/PT na nav, relatório QA zerado (inclui itens da seção 4.5) | 0 críticos, AA nos 2 temas |
| **F6 Lançamento** | 09–12/01 | O, A5 | Domínio, DNS, `PUBLIC_INDEXABLE=true` (remove `noindex`, publica sitemap e canonical), Search Console, LinkedIn | **OK final** |
| Folga | 13–15/01 | — | Ajustes | — |

Risco principal: cases 2 e 3 dependem dos cursos. Se atrasar, lançar com o case 1 + mini-cases e marcar os outros como "Coming soon" **sem link**.

## 11. Briefing pendente (precisa vir da Nicole)

**Geral**
- [ ] Foto profissional (retrato, boa luz, fundo neutro; P&B funciona melhor na paleta)
- [ ] Login do Claude Code na conta GitHub `nkarolyne`, se o teste de acesso falhar (seção 8.1)
- [ ] E-mail *noreply* do GitHub dela (Settings → Emails) para a autoria dos commits
- [ ] Domínio escolhido e comprado
- [ ] Confirmar cargo e data: Senior Content Designer, Lojas Renner
- [ ] CV final em inglês (PDF com texto real)
- [ ] Headline preferida (A ou B)
- [ ] Cases 2 e 3: projetos pessoais ou não
- [ ] Case 3 vai ser o projeto DITA? (define o bloco `DitaSample`)

**Case 1 — Renner**
- [ ] Qual projeto específico contar (1 só)
- [ ] Problema inicial e como foi percebido
- [ ] 3–5 exemplos de antes/depois (texto exato, com tradução EN)
- [ ] Como foram os testes de compreensão (método, nº de pessoas, achados)
- [ ] Resultado: número autorizado, ou feedback, ou adoção (quantos squads usam)
- [ ] O que pode ser mostrado: lista de telas autorizadas
- [ ] Trechos do Manual de Tom e Voz / Glossário que podem aparecer

**Case 2 — Chatbot**
- [ ] Arquivos do projeto (fluxos, roteiros, prints)
- [ ] Objetivo do bot e público
- [ ] 2–3 diálogos antes/depois, principalmente erro e fallback

**Case 3 — Technical Writing**
- [ ] Tema do projeto final do curso DITA (sugestão: ajuda in-app de um fluxo enterprise, ex. relatório de despesas)
- [ ] Repositório Git com os tópicos
- [ ] Glossário SAP comentado

**Imagens**
- [ ] 1 imagem de capa por case (16:10) para o card da home
- [ ] Telas para os blocos `FullImage`, `ImageText`, `Gallery`, `Showcase`, `Callouts` e `Split` (Renner: só públicas), com as strings-chave para a legenda EN

**Microcopy in context (trabalhos avulsos, fora dos cases)**
- [ ] 4–6 microcopies de que ela mais se orgulha e que **não aparecem nos cases**: texto antes, texto depois, onde estava (tipo de tela) e 1 linha de por quê
- [ ] Para cada um: é trabalho real público ou exercício? (exercício leva o selo "Exercise")

## 12. Definição de pronto

- 3 cases publicados em EN e PT, sem placeholder.
- Home entendida em 30s: quem é, o que faz, onde ver o trabalho (validado pelo A9).
- Lighthouse ≥ 95, WCAG 2.2 AA, funciona sem JS, reduced-motion respeitado (estado final de cada animação, seção 4.5).
- Teclado e leitor de tela OK em tabs, menu mobile e carrossel; trechos em PT com `lang="pt-BR"`.
- Layout OK em 390, 834, 1024, 1280, 1440 e 1920px.
- Indexável, com sitemap enviado e JSON-LD válido (Rich Results Test). Staging nunca foi indexado.
- LinkedIn, CV e site com a mesma headline e os mesmos resultados.
- README atualizado: como rodar, como adicionar um case.

## 13. Prompt de partida para o orquestrador

```
Você é o orquestrador do portfólio da Nicole. Leia docs/PLAN.md inteiro.
Comece pela F0. Para cada agente da fase, escreva um brief com: objetivo,
entradas (arquivos), saída esperada, critérios de aceite e arquivos que ele
pode tocar. Use o modelo indicado na seção 9. Rode em paralelo só o que a
seção 9 permite. Antes da F2, garanta que docs/design/ tem o HANDOFF.md,
o tokens.css, a pasta canvas/ e o DECISOES.md (seção 4.4). Se faltar
algum, pare e peça ao Jeff o export do canvas
(https://claude.ai/artifact/4sYthEV3Wfr6t2v5CFSPLW). Siga também a seção
4.5 (motion, responsivo, acessibilidade e noindex do staging). Ao fim de
cada fase, atualize docs/handoff/STATUS.md e pare nos gates humanos. Nunca
invente dados da Nicole: use [TODO-NICOLE].
```
