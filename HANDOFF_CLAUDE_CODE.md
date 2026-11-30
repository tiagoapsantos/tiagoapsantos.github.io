# Handoff para Claude Code — Portfolio de Tiago Santos

Actualizado a 29/11/2026 (secções 1, 3, 4, 6 e 7) e a 30/11/2026 (reposicionamento: secções 1, 4 e 8). Este documento distingue **Confirmado** (ficheiros/estado local inspeccionados), **Histórico** (relatos e resultados desta conversa) e **Desconhecido** (não verificado nesta transferência). Voltar a confirmar estado e instruções antes de agir.

## 1. Identificação

- **Confirmado:** `tiago-portfolio`, portfolio profissional bilingue PT-PT/EN de Tiago Santos; apresenta percurso, contacto, CV e projectos com estudos de caso. Objectivo: comunicação profissional clara, sem confundir experiência profissional com demonstrações pessoais.
- **Caminho:** `E:\Backup-Tiago\Projetos\portfolio`. Actualizado a 30/11/2026: a pasta principal é `E:\Backup-Tiago`; `E:\Projetos` foi apenas uma pasta de restauro após uma formatação e não deve ser usada.
- **Git (confirmado a 29/11, após fetch):** `main`, HEAD `4790bae` (`Feature Pedro Pires first on homepage and projects`), igual a `origin/main`; `origin` é `https://github.com/tiagoapsantos/tiagoapsantos.github.io.git`. Branches locais `update/pedro-pires-homepage-captures`, `update/pedro-pires-home-thumbnail` e `update/pedro-pires-first` estão totalmente incluídos em `main` e podem ser apagados.
- **Site:** https://tiagoapsantos.github.io/ ; Astro `site` configurado para esse domínio e `base: '/'`. GitHub Pages é publicado por `.github/workflows/deploy.yml` após push em `main`.

## 2. Arquitectura

- **Confirmado:** Astro 7.4.2 e TypeScript 5.9.3 instalados (`package.json`: `^7.4.2` e `^5.9.3`); Node local v26.13.0, npm 11.20.0. O workflow usa Node 24 e `npm ci`. CSS, componentes Astro, JavaScript/TypeScript e conteúdos Markdown; geração estática para `dist/`.
- `src/pages/`: homepage, sobre, contacto e projectos em PT; `src/pages/en/` contém as versões EN. `projects/[slug].astro` gera estudos de caso; `sitemap.xml.ts` gera sitemap.
- `src/content/projects/{pt,en}/`: dados e textos dos estudos de caso; `src/content.config.ts` define o esquema e `src/data/projects.ts` organiza dados, rotas e traduções. `translationKey` liga slugs diferentes; consultar código para comportamento actual.
- `src/components/`: cabeçalho, rodapé, destaque Pedro Pires e `CaseStudy.astro`. `src/layouts/BaseLayout.astro`: estrutura comum, canónicos, hreflang e metadados sociais. `src/styles/{global,home,case-study}.css`: estilos.
- `public/`: imagens, miniaturas, fontes WOFF2 e licenças, favicons e CVs PT/EN. `scripts/verify-build.mjs`: verificador da build baseado no conteúdo. `docs/`: auditorias e registos; `README.md` explica a execução.
- `package-lock.json` fixa dependências. Não foram identificadas variáveis próprias obrigatórias na pesquisa de `process.env`/`import.meta.env`: usa-se `import.meta.env.BASE_URL` do Astro. Segredos e configurações externas são **desconhecidos**; não presumir que não existam noutros ambientes.

## 3. Histórico de desenvolvimento

