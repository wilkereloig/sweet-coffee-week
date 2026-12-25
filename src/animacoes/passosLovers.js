/* ============================================================================
   Quatro animações de "Como funciona" (Wilker 24/12, no lugar das fotos): o caso
   d'O Maestro Café na Lovers, desenhado por código e pintado em <canvas>.
   O que sai pela borda de um card entra no seguinte (coração, copo, estrelas).
   Quem conduz é a rolagem (`trilho`): ela diz até onde a história vai, a cena
   corre até lá sem passar do ritmo natural e o texto entra e sai com a cena.
   Voltar a rolagem volta a história. Sem altura para prender a tela, os quatro
   ficam lado a lado e contam uma história só, uma vez.
   Clicar repete. Fora da tela nada é desenhado; com movimento reduzido fica o
   quadro final. O desenho mora em docs/manual-marca/motion/ (npm run animacoes).
   ========================================================================= */
import { aberturaConta, aberturaPronta, emPartes, isola } from './cenaGuia'

const livre = () => new Promise(r => (window.requestIdleCallback ? window.requestIdleCallback(r, { timeout: 400 }) : setTimeout(r, 32)))
/* Montar um desenho ocupa o navegador por uns décimos de segundo: só com a página parada (ou depois de 2,5 s de espera) e, longe da seção, com a abertura em repouso. */
let rolou = 0
const folga = async (perto) => { const ini = performance.now(); while ((performance.now() - rolou < 220 && performance.now() - ini < 2500) || (aberturaConta() && !perto())) await new Promise(r => setTimeout(r, 80)); await livre() }
const CENAS = { tema: 'passoTema', combo: 'passoCombo', mesa: 'passoMesa', premio: 'passoPremio' }

const lim = v => Math.max(0, Math.min(1, v)), suave = v => v * v * (3 - 2 * v)

