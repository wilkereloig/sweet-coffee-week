/* As duas cadeiras vazias da abertura de Quero participar, em imagem, do desenho de docs/manual-marca/motion/hero/cadeira.js.
   Uso: node scripts/animacoes/quadros-cadeiras.mjs → public/images/aberturas/cadeira-<casas|marcas>.webp (680 px, fundo transparente). */
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright'

const raiz = fileURLToPath(new URL('../../', import.meta.url)), motion = raiz + 'docs/manual-marca/motion/'
const FONTES = ['estilo-ilustracao/traco.js', 'etapas-home/pintura.js', 'etapas-home/etapas.js', 'pessoas/aprovado/v2/elenco.js', 'pessoas/aprovado/v2/retratos.js', 'pessoas/aprovado/v2/novos.js', 'pessoas/aprovado/v2/gestos.js', 'filme-home/pessoas.js', 'filme-home/pecas.js', 'filme-home/cenarios.js', 'hero/cadeira.js']
const CADEIRAS = { casas: ['ciano', 'creme'], marcas: ['amarelo', 'laranja'] }, L = 680, W = 340, H = 420

const nav = await chromium.launch()
try {
  const p = await nav.newPage()
  await p.setContent('<!doctype html><body></body>')
  for (const f of FONTES) await p.addScriptTag({ path: motion + f })
  for (const [nome, cores] of Object.entries(CADEIRAS)) {
    const dado = await p.evaluate(async ({ cores, L, W, H }) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); document.body.replaceChildren(svg)
      svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); svg.setAttribute('viewBox', `${-W / 2} -216 ${W} ${H}`); svg.setAttribute('width', L * 2); svg.setAttribute('height', (L * 2 * H) / W)
      cadeiraHero(svg, ...cores)
      const im = new Image(); im.src = URL.createObjectURL(new Blob([svg.outerHTML], { type: 'image/svg+xml' })); await im.decode()
      const c = Object.assign(document.createElement('canvas'), { width: L, height: Math.round((L * H) / W) }), q = c.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(im, 0, 0, c.width, c.height)
      return c.toDataURL('image/webp', 0.86)
    }, { cores, L, W, H })
    const bytes = Buffer.from(dado.split(',')[1], 'base64')
    writeFileSync(`${raiz}public/images/aberturas/cadeira-${nome}.webp`, bytes)
    console.log(`cadeira-${nome}.webp ${Math.round(bytes.length / 1024)} KB`)
  }
} finally { await nav.close() }