- **Histórico desta conversa:** melhoria da Homepage PT/EN, Hero compacto, perfil e contacto; destaque Pedro Pires preservado; cartões com capturas e ligações para demonstração/código quando disponíveis. Estudos de caso tiveram introduções clarificadas, com distinções factuais.
- Adicionados metadados Open Graph/Twitter, canónicos, hreflang, sitemap; alojamento local das fontes DM Sans, DM Mono e Space Grotesk com `font-display: swap` e licenças; optimização de imagens WebP, `srcset` e miniaturas; CVs PT/EN substituídos por versões aprovadas.
- Hero: o utilizador aprovou em desktop uma coluna principal mais larga e assinatura à direita; manter identidade, conteúdo, botões e comportamento responsivo. Galeria Pedro Pires: 78% em desktop, 100% até 700 px, em coluna; alteração mobile aprovada visualmente e publicada no commit `9229e03`.
- Capturas Pedro Pires foram actualizadas após fornecimento de duas imagens reais pelo utilizador; o histórico Git mostra ainda `063751e`, `9e75424` e `f039f20`. **Não assumir que as datas/dimensões do README reflectem as capturas actuais** sem verificar.
- **Confirmado pelo Git actual:** `bc1a277` adicionou FrameFlow Studio; `5b14a09` ajustou contagens do verificador. Não consta desta conversa o processo de desenvolvimento destes commits.
- **Histórico de problemas:** a sandbox do Windows impediu repetidamente o controlo do browser (`helper_unknown_error: setup refresh had errors`). O utilizador aprovou visualmente várias alterações, mas isso não substitui testes de todos os breakpoints. A unidade E: ficou sem espaço durante actualização de uma captura; o ficheiro foi reposto antes de ser actualizado. O `git diff --check` tratou PDFs como texto devido a atributo Git; verificação com `-c diff.astextplain.binary=true` foi usada sem alterar PDFs aprovados.
- **Confirmado (29/11/2026), pedido pelo utilizador e publicado:** após o redesign do site Pedro Pires (banner de cinco tiras), `6a89f41` substituiu as capturas do estudo de caso (`pedro-pires/home.webp` 1425×904, `home-800`, `home-720`, `mobile.webp` 375×4480) e as miniaturas `galeria/pedro-pires-home-{640,1100}.webp`, e actualizou alt PT/EN, altura mobile e a frase sobre a Homepage. `1c1be58` actualizou `thumbnails/pedro-pires/home.webp` (1200×525) e `home-600.webp` (600×263), usadas nos cartões da homepage. `4790bae` pôs `pedro-pires` em primeiro na ordem (`src/data/projects.ts`) e como destaque «DESTAQUE / 01» na homepage PT/EN (`src/pages/index.astro`, `src/pages/en/index.astro`), em vez de Capítulo; `scripts/verify-build.mjs` foi ajustado em conformidade.
- Capturas tiradas com Chrome headless e emulação de dispositivo via DevTools Protocol (o `--window-size` do Chrome headless não desce abaixo de ~500 px; usar `Emulation.setDeviceMetricsOverride` para 375 px). `scripts/gerar-galeria.mjs` regrava as miniaturas de todos os projectos; repor com `git restore` as que não deviam mudar.
- CSS crítico inline e novas dependências não foram introduzidos na optimização de fontes por falta de benefício comprovado. Prioridade da imagem Pedro Pires não foi alterada sem medição que comprovasse ser LCP.

## 4. Estado actual

- **Confirmado a 30/11 (branch `update/reposicionamento`, por commitar):** 5 destaques na grelha (Pedro Pires, Capítulo, Cartaz, Coreto, PRISMA); os outros 5 (FrameFlow Studio, Smart Clinic Assistant, Forma & Grão, Pauta, MyJobs) numa lista «Outros projetos» na homepage e em /projects/, PT e EN. Build, `tsc --noEmit`, `verify-build.mjs` (724 verificações) e `git diff --check` passaram. Ver secção 8.
- **Confirmado a 29/11:** 10 projectos por língua (verificador: 20 páginas de estudo de caso); ordem actual: Pedro Pires, Capítulo, Cartaz, Coreto, FrameFlow Studio, Smart Clinic Assistant e restantes. Build e `verify-build.mjs` (768 verificações) passaram; deploy de `4790bae` confirmado online. A lista abaixo (sete projectos) é anterior e está incompleta.
- **Histórico (README/código antigo):** sete projectos com estudos de caso PT/EN: Pedro Pires, FrameFlow Studio, Smart Clinic Assistant, Forma & Grão, PRISMA, Pauta e MyJobs. Pedro Pires é website profissional; os restantes são projectos pessoais/demonstrações. FrameFlow é descrito como protótipo local sem demo web pública. Não apresentar demonstrações fictícias como clientes reais, nem assistência de IA no desenvolvimento como integração de IA no produto.
- Árvore limpa a 29/11 excepto ficheiros intencionalmente não versionados: este handoff e `.claude/launch.json` (configuração da pré-visualização local, porta 4400). Confirmar com `git status --short`.
- O GitHub Pages serve imagens com `max-age=600`: após publicar, o browser pode mostrar a versão antiga até 10 minutos (Ctrl+F5 resolve).
- **Histórico:** build, TypeScript e `git diff --check` passaram em várias alterações anteriores; o deploy de `9229e03` foi confirmado. Os commits posteriores de FrameFlow/verificador não foram validados nesta transferência. Não inferir o estado actual do deploy a partir de resultados anteriores.
- **Limitações:** browser da ferramenta falhou nesta sessão histórica, impedindo algumas revisões automáticas; utilizador aprovou visualmente alterações específicas. README contém afirmações históricas sobre capturas que podem estar desactualizadas. Saúde actual dos links, acessibilidade completa, métricas e indexação são desconhecidas.
- **Percentagem:** não é possível estimar uma percentagem global credível sem âmbito final, critérios de aceitação e inventário de trabalho pendente. As funcionalidades listadas existem na documentação, mas presença em código não prova funcionamento de todas as rotas.

