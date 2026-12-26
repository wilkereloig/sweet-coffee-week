/* Imagens paradas do Sweet Awards, tiradas do próprio desenho (docs/manual-marca/motion/cenas-site/premio.js).
   Uso: npm run animacoes && node scripts/animacoes/quadros-premio.mjs
   Saída em public/images/sweet-awards/:
   cortina.webp        metade direita da cortina; a página espelha a esquerda e espreme as duas na largura
   bambolina.webp      um gomo da barra de cima, que se repete
   degrau.webp         a sombra dos degraus do pódio, por cima da cor de cada lugar
   apresentadora.webp  a Eline no púlpito, até o desenho entrar por cima (Cerimonia.jsx) */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), motion = raiz + 'docs/manual-marca/motion/', pasta = raiz + 'public/images/sweet-awards/'
const pecas = 'const CENAS = {};\n' + ['filme-home/rapido.js', 'estilo-ilustracao/traco.js', 'etapas-home/pintura.js', 'filme-home/cenarios.js', 'cenas-site/premio.js'].map((f) => readFileSync(motion + f, 'utf8')).join('\n;\n')
mkdirSync(pasta, { recursive: true })
const nav = await chromium.launch()
const grava = async (p, nome, q) => {
  const png = await p.screenshot({ omitBackground: true })
  const b = Buffer.from((await p.evaluate(async ([b, q]) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', q) }, [png.toString('base64'), q])).split(',')[1], 'base64')
  writeFileSync(pasta + nome, b); console.log(nome, Math.round(b.length / 1024) + ' KB'); await p.close()
}
const peca = async (nome, W, H, escala = 1) => {
  const p = await nav.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: escala }); p.on('pageerror', (e) => { throw e })
  await p.setContent('<!doctype html><style>body{margin:0}svg{position:absolute;inset:0;width:100%;height:100%}</style>'); await p.addScriptTag({ content: pecas })
  await p.evaluate(([nome, W, H]) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', `0 0 ${W} ${H}`); document.body.append(s); PREMIO[nome](G1(s), W, H) }, [nome, W, H])
  await grava(p, `${nome}.webp`, 0.86)
}
const eline = async (W, H, escala) => {
  const p = await nav.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: escala }), modulo = readFileSync(raiz + 'src/animacoes/cena-premio.gerado.js', 'utf8'); p.on('pageerror', (e) => { throw e })
  await p.route('http://quadros.test/**', (r) => r.fulfill(r.request().url().endsWith('.js') ? { contentType: 'text/javascript', body: modulo } : { contentType: 'text/html', body: '<!doctype html><style>body{margin:0}svg,canvas{position:absolute;inset:0;width:100%;height:100%}svg{visibility:hidden}</style>' }))
  await p.goto('http://quadros.test/')
  await p.evaluate(async (instante) => {
    const M = await import('/cena.js'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas'); document.body.append(svg, tela)
    const c = M.criar(svg); c.tamanho(innerWidth, innerHeight); const P = await M.palco(svg, tela, { ...c, render: (t) => c.render(t, t) }, { teto: 1e9 }); if (instante) { c.valor(1); c.render(0, 0); } c.render(instante, instante); P.pinta()
  }, +process.env.INSTANTE || 0)
  await grava(p, process.env.INSTANTE ? 'teste.webp' : 'apresentadora.webp', 0.88)
}
try { await Promise.all([peca('cortina', 760, 1400), peca('bambolina', 180, 150), peca('degrau', 560, 260), eline(520, 900, 1.6)]) } finally { await nav.close() }
