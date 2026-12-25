/* Imagens paradas da abertura do Guia da Doçura, tiradas do próprio desenho (src/animacoes/guia-prova.gerado.js).
   Uso: npm run animacoes && node scripts/animacoes/quadros-prova.mjs
   Saída em public/images/guia/: prova-<pc|cel>.webp = primeiro quadro, o que aparece antes da animação;
   prova-<pc|cel>-fim.webp = último quadro, para quem pede menos movimento. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), pasta = raiz + 'public/images/guia/'
const TELAS = { pc: { width: 1920, height: 1080, saida: 1400 }, cel: { width: 900, height: 1140, saida: 1200 } }
const modulo = readFileSync(raiz + 'src/animacoes/guia-prova.gerado.js', 'utf8'), postura = readFileSync(raiz + 'src/animacoes/guia-postura.gerado.js', 'utf8')
mkdirSync(pasta, { recursive: true })

const nav = await chromium.launch()
try {
  for (const [lado, { saida, ...viewport }] of Object.entries(TELAS)) {
    const p = await nav.newPage({ viewport, deviceScaleFactor: 2 })
    await p.route('http://quadros.test/**', (r) => {
      const f = new URL(r.request().url()).pathname
      return f === '/cena.js' ? r.fulfill({ contentType: 'text/javascript', body: modulo }) : f === '/postura.js' ? r.fulfill({ contentType: 'text/javascript', body: postura })
        : r.fulfill({ contentType: 'text/html', body: '<!doctype html><style>body{margin:0}svg,canvas{position:absolute;inset:0;width:100%;height:100%}svg{visibility:hidden}</style>' })
    })
    await p.goto('http://quadros.test/')
    for (const [nome, fim] of [['', false], ['-fim', true]]) {
      const dado = await p.evaluate(async ({ lado, fim, saida }) => {
        const { palco, provaGuia } = await import('/cena.js'), { posturaProva, QUADRO_PROVA } = await import('/postura.js')
        document.body.replaceChildren()
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas'); document.body.append(svg, tela)
        const c = provaGuia(svg), t = fim ? c.DUR : 0, P = await palco(svg, tela, { ...c, render: (q) => c.render(q, q) }, { teto: 1e9 })
        await P.em(t); c.render(t, t); P.pinta()
        const { s, cx, mesa } = posturaProva(innerWidth, innerHeight), [x, y, w, h] = QUADRO_PROVA[lado], d = tela.width / innerWidth
        const foto = document.createElement('canvas'); foto.width = saida; foto.height = Math.round(saida * h / w)
        const f = foto.getContext('2d'); f.imageSmoothingQuality = 'high'
        f.drawImage(tela, (cx + x * s) * d, (mesa + y * s) * d, w * s * d, h * s * d, 0, 0, foto.width, foto.height)
        return foto.toDataURL('image/webp', 0.84)
      }, { lado, fim, saida })
      const bytes = Buffer.from(dado.split(',')[1], 'base64')
      writeFileSync(`${pasta}prova-${lado}${nome}.webp`, bytes)
      console.log(`prova-${lado}${nome}.webp`, Math.round(bytes.length / 1024) + ' KB')
    }
    await p.close()
  }
} finally { await nav.close() }
