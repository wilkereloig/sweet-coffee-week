/* Imagens paradas das cenas do app do Guia da Doçura, tiradas do próprio desenho (src/animacoes/guia-cenas.gerado.js).
   Uso: npm run animacoes && node scripts/animacoes/quadros-app.mjs [cena cena ...] (sem nome, todas)
   Saída em public/images/guia/app/: <cena>-<pc|cel>.webp = primeiro quadro, antes da animação;
   <cena>-<pc|cel>-fim.webp = último quadro, para quem pede menos movimento ou economia de dados.
   A caixa de docinhos (guardar) tem um quadro só. O pedaço do desenho em cada imagem é o RECORTE,
   o mesmo que a página usa para pôr a imagem no lugar (src/pages/guia/recortes.js). */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'
import { RECORTE } from '../../src/pages/guia/recortes.js'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), pasta = raiz + 'public/images/guia/app/'
const CENAS = { hoje: 'hojeGuia', ocasiao: 'ocasiaoGuia', carimbo: 'carimboGuia', pedido: 'pedidoGuia', saiu: 'saiuGuia', guardar: 'guardarGuia' }, LARGURA = { pc: 1600, cel: 1000 }
const modulo = readFileSync(raiz + 'src/animacoes/guia-cenas.gerado.js', 'utf8'), quadro = readFileSync(raiz + 'src/animacoes/guia-quadro.gerado.js', 'utf8')
mkdirSync(pasta, { recursive: true })

const SO = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(CENAS)
const nav = await chromium.launch()
const tira = async (cena, lado) => {
  const [x, y, w, h] = RECORTE[lado], p = await nav.newPage({ viewport: { width: 1200, height: Math.round(1200 * h / w) }, deviceScaleFactor: 1.5 })
  await p.route('http://quadros.test/**', (r) => {
    const f = new URL(r.request().url()).pathname
    return f === '/cena.js' ? r.fulfill({ contentType: 'text/javascript', body: modulo }) : f === '/quadro.js' ? r.fulfill({ contentType: 'text/javascript', body: quadro })
      : r.fulfill({ contentType: 'text/html', body: '<!doctype html><style>body{margin:0}svg,canvas{position:absolute;inset:0;width:100%;height:100%}svg{visibility:hidden}</style>' })
  })
  await p.goto('http://quadros.test/')
  for (const fim of cena === 'guardar' ? [false] : [false, true]) {
    const dado = await p.evaluate(async ({ cena, nome, lado, fim, alvo, x, y, w, h }) => {
      const M = await import('/cena.js'), { enquadraGuia } = await import('/quadro.js')
      document.body.replaceChildren()
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas'); document.body.append(svg, tela)
      // enquadra o recorte inteiro: acha a escala e a sobra que põem (x, y) no canto
      const W = innerWidth, H = innerHeight, b = enquadraGuia(cena, W, H, { zoom: 1, lado: 0, sobra: 0 }), zoom = (W / w) / b.s, c = enquadraGuia(cena, W, H, { zoom, lado: 0, sobra: 0 }), d = enquadraGuia(cena, W, H, { zoom, lado: 1, sobra: 1 })
      const opcoes = { zoom, lado: (x - c.e) / (d.e - c.e), sobra: (y - c.t) / (d.t - c.t), amplo: lado === 'pc', foto: true }
      const q = await M[nome](svg, opcoes), t = fim ? q.DUR : 0, P = await M.palco(svg, tela, { ...q, render: (v) => q.render(v, v) }, { teto: 1e9 })
      q.pronta?.(); await P.em(t); q.render(t, t); P.pinta()
      const foto = document.createElement('canvas'); foto.width = alvo; foto.height = Math.round(alvo * h / w)
      const f = foto.getContext('2d'); f.imageSmoothingQuality = 'high'; f.drawImage(tela, 0, 0, foto.width, foto.height)
      return foto.toDataURL('image/webp', 0.84)
    }, { cena, nome: CENAS[cena], lado, fim, alvo: LARGURA[lado], x, y, w, h })
    const bytes = Buffer.from(dado.split(',')[1], 'base64'), arquivo = `${cena}-${lado}${fim ? '-fim' : ''}.webp`
    writeFileSync(pasta + arquivo, bytes); console.log(arquivo, Math.round(bytes.length / 1024) + ' KB')
  }
  await p.close()
}
try { for (const lado of ['pc', 'cel']) await Promise.all(SO.map((c) => tira(c, lado))) } finally { await nav.close() }
