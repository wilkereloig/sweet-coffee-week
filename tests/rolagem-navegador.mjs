/*
 * A rolagem entre as seções (Wilker, 26/12/2026: "muitos bugs, muitos erros na rolagem das sessões").
 * Celular, no motor do iPhone: todo texto aparece inteiro em alguma parada, nenhum passo é minúsculo, a página para onde a
 * marca diz, abre no topo e, parada, não anda sozinha, nem quando a seção muda de altura. Computador: um gesto do trackpad, fraco ou
 * forte, anda uma seção.
 *   SCW_DIST=<pasta> node tests/rolagem-navegador.mjs [--parte=textos|abre|parada|trackpad]
 */
import { abrirTeste } from './apoio-navegador.mjs'

const { confere, pagina, terminar } = await abrirTeste('Rolagem', 5251)
const ROTAS = ['/', '/edicoes', '/curiosidades', '/sweet-awards', '/participar', '/participar/casas', '/participar/marcas', '/contato', '/guia-da-docura']

/* As paradas em posição de rolagem. `area`: seção mais alta que a tela, que se lê rolando solta até a próxima parada. */
const lerParadas = () => {
  const vh = innerHeight, raiz = getComputedStyle(document.documentElement), alto = parseFloat(raiz.scrollPaddingTop) || 0, pe = parseFloat(raiz.scrollPaddingBottom) || 0
  const max = document.documentElement.scrollHeight - vh
  return [...document.querySelectorAll('.scw-paradas i')].map((i) => {
    const c = i.getBoundingClientRect(), base = i.hasAttribute('data-pe')
    return { y: Math.max(0, Math.min(max, Math.round((base ? c.bottom - vh + pe : c.top - alto) + scrollY))), area: !base && c.height > vh }
  })
}

async function textos(tela) {
  for (const rota of ROTAS) {
    const p = await pagina(tela, rota, { reducedMotion: 'reduce' }), rot = `${tela.join('×')} ${rota}`
    await p.waitForTimeout(700)
    const P = await p.evaluate(lerParadas)
    confere(P.length > 1, `${rot}: ${P.length} paradas`)
    P.forEach((o, n) => { if (n) confere(o.y - P[n - 1].y >= (tela[0] >= 390 ? 90 : 25), `${rot}: passo de ${o.y - P[n - 1].y} px em ${P[n - 1].y}`) })
    const cortados = await p.evaluate((P) => {
      const vh = innerHeight, abas = document.querySelector('.scw-abas')?.offsetHeight || 0, alto = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
      return [...document.querySelectorAll('main [data-tela] :is(h1, h2, h3, p, a, button, input, textarea, select, dt, dd)')].filter((e) => {
        const c = e.getBoundingClientRect(), de = c.top + scrollY, ate = c.bottom + scrollY
        if (!e.getClientRects().length || getComputedStyle(e).visibility === 'hidden' || e.closest('.scw-sr, [aria-hidden="true"], [inert], .scw-faixa, [data-trilho], .hm-abre')) return false
        if (c.height < 4 || c.height > vh - abas - alto - 24 || (e.querySelector('img') && c.height > 90)) return false
        return !P.some((o, n) => {
          const prox = P[n + 1]?.y ?? o.y
          return (de >= o.y + alto - 3 && ate <= o.y + vh - abas + 4) || (o.area && prox - o.y > vh && de >= o.y + alto - 3 && ate <= prox + vh - abas)
        })
      }).map((e) => `${e.tagName.toLowerCase()} "${e.textContent.trim().slice(0, 28)}"`)
    }, P)
    confere(!cortados.length, `${rot}: nunca aparece inteiro: ${cortados.slice(0, 4).join(' | ')}`)
    await p.context().close()
  }
}

/* Abre várias vezes e troca de página pelo menu: sempre no topo, com o encaixe ligado. */
async function abre() {
  for (const rota of ['/', '/', '/', '/sweet-awards', '/edicoes']) {
    const p = await pagina([390, 664], rota)
    await p.waitForTimeout(900)
    confere(await p.evaluate(() => scrollY) < 2, `390×664 ${rota}: não abriu no topo`)
    if (rota === '/sweet-awards') for (const k of [1, 0, 3, 2, 0]) {
      await p.evaluate(() => { const m = [...document.querySelectorAll('main [data-tela]')]; scrollTo({ top: m[Math.min(2, m.length - 1)].getBoundingClientRect().top + scrollY, behavior: 'instant' }) })
      await p.waitForTimeout(200)
      await p.locator('.pp-abas a.scw-aba').nth(k).tap()
      await p.waitForTimeout(500)
      await p.waitForSelector('.scw-paradas[data-pronta]', { state: 'attached' }).catch(() => {})
      await p.waitForTimeout(400)
      const r = await p.evaluate(() => ({ em: location.pathname, y: Math.round(scrollY), pronta: !!document.querySelector('.scw-paradas[data-pronta]') }))
      confere(r.y < 2 && r.pronta, `menu: ${JSON.stringify(r)}`)
    }
    await p.context().close()
  }
}

