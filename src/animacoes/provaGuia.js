/* ============================================================================
   Abertura do Guia da Doçura (proposta aprovada pelo Wilker em 24/12): Dora, da
   equipe, prova o bolo e anota; Téo, o confeiteiro, espera e tenta espiar.
   A página abre com a imagem parada; o desenho é montado com a página já livre e
   entra por cima, no mesmo lugar. A história toca uma vez (8,4 s) e depois a cena
   só respira. Fora da tela nada é desenhado. Com movimento reduzido, o desenho fica no
   último quadro. Com economia de dados e no aparelho que não dá conta, só a imagem.
   O desenho mora em docs/manual-marca/motion/guia-prova/ (npm run animacoes).
   ========================================================================= */
const espera = ms => new Promise(r => setTimeout(r, ms))
const livre = () => new Promise(r => (window.requestIdleCallback ? window.requestIdleCallback(r, { timeout: 600 }) : setTimeout(r, 60)))
const MINIMO = 24 // quadros por segundo; abaixo disso a cena engasga e a imagem parada fica melhor
const DESCANSO = 14 // no celular, a cena para de respirar depois disto (bateria)

/* Montar o desenho trava um aparelho lento por mais de um segundo: uma conta curta diz antes se vale a pena. */
export function aparelhoLento() {
  let menor = Infinity, x = 0
  for (let v = 0; v < 3; v++) { const t = performance.now(); for (let i = 1; i < 2e5; i++) x += Math.sqrt(i) * Math.sin(i + v); menor = Math.min(menor, performance.now() - t) }
  return menor > 14 || x === 0
}

export function ligarProva(caixa, { acao, aoTocar }) {
  if (navigator.connection?.saveData) return null
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const celular = window.matchMedia('(max-width: 900px)').matches
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas')
  let cena, palco, t = 0, T = 0, antes = 0, vista = true, parada = false, quieta = calmo, fim = false, rodando = false, n = 0, conta = 0, relogio = 0

  const pinta = () => { if (palco && !fim) { cena.render(Math.min(t, cena.DUR), T); palco.pinta() } }
  /* Para de vez, com o desenho no lugar; o botão de pausa sai. */
  const descansa = () => { quieta = true; aoTocar(false) }
  /* Não deu conta no meio da história: a tela apaga e volta no último quadro, sem corte. */
  const desiste = () => { descansa(); delete caixa.dataset.pronta; setTimeout(() => { if (fim) return; t = T = cena.DUR; pinta(); caixa.dataset.pronta = '' }, 460) }
  const quadro = agora => {
    if (celular && t > cena.DUR + DESCANSO && !quieta) descansa()
    if (fim || parada || quieta || !vista) { rodando = false; return }
    const d = Math.min(0.1, (agora - antes) / 1000); relogio += (agora - antes) / 1000; antes = agora
    t += d; T += d; n++
    if (t <= cena.DUR || n % 2) pinta() // só respirando, meia velocidade de quadros basta
    conta++
    if (relogio > 2.4 && conta) { if (conta / relogio < MINIMO && t < 6) { desiste(); return } relogio = 0; conta = 0 }
    requestAnimationFrame(quadro)
  }
  const liga = () => { if (rodando || fim || parada || quieta || !vista || !palco) return; rodando = true; antes = performance.now(); relogio = 0; conta = 0; requestAnimationFrame(quadro) }
  const io = new IntersectionObserver(e => { vista = e.at(-1).isIntersecting; liga() })

  const monta = async () => {
    if (document.readyState !== 'complete') await new Promise(r => window.addEventListener('load', r, { once: true }))
    await livre(); if (fim || aparelhoLento()) return
    const M = await import('./guia-prova.gerado.js'); await livre(); if (fim) return
    caixa.append(svg, tela)
    cena = M.provaGuia(svg, { acao })
    palco = await M.palco(svg, tela, { ...cena, render: q => cena.render(q, q) }, { teto: 1e9 })
    if (fim) return
    if (calmo) t = T = cena.DUR
    await palco.em(t); if (fim) return
    pinta(); caixa.dataset.pronta = ''
    if (calmo) return
    io.observe(caixa)
    await espera(420); if (fim) return
    aoTocar(true); liga()
  }
  monta().catch(erro => { if (import.meta.env.DEV) console.error(erro); delete caixa.dataset.pronta })

  let k
  return {
    pausar(sim) { parada = sim; liga() },
    /* O lugar da cena mudou: refaz o desenho na medida nova. */
    refaz() { if (!palco || fim) return; clearTimeout(k); k = setTimeout(async () => { if (fim) return; await palco.assa(Math.min(t, cena.DUR)); pinta() }, 160) },
    desliga() { fim = true; clearTimeout(k); io.disconnect(); svg.remove(); tela.remove(); delete caixa.dataset.pronta },
  }
}
