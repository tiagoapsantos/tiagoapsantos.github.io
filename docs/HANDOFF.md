# Handoff — Portfolio de Tiago Santos

Actualizado a 29/11/2026, no commit `4790bae` ("Feature Pedro Pires first on homepage and projects"). Este documento serve para continuar o projecto noutra conta ou sessão. Antes de agir, confirmar sempre o estado real com `git status -sb` e `git log --oneline -5`: o que está aqui pode já não ser actual.

## 1. Identificação

- Portfolio profissional bilingue (PT-PT principal, EN em `/en/`) de Tiago Santos: percurso, contacto, CV e projectos com estudos de caso.
- Repositório: `https://github.com/tiagoapsantos/tiagoapsantos.github.io` (branch `main`).
- Site: https://tiagoapsantos.github.io/ — publicado no GitHub Pages pelo workflow `.github/workflows/deploy.yml` a cada push para `main`.
- Pasta local: `E:\Backup-Tiago\Projetos\portfolio` (`E:\Projetos` foi só uma pasta de restauro). O projecto `E:\Backup-Tiago\Projetos\pedro-pires-portfolio` é independente: não o alterar durante tarefas do portfolio.

## 2. Começar noutra conta ou computador

```powershell
git clone https://github.com/tiagoapsantos/tiagoapsantos.github.io.git portfolio
Set-Location portfolio
npm ci
npm run dev
```

- É preciso acesso de escrita ao repositório. Para alterar ficheiros em `.github/workflows/`, as credenciais precisam da permissão `workflow` (com o GitHub CLI: `gh auth login -h github.com -p https -s workflow -w`). Sem ela, o push é recusado.
- Não há variáveis de ambiente nem segredos necessários para compilar.
- Ficheiros que **não** estão no repositório (ficaram só no computador original): `docs/pedro-captures/` (PNG de trabalho de Pedro Pires, ignorados de propósito; as versões WebP publicadas estão em `public/`) e os CVs intermédios `scripts/cv/cv-*.html|png` (regeneráveis com `scripts/cv/gerar-cv.mjs`).

## 3. Arquitectura

- Astro 7.4.13, TypeScript 5.9; geração estática para `dist/`. CI usa Node 24 e `npm ci`.
- `src/pages/` (PT) e `src/pages/en/` (EN): homepage, sobre, contacto, projectos, `404.astro`, `sitemap.xml.ts`. Estudos de caso em `projects/[slug].astro`.
- `src/content/projects/{pt,en}/*.md`: dados e texto de cada projecto (esquema em `src/content.config.ts`). `translationKey` liga os slugs PT/EN.
- `src/data/projects.ts`: consultas, rotas e **ordem** dos projectos (array `order`).
- `src/components/CaseStudy.astro`: página de estudo de caso. Usa automaticamente uma variante `nome-800.webp` (ao lado da imagem original) em `srcset` quando existe.
- `src/layouts/BaseLayout.astro`: metadados, canónico, hreflang; opção `noindex` (usada pela 404).
- `public/`: imagens (`images/projects/`, `galeria/`, `thumbnails/`), vídeo (`videos/capitulo-painel.webm`), fontes WOFF2 locais, favicons, CVs PDF (`cv/`), `robots.txt`.
- `scripts/verify-build.mjs`: verificador da build (páginas, traduções, sitemap, links e recursos locais). Corre também no CI antes do deploy.
- `scripts/cv/gerar-cv.mjs`: gerador dos CVs.

## 4. Projectos (ordem actual)

| # | Projecto | Tipo | Demo pública |
|---|---|---|---|
| 1 | Pedro Pires — Ilustração e Design | Website profissional publicado | Sim |
| 2 | Capítulo | Plataforma web com CMS · pessoal | Sim (estática) |
| 3 | Cartaz | Ferramenta web · pessoal | Sim |
| 4 | Coreto | Plataforma web com CMS · pessoal | Sim |
| 5 | FrameFlow Studio | Demonstração técnica · pessoal | Não (protótipo local) |
| 6 | Smart Clinic Assistant | Demonstração pública · dados fictícios | Sim |
| 7 | Forma & Grão | Demonstração funcional · pessoal | Sim |
| 8 | PRISMA | Demonstração funcional · pessoal | Sim |
| 9 | Pauta | Demonstração funcional · pessoal | Sim |
| 10 | MyJobs | Demonstração funcional · pessoal | Sim |

Pedro Pires é o único trabalho profissional; os restantes são projectos pessoais com dados fictícios. Nunca apresentar demonstrações como clientes reais, nem a assistência de IA no desenvolvimento como integração de IA no produto.

## 5. Trabalho recente (29/11/2026)

Auditoria de optimização e segurança, aplicada e publicada:

- Astro 7.4.2 → 7.4.13 (corrige GHSA-mh32-jxcr-mh9f); `npm audit` sem vulnerabilidades.
- 10 capturas JPG dos estudos de caso convertidas para WebP (1,40 MB → 0,63 MB) e variantes de 800 px para todas as imagens dos estudos de caso.
- Página 404 bilingue (`noindex`) e `robots.txt` com o sitemap.
- Verificador da build no CI (passo "Verify build").
- Vídeo do Capítulo recodificado em VP9 (1,75 MB → 0,62 MB, mesma resolução).

Estado confirmado na altura: build, `tsc --noEmit`, verificador (768 verificações) e deploy com sucesso; HTTPS obrigatório e HSTS activos.

Depois disso foram feitos três commits sobre Pedro Pires (novas capturas, miniatura e destaque como projecto 1), não revistos nesta auditoria.

## 6. Pendentes conhecidos

- `README.md` está desactualizado: ainda fala de sete projectos e de capturas de Pedro Pires de 28/10 com dimensões antigas. Actualizar apenas se o utilizador pedir.
- Sem CSP (o GitHub Pages não permite cabeçalhos; uma CSP em `<meta>` exigiria hash do script inline da página de projectos). Decisão: não aplicar por agora.
- Cerca de 270 KB de imagens sem referência em `public/images/` (ex.: `brand/navbar-logo.png|webp`, `projects/capitulo-cms.webp`, `pedro-pires/home-720.webp`). Não apagar sem confirmar com o utilizador.
- WebM (VP9) não toca em iPhones com iOS anterior a 17.4.
- Não verificados: Lighthouse/Core Web Vitals, acessibilidade completa, links externos.

## 7. Validar e publicar

```powershell
npm run build
node node_modules/typescript/bin/tsc --noEmit
node scripts/verify-build.mjs
git -c diff.astextplain.binary=true diff --check
```

Publicar só com autorização explícita: rever o diff, validar, commit em `main` e `git push origin main` (nunca force). Confirmar depois o run do workflow para esse SHA e o site online; não afirmar sucesso enquanto o run estiver em curso.

## 8. Regras a manter

- Preservar nome, logótipo circular e favicons, tipografia, cores, design minimalista, navegação, rodapé e conteúdos aprovados.
- Testar PT e EN e os breakpoints afectados em cada alteração; se o browser não estiver disponível, dizê-lo.
- Não substituir os CVs por versões antigas ou inventadas, nem originais de estudos de caso por miniaturas.
- Não publicar ficheiros de `docs/pedro-captures/` sem autorização.
- Nunca afirmar experiência comercial, resultados ou integrações de IA não comprovados.

**Próxima acção:** clonar, `npm ci`, confirmar o estado Git e perguntar ao utilizador qual é a próxima tarefa concreta.