export function ligarPassos(lista, trilho = false) {
  const marca = () => { rolou = performance.now() }
  window.addEventListener('scroll', marca, { passive: true })
  const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const lado = () => window.matchMedia('(min-width: 901px)').matches
  const vigias = [], cenas = [...lista.querySelectorAll('[data-cena]')].map(caixa => {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), tela = document.createElement('canvas')
    caixa.replaceChildren(isola(svg), tela)
    return { caixa, svg, tela, t: 0, vista: false, anda: false }
  })
  let fim = false, T = 0, antes = 0, rodando = false, quadroN = 0, contou = false

  const vigia = (alvo, fn, op) => { const io = new IntersectionObserver(e => fn(e.at(-1), io), op); io.observe(alvo); vigias.push(io) }
  const pinta = o => { if (!o.palco || fim) return; o.cena.render(Math.max(0, Math.min(o.t, o.cena.DUR)), T); o.palco.pinta() }
  const quadro = agora => {
    const d = Math.min(0.1, (agora - antes) / 1000); antes = agora
    if (fim || !(guia ? guia.vista : cenas.some(o => o.vista && o.palco))) { rodando = false; return }
    T += d; quadroN++; guia?.segue(d)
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

  /* A seção fica presa enquanto a rolagem passa pelos quatro passos (home.css, `data-trilho`). */
  const secao = lista.closest('section')
  const guia = !trilho ? null : (() => {
    const li = cenas.map(o => o.caixa.closest('li')), titulo = secao.querySelector('.pp-cabeca'), marcas = [...secao.querySelectorAll('[data-marca]')]
    let paradas = [0, 1, 2, 3], tela = 1, X = null, E = 0, dito = ''
    const mede = () => {
      if (fim) return
      secao.style.setProperty('--abas', `${document.querySelector('.scw-abas')?.offsetHeight || 0}px`)
      secao.style.setProperty('--tit-h', `${titulo.offsetHeight}px`)
      paradas = [0, ...marcas.map(m => m.offsetTop)]; tela = lista.parentElement.offsetHeight
    }
    const segue = d => {
      const y = -secao.getBoundingClientRect().top, entra = 1 + Math.min(0, y) / tela
      let k = 0; while (k < 2 && y >= paradas[k + 1]) k++
      const p = k + lim((y - paradas[k]) / (paradas[k + 1] - paradas[k])), alvoX = k + suave(lim((p - k - .1) / .65)), alvoE = lim((entra - .3) / .55)
      if (X === null) { X = alvoX; E = alvoE }
      const q = 1 - Math.exp(-d * 11); X += (alvoX - X) * q; E += (alvoE - E) * q
      if (Math.abs(alvoX - X) < .002) X = alvoX
      if (Math.abs(alvoE - E) < .004) E = alvoE
      const agora = X + '|' + E
      if (agora !== dito) {
        dito = agora; secao.style.setProperty('--x', X.toFixed(4))
        li.forEach((el, i) => { const v = i - X; el.toggleAttribute('data-vez', Math.abs(v) < .5); el.style.setProperty('--d', Math.max(-1, Math.min(1, v)).toFixed(4)); el.style.setProperty('--v', (lim(1 - Math.abs(v) * 1.6) * (i ? 1 : E)).toFixed(3)) })
      }
      cenas.forEach((o, i) => {
        o.vista = entra > .002 && Math.abs(i - X) < .995; if (!o.cena) return // encostada na borda de baixo ainda não aparece
        const alvo = o.cena.DUR * lim(((i ? p - i + 1 : entra) - .42) / .55)
        if (!o.vista) o.t = Math.min(o.t, alvo)
        else o.t = alvo > o.t ? Math.min(alvo, o.t + d * 1.15) : Math.max(alvo, o.t - d * 3)
      })
    }
    const ro = new ResizeObserver(mede); [secao, titulo].forEach(el => ro.observe(el)); vigias.push(ro)
    mede()
    return { segue, vista: false }
  })()
  if (guia) vigia(secao, e => { guia.vista = e.isIntersecting; if (guia.vista) { guia.segue(0); liga() } })

  const monta = async () => {
    const M = await import('./passos-lovers.gerado.js')
    // a abertura vem antes: enquanto ela monta e toca, estas só começam se a pessoa já chegou
    let perto = false
    await Promise.race([aberturaPronta(), new Promise(r => vigia(lista, (e, io) => { if (e.isIntersecting) { io.disconnect(); perto = true; r() } }, { rootMargin: '-4% 0px' }))])
    for (const o of cenas) {
      await folga(() => perto || fim); if (fim) return
      // e para no meio, se a história da abertura voltar a andar
      const parte = emPartes(() => fim, 10, 0.6), cede = async () => { await parte(); while (!perto && !fim && aberturaConta()) await new Promise(r => setTimeout(r, 80)) }, cena = await M[CENAS[o.caixa.dataset.cena]](o.svg, cede); if (fim) return
      if (guia && !lado()) o.svg.querySelectorAll('[data-canto]').forEach(el => el.remove()) // no celular a logo fica nesse canto (Wilker, 25/12)
      o.cena = cena
      const palco = await M.palco(o.svg, o.tela, { ...o.cena, render: t => o.cena.render(t, t) }, { teto: 1e9, ja: 1e9, cede }) // `ja` sem limite: as figuras também se fazem em partes
      if (fim) return
      o.palco = palco; if (calmo) o.t = o.cena.DUR
      pinta(o); o.caixa.dataset.pronta = ''
      if (!guia) vigia(o.caixa, e => { o.vista = e.isIntersecting; if (o.vista) { pinta(o); liga() } }, { rootMargin: '40px' })
      if (!calmo && !guia && !lado()) vigia(o.caixa, (e, io) => { if (e.isIntersecting) { io.disconnect(); conta(o) } }, { threshold: 0.9 })
      let w = o.svg.clientWidth, h = o.svg.clientHeight, espera
      const ro = new ResizeObserver(() => {
        const a = o.svg.clientWidth, b = o.svg.clientHeight; if ((a === w && b === h) || !a || !b) return
        w = a; h = b; clearTimeout(espera); espera = setTimeout(async () => { if (fim) return; await o.palco.assa(Math.max(0, o.t)); pinta(o) }, 180)
      }); ro.observe(o.svg); vigias.push(ro)
    }
    if (!calmo && !guia && lado()) vigia(lista, (e, io) => { if (e.isIntersecting) { io.disconnect(); historia() } }, { threshold: 0.5 })
  }
  // o desenho só é baixado e montado quando a seção está a três telas de distância
  vigia(lista, (e, io) => { if (e.isIntersecting) { io.disconnect(); monta().catch(erro => { if (import.meta.env.DEV && !fim) console.error(erro) }) } }, { rootMargin: '300% 0px' })
  const repete = e => { const o = cenas.find(c => c.caixa.contains(e.target)); if (!o?.palco || calmo) return; if (guia) o.t = 0; else conta(o) }
  lista.addEventListener('click', repete)
  // quem chega ao botão do último passo pelo teclado vê o último passo
  const foca = e => { const i = cenas.findIndex(c => c.caixa.closest('li').contains(e.target)); if (guia && i > 0 && !e.target.closest('li').hasAttribute('data-vez')) secao.querySelectorAll('[data-marca]')[i - 1]?.scrollIntoView({ behavior: 'instant' }) }
  lista.addEventListener('focusin', foca)
  return () => { fim = true; window.removeEventListener('scroll', marca); vigias.forEach(v => v.disconnect()); lista.removeEventListener('click', repete); lista.removeEventListener('focusin', foca); if (guia) { secao.removeAttribute('style'); cenas.forEach((o, i) => { const el = o.caixa.closest('li'); el.removeAttribute('style'); el.style.setProperty('--i', i) }) } }
}
