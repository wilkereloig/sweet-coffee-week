/* ============================================================================
   Toca uma cena desenhada por código sobre a imagem (ou a cor) que já está na página.
   O desenho é montado com a página já livre e entra por cima, no mesmo lugar. A história
   toca uma vez e depois a cena só respira. Fora da tela nada é desenhado. Com movimento
   reduzido, o desenho fica no último quadro. Com economia de dados e no aparelho que não
   dá conta, só a imagem parada; na cena sem imagem (`soDesenho`), o próprio desenho entra parado.
   Quem conduz pode ser a página, e não o relógio (abertura da Home): a cena traz `segue(t, d)`, que diz o novo
   instante, `falta(t)`, se ainda tem para onde ir, e `inicio()`, de onde começa; `valor()` avisa que a rolagem andou.
   Usos: abertura do Guia (provaGuia.js), app do Guia (pages/guia/Cena.jsx), as aberturas da Home e de
   Quero participar (aberturas.js) e as cenas do meio das páginas (components/blocos/CenaDesenhada.jsx).
   ========================================================================= */
const espera = ms => new Promise(r => setTimeout(r, ms))
/* Devolve a vez à página quando a montagem já ocupou uns 16 ms seguidos: rolar e tocar continuam respondendo. */
const emPartes = (parou) => {
  let desde = performance.now()
  return async () => {
    if (performance.now() - desde < 16) return
    await (window.scheduler?.yield?.() ?? espera(0))
    if (parou()) throw new Error('cena desligada durante a montagem')
    desde = performance.now()
  }
}
const livre = () => new Promise(r => (window.requestIdleCallback ? window.requestIdleCallback(r, { timeout: 600 }) : setTimeout(r, 60)))
const MINIMO = 24 // quadros por segundo; abaixo disso a cena engasga e a imagem parada fica melhor
const DESCANSO = 14 // no celular, a cena para de respirar depois disto (bateria); a que tem mais a mostrar traz o próprio `descanso`

/* Montar o desenho trava um aparelho lento por mais de um segundo: uma conta curta diz antes se vale a pena. */
export function aparelhoLento() {
  let menor = Infinity, x = 0
  for (let v = 0; v < 3; v++) { const t = performance.now(); for (let i = 1; i < 2e5; i++) x += Math.sqrt(i) * Math.sin(i + v); menor = Math.min(menor, performance.now() - t) }
  return menor > 14 || x === 0
}

/* `importar` traz o desenho e `criar(modulo, svg)` monta a cena; `aoTocar(sim)` diz se há o que pausar;
   `aoDesistir()` avisa que fica só a imagem parada. `jaNaTela` é a cena da abertura: não espera a página inteira
   carregar e monta em partes (`criar` recebe `cede`); `antes` é o que ela espera acabar na tela para começar.
   `soDesenho` é a cena sem imagem parada: também monta em partes, e a história só começa com um bom pedaço dela à vista. */
