/* Imagens paradas das aberturas da Home e de Quero participar, tiradas do próprio desenho
   (src/animacoes/hero-*.gerado.js): o último quadro, com fundo transparente, sem o céu e a mesa, que a
   página já desenha. Vão para quem economiza dados ou tem um aparelho que não dá conta da animação.
   Uso: npm run animacoes && node scripts/animacoes/quadros-aberturas.mjs
   Sai também o bolo que cai na mesa quando a Home abre (bolo.webp): o quadro em que o desenho o continua (`bolo`, em src/animacoes/aberturas.js).
   Saída: public/images/aberturas/<cena>-<pc|cel>.webp e, na tela, os números de CENAS_ABERTURA e BOLO_ABERTURA (src/data/imageLibrary.js). */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), pasta = raiz + 'public/images/aberturas/'
const TELAS = { pc: { width: 1440, height: 900, larg: 1500 }, cel: { width: 430, height: 760, larg: 1100 } }
const CENAS = { servida: 'heroServida', sentados: 'heroSentados' }, BOLO = 1.58
mkdirSync(pasta, { recursive: true })

const nav = await chromium.launch()
try {
  const lista = Object.entries(CENAS).flatMap(([nome, criar]) => Object.entries(TELAS).map(([lado, tela]) => ({ nome, criar, lado, saida: `${nome}-${lado}`, ...tela })))
  lista.push({ ...lista[0], saida: 'bolo', larg: 900, so: BOLO })
  await Promise.all(lista.map(async ({ nome, criar, saida, larg, so, width, height }) => {
    const p = await nav.newPage({ viewport: { width, height } }), modulo = readFileSync(`${raiz}src/animacoes/hero-${nome}.gerado.js`, 'utf8')
    await p.route('http://quadros.test/**', (r) => r.fulfill(r.request().url().endsWith('.js') ? { contentType: 'text/javascript', body: modulo } : { contentType: 'text/html', body: '<!doctype html><style>body{margin:0}svg{position:absolute;inset:0;width:100%;height:100%}</style>' }))
    await p.goto('http://quadros.test/')
    const { x, y, w, dado } = await p.evaluate(async ({ criar, larg, so }) => {
      const M = await import('/cena.js'), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); document.body.append(svg)
      const c = await M[criar](svg, { aberta: true, historia: Boolean(so) }); c.render(so || c.DUR, so || c.DUR)
      if (so) { delete c.naMesa; for (let n = c.bolo; n !== svg; n = n.parentNode) [...n.parentNode.children].forEach((q) => q !== n && q.tagName !== 'defs' && q.remove()) } else c.fora().forEach((n) => n.remove())
      // o quadro sai mais largo que a tela: o que encosta na borda não fica cortado em telas maiores
      const { s, cx, chao } = c.B.P, k = 4, L = innerWidth * 1.5, sobra = innerWidth * 0.25, tela = (a, b) => Object.assign(document.createElement('canvas'), { width: a, height: b })
      svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); svg.setAttribute('viewBox', `${-0.25 * c.V.W} 0 ${1.5 * c.V.W} ${c.V.H}`); svg.setAttribute('width', L * k); svg.setAttribute('height', innerHeight * k)
      const g = tela(L * k, innerHeight * k), q = g.getContext('2d')
      const pinta = async () => { const im = new Image(); im.src = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' })); await im.decode(); q.drawImage(im, 0, 0, g.width, g.height) }
      // quem está atrás da mesa é cortado por ela; o que está em cima dela entra depois, inteiro
      if (c.naMesa) { c.naMesa.forEach((n) => n.setAttribute('visibility', 'hidden')); await pinta(); q.clearRect(0, c.B.P.mesa * k, g.width, g.height); svg.setAttribute('visibility', 'hidden'); [...svg.querySelectorAll('clipPath > *'), ...c.naMesa].forEach((n) => n.setAttribute('visibility', 'visible')) }
      await pinta()
      const a = q.getImageData(0, 0, g.width, g.height).data; let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0
      for (let j = 0; j < g.height; j += 2) for (let i = 0; i < g.width; i += 2) if (a[(j * g.width + i) * 4 + 3] > 8) { x0 = Math.min(x0, i); x1 = Math.max(x1, i + 2); y0 = Math.min(y0, j); y1 = Math.max(y1, j + 2) }
      const foto = tela(larg, Math.round(larg * (y1 - y0) / (x1 - x0))), f = foto.getContext('2d'); f.imageSmoothingQuality = 'high'
      f.drawImage(g, x0, y0, x1 - x0, y1 - y0, 0, 0, foto.width, foto.height)
      return { x: (x0 / k - sobra - cx) / s, y: (y0 / k - chao) / s, w: (x1 - x0) / k / s, dado: foto.toDataURL('image/webp', so ? 0.8 : 0.86) }
    }, { criar, larg, so })
    const bytes = Buffer.from(dado.split(',')[1], 'base64')
    writeFileSync(`${pasta}${saida}.webp`, bytes)
    console.log(`${saida}: { x: ${x.toFixed(1)}, y: ${y.toFixed(1)}, w: ${w.toFixed(1)} }  ${Math.round(bytes.length / 1024)} KB`)
    await p.close()
  }))
} finally { await nav.close() }
