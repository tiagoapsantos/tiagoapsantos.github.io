# Handoff para Claude Code — Portfolio de Tiago Santos

Actualizado a 02/12/2026. Estado descrito: commit `b4753e6` («Remove projeto MyJobs do portfólio», 30/11/2026), igual a `origin/main`, com uma alteração por commitar (ver secção 4).

**Antes de qualquer alteração:** correr `git fetch`, `git status -sb` e `git log --oneline -5`. Entretanto posso ter trabalhado no Claude chat (handoff em `E:\Backup-Tiago\HANDOFF-portfolio-claude-chat.md`) e feito commits ou alterações locais. Se o Git não bater com este documento, vale o Git.

## 1. Identificação

- Portfolio profissional bilingue PT-PT (principal) e EN (`/en/`): https://tiagoapsantos.github.io/
- Repositório: `https://github.com/tiagoapsantos/tiagoapsantos.github.io`, branch `main`. Cada push em `main` publica o site (`.github/workflows/deploy.yml`: `npm ci`, build, `verify-build.mjs`, deploy no GitHub Pages).
- Pasta de trabalho: `E:\Backup-Tiago\Projetos\portfolio`. A pasta `E:\Projetos` foi só um restauro temporário e já não existe.
- Projectos relacionados, independentes (não alterar sem instrução): `E:\Backup-Tiago\Projetos\pedro-pires-portfolio` (handoff próprio), `E:\Backup-Tiago\capitulo-cms`, `capitulo-demo`, `cartaz`, `cartaz-app`, `coreto`, `coreto-demo`, `coreto-landing`.

## 2. Regras de trabalho (pedidas pelo Tiago)

- Responder em português europeu.
- Indicar o esforço estimado de cada tarefa.
- Trabalhar num branch (`update/<tema>`) e não directamente em `main`; commit e push só com autorização explícita.
- Qualquer mudança de texto ou rota existe em PT e em EN.
- Nunca inventar resultados, clientes, números, experiência comercial nem integrações de IA. Demonstrações pessoais ficam assinaladas como tal. Pedro Pires é «Publicado», não «cliente».
- Preservar nome, logótipo circular, favicons, tipografia, cores, design minimalista, navegação, rodapé e textos aprovados.
- Testar PT e EN e os tamanhos de ecrã afectados (pelo menos desktop, 768 px e 375 px); se o browser não estiver disponível, dizê-lo.

## 3. Posicionamento (aprovado a 30/11/2026)

- Título: «Designer e marketer com IA no processo.» Desenho e implemento workflows com Claude e Claude Code para produzir mais, mais rápido, sem perder qualidade nem identidade de marca.
- Método «Como trabalho»: problema → processo → Claude executa → Tiago revê e valida.
- A tecnologia é detalhe discreto: nos destaques, o campo `stack` mostra «Construído com Claude Code · …» no rodapé do estudo de caso e o cabeçalho mostra «Competências» em vez de «Tecnologias».
- Pedro Pires: Tiago criou de raiz a identidade visual e o website; as ilustrações são de Pedro Pires.
- Contexto mais amplo (CV, LinkedIn, campanha do Coreto): `E:\Backup-Tiago\HANDOFF-portfolio-e-coreto.md`.

## 4. Estado actual

- **Destaques** (`highlightKeys` em `src/data/projects.ts`): Pedro Pires, Capítulo, Cartaz, Coreto, PRISMA. Cada um tem «Em resumo» / «In short» (Problema, Workflow, Resultado).
- **Outros projetos** (`otherProjectSummaries`, componente `OtherProjects.astro`): FrameFlow Studio, Smart Clinic Assistant, Forma & Grão, Pauta. MyJobs foi retirado a 30/11.
- Imagens de partilha (`og:image` 1200×630) próprias por estudo de caso, geradas por `scripts/gerar-og.mjs`.
- **Por commitar (02/12):** `src/content/projects/en/capitulo.md` troca «brotherhood(s)» por «society/societies» em todo o texto. Rever, validar e decidir se entra.
- Todos os branches locais (`update/*`, `docs/handoff-20261129`) já estão integrados em `main` e podem ser apagados.
- Fora do Git, de propósito: `CLAUDE.md`, `.claude/launch.json` (pré-visualização na porta 4321), `docs/pedro-captures/` (capturas em bruto, ignoradas).