export function ligarCena(caixa, { importar, criar, aoTocar = () => {}, aoDesistir = () => {}, jaNaTela = false, soDesenho = false, antes: primeiro }) {
  const poupa = Boolean(navigator.connection?.saveData)
  if (poupa && !soDesenho) { aoDesistir(); return null }
  let calmo = poupa || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const celular = window.matchMedia('(max-width: 900px)').matches
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas')
  let cena, palco, t = 0, T = 0, antes = 0, vista = true, parada = false, quieta = calmo, fim = false, rodando = false, n = 0, conta = 0, lentas = 0, solta = false, relogio = 0, acordou = 0, mudou = false

  let k
  const sai = () => { fim = true; clearTimeout(k); io.disconnect(); svg.remove(); tela.remove(); delete caixa.dataset.pronta }
  const pinta = () => { if (palco && !fim) { cena.render(Math.min(t, cena.DUR), T); palco.pinta() } }
  /* Para de vez, com o desenho no lugar; o botão de pausa sai. */
  const descansa = () => { quieta = true; aoTocar(false) }
  /* Não deu conta no meio da história: a tela apaga e volta no último quadro, sem corte. */
  const desiste = () => { if (cena.segue) { sai(); aoTocar(false); aoDesistir(); return } descansa(); delete caixa.dataset.pronta; setTimeout(() => { if (fim) return; t = T = cena.DUR; pinta(); caixa.dataset.pronta = '' }, 460) }
  const quadro = agora => {
    if (celular && T > acordou + cena.DUR + (cena.descanso ?? DESCANSO) && !quieta) descansa()
    if (fim || quieta || !vista || presa()) { rodando = false; return }
    const d = Math.min(0.1, (agora - antes) / 1000); relogio += (agora - antes) / 1000; antes = agora
    t = cena.segue ? cena.segue(t, d) : t + d; n++
    if (!parada) T += d
    if ((cena.falta ? cena.falta(t) : t <= cena.DUR) || n % 2) pinta() // só respirando, meia velocidade de quadros basta
    conta++
    if (relogio > 2.4 && conta) {
      lentas = conta / relogio < MINIMO && (cena.segue || t < 6) ? lentas + 1 : 0
      if (lentas > (cena.segue ? 1 : 0)) { desiste(); return } // a cena da rolagem vive mais: um tropeço só não a derruba
      relogio = 0; conta = 0
    }
    requestAnimationFrame(quadro)
  }
  /* Na pausa a cena não anda sozinha; só a rolagem, que chega por valor(), a leva até o próximo momento. */
  const presa = () => parada && !(solta && cena.falta?.(t))
  const liga = () => { if (rodando || fim || quieta || !vista || !palco || presa()) return; rodando = true; antes = performance.now(); relogio = conta = lentas = 0; requestAnimationFrame(quadro) }
  const io = new IntersectionObserver(e => {
    const { isIntersecting, intersectionRatio, intersectionRect } = e.at(-1)
    vista = isIntersecting && (!soDesenho || t > 0 || intersectionRatio >= 0.35 || intersectionRect.height > window.innerHeight * 0.4)
    liga()
  }, soDesenho ? { threshold: [0, 0.1, 0.2, 0.35, 0.5] } : undefined)

  const monta = async () => {
    if (!jaNaTela && document.readyState !== 'complete') await new Promise(r => window.addEventListener('load', r, { once: true }))
    await livre(); if (fim) return
    if (aparelhoLento()) { if (!soDesenho) { aoDesistir(); return } calmo = quieta = true }
    const vem = importar(); vem.catch(() => {}); await primeiro
    const M = await vem; await livre(); if (fim) return
    caixa.append(svg, tela)
    const cede = jaNaTela || soDesenho ? emPartes(() => fim) : undefined
    cena = await criar(M, svg, cede)
    mudou = false
    const p = await M.palco(svg, tela, { ...cena, render: q => cena.render(q, q) }, { teto: 1e9, cede })
    if (mudou) await p.assa() // a tela girou durante a montagem
    if (fim) return
    palco = p
    if (calmo) t = T = cena.DUR; else if (cena.inicio) t = cena.inicio()
    svg.dataset.pronta = ''
    cena.pronta?.()
    await palco.em(t); if (fim) return
    pinta(); caixa.dataset.pronta = ''
    if (calmo) return
    io.observe(caixa)
    await espera(420); if (fim) return
    aoTocar(true); liga()
  }
  monta().catch(erro => { if (fim) return; if (import.meta.env.DEV) console.error(erro); delete caixa.dataset.pronta; aoDesistir() })

  return {
    pausar(sim) { parada = sim; solta = false; liga() },
    /* A cena responde à tela (a caixa de docinhos recebe quantas casas estão guardadas; a entrada, qual cenário mostrar). */
    valor(v) {
      solta = true
      if (!palco || fim) return
      cena.valor?.(v, T)
      if (calmo) { T += 9; pinta() } else { const dormia = quieta; acordou = T; quieta = false; if (dormia) aoTocar(true); liga() }
    },
    /* O lugar da cena mudou: refaz o desenho na medida nova. */
    refaz() { mudou = true; if (!palco || fim) return; clearTimeout(k); k = setTimeout(async () => {
      if (fim) return
      const capa = tela.cloneNode() // o último quadro cobre a troca de tamanho
      capa.getContext('2d').drawImage(tela, 0, 0); caixa.append(capa)
      try { await palco.assa(Math.min(t, cena.DUR)); pinta() } finally { capa.remove() }
    }, 160) },
    desliga: sai,
  }
}