async function parada(tela, rotas) {
  for (const rota of rotas) {
    const p = await pagina(tela, rota), rot = `${tela.join('×')} ${rota}`
    await p.waitForTimeout(1200)
    const n = (await p.evaluate(lerParadas)).length
    for (let i = 0; i < n; i++) {
      const alvo = (await p.evaluate(lerParadas))[i].y
      await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), alvo)
      await p.waitForTimeout(120)
      const chegou = await p.evaluate(() => scrollY)
      await p.waitForTimeout(550)
      const ficou = await p.evaluate(() => scrollY)
      confere(Math.abs(chegou - alvo) < 3, `${rot}: a parada ${alvo} levou a ${Math.round(chegou)}`)
      confere(Math.abs(ficou - chegou) < 3, `${rot}: parada em ${Math.round(chegou)}, andou sozinha para ${Math.round(ficou)}`)
    }
    /* Algo cresce (foto que chega, resposta que abre), na seção que está na tela ou na de cima: quem lê continua no mesmo lugar. */
    const saiu = await p.evaluate(async () => {
      const espera = (t) => new Promise((ok) => setTimeout(ok, t)), ruins = []
      const S = [...document.querySelectorAll('main [data-tela]')].filter((s) => s.offsetHeight && !s.querySelector('[data-marca]'))
      for (const [n, s] of S.entries()) {
        const topo = () => Math.round(s.getBoundingClientRect().top)
        if (!n) continue
        s.scrollIntoView({ block: 'start', behavior: 'instant' })
        await espera(200)
        const antes = topo(), novo = document.createElement('div')
        novo.style.height = '380px'
        for (const [onde, dona] of [['nela', s], ['na de cima', S[n - 1]]]) {
          dona.append(novo)
          await espera(250)
          if (Math.abs(topo() - antes) > 3) ruins.push(`seção ${n}, cresceu ${onde}: ${topo() - antes} px`)
          novo.remove()
          await espera(250)
          if (Math.abs(topo() - antes) > 3) ruins.push(`seção ${n}, encolheu ${onde}: ${topo() - antes} px`)
        }
      }
      return ruins
    })
    confere(!saiu.length, `${rot}: a página saiu do lugar: ${saiu.slice(0, 4).join(' | ')}`)
    await p.context().close()
  }
}

/* Força do gesto por evento, a 16 ms um do outro: sobe depressa e morre devagar, como no trackpad. */
const GESTO = [3, 9, 22, 41, 52, 48, 42, 37, 33, 29, 26, 23, 20, 18, 16, 14, 12, 11, 10, 9, 8, 7, 6, 5, 5, 4, 4, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1]
async function trackpad(rota) {
  const p = await pagina([1440, 810], rota), c = await p.context().newCDPSession(p)
  await p.waitForTimeout(1500)
  const topos = await p.evaluate(() => [...document.querySelectorAll('[data-tela]')].filter((e) => e.offsetHeight).flatMap((e) => [e, ...e.querySelectorAll('[data-marca]')].map((q) => Math.round(q.getBoundingClientRect().top + scrollY))))
  let antes = 0
  for (const [forca, sentido] of [[1, 1], [0.5, 1], [3, 1], [2, -1], [6, 1], [1, -1]]) {
    const ini = Date.now() / 1000
    for (const [i, d] of GESTO.entries()) await c.send('Input.dispatchMouseEvent', { type: 'mouseWheel', x: 720, y: 450, deltaX: 0, deltaY: d * forca * sentido, timestamp: ini + i * 0.016 })
    await p.waitForFunction((y) => { const s = window.__s ||= { y: -1, n: 0 }; s.n = scrollY === s.y ? s.n + 1 : 0; s.y = scrollY; return s.n > 12 && Math.abs(scrollY - y) >= 0 }, 0, { polling: 50 })
    await p.evaluate(() => { window.__s = null })
    const y = await p.evaluate(() => scrollY), agora = topos.findIndex((t) => Math.abs(t - y) < 4)
    confere(agora === antes + sentido, `${rota}: gesto de força ${forca} foi da seção ${antes} para ${agora < 0 ? `o meio (${Math.round(y)})` : agora}`)
    antes = agora
  }
  await p.context().close()
}

const parte = process.argv.find((a) => a.startsWith('--parte='))?.slice(8)
const PARTES = {
  textos: () => Promise.all([[390, 664], [430, 760], [375, 553]].map(textos)),
  abre,
  parada: () => Promise.all([parada([390, 664], ['/']), parada([390, 664], ['/edicoes', '/contato']), parada([390, 664], ['/sweet-awards', '/participar/marcas'])]),
  trackpad: async () => { for (const r of ['/', '/edicoes', '/participar/casas']) await trackpad(r) },
}
await terminar(async () => { for (const [nome, faz] of Object.entries(PARTES)) if (!parte || parte === nome) await faz() }, 'Rolagem: cada deslize e cada gesto param no lugar certo')
