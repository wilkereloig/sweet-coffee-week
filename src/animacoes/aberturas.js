/* ============================================================================
   As duas aberturas desenhadas (Wilker, 25/12/2026):
   · servida: Natal servida em cima de um bolo, de dia (Home). Com `historia`, a rolagem conta o resto da frase (historia.js);
   O céu, a mesa e o título já estão na página, em CSS; a cena começa pelo que chega à mesa. Na Home o bolo já cai em imagem,
   assim que a página abre (Wilker, 25/12: "tá demorando pra iniciar"), e o desenho continua dali, da calda em diante.
   O motor é o cenaGuia.js; o desenho mora em docs/manual-marca/motion/hero/ (npm run animacoes).
   ========================================================================= */
import { ligarCena } from './cenaGuia'
import { ligarHistoria } from './historia'
import { BOLO_ABERTURA } from '../data/imageLibrary'

const celular = () => window.matchMedia('(max-width: 900px)').matches

/* A cor atrás do menu em cada céu; no cinema é a da bambolina. */
const CEU = { amarelo: '#FDBB1A', laranja: '#CF3303', roxo: '#4D257E' }

/* `de` = o ponto da história em que a mesa já está posta; `bolo` = o instante em que ele está parado na mesa, igual ao da imagem que cai; `depois` = a cor da faixa que vem embaixo da toalha. */
const CENAS = {
  servida: { importar: () => import('./hero-servida.gerado.js'), criar: 'heroServida', de: 0.6, bolo: 1.58, depois: () => (celular() ? 'creme' : 'roxo') },
}

/* Quem abre o site pela Home já vem buscando a cena e o bolo enquanto a página monta. */
if (window.location.pathname === '/' && !navigator.connection?.saveData) { CENAS.servida.importar().catch(() => {}); new Image().src = BOLO_ABERTURA.src }

/** Liga a cena em `caixa`, que começa a tocar depois de `antes` (o selo abrindo ou o bolo caindo). O desenho acompanha o mouse; `olhar(-1 a 1)` faz o mesmo para o teclado.
    `quadro`, quando vem, é a abertura contada pela rolagem: a cena corre para a frente até o momento em que a página está. Na volta ela não retrocede (Wilker, 25/12: "não é para
    retroceder, é só para ir para o ponto inicial"): espera a página parar e troca, numa passagem suave (cenaGuia.js). */
export function ligarAbertura(caixa, nome, avisos, antes, quadro) {
  const { importar, criar, de, depois, bolo } = CENAS[nome]
  let alvo = 0, andando = false
  const olhar = (v) => { alvo = v }
  const mouse = (e) => { if (e.pointerType === 'mouse') olhar((e.clientX / window.innerWidth) * 2 - 1) }
  window.addEventListener('pointermove', mouse, { passive: true })
  const historia = quadro && ligarHistoria(quadro, () => cena?.valor())
  /* O céu muda de cor com a cena: o título e o menu precisam contrastar com o que está atrás deles agora. */
  let ditos = ''
  const dizerCeu = (texto, menu) => {
    if (ditos === texto + menu) return
    ditos = texto + menu
    quadro.style.setProperty('--tinta', `var(--scw-${texto === 'roxo' ? 'creme' : 'choco'})`)
    quadro.style.setProperty('--sob-menu', CEU[menu])
    window.dispatchEvent(new Event('scw-fundo'))
  }
  const cena = ligarCena(caixa, {
    ...avisos, ...(historia && { aoDesistir: () => { dizerCeu('amarelo', 'amarelo'); avisos.aoDesistir() } }), importar, jaNaTela: true, antes,
    criar: async (M, svg, cede) => {
      const c = await M[criar](svg, { aberta: true, depois: depois(), cede, historia: Boolean(historia) })
      const conta = historia && (() => {
        /* `ate` = até onde a história já foi montada: no começo, só o primeiro momento. */
        let ate = () => marcos[0]
        const marcos = c.marcos.map((m) => m - de), alvo = () => Math.min(historia.ate(marcos), Math.max(marcos[0], ate()))
        const ceu = (t) => { const { g, f, base, cx, chao, s } = c.B.P, em = (x, y) => c.ceu(t + de, (x - cx) / s, (y - chao) / s); dizerCeu(em(g + 2.2 * f, base - 1.3 * f), em(quadro.clientWidth - 260, 44)) }
        return {
          inicio: () => { const t = bolo - de; ceu(t); return t },
          pede: () => historia.ate(marcos) > marcos[0] + 0.02,
          completa: async (cede) => { await c.completa(cede); return c.FIM - de },
          libera: (f) => { ate = f; cena?.valor() },
          falta: (t) => Math.abs(alvo() - t) > 0.01,
          /* Quem rola depressa não espera a cena inteira: quanto mais longe, mais ela corre. */
          segue: (t, d) => { const falta = alvo() - t, novo = falta > 0 ? t + Math.min(falta, d * (1.1 + Math.max(0, falta - 3.4) * 0.8)) : falta > -0.01 || !historia.parou() ? t : marcos[historia.momento()]; ceu(novo); return novo },
          descanso: 2,
        }
      })()
      return {
        ...c, ...conta, DUR: c.DUR - de, pronta: () => { andando = true },
        // no celular, só congela fora da risada e das piscadas da Eline (os tempos estão em provam.js)
        podeDescansar: (T) => { const p = (T + de + 2) % 6.7; return (T + de) % 9 <= 7.2 && Math.abs(p - 1.2) > 0.15 && Math.abs(p - 5) > 0.15 },
        render: (t, T) => { if (andando) c.B.mira = (c.B.mira || 0) + (alvo - (c.B.mira || 0)) * 0.07; c.render(t + de, T + de) },
      }
    },
  })
  return {
    olhar,
    pausar: (sim) => cena?.pausar(sim),
    refaz: () => cena?.refaz(),
    desliga: () => { window.removeEventListener('pointermove', mouse); historia?.desliga(); cena?.desliga() },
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
  return el.animate([{ clipPath: selo(x, y, 1) }, { clipPath: selo(x, y, r) }], { duration: 800, easing: 'cubic-bezier(.55, 0, .3, 1)' }).finished.catch(() => {})
}
