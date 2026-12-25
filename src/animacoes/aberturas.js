/* ============================================================================
   As duas aberturas desenhadas (Wilker, 25/12/2026):
   · servida: Natal servida em cima de um bolo, de dia (Home);
   · sentados: três pessoas à mesa, à noite, e a xícara de quem chega (Quero participar).
   O céu, a mesa e o título já estão na página, em CSS; a cena começa pelo que chega à mesa.
   O motor é o cenaGuia.js; o desenho mora em docs/manual-marca/motion/hero/ (npm run animacoes).
   ========================================================================= */
import { ligarCena } from './cenaGuia'

const celular = () => window.matchMedia('(max-width: 900px)').matches

/* `de` = o ponto da história em que a mesa já está posta; `depois` = a cor da faixa que vem embaixo da toalha. */
const CENAS = {
  servida: { importar: () => import('./hero-servida.gerado.js'), criar: 'heroServida', de: 0.6, depois: () => (celular() ? 'creme' : 'roxo') },
  sentados: { importar: () => import('./hero-sentados.gerado.js'), criar: 'heroSentados', de: 0.78, depois: () => 'ciano' },
}

/** Liga a cena em `caixa`, depois de `antes` (o selo abrindo). O desenho acompanha o mouse; `olhar(-1 a 1)` faz o mesmo para o teclado. */
export function ligarAbertura(caixa, nome, avisos, antes) {
  const { importar, criar, de, depois } = CENAS[nome]
  let alvo = 0, andando = false
  const olhar = (v) => { alvo = v }
  const mouse = (e) => { if (e.pointerType === 'mouse') olhar((e.clientX / window.innerWidth) * 2 - 1) }
  window.addEventListener('pointermove', mouse, { passive: true })
  const cena = ligarCena(caixa, {
    ...avisos, importar, jaNaTela: true, antes,
    criar: async (M, svg, cede) => {
      const c = await M[criar](svg, { aberta: true, depois: depois(), cede })
      return {
        ...c, DUR: c.DUR - de, pronta: () => { andando = true },
        render: (t, T) => { if (andando) c.B.mira = (c.B.mira || 0) + (alvo - (c.B.mira || 0)) * 0.07; c.render(t + de, T + de) },
      }
    },
  })
  return {
    olhar,
    pausar: (sim) => cena?.pausar(sim),
    refaz: () => cena?.refaz(),
    desliga: () => { window.removeEventListener('pointermove', mouse); cena?.desliga() },
  }
}

/* A onda do selo, em pontos: serve de recorte. */
const selo = (cx, cy, r) => {
  const n = 40, a = (0.1 * 2 * Math.PI * r) / n, p = []
  for (let i = 0; i < n * 6; i++) { const v = (2 * Math.PI * i) / (n * 6), R = r - a + a * Math.cos(n * v); p.push(`${(cx + R * Math.cos(v)).toFixed(1)}px ${(cy + R * Math.sin(v)).toFixed(1)}px`) }
  return `polygon(${p.join()})`
}
let abriu = false
/** Na primeira página aberta, a cena aparece de dentro do selo, que cresce até cobrir a tela. Só uma vez.
    Devolve a promessa do fim, ou null se não abriu assim. */
export function abrirNoSelo(el, x, y) {
  const primeira = !abriu && performance.now() < 12000
  abriu = true
  if (!primeira || !el.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  const w = el.clientWidth, h = el.clientHeight, r = 1.12 * Math.hypot(Math.max(x, w - x), Math.max(y, h - y))
  return el.animate([{ clipPath: selo(x, y, 1) }, { clipPath: selo(x, y, r) }], { duration: 950, easing: 'cubic-bezier(.55, 0, .3, 1)' }).finished.catch(() => {})
}
