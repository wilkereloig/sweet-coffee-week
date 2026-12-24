/* ============================================================================
   Quatro animações de "Como funciona" (Wilker 24/12, no lugar das fotos): o caso
   d'O Maestro Café na Lovers, desenhado por código e pintado em <canvas>.
   O que sai pela borda de um card entra no seguinte (coração, copo, estrelas).
   A história toca uma vez; depois a cena só respira. No computador os quatro
   contam uma história só; no celular cada um começa quando aparece inteiro.
   Clicar repete. Fora da tela nada é desenhado; com movimento reduzido fica o
   quadro final. O desenho mora em docs/manual-marca/motion/ (npm run animacoes).
   ========================================================================= */
const livre = () => new Promise(r => (window.requestIdleCallback ? window.requestIdleCallback(r, { timeout: 400 }) : setTimeout(r, 32)))
/* Montar um desenho ocupa o navegador por uns décimos de segundo: só com a página parada (ou depois de 2,5 s de espera). */
let rolou = 0
const folga = async () => { const ini = performance.now(); while (performance.now() - rolou < 220 && performance.now() - ini < 2500) await new Promise(r => setTimeout(r, 80)); await livre() }
const CENAS = { tema: 'passoTema', combo: 'passoCombo', mesa: 'passoMesa', premio: 'passoPremio' }

export function ligarPassos(lista) {
  const marca = () => { rolou = performance.now() }
  window.addEventListener('scroll', marca, { passive: true })
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lado = () => window.matchMedia('(min-width: 901px)').matches
  const vigias = [], cenas = [...lista.querySelectorAll('[data-cena]')].map(caixa => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas')
    caixa.replaceChildren(svg, tela)
    return { caixa, svg, tela, t: 0, vista: false, anda: false }
  })
  let fim = false, T = 0, antes = 0, rodando = false, quadroN = 0, contou = false

  const vigia = (alvo, fn, op) => { const io = new IntersectionObserver(e => fn(e.at(-1), io), op); io.observe(alvo); vigias.push(io) }
  const pinta = o => { if (!o.palco || fim) return; o.cena.render(Math.max(0, Math.min(o.t, o.cena.DUR)), T); o.palco.pinta() }
  const quadro = agora => {
    const d = Math.min(0.1, (agora - antes) / 1000); antes = agora
    if (fim || !cenas.some(o => o.vista && o.palco)) { rodando = false; return }
    T += d; quadroN++
    cenas.forEach((o, i) => {
      if (o.anda) o.t += d
      const parada = o.t <= 0 || o.t > o.cena?.DUR // esperando a vez ou só respirando: meia velocidade de quadros basta
      if (o.vista && (!parada || (quadroN + i) % 2)) pinta(o)
    })
    requestAnimationFrame(quadro)
  }
  const liga = () => { if (rodando || calmo || fim) return; rodando = true; antes = performance.now(); requestAnimationFrame(quadro) }
  const conta = (o, espera = 0) => { o.t = -espera; o.anda = true; liga() }
  const historia = () => { if (contou) return; contou = true; let ini = 0; cenas.forEach((o, i) => { if (i) ini += cenas[i - 1].cena.liga.sai + 0.05 - o.cena.liga.entra; conta(o, ini) }) }

  const monta = async () => {
    const M = await import('./passos-lovers.gerado.js')
    for (const o of cenas) {
      await folga(); if (fim) return
      o.cena = M[CENAS[o.caixa.dataset.cena]](o.svg)
      const palco = await M.palco(o.svg, o.tela, { ...o.cena, render: t => o.cena.render(t, t) }, { teto: 1e9 })
      if (fim) return
      o.palco = palco; if (calmo) o.t = o.cena.DUR
      pinta(o); o.caixa.dataset.pronta = ''
      vigia(o.caixa, e => { o.vista = e.isIntersecting; if (o.vista) { pinta(o); liga() } }, { rootMargin: '40px' })
      if (!calmo && !lado()) vigia(o.caixa, (e, io) => { if (e.isIntersecting) { io.disconnect(); conta(o) } }, { threshold: 0.9 })
      let w = o.svg.clientWidth, h = o.svg.clientHeight, espera
      const ro = new ResizeObserver(() => {
        const a = o.svg.clientWidth, b = o.svg.clientHeight; if ((a === w && b === h) || !a || !b) return
        w = a; h = b; clearTimeout(espera); espera = setTimeout(async () => { if (fim) return; await o.palco.assa(Math.max(0, o.t)); pinta(o) }, 180)
      }); ro.observe(o.svg); vigias.push(ro)
    }
    if (!calmo && lado()) vigia(lista, (e, io) => { if (e.isIntersecting) { io.disconnect(); historia() } }, { threshold: 0.5 })
  }
  // o desenho só é baixado e montado quando a seção está a três telas de distância
  vigia(lista, (e, io) => { if (e.isIntersecting) { io.disconnect(); monta().catch(erro => { if (import.meta.env.DEV) console.error(erro) }) } }, { rootMargin: '300% 0px' })
  const repete = e => { const o = cenas.find(c => c.caixa.contains(e.target)); if (o?.palco && !calmo) conta(o) }
  lista.addEventListener('click', repete)
  return () => { fim = true; window.removeEventListener('scroll', marca); vigias.forEach(v => v.disconnect()); lista.removeEventListener('click', repete) }
}
