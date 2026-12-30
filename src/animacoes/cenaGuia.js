/* ============================================================================
   Toca uma cena desenhada por código sobre a imagem (ou a cor) que já está na página.
   O desenho é montado com a página já livre e entra por cima, no mesmo lugar. A história
   toca uma vez e depois a cena só respira. Fora da tela nada é desenhado. Com movimento
   reduzido, o desenho fica no último quadro. Com economia de dados e no aparelho que não
   dá conta, só a imagem parada; na cena sem imagem (`soDesenho`), o próprio desenho entra parado.
   Quem conduz pode ser a página, e não o relógio (abertura da Home): a cena traz `segue(t, d)`, que diz o novo
   instante, `falta(t)`, se ainda tem para onde ir, e `inicio()`, de onde começa; `valor()` avisa que a rolagem andou.
   Cena longa entra em duas partes: primeiro só o começo; o resto (`completa`) é montado por trás enquanto ele toca,
   aos poucos, se o aparelho tem folga, e depressa quando a rolagem pede (`pede()`); `libera(ateOnde)` diz até que instante a história já pode ir.
   Usos: abertura do Guia (provaGuia.js), app do Guia (pages/guia/Cena.jsx), as aberturas da Home e de
   Quero participar (aberturas.js) e as cenas do meio das páginas (components/blocos/CenaDesenhada.jsx) e as capas de Edições (pages/edicoes/secoes/Cenario.jsx).
   ========================================================================= */
const espera = ms => new Promise(r => setTimeout(r, ms))
const quadroLivre = () => new Promise(r => { const k = setTimeout(r, 60); requestAnimationFrame(() => { clearTimeout(k); setTimeout(r, 0) }) })
/* O desenho mora numa casa só dele: medir cada peça não obriga o navegador a refazer a conta de estilo da página inteira. */
export function isola(svg) {
  const casa = document.createElement('div')
  casa.style.cssText = 'position:absolute;inset:0;visibility:hidden;pointer-events:none'
  svg.style.cssText = 'display:block;width:100%;height:100%'
  casa.attachShadow({ mode: 'open' }).append(svg)
  return casa
}
/* A abertura monta e toca primeiro; as cenas de mais embaixo esperam esta promessa. */
let ocupada = Promise.resolve(), contando = () => false
export const aberturaPronta = () => ocupada
/* A história da abertura está andando agora? */
export const aberturaConta = () => contando()
/* Devolve a vez à página quando a montagem já ocupou uns 16 ms seguidos: o que está tocando continua andando, um quadro
   entre uma parte e outra, e rolar e tocar continuam respondendo. Onde o quadro custa caro, a parte cresce com ele (`peso`):
   16 ms de trabalho a cada quadro de 200 ms não acabariam nunca. */
export const emPartes = (parou, fatia = 16, peso = 0) => {
  let desde = performance.now(), cota = fatia
  return async () => {
    const agora = performance.now()
    if (agora - desde < cota) return
    await quadroLivre()
    if (parou()) throw new Error('cena desligada durante a montagem')
    desde = performance.now(); cota = Math.max(fatia, Math.min(120, (desde - agora) * peso))
  }
}
const livre = () => new Promise(r => (window.requestIdleCallback ? window.requestIdleCallback(r, { timeout: 600 }) : setTimeout(r, 60)))
const MINIMO = 24 // quadros por segundo; abaixo disso a cena engasga e a imagem parada fica melhor
const DESCANSO = 14 // no celular, a cena para de respirar depois disto (bateria); a que tem mais a mostrar traz o próprio `descanso`

/* Num aparelho lento a montagem demora e a cena engasga: uma conta curta diz antes se vale a pena. */
export function aparelhoLento() {
  let menor = Infinity, x = 0
  for (let v = 0; v < 3; v++) { const t = performance.now(); for (let i = 1; i < 2e5; i++) x += Math.sqrt(i) * Math.sin(i + v); menor = Math.min(menor, performance.now() - t) }
  return menor > 20 || x === 0
}

/* `importar` traz o desenho e `criar(modulo, svg)` monta a cena; `aoTocar(sim)` diz se há o que pausar;
   `aoDesistir()` avisa que fica só a imagem parada. `jaNaTela` é a cena da abertura: não espera a página inteira
   carregar nem ficar livre e monta em partes (`criar` recebe `cede`); `antes` é o que ela espera acabar na tela para
   começar a tocar: a peça que já caiu na mesa, em imagem, que o desenho continua do mesmo ponto.
   `soDesenho` é a cena sem imagem parada: também monta em partes, e a história só começa com um bom pedaço dela à vista.
   `aosPoucos` monta em partes a cena que tem imagem e entra com a página já em uso (as capas de Edições). */
