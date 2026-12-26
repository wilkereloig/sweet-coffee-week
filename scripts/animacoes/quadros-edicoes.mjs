/* Imagens paradas dos cenários das edições, tiradas do próprio desenho (docs/manual-marca/motion/edicoes/).
   Uso: npm run animacoes && node scripts/animacoes/quadros-edicoes.mjs [código ...] (sem código, todas)
   Saída em public/images/edicoes/cenarios/:
   <código>-lado.webp   a capa no computador, até o desenho entrar por cima (Cenario.jsx)
   <código>-topo.webp   a capa no celular
   proxima-fim.webp e proxima-faixa.webp   o fim da página, no computador e no celular
   <código>-mini.webp   a prévia da linha dos anos
   objetos.webp         a tira da linha dos anos, um objeto por edição, na ordem delas (Objeto.jsx) */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { CORES_EDICAO, RECORTE_EDICAO } from '../../src/animacoes/edicoes-quadro.gerado.js'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), motion = raiz + 'docs/manual-marca/motion/', pasta = raiz + 'public/images/edicoes/cenarios/'
const LARGURA = { lado: 1600, topo: 900, fim: 1900, faixa: 1200 }, LADO = 144 // lado de cada objeto na tira
const passos = readFileSync(raiz + 'scripts/animacoes/passos.mjs', 'utf8'), lista = passos.match(/const EDICOES = \[([^\]]+)\]/)[1].match(/'[^']+'/g).map((f) => f.slice(1, -1))
const codigo = 'const MAO = {};\n' + ['filme-home/rapido.js', ...lista, 'edicoes/objetos.js'].map((f) => readFileSync(motion + f, 'utf8')).join('\n;\n')
const FIM = 'proxima' // o fim da página: `fim` no computador, `faixa` no celular, sem miniatura nem objeto
const CODIGOS = Object.keys(CORES_EDICAO).filter((c) => c !== FIM).sort((a, b) => a.localeCompare(b, 'pt-BR', { numeric: true })), so = process.argv.slice(2)
mkdirSync(pasta, { recursive: true })

const nav = await chromium.launch()
const pagina = async (largura, altura, escala) => {
  const p = await nav.newPage({ viewport: { width: largura, height: altura }, deviceScaleFactor: escala })
  p.on('pageerror', (e) => { throw e })
  await p.setContent('<!doctype html><style>body{margin:0}svg,canvas{position:absolute;inset:0;width:100%;height:100%}svg{visibility:hidden}</style>')
  await p.addScriptTag({ content: codigo })
  return p
}
const grava = (nome, dado) => { const b = Buffer.from(dado.split(',')[1], 'base64'); writeFileSync(pasta + nome, b); return Math.round(b.length / 1024) }
const capas = async (modo) => {
  const [x, y, w, h] = RECORTE_EDICAO[modo], L = 1000, p = await pagina(L, Math.round(L * h / w), 1.6)
  const daqui = { lado: CODIGOS, topo: CODIGOS, fim: [FIM], faixa: [FIM] }[modo]
  for (const id of so.length ? daqui.filter((c) => so.includes(c)) : daqui) {
    const [grande, mini] = await p.evaluate(async ({ id, modo, x, y, w, h, alvo }) => {
      document.querySelectorAll('svg, canvas').forEach((e) => e.remove())
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas'); document.body.append(svg, tela)
      const M = mundoEdicao(svg, { id, modo }), cam = svg.lastElementChild
      M.tamanho = () => { const q = 1000 / Math.sqrt(innerWidth * innerHeight), s = innerWidth / w; M.V.W = innerWidth * q; M.V.H = innerHeight * q; cam.setAttribute('transform', `scale(${s * q}) translate(${-x} ${-y})`) }
      M.tamanho()
      const P = await palco(svg, tela, { ...M, render: (t) => M.render(t, t) }, { teto: 1e9 }); await P.em(0); M.render(0, 0); P.pinta()
      const corta = (largura, [a, b, c, d], q) => { const z = document.createElement('canvas'); z.width = largura; z.height = Math.round(largura * (d * tela.height) / (c * tela.width)); const f = z.getContext('2d'); f.imageSmoothingQuality = 'high'; f.drawImage(tela, a * tela.width, b * tela.height, c * tela.width, d * tela.height, 0, 0, z.width, z.height); return z.toDataURL('image/webp', q) }
      return [corta(alvo, [0, 0, 1, 1], 0.82), modo === 'lado' ? corta(480, [0.5, 0.377, 0.46, 0.572], 0.8) : null]
    }, { id, modo, x, y, w, h, alvo: LARGURA[modo] })
    console.log(`${id}-${modo}.webp`, grava(`${id}-${modo}.webp`, grande) + ' KB', mini ? `· mini ${grava(`${id}-mini.webp`, mini)} KB` : '')
  }
  await p.close()
}
const tira = async () => {
  const p = await pagina(LADO * CODIGOS.length, LADO, 1)
  await p.evaluate(({ CODIGOS, LADO }) => {
    document.body.style.background = 'transparent'
    const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.style.visibility = 'visible'; s.setAttribute('viewBox', `0 0 ${CODIGOS.length * LADO} ${LADO}`); document.body.append(s)
    const k = LADO / 236; fino(1 / k)
    CODIGOS.forEach((c, i) => { const g = G1(s, { transform: `translate(${(i + 0.5) * LADO} ${LADO - 5}) scale(${k})` }); naEscala(k, () => OBJETOS_EDICAO[c](recorte(g, ret(-117, -230, 234, 234)))) })
  }, { CODIGOS, LADO })
  const png = (await p.screenshot({ omitBackground: true })).toString('base64')
  const dado = await p.evaluate(async (b) => { const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return c.toDataURL('image/webp', 0.86) }, png)
  console.log('objetos.webp', grava('objetos.webp', dado) + ' KB'); await p.close()
}
try { await Promise.all([capas('lado'), capas('topo'), capas('fim'), capas('faixa'), tira()]) } finally { await nav.close() }