## 5. Pendentes

- Eyebrow da secção de áreas na homepage PT: ainda «Experiência e interesses profissionais» (proposta: «Experiência e contributo»; ver também o EN).
- Por confirmar: nomes das escolas no CV EN no original; espaço entre o título e os botões no cartão 03 da página «Sobre».
- `README.md` desactualizado (sete projectos, capturas antigas de Pedro Pires). Só actualizar se pedido.
- Há dois handoffs no repositório: este e `docs/HANDOFF.md` (29/11, desactualizado). Propor ao Tiago ficar só com um.
- Sem CSP (o GitHub Pages não permite cabeçalhos). Cerca de 270 KB de imagens sem uso em `public/images/`; apagar só com confirmação.
- Não verificados: Lighthouse/Core Web Vitals, acessibilidade completa, links externos.

## 6. Arquitectura

- Astro 7.4.13 + TypeScript 5.9, saída estática em `dist/`. Node local v26; o CI usa Node 24.
- `src/pages/` (PT) e `src/pages/en/` (EN): homepage, sobre, contacto, projectos, `404.astro`, `sitemap.xml.ts`; estudos de caso em `projects/[slug].astro`.
- `src/content/projects/{pt,en}/*.md`: dados e texto (esquema em `src/content.config.ts`); `translationKey` liga PT e EN; `caseStudy: true` cria a página.
- `src/data/projects.ts`: ordem, destaques e outros projectos. O verificador lê `highlightKeys` daqui.
- `src/components/CaseStudy.astro`: usa automaticamente `nome-800.webp` (ao lado da imagem original) em `srcset` quando existe.
- `src/layouts/BaseLayout.astro`: metadados, canónico, hreflang, `og:image`; opção `noindex` (404).
- `public/`: imagens (`images/projects/`, `galeria/`, `thumbnails/`), `videos/capitulo-painel.webm` (VP9), fontes WOFF2 locais, favicons, `cv/` (PDF PT/EN), `robots.txt`.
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

- O Git usa o GitHub CLI como gestor de credenciais (`E:\AI\gh\bin\gh.exe`). Para alterar `.github/workflows/`, o token precisa da permissão `workflow`: `gh auth login -h github.com -p https -s workflow -w`. Num Windows reinstalado, é preciso iniciar sessão de novo.

## 8. Notas técnicas

- **CV:** `scripts/cv/gerar-cv.mjs` gera os PDFs PT/EN de uma página. Precisa de Playwright instalado numa pasta temporária: `$env:PLAYWRIGHT_DE='<pasta>package.json'; node scripts/cv/gerar-cv.mjs public/cv` (Edge, canal `msedge`). No PT o texto está no limite de uma página.
- **Capturas:** Chrome headless com emulação de dispositivo pelo DevTools Protocol (`Emulation.setDeviceMetricsOverride` para 375 px; o `--window-size` não desce abaixo de ~500 px). `scripts/gerar-galeria.mjs` regrava as miniaturas de todos os projectos; repor com `git restore` as que não deviam mudar.
- **Ao mudar a homepage do site Pedro Pires**, actualizar: `pedro-pires/home*.webp`, `pedro-pires/mobile.webp` (e a altura no Markdown PT/EN), `galeria/pedro-pires-home-*.webp` e `thumbnails/pedro-pires/home*.webp`.
- **Imagens novas de estudo de caso:** WebP, com variante `-800.webp` para o `srcset`; conferir dimensões no frontmatter e textos alternativos PT/EN.
- **Vídeo:** recodificar com ffmpeg (instalado via winget, `Gyan.FFmpeg`) em VP9, CRF 36, duas passagens. Apagar o `ffmpeg2pass-0.log` que fica na pasta.

**Próxima acção:** confirmar o estado Git, rever a alteração por commitar em `capitulo.md` e perguntar ao Tiago a próxima tarefa.
