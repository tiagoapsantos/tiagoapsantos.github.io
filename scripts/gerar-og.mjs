// Gera as imagens de partilha (og:image, 1200×630) dos estudos de caso em public/images/og/<chave>.jpg,
// a partir da primeira captura de cada projeto e do nome do projeto. Uma imagem por projeto, usada em PT e EN.
// Uso: node scripts/gerar-og.mjs   (precisa do Playwright e do Microsoft Edge, como scripts/cv/gerar-cv.mjs;
// com o Playwright noutra pasta: $env:PLAYWRIGHT_DE='<pasta>\package.json')
import { createRequire } from 'node:module'
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
const require = createRequire(process.env.PLAYWRIGHT_DE || import.meta.url)
const { chromium } = require('@playwright/test')

const RAIZ = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1')), '..')
const PUBLICO = path.join(RAIZ, 'public')
const DESTINO = path.join(PUBLICO, 'images', 'og')
const url = (p) => pathToFileURL(path.join(PUBLICO, p)).href
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// As mesmas fontes locais do site (@font-face no início de global.css), com caminhos de ficheiro.
const css = readFileSync(path.join(RAIZ, 'src', 'styles', 'global.css'), 'utf8')
const fontes = (css.match(/@font-face\s*{[^}]*}/g) ?? []).join('\n').replace(/url\(\/fonts\//g, `url(${url('fonts/')}`)

// Projetos com estudo de caso, a partir dos ficheiros PT (a imagem e o nome são iguais em EN).
const pasta = path.join(RAIZ, 'src', 'content', 'projects', 'pt')
const projetos = readdirSync(pasta).filter((f) => f.endsWith('.md')).map((f) => {
  const fm = readFileSync(path.join(pasta, f), 'utf8').replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? ''
  const campo = (k) => fm.match(new RegExp('^' + k + ':\\s*(.+)$', 'm'))?.[1].trim().replace(/^"(.*)"$/, '$1')
  return {
    chave: campo('translationKey') ?? f.replace(/\.md$/, ''),
    nome: (campo('title') ?? '').split(' — ')[0],
    captura: fm.match(/^\s+- src:\s*(\S+)/m)?.[1],
    estudo: campo('caseStudy') === 'true',
  }
}).filter((p) => p.estudo && p.captura)

const html = (p) => `<!doctype html><html><head><meta charset="utf-8"><style>
${fontes}
* { box-sizing: border-box; }
html, body { margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; position: relative; background: #171c1a; color: #f3f0e7; font-family: 'DM Sans', sans-serif; }
.texto { position: absolute; left: 72px; top: 0; bottom: 0; width: 430px; display: flex; flex-direction: column; justify-content: center; }
.marca { display: flex; align-items: center; gap: 14px; font: 700 26px/1 'Space Grotesk', sans-serif; letter-spacing: -.045em; }
.marca img { width: 44px; height: 44px; }
.rotulo { margin: 64px 0 18px; color: #f17659; font: 500 15px/1 'DM Mono', monospace; letter-spacing: .28em; text-transform: uppercase; }
h1 { margin: 0; font: 600 ${p.nome.length > 14 ? 60 : 72}px/1.02 'Space Grotesk', sans-serif; letter-spacing: -.055em; text-wrap: balance; }
.captura { position: absolute; left: 548px; top: 72px; width: 700px; height: 486px; border: 1px solid #3a423e; background: #202624 url('${url(p.captura.replace(/^\/+/, ''))}') left top / cover no-repeat; box-shadow: 0 24px 60px rgba(0, 0, 0, .45); }
.linha { position: absolute; left: 72px; bottom: 72px; width: 58px; height: 4px; background: #f17659; }
</style></head><body>
<div class="texto"><div class="marca"><img src="${url('images/brand/navbar-logo.png')}" alt="">Tiago Santos</div>
<p class="rotulo">Portfolio</p><h1>${esc(p.nome)}</h1></div>
<div class="captura"></div><div class="linha"></div>
</body></html>`

mkdirSync(DESTINO, { recursive: true })
const temp = path.join(tmpdir(), 'gerar-og-' + process.pid)
mkdirSync(temp, { recursive: true })
const b = await chromium.launch({ channel: 'msedge', headless: true })
const pagina = await b.newPage({ viewport: { width: 1200, height: 630 } })
for (const p of projetos) {
  const ficheiro = path.join(temp, p.chave + '.html')
  writeFileSync(ficheiro, html(p))
  await pagina.goto(pathToFileURL(ficheiro).href, { waitUntil: 'load' })
  await pagina.evaluate(() => document.fonts.ready)
  await pagina.screenshot({ path: path.join(DESTINO, p.chave + '.jpg'), type: 'jpeg', quality: 88 })
  console.log('og', p.chave, '←', p.captura)
}
await b.close()
rmSync(temp, { recursive: true, force: true })
