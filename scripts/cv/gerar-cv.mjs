// Gera os CV (PT e EN) em PDF A4 a partir de um modelo HTML (o mesmo desenho dos CV anteriores).
// Uso: node scripts/cv/gerar-cv.mjs public/cv   (escreve Tiago_Santos_CV_PT.pdf e Tiago_Santos_CV_EN.pdf)
import { createRequire } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
// Precisa do Playwright e do Microsoft Edge: npm i -D @playwright/test (ou ajustar o caminho abaixo)
const require = createRequire(process.env.PLAYWRIGHT_DE || import.meta.url)
const { chromium } = require('@playwright/test')

const AQUI = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'))
const DESTINO = process.argv[2] || AQUI
const foto = 'data:image/jpeg;base64,' + readFileSync(path.join(AQUI, 'foto.jpg')).toString('base64')
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const CV = {
  PT: {
    lang: 'pt-PT',
    subtitulo: 'Workflows com IA · Marketing digital · Design',
    contacto: 'CONTACTO',
    perfil: ['PERFIL', 'Vários anos de experiência em marketing digital, conteúdos e design gráfico, incluindo a gestão e o reposicionamento de uma clínica. Crio workflows com Claude e Claude Code que agilizam a produção de conteúdo, peças e ferramentas à medida, com critérios de qualidade e revisão definidos por mim.'],
    competencias: ['COMPETÊNCIAS', ['Marketing digital e redes sociais', 'Campanhas pagas no Facebook', 'Identidade visual e design gráfico', 'Comunicação de marca', 'Criação e promoção de eventos', 'Gestão de websites e e-commerce', 'Gestão de operações e atendimento', 'Tradução EN-PT']],
    workflows: ['WORKFLOWS COM IA', 'Claude e Claude Code: desenho de processos, produção de conteúdo e peças, ferramentas à medida, revisão e validação dos resultados.'],
    ferramentas: ['FERRAMENTAS', 'Claude, Claude Code, Adobe, Figma, Canva'],
    idiomas: ['IDIOMAS', ['Português (nativo)', 'Inglês (avançado)', 'Espanhol (intermédio)', 'Francês (básico)']],
    projetos: [
      'PROJETOS EM DESTAQUE',
      [
        ['Pedro Pires — Ilustração e Design', 'Identidade visual e website bilingue criados de raiz para um ilustrador, com 81 obras e galeria por categorias. Implementado com Claude Code e publicado.'],
        ['Capítulo', 'Plataforma para confrarias gastronómicas e a sua federação, com um painel de gestão pensado para utilizadores não técnicos.'],
        ['Cartaz', 'Ferramenta que gera cartaz, publicações, story e texto de um evento a partir de um único formulário, com regras de contraste e legibilidade.'],
      ],
    ],
    experiencia: [
      'EXPERIÊNCIA PROFISSIONAL',
      [
        ['2024–atual | Projetos próprios: design, marketing e workflows com IA', 'Ferramentas e plataformas para o setor associativo (Cartaz, Coreto, Capítulo) e um website publicado para um ilustrador, concebidos e implementados com Claude Code.'],
        ['2020–2022 | Gestor de Conteúdo Digital e Tradutor Freelancer', 'Gestão de backoffice de websites e redes sociais; criação de conteúdos digitais, promocionais e publicitários; tradução de inglês para português.'],
        ['2015–2019 | Clínica ForbabiesBrain | Gestor de Clínica e Marketing', [
          'Reposicionamento do espaço, de clínica de saúde mental para spa de estimulação multissensorial para bebés.',
          'Participação na construção da nova identidade visual e criação da comunicação verbal e visual para explicar aos pais os benefícios para o desenvolvimento cerebral dos bebés.',
          'Gestão do website e da loja online, das redes sociais e das campanhas pagas no Facebook; criação e promoção de eventos e workshops.',
          'Gestão diária da clínica, depois de começar no atendimento ao cliente e como assistente pessoal.',
        ]],
        ['2010–2013 | Gestor de Conteúdo Digital', 'Gestão de backoffice de websites e redes sociais, incluindo conteúdos criativos e publicitários.'],
        ['2009–2010 | Vasco Coutinho — Impressões Gráficas', 'Apoio em diversas tarefas no setor da impressão gráfica.'],
      ],
    ],
    formacao: [
      'FORMAÇÃO',
      [
        ['2023–2024 | Curso Técnico de Comunicação e Marketing', 'Serviços de Formação Profissional do Porto.'],
        ['2005–2008 | Comunicação, Relações Públicas, Informática e Publicidade', 'Escola Profissional Profitecla.'],
      ],
    ],
  },
  EN: {
    lang: 'en',
    subtitulo: 'AI workflows · Digital marketing · Design',
    contacto: 'CONTACT',
    perfil: ['PROFILE', 'Years of experience in digital marketing, content and graphic design, including managing and repositioning a clinic. I build workflows with Claude and Claude Code that speed up the production of content, assets and custom tools, with quality and review criteria I set myself.'],
    competencias: ['SKILLS', ['Digital marketing and social media', 'Paid Facebook campaigns', 'Visual identity and graphic design', 'Brand communication', 'Event creation and promotion', 'Website and e-commerce management', 'Operations and customer service', 'EN-PT translation']],
    workflows: ['AI WORKFLOWS', 'Claude and Claude Code: process design, content and asset production, custom tools, reviewing and validating results.'],
    ferramentas: ['TOOLS', 'Claude, Claude Code, Adobe, Figma, Canva'],
    idiomas: ['LANGUAGES', ['Portuguese (native)', 'English (advanced)', 'Spanish (intermediate)', 'French (basic)']],
    projetos: [
      'SELECTED PROJECTS',
      [
        ['Pedro Pires — Illustration and Design', 'Visual identity and bilingual website created from scratch for an illustrator, with 81 works and a gallery by category. Implemented with Claude Code and published.'],
        ['Capítulo', 'Platform for gastronomic brotherhoods and their federation, with a management panel designed for non-technical users.'],
        ['Cartaz', 'Tool that generates an event’s poster, social posts, story and copy from a single form, with automatic contrast and legibility rules.'],
      ],
    ],
    experiencia: [
      'PROFESSIONAL EXPERIENCE',
      [
        ['2024–present | Own projects: design, marketing and AI workflows', 'Tools and platforms for community associations (Cartaz, Coreto, Capítulo) and a published website for an illustrator, designed and built with Claude Code.'],
        ['2020–2022 | Digital Content Manager and Freelance Translator', 'Website back-office and social media management; digital, promotional and advertising content; translation from English into Portuguese.'],
        ['2015–2019 | ForbabiesBrain Clinic | Clinic Manager and Marketing', [
          'Repositioned the space from a mental health clinic to a multisensory stimulation spa for babies.',
          'Helped build the new visual identity and created the verbal and visual communication explaining to parents the benefits for their babies’ brain development.',
          'Managed the website and online shop, social media and paid Facebook campaigns; created and promoted events, workshops and offers.',
          'Ran the clinic day to day, after starting in customer service and as a personal assistant.',
        ]],
        ['2010–2013 | Digital Content Manager', 'Website back-office and social media management, including creative and advertising content.'],
        ['2009–2010 | Vasco Coutinho — Graphic Printing', 'Support across a range of tasks in the graphic printing sector.'],
      ],
    ],
    formacao: [
      'EDUCATION',
      [
        ['2023–2024 | Technical Course in Communication and Marketing', 'Porto Vocational Training Services.'],
        ['2005–2008 | Communication, Public Relations, IT and Advertising', 'Profitecla Vocational School.'],
      ],
    ],
  },
}