## 5. Execução e validação (PowerShell)

```powershell
Set-Location -LiteralPath 'E:\Backup-Tiago\Projetos\portfolio'
git status -sb
npm ci
npm run dev
# Abrir o URL indicado no terminal.
npm run build
node node_modules/typescript/bin/tsc --noEmit
node scripts/verify-build.mjs
git diff --check
npm run preview
```

`npm ci` instala dependências e pode substituir `node_modules`; executar apenas quando necessário e autorizado. O projecto não declara um script `test` em `package.json`; o verificador é executado após a build. Os comandos acima não foram executados nesta transferência.

Publicação, apenas quando autorizada: rever diff e ficheiros, executar as validações adequadas, confirmar `main` e `origin`, criar commit solicitado e `git push origin main` sem force. O workflow instala dependências, gera `dist` e faz deploy no GitHub Pages. Confirmar o run correspondente ao SHA e verificar páginas e recursos online; não afirmar sucesso enquanto estiver em fila ou sem confirmação.

Pendentes para uma próxima alteração: executar build/verificador adequados, testar PT/EN e breakpoints afectados; se browser indisponível, declarar limitação. Não repetir testes antigos sem necessidade nem inventar resultados.

## 6. Recursos e relações

- `public/images/brand/`: logótipo original PNG, versão WebP e imagem social; `public/favicon*` são favicons. Preservar identidade.
- `public/images/projects/`: capturas; `pedro-pires/` inclui homepage, galeria e mobile; `thumbnails/` contém variantes da homepage, incluindo 600 px. Ao substituir uma imagem, conferir dimensões, textos alternativos, referências e versões responsivas. Originais de estudos de caso não devem ser substituídos por miniaturas.
- `public/cv/`: PDFs públicos PT/EN com caminhos usados nas ligações. Não substituir por documentos antigos ou inventados.
- `docs/pedro-captures/` existe localmente e é ignorada pelo Git; README descreve-a como capturas de trabalho não publicadas. Não publicar automaticamente ficheiros desta pasta; verificar conteúdo e autorização. `node_modules/`, `dist/`, `.astro/` também são ignorados.
- Ao alterar a Homepage do site Pedro Pires, actualizar aqui: `pedro-pires/home*.webp`, `pedro-pires/mobile.webp` (e altura no Markdown PT/EN), `galeria/pedro-pires-home-*.webp` e `thumbnails/pedro-pires/home*.webp`.
- `E:\Backup-Tiago\Projetos\pedro-pires-portfolio` existe localmente e é projecto independente, com handoff próprio (actualizado a 29/11). Não o modificar durante tarefas do portfolio sem instrução. Os restantes projectos são independentes; caminhos locais não foram confirmados.
- Não foram identificados backups específicos ou ficheiros externos necessários para compilar; disponibilidade/credenciais externas são desconhecidas. Não incluir segredos nem publicar recursos privados.

## 7. Continuidade

