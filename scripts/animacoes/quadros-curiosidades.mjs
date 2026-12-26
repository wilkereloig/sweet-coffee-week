/* Imagens paradas de Curiosidades, tiradas do próprio desenho.
   Uso: npm run animacoes && node scripts/animacoes/quadros-curiosidades.mjs
   Saída em public/images/curiosidades/:
   objetos.webp      a tira das histórias, um objeto por história, na ordem delas (docs/manual-marca/motion/curiosidades/objetos.js)
   bolo-lado.webp    a mesa do jogo, no computador, até o desenho entrar por cima (Mesa.jsx)
   bolo-faixa.webp   a mesma, no celular */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { RECORTE_BOLO } from '../../src/animacoes/bolo-quadro.gerado.js'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), motion = raiz + 'docs/manual-marca/motion/', pasta = raiz + 'public/images/curiosidades/', LADO = 260
const passos = readFileSync(raiz + 'scripts/animacoes/passos.mjs', 'utf8'), lista = passos.match(/const EDICOES = \[([^\]]+)\]/)[1].match(/'[^']+'/g).map((f) => f.slice(1, -1))
const objetos = 'const MAO = {};\n' + ['filme-home/rapido.js', ...lista, 'edicoes/objetos.js', 'curiosidades/objetos.js'].map((f) => readFileSync(motion + f, 'utf8')).join('\n;\n')
mkdirSync(pasta, { recursive: true })
const grava = (nome, dado) => { const b = Buffer.from(dado.split(',')[1], 'base64'); writeFileSync(pasta + nome, b); console.log(nome, Math.round(b.length / 1024) + ' KB') }
const webp = (p, png, q) => p.evaluate(async ([b, q]) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', q) }, [png.toString('base64'), q])

const nav = await chromium.launch()
const tira = async () => {
  const p = await nav.newPage({ viewport: { width: LADO * 12, height: LADO } })
  p.on('pageerror', (e) => { throw e })
  await p.setContent('<!doctype html><style>body{margin:0}svg{position:absolute;inset:0;width:100%;height:100%}</style>'); await p.addScriptTag({ content: objetos })
  const nomes = await p.evaluate((LADO) => {
    const L = Object.keys(OBJETOS_HISTORIA).sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true })), s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('viewBox', `0 0 ${L.length * LADO} ${LADO}`); document.body.append(s)
    const k = LADO / 236; fino(1 / k)
    L.forEach((c, i) => { const g = G1(s, { transform: `translate(${(i + 0.5) * LADO} ${LADO - 6}) scale(${k})` }); naEscala(k, () => OBJETOS_HISTORIA[c](recorte(g, ret(-117, -230, 234, 236)))) }); return L
  }, LADO)
  if (nomes.length !== 12) throw new Error('a tira tem 12 objetos')
  grava('objetos.webp', await webp(p, await p.screenshot({ omitBackground: true }), 0.88)); await p.close()
}
const mesa = async (nome, largura) => {
  const [x, y, w, h] = RECORTE_BOLO[nome], L = 1000, p = await nav.newPage({ viewport: { width: L, height: Math.round(L * h / w) }, deviceScaleFactor: largura / L }), modulo = readFileSync(raiz + 'src/animacoes/cena-bolo.gerado.js', 'utf8')
  p.on('pageerror', (e) => { throw e })
  await p.route('http://quadros.test/**', (r) => r.fulfill(r.request().url().endsWith('.js') ? { contentType: 'text/javascript', body: modulo } : { contentType: 'text/html', body: '<!doctype html><style>body{margin:0}svg,canvas{position:absolute;inset:0;width:100%;height:100%}svg{visibility:hidden}</style>' }))
  await p.goto('http://quadros.test/')
  await p.evaluate(async ({ x, y, w, faixa }) => {
    const M = await import('/cena.js'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas'); document.body.append(svg, tela)
    const c = M.criar(svg, { get: (k) => (k === 'faixa' ? faixa : null) }), cam = svg.lastElementChild, tamanho = c.tamanho
    c.tamanho = (a, b) => { tamanho(a, b); const q = 1000 / Math.sqrt(innerWidth * innerHeight), s = innerWidth / w; c.V.W = innerWidth * q; c.V.H = innerHeight * q; cam.setAttribute('transform', `scale(${s * q}) translate(${-x} ${-y})`) }
    c.tamanho(innerWidth, innerHeight); const P = await M.palco(svg, tela, { ...c, render: (t) => c.render(t, t) }, { teto: 1e9 }); c.pronta(); c.render(1000, 0); P.pinta()
  }, { x, y, w, faixa: nome === 'faixa' ? '1' : null })
  grava(`bolo-${nome}.webp`, await webp(p, await p.screenshot(), 0.84)); await p.close()
}
try { await Promise.all([tira(), mesa('lado', 1500), mesa('faixa', 1400)]) } finally { await nav.close() }