export function ligarCena(caixa, { importar, criar, aoTocar = () => {}, aoDesistir = () => {}, jaNaTela = false, soDesenho = false, aosPoucos = false, antes: primeiro }) {
  const poupa = Boolean(navigator.connection?.saveData)
  if (poupa && !soDesenho) { aoDesistir(); return null }
  let calmo = poupa || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const celular = window.matchMedia('(max-width: 900px)').matches
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas'), casa = isola(svg)
  let livrou = () => {}
  if (jaNaTela) ocupada = new Promise(r => { livrou = r })
  let cena, palco, t = 0, T = 0, antes = 0, vista = true, parada = false, quieta = calmo, fim = false, rodando = false, n = 0, conta = 0, lentas = 0, solta = false, relogio = 0, acordou = 0, mudou = false, montando = false, ritmo = 60

  let k
  if (jaNaTela) contando = () => !fim && vista && !parada && Boolean(palco && cena.falta?.(t))
  const sai = () => { fim = true; livrou(); clearTimeout(k); io.disconnect(); casa.remove(); tela.remove(); delete caixa.dataset.pronta }
  const pinta = () => { if (palco && !fim) { cena.render(Math.min(t, cena.DUR), T); palco.pinta() } }
  /* Para de vez, com o desenho no lugar; o botão de pausa sai. */
  const descansa = () => { pinta(); quieta = true; aoTocar(false) } // pinta antes: quando só respira, um quadro sim, um não
  /* Não deu conta no meio da história: a tela apaga e volta no último quadro, sem corte. */
  const desiste = () => { if (cena.segue) { sai(); aoTocar(false); aoDesistir(); return } descansa(); delete caixa.dataset.pronta; setTimeout(() => { if (fim) return; t = T = cena.DUR; pinta(); caixa.dataset.pronta = '' }, 460) }
  /* A cena que volta para um momento anterior não anda de trás para a frente: o quadro de agora some por cima do novo. */
  const dissolve = () => { const capa = tela.cloneNode(); capa.getContext('2d').drawImage(tela, 0, 0); caixa.append(capa); capa.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-in-out', fill: 'forwards' }).finished.finally(() => capa.remove()) }
  const quadro = agora => {
    if (celular && T > acordou + cena.DUR + (cena.descanso ?? DESCANSO) && !quieta && (cena.podeDescansar?.(T) ?? true)) descansa()
    if (fim || quieta || !vista || presa()) { rodando = false; return }
    const d = Math.min(0.1, (agora - antes) / 1000); ritmo += (Math.min(200, agora - antes) - ritmo) * 0.1; relogio += (agora - antes) / 1000; antes = agora
    const foi = t; t = cena.segue ? cena.segue(t, d) : t + d; n++
    if (t < foi - 0.05) dissolve()
    if (!parada) T += d
    if ((cena.falta ? cena.falta(t) : t <= cena.DUR) || n % 2) pinta() // só respirando, meia velocidade de quadros basta
    conta++
    if (relogio > 2.4 && conta) {
      lentas = !montando && conta / relogio < MINIMO && (cena.segue || t < 6) ? lentas + 1 : 0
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
    if (!jaNaTela) await livre()
    if (fim) return
    if (aparelhoLento()) { if (!soDesenho) { aoDesistir(); return } calmo = quieta = true }
    const M = await importar()
    if (!jaNaTela) await livre()
    if (fim) return
    caixa.append(casa, tela)
    const cede = jaNaTela || soDesenho || aosPoucos ? emPartes(() => fim) : undefined
    cena = await criar(M, svg, cede)
    mudou = false
    const p = await M.palco(svg, tela, { ...cena, render: q => cena.render(q, q) }, { teto: 1e9, cede })
    if (mudou) await p.assa() // a tela girou durante a montagem
    if (fim) return
    palco = p
    if (calmo) t = T = cena.DUR; else if (cena.inicio) t = cena.inicio()
    cena.pronta?.()
    await palco.em(t); await primeiro; if (fim) return
    svg.dataset.pronta = '' // o balcão só avisa a página onde pôr as legendas depois desta marca
    pinta(); caixa.dataset.pronta = ''
    if (calmo) return
    io.observe(caixa)
    await espera(primeiro ? 160 : 420); if (fim) return
    aoTocar(true); liga()
    if (cena.completa) await completa(M)
  }
  /* O resto da história. O desenho novo só toma o lugar quando o que já estava na tela está pronto nele. */
  const completa = async (M) => {
    /* Aparelho com folga (mais de 42 quadros por segundo) já vai montando enquanto o começo toca, aos poucos: quem rola cedo não
       fica esperando (Wilker, 25/12: "tá demorando"). Sem folga, só depois do começo ou quando a rolagem pede. */
    while (!fim && ritmo > 24 && cena.falta(t) && !cena.pede()) await espera(80)
    if (fim) return
    montando = true
    const calma = emPartes(() => fim, 7), corre = emPartes(() => fim, 16, 0.6), voa = emPartes(() => fim, 40, 2), cede = () => (!cena.pede() ? calma() : cena.falta(t) ? corre() : voa())
    const dur = await cena.completa(cede)
    mudou = false
    const p = await M.palco(svg, tela, { ...cena, DUR: dur, render: q => cena.render(q, q) }, { teto: 1e9, cede, ja: cena.DUR, pressa: () => cena.pede() && !cena.falta(t) })
    if (mudou) await p.assa()
    if (fim) return
    palco = p; cena.DUR = dur; cena.libera(p.ateOnde)
    if (vista && !rodando) pinta()
    acordou = T; if (quieta && cena.falta(t)) { quieta = false; aoTocar(true) }
    liga()
    while (!fim && p.ateOnde() < dur) { await espera(200); if (cena.falta(t)) liga() }
    montando = false
  }
  monta().finally(livrou).catch(erro => { if (fim) return; if (import.meta.env.DEV) console.error(erro); delete caixa.dataset.pronta; aoDesistir() })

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