0. Indicar sempre o esforço estimado de cada tarefa (pedido explícito do utilizador); responder em português europeu; trabalhar num branch e não em `main` directamente.
1. Ler `README.md`, documentação relevante e instruções locais aplicáveis; executar `git status -sb` e confirmar a branch e pasta antes de qualquer alteração.
2. Confirmar com o utilizador a próxima tarefa concreta. Sem um objectivo novo, não inventar funcionalidades. Considerar rever apenas a eventual desactualização documental das capturas se solicitado.
3. Para uma alteração futura, validar apenas o âmbito afectado, incluindo as versões PT/EN e diferenças entre site profissional e demonstrações. Confirmar resultados do workflow e online apenas se a publicação tiver sido autorizada.

Preservar nome, logótipo circular/favicons, tipografia, cores, design minimalista, navegação, rodapé, conteúdos e os projectos independentes. Restrições anteriores de não fazer commit/push/deploy aplicaram-se às tarefas correspondentes; obter autorização explícita para uma publicação nova. Nunca afirmar experiência comercial, resultados ou integrações de IA não comprovados.

**Próxima acção mínima:** abrir este documento, verificar o estado Git e pedir ao utilizador a próxima tarefa específica; este handoff é documentação, não uma instrução de alteração do produto.

## 8. Reposicionamento (30/11/2026)

- **Posicionamento novo:** designer e marketer que desenha e implementa workflows com IA (Claude e Claude Code). A tecnologia passa a detalhe discreto. Demonstrações continuam assinaladas; não se inventam resultados, clientes nem números.
- **Branch:** `update/reposicionamento`, criado a partir de `main` (`e3deebe`). Nada commitado nem publicado; o utilizador revê primeiro.
- **Homepage PT/EN:** topo, meta, Perfil, secção nova «Como trabalho» / «How I work» (reutiliza `home-area-card` com a classe `home-method`), cabeçalho de projectos, «Áreas que se cruzam» (cartão 02 «Como acrescento valor», etiqueta «02 / CONTRIBUTO»). A grelha tem 4 cartões; o cartão «Todos os projetos» só aparece se a grelha ficar ímpar (regra já existente).
- **Destaques e «Outros projetos»:** `highlightKeys` e `otherProjectSummaries` em `src/data/projects.ts`; componente `src/components/OtherProjects.astro`; estilos no fim de `src/styles/global.css`. O verificador lê `highlightKeys` do mesmo ficheiro.
- **Estudos de caso dos 5 destaques:** `description` e `tags` (competências, não stack) novos; secção inicial «Em resumo» / «In short» (Problema, Workflow, Resultado). Campo novo `stack` em `src/content.config.ts`: quando existe, o cabeçalho mostra «Competências» / «Skills» em vez de «Tecnologias» e o rodapé mostra «Construído com Claude Code · …». Os outros 5 estudos não mudaram.
- **Pedro Pires:** kind «Identidade e website · Publicado»; autoria corrigida em PT/EN e no README: Pedro Pires é autor das ilustrações; Tiago Santos criou de raiz a identidade visual e o website (conceito, design, galeria, implementação com Claude Code, publicação).
- **Sobre PT/EN:** texto novo, mesma estrutura de três cartões.
- **CV:** `scripts/cv/gerar-cv.mjs` com texto novo (retiradas as caixas «Técnicas» e «Interesses profissionais»; grafia AO90). Para caber numa página, no PT cortou-se «automáticas» (Cartaz) e «e promoções» (ForbabiesBrain). Gerado com Playwright instalado numa pasta temporária: `$env:PLAYWRIGHT_DE='<pasta>package.json'; node scripts/cv/gerar-cv.mjs public/cv` (Edge, canal `msedge`). PDFs PT/EN de 1 página.
- **Não mudou:** identidade visual, cores, tipografia, logótipo, layout geral, página de contacto e secção «Próximo passo». O eyebrow «Experiência e interesses profissionais» da secção de áreas ficou como estava.
- **Testes visuais:** preview local (`npm run preview`) verificado em desktop, 768 px e 375 px nas páginas inicial, projectos, sobre e estudo Pedro Pires (sem scroll horizontal). Outras larguras não foram testadas.
