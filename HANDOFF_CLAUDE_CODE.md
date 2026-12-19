# Handoff para Claude Code — Portfolio de Tiago Santos

Actualizado a 19/12/2026. Estado descrito: commit `b7f5db2` («chore: update PT and EN CVs to 1-column ATS-friendly layout with photo», 19/12/2026), igual a `origin/main`, sem alterações por commitar além dos ficheiros que ficam fora do Git de propósito (secção 4).

**Antes de qualquer alteração:** correr `git fetch`, `git status -sb` e `git log --oneline -5`. Entretanto posso ter trabalhado no Claude chat (handoff em `E:\Backup-Tiago\HANDOFF-portfolio-claude-chat.md`) e feito commits ou alterações locais. Se o Git não bater com este documento, vale o Git.

## 1. Identificação

- Portfolio profissional bilingue PT-PT (principal) e EN (`/en/`): https://tiagoapsantos.github.io/
- Repositório: `https://github.com/tiagoapsantos/tiagoapsantos.github.io`, branch `main`. Cada push em `main` publica o site (`.github/workflows/deploy.yml`: `npm ci`, build, `verify-build.mjs`, deploy no GitHub Pages).
- Pasta de trabalho: `E:\Backup-Tiago\Projetos\portfolio`. A pasta `E:\Projetos` foi só um restauro temporário e já não existe.
- Projectos relacionados, independentes (não alterar sem instrução): `E:\Backup-Tiago\Projetos\ai-growth-studio` (Growth Lab: https://tiagoapsantos.github.io/ai-growth-studio/), `E:\Backup-Tiago\Projetos\ai-command-center` (Workflow Lab: https://tiagoapsantos.github.io/ai-command-center/), `E:\Backup-Tiago\Projetos\post-studio` (Post Studio: https://tiagoapsantos.github.io/post-studio/), `E:\Backup-Tiago\Projetos\product-stage` (Krono One · Product Stage: https://tiagoapsantos.github.io/product-stage/), `E:\Backup-Tiago\Projetos\pedro-pires-portfolio` (handoff próprio), `E:\Backup-Tiago\Projetos\brief-to-campaign` (https://tiagoapsantos.github.io/brief-to-campaign/), `E:\Backup-Tiago\Projetos\notes-to-report` (https://tiagoapsantos.github.io/notes-to-report/), `E:\Backup-Tiago\capitulo-cms`, `capitulo-demo` (Portal das Confrarias), `cartaz`, `cartaz-app`, `coreto`, `coreto-demo`, `coreto-landing`.

## 2. Regras de trabalho (pedidas pelo Tiago)

- Responder em português europeu.
- Em cada tarefa, passo de plano ou sugestão, indicar só o effort level a pôr no Opus (low, medium ou high). Nunca estimativas em minutos. Poupar tokens sem perder qualidade.
- Mostrar o texto proposto (PT e a tradução EN) antes de o aplicar.
- Usar «vários anos» e nunca um número exacto de anos de experiência.
- Ilustrações geradas com IA são sempre assinaladas como tal no texto.
- Trabalhar num branch (`update/<tema>`) e não directamente em `main`; commit e push só com autorização explícita.
- Qualquer mudança de texto ou rota existe em PT e em EN.
- Nunca inventar resultados, clientes, números, experiência comercial nem integrações de IA. Demonstrações pessoais ficam assinaladas como tal. Pedro Pires é «Publicado», não «cliente».
- Preservar nome, logótipo circular, favicons, tipografia, cores, design minimalista, navegação, rodapé e textos aprovados.
- Testar PT e EN e os tamanhos de ecrã afectados (pelo menos desktop, 768 px e 375 px); se o browser não estiver disponível, dizê-lo.

## 3. Posicionamento (revisto a 03/12/2026)

- Homepage: eyebrow «IA aplicada ao trabalho», título «Uso IA para fazer mais, em menos tempo.» Crio workflows com Claude e Claude Code que fazem o trabalho fluir. O foco é a procura de emprego (commits `969d93a` e `ab32321`, que também mexeram no CV).
- Método «Como trabalho»: problema → processo → Claude executa → Tiago revê e valida.
- A tecnologia é detalhe discreto: nos destaques, o campo `stack` mostra «Construído com Claude Code · …» no rodapé do estudo de caso e o cabeçalho mostra «Competências» em vez de «Tecnologias».
- Pedro Pires: Tiago criou de raiz a identidade visual e o website; as ilustrações são de Pedro Pires.
- Contexto mais amplo (CV, LinkedIn, campanha do Coreto): `E:\Backup-Tiago\HANDOFF-portfolio-e-coreto.md`.

## 4. Estado actual

- **Destaques**, por esta ordem (`highlightKeys` em `src/data/projects.ts`): Pedro Pires (`pedro-pires`, também o destaque grande da homepage), O Último Amolador (`amolador-video`), Workflow Lab (`ai-command-center`), Krono One · Product Stage (`product-stage`), Growth Lab (`ai-growth-studio`), Portal das Confrarias (`capitulo`), Post Studio (`post-studio`), FrameFlow Studio (`frameflow-studio`, com vídeo de exemplo de *O Último Amolador*).
- **Outros projetos** (`otherProjectSummaries`, componente `OtherProjects.astro`): Reposicionamento com IA (`ai-repositioning`), Vídeo Pedro Pires (`pedro-pires-video`), Do Briefing às Peças (`brief-to-campaign`), Notas → Relatório Semanal (`notes-to-report`), PRISMA (`marketing-dashboard`), Cartaz (`cartaz`), Coreto (`coreto`), Smart Clinic Assistant, Forma & Grão, Pauta. MyJobs foi retirado a 30/11.
- **Melhorias de mercado e CV (19/12):** posicionamento em `about.astro` (PT/EN) alinhado a *Marketing Operations, Growth & AI Workflows*; secção «Decisões e revisão» no *Workflow Lab*, *Growth Lab* e *Post Studio* (PT/EN); fluxo *end-to-end* Lead → Triagem IA → Revisão Humana → CRM/Follow-up publicado no *Workflow Lab* (`b477da4`); Matriz de Validação (*Trust Matrix*) publicada no *Growth Lab* (`80d9297`); novos CVs PT e EN (`public/cv/Tiago_Santos_CV_{PT,EN}.pdf`) em 1 coluna ATS, 1 página A4, com foto e sem setas (`b7f5db2`).
- **Melhorias para recrutadores/entrevistas (17/12):** bloco «Em 30 segundos» / «In 30 seconds» em `about.astro`, secção «Como decido e revejo» nos 3 estudos de caso principais (`pedro-pires`, `brief-to-campaign`, `notes-to-report`), secção «Perguntas frequentes» em `contact.astro` e correcções de espaçamento/quebra de e-mail em `global.css`.
- **Estudos de caso em vídeo:**
  - Vídeo Pedro Pires (04/12): 24 s, 16:9 e 9:16, PT/EN, ilustrações do Pedro Pires com autorização. Ficheiros `public/videos/pedro-pires-video(-en).mp4`.
  - O Último Amolador (05/12): livro fictício, 15 s, só 9:16, PT/EN, ilustrações geradas com IA (SVG desenhado pelo Claude Code). Ficheiros `public/videos/amolador-video(-en).mp4`. PT `/projects/video-amolador/`, EN `/en/projects/amolador-video/`.
  - Vídeos verticais: a classe `is-vertical` (quando `video.height > video.width`) limita o vídeo a 80vh no estudo de caso (`CaseStudy.astro`, `case-study.css`) e mostra-o inteiro, com margens escuras, na lista de projetos (`projects/index.astro` PT/EN, `global.css`).
- Imagens de partilha (`og:image` 1200×630) próprias por estudo de caso, geradas por `scripts/gerar-og.mjs`.
- A alteração «brotherhood» → «society» em `capitulo.md` (EN) já está publicada.
- Todos os branches locais `update/*` já estão integrados em `main` e podem ser apagados.
- Fora do Git, de propósito: `CLAUDE.md`, `.claude/launch.json` (pré-visualização na porta 4321), `docs/pedro-captures/` (capturas em bruto, ignoradas).

## 5. Pendentes

- **Vídeos (no FrameFlow Studio, secção 9):** o «Quatro Livros» não agradou ao Tiago e não é para publicar por agora. O Amolador ainda não tem versão 16:9.
- Por confirmar (não revisto desde 02/12): nomes das escolas no CV EN no original.
- Imagens `og:image`: `brief-to-campaign.jpg` e `notes-to-report.jpg` são cópias provisórias de `content-assistant.jpg` (correr `scripts/gerar-og.mjs` quando `@playwright/test` estiver disponível).
- `README.md` desactualizado (sete projectos, capturas antigas de Pedro Pires). Só actualizar se pedido.
- Sem CSP (o GitHub Pages não permite cabeçalhos).
- Não verificados: Lighthouse/Core Web Vitals, acessibilidade completa, links externos.

## 6. Arquitectura

- Astro 7.4.13 + TypeScript 5.9, saída estática em `dist/`. Node local v26; o CI usa Node 24.
- `src/pages/` (PT) e `src/pages/en/` (EN): homepage, sobre, contacto, projectos, `404.astro`, `sitemap.xml.ts`; estudos de caso em `projects/[slug].astro`.
- `src/content/projects/{pt,en}/*.md`: dados e texto (esquema em `src/content.config.ts`); `translationKey` liga PT e EN; `caseStudy: true` cria a página.
- `src/data/projects.ts`: ordem, destaques e outros projectos. O verificador lê `highlightKeys` daqui.
- `src/components/CaseStudy.astro`: usa automaticamente `nome-800.webp` (ao lado da imagem original) em `srcset` quando existe.
- `src/layouts/BaseLayout.astro`: metadados, canónico, hreflang, `og:image`; opção `noindex` (404).
- `public/`: imagens (`images/projects/`, `galeria/`, `thumbnails/`), vídeos (`videos/capitulo-painel.webm` em VP9; `pedro-pires-video*.mp4` e `amolador-video*.mp4` em H.264), fontes WOFF2 locais, favicons, `cv/` (PDF PT/EN), `robots.txt`.
- `scripts/verify-build.mjs`: verifica páginas, traduções, destaques, sitemap, links e recursos locais.

## 7. Comandos (PowerShell)

```powershell
Set-Location -LiteralPath 'E:\Backup-Tiago\Projetos\portfolio'
git fetch
git status -sb
npm ci
npm run dev
```

Validar:

```powershell
npm run build
node node_modules/typescript/bin/tsc --noEmit
node scripts/verify-build.mjs
git -c diff.astextplain.binary=true diff --check
```

O `-c diff.astextplain.binary=true` evita que o `diff --check` trate os PDFs como texto.

Publicar (só com autorização): commit no branch, integrar em `main`, `git push origin main` (nunca force). Confirmar depois o run do workflow para esse SHA e o site online. O GitHub Pages guarda ficheiros em cache 10 minutos.

- O `~/.gitconfig` aponta para o GitHub CLI como gestor de credenciais (`E:\AI\gh\bin\gh.exe`), mas esse ficheiro já não existe e o `git push` normal falha. Usar o Git Credential Manager:

```powershell
git -c "credential.https://github.com.helper=" -c credential.helper=manager push origin main
```

  Na primeira vez abre o login do GitHub no browser; depois fica guardado. Para alterar `.github/workflows/`, o token precisa da permissão `workflow`.

## 8. Notas técnicas

- **CV:** `scripts/cv/gerar-cv.mjs` gera os PDFs PT/EN de uma página. Precisa de Playwright instalado numa pasta temporária: `$env:PLAYWRIGHT_DE='<pasta>package.json'; node scripts/cv/gerar-cv.mjs public/cv` (Edge, canal `msedge`). No PT o texto está no limite de uma página.
- **Capturas:** Chrome headless com emulação de dispositivo pelo DevTools Protocol (`Emulation.setDeviceMetricsOverride` para 375 px; o `--window-size` não desce abaixo de ~500 px). `scripts/gerar-galeria.mjs` regrava as miniaturas de todos os projectos; repor com `git restore` as que não deviam mudar.
- **Ao mudar a homepage do site Pedro Pires**, actualizar: `pedro-pires/home*.webp`, `pedro-pires/mobile.webp` (e a altura no Markdown PT/EN), `galeria/pedro-pires-home-*.webp` e `thumbnails/pedro-pires/home*.webp`.
- **Imagens novas de estudo de caso:** WebP, com variante `-800.webp` para o `srcset`; conferir dimensões no frontmatter e textos alternativos PT/EN.
- **Vídeo:** ffmpeg instalado via winget (`Gyan.FFmpeg`). O painel do Capítulo está em VP9 (CRF 36, duas passagens; apagar o `ffmpeg2pass-0.log`). Os vídeos de estudo de caso em MP4: `ffmpeg -i in.mp4 -an -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -movflags +faststart out.mp4` (cerca de 2 MB por 15–24 s). O vídeo substitui a segunda imagem do frontmatter; a primeira imagem deve ser horizontal (para vídeos verticais, uma composição com fotogramas).
- **Miniaturas da homepage** (só destaques): `public/images/projects/thumbnails/<nome>.webp` 1200×525 e `<nome>-600.webp` 600×263, a partir da primeira imagem.
- `scripts/gerar-og.mjs` e `scripts/gerar-galeria.mjs` regravam as imagens de todos os projectos: repor com `git checkout --` as que não deviam mudar.

## 9. Vídeos no FrameFlow Studio

Os vídeos são feitos em `E:\Backup-Tiago\Projetos\frameflow-studio` (projecto próprio, com `CLAUDE.md` e handoff próprios). Cada entrega fica numa pasta nova em `entregas/`, que está fora do Git (imagens e vídeos privados; a única cópia está no disco `E:`). O código do FrameFlow tem 9 ficheiros alterados sem commit; commit só se o Tiago pedir.

- `entregas/pedro-pires-ilustracao/`: vídeo Pedro Pires (publicado).
- `entregas/o-ultimo-amolador/`: só o `video-1-cinematico.mjs` está aprovado (pastas `cinematico/` e `cinematico-en/`). As direcções de tipografia e colagem não foram aprovadas.
- `entregas/quatro-livros/`: 4 livros fictícios com 12 ilustrações geradas com IA no Figma (gasta créditos de IA do Figma do Tiago: gerar uma imagem de cada vez e mostrar). Vídeo de 45 s feito, mas o Tiago não ficou satisfeito; não publicar.
- `entregas/oito-contos/`: tentativa anterior, rejeitada.
- `entregas/os-dialogos-*`: entregas anteriores do vídeo «Os Diálogos do Pechimperé». Não alterar nem apagar entregas aprovadas.
- Renderizar: `node scripts/render-projeto.cjs <pasta> --force` e `node scripts/criar-frameflow.cjs <pasta> --force`, na raiz do FrameFlow.

**Próxima acção:** confirmar o estado Git e perguntar ao Tiago a próxima tarefa.