const html = (c) => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>Tiago Santos — CV</title>
<style>
@page { size: A4; margin: 0; }
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Segoe UI', sans-serif; color: #3d4652; }
.pagina { width: 210mm; height: 297mm; padding: 10.5mm 11mm 0 10.5mm; position: relative; }
.topo { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1.1px solid #1f6474; padding-bottom: 5.4mm; }
h1 { margin: 0; font-size: 29pt; font-weight: 700; color: #1b2633; letter-spacing: .3px; line-height: 1.05; }
.sub { margin: 3mm 0 0; font-size: 10.6pt; color: #1f6474; }
.foto { width: 24mm; height: 24mm; border-radius: 50%; object-fit: cover; margin-right: -.5mm; margin-top: 1.4mm; }
.colunas { display: grid; grid-template-columns: 58mm 1fr; column-gap: 9.3mm; margin-top: 7mm; }
h2 { margin: 0 0 2.2mm; font-size: 10.2pt; font-weight: 700; color: #1b2633; }
.esq h2 { margin-top: 5.6mm; } .esq h2:first-child { margin-top: 0; }
.esq p, .esq li { font-size: 9.5pt; line-height: 1.42; margin: 0; }
.esq ul { list-style: none; padding: 0; margin: 0; }
.esq a { color: #1f6474; }
.dir section + section { margin-top: 4.9mm; }
.dir .intro, .dir h3.arial, .dir .arial { font-family: Arial, 'Liberation Sans', sans-serif; }
.dir h2.arial { font-family: Arial, 'Liberation Sans', sans-serif; font-size: 11pt; }
.dir .intro { font-size: 9.8pt; color: #4b5563; margin: 0 0 3.6mm; line-height: 1.38; }
.item { margin-bottom: 3.1mm; }
.item h3 { margin: 0 0 .9mm; font-size: 10.2pt; font-weight: 700; color: #1b2633; }
.item p { margin: 0; font-size: 10.4pt; line-height: 1.36; }
.item ul { margin: 0; padding-left: 4.2mm; }
.item li { font-size: 10.4pt; line-height: 1.36; }
.form p { font-size: 9.5pt; }
</style></head><body><div class="pagina">
<header class="topo"><div><h1>TIAGO SANTOS</h1><p class="sub">${esc(c.subtitulo)}</p></div><img class="foto" src="${foto}" alt=""></header>
<div class="colunas">
<aside class="esq">
<h2>${c.contacto}</h2><ul><li>+351 913 308 219</li><li>tapssantos@gmail.com</li><li>Porto, Portugal</li>
<li><a href="https://tiagoapsantos.github.io/">Portfolio</a></li><li><a href="https://github.com/tiagoapsantos">GitHub</a></li><li><a href="https://www.linkedin.com/in/tiago-ap-santos/">LinkedIn</a></li></ul>
<h2>${c.perfil[0]}</h2><p>${esc(c.perfil[1])}</p>
<h2>${c.competencias[0]}</h2><ul>${c.competencias[1].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
<h2>${c.workflows[0]}</h2><p>${esc(c.workflows[1])}</p>
<h2>${c.ferramentas[0]}</h2><p>${esc(c.ferramentas[1])}</p>
<h2>${c.idiomas[0]}</h2><ul>${c.idiomas[1].map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
</aside>
<main class="dir">
<section><h2 class="arial">${c.projetos[0]}</h2>
${c.projetos[1].map(([t, d]) => `<div class="item"><h3${t.startsWith('Pedro') ? ' class="arial"' : ''}>${esc(t)}</h3><p${t.startsWith('Pedro') ? ' class="arial"' : ''}>${esc(d)}</p></div>`).join('')}</section>
<section><h2>${c.experiencia[0]}</h2>${c.experiencia[1].map(([t, d]) => `<div class="item"><h3>${esc(t)}</h3>${Array.isArray(d) ? `<ul>${d.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(d)}</p>`}</div>`).join('')}</section>
<section class="form"><h2>${c.formacao[0]}</h2>${c.formacao[1].map(([t, d]) => `<div class="item"><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</section>
</main></div></div></body></html>`

const b = await chromium.launch({ channel: 'msedge', headless: true })
const p = await b.newPage()
for (const [lingua, c] of Object.entries(CV)) {
  const h = html(c)
  writeFileSync(path.join(AQUI, `cv-${lingua}.html`), h)
  await p.setContent(h, { waitUntil: 'load' })
  const altura = await p.evaluate(() => document.querySelector('.colunas').getBoundingClientRect().bottom)
  console.log(lingua, 'fim do conteúdo (px, página = 1123):', Math.round(altura))
  await p.pdf({ path: path.join(DESTINO, `Tiago_Santos_CV_${lingua}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true })
  await p.setViewportSize({ width: 794, height: 1123 })
  await p.screenshot({ path: path.join(AQUI, `cv-${lingua}.png`) })
}
await b.close()
