/*
 * As cenas desenhadas no lugar delas: aparecem de verdade (o desenho tem mais de uma cor), não
 * tapam botão nem seguram o texto, e com movimento reduzido entram paradas, sem botão de pausa.
 *   SCW_DIST=<pasta> node tests/cenas-navegador.mjs · SCW_BASE=http://localhost:3000 node tests/cenas-navegador.mjs
 */
import { abrirTeste } from './apoio-navegador.mjs'

const { confere, pagina, terminar } = await abrirTeste('Cenas', 5238)

async function desenhou(p, rot, sel, n = 0) {
  const cena = p.locator(sel).nth(n)
  await cena.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await cena.locator('.scw-cena__quadro[data-pronta]').waitFor({ timeout: 12000 }).catch(() => confere(false, `${rot}: a cena não entrou`))
  await p.waitForTimeout(900)
  const cores = await cena.evaluate((e) => {
    const c = e.querySelector('canvas')
    if (!c?.width) return 0
    const x = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, vistas = new Set()
    for (let i = 0; i < x.length; i += 4 * 997) if (x[i + 3] > 200) vistas.add(`${x[i] >> 4},${x[i + 1] >> 4},${x[i + 2] >> 4}`)
    return vistas.size
  })
  confere(cores >= 4, `${rot}: desenho com ${cores} cores`)
  confere(await cena.evaluate((e) => getComputedStyle(e).pointerEvents) === 'none', `${rot}: a cena segura o toque`)
  /* A pausa nunca em cima de uma palavra ou de um botão. */
  const tapa = await cena.evaluate((e) => {
    const b = e.querySelector('.scw-cena__pausa')?.getBoundingClientRect()
    if (!b) return null
    const secao = e.closest('[data-tela]'), t = document.createTreeWalker(secao, NodeFilter.SHOW_TEXT), r = document.createRange()
    while (t.nextNode()) {
      if (!t.currentNode.data.trim() || t.currentNode.parentElement.closest('.scw-sr, .scw-cena, .scw-abas')) continue
      r.selectNodeContents(t.currentNode)
      for (const q of r.getClientRects()) if (q.width > 1 && q.right > b.left && q.left < b.right && q.bottom > b.top && q.top < b.bottom) return t.currentNode.data.slice(0, 30)
    }
    return null
  })
  confere(!tapa, `${rot}: a pausa cobre "${tapa}"`)
}
/* O botão do lado da cena recebe o clique de verdade. */
const livre = (p, sel) => p.locator(sel).first().evaluate((b) => { b.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = b.getBoundingClientRect(); return b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)) })

async function casas(tela) {
  const p = await pagina(tela, '/participar/casas')
  const cenas = p.locator('.scw-cena--balcao')
  confere(await cenas.count() === (tela[0] <= 900 ? 4 : 1), `${tela}: ${await cenas.count()} balcões`)
  // No computador as legendas acendem uma a uma com a cena e a primeira começa na margem do título (25/12: ficavam todas acesas, na posição de reserva).
  if (tela[0] > 900) {
    await p.evaluate(() => document.querySelector('.pp-casas-passos').scrollIntoView({ behavior: 'instant' }))
    const seguiu = await p.waitForFunction(() => { const n = document.querySelectorAll('.pp-casas-legendas li[data-acesa]').length; return n > 0 && n < 4 }, null, { timeout: 20000 }).then(() => true, () => false)
    confere(seguiu, `${tela}: as legendas do balcão não acompanham a cena`)
    const fora = await p.evaluate(() => Math.abs(document.querySelector('.pp-casas-legendas h3').getBoundingClientRect().left - document.querySelector('.pp-casas-passos .pp-cabeca').getBoundingClientRect().left - parseFloat(getComputedStyle(document.querySelector('.pp-casas-passos .pp-cabeca')).paddingLeft)))
    confere(fora < 6, `${tela}: a primeira legenda está ${Math.round(fora)} px fora da margem`)
  }
  for (let i = 0; i < await cenas.count(); i++) await desenhou(p, `${tela} balcão ${i + 1}`, '.scw-cena--balcao', i)
  confere(await livre(p, '.pp-casas-passos .scw-bt'), `${tela}: a cena cobre o botão dos passos`)
  await p.context().close()
}
async function perdida(tela, reducedMotion) {
  const p = await pagina(tela, '/pagina-que-nao-existe', { reducedMotion })
  await desenhou(p, `${tela} bandeja`, '.scw-cena--bandeja')
  confere(await livre(p, '.pp-estado .scw-bt'), `${tela}: a bandeja cobre o botão`)
  if (reducedMotion) confere(!(await p.locator('.scw-cena__pausa').count()), `${tela}: movimento reduzido com pausa`)
  await p.context().close()
}
async function enviada(tela) {
  const p = await pagina(tela, '/participar/marcas')
  await p.waitForTimeout(3100)
  await p.fill('#marcas-nome', 'Teste'); await p.fill('#marcas-empresa', 'Empresa Teste'); await p.fill('#marcas-email', 'teste@example.com')
  await p.locator('.pp-form button[type=submit]').click()
  await desenhou(p, `${tela} bilhete`, '.scw-cena--bilhete')
  await p.context().close()
}
async function nota(tela) {
  const p = await pagina(tela, '/curiosidades/teste')
  await desenhou(p, `${tela} mesa do jogo`, '.scw-cena--bolo')
  for (let i = 0; i < 10; i++) {
    const antes = await p.textContent('.pp-cur-fala h2')
    await p.locator('.pp-cur-opcoes button').first().click()
    await p.locator('.pp-cur-seguir .scw-bt').click()
    await p.waitForFunction((t) => document.querySelector('.pp-cur-fala h2').textContent !== t, antes)
  }
  await desenhou(p, `${tela} bolo`, '.scw-cena--bolo')
  confere(await livre(p, '.pp-cur-nota__acoes .scw-bt'), `${tela}: o bolo cobre o botão`)
  await p.context().close()
}

/* A escolha de Quero participar: um desenho só atravessa os dois lados. */
async function escolha(tela, reducedMotion) {
  const p = await pagina(tela, '/participar', { reducedMotion })
  await desenhou(p, `${tela} encontro`, '.scw-cena--encontro')
  for (const l of ['casas', 'marcas']) confere(await livre(p, `.qp-porta--${l} .scw-bt`), `${tela}: a cena cobre o botão de ${l}`)
  await p.context().close()
}

/* `npm run test:cenas -- <parte>` roda só uma: dá para rodar duas lado a lado. Sem argumento, todas. */
const PARTES = {
  casas: () => Promise.all([casas([1440, 900]), casas([390, 664])]),
  escolha: () => Promise.all([escolha([1440, 900]), escolha([390, 664]), escolha([375, 553], 'reduce')]),
  perdida: () => Promise.all([perdida([1440, 900]), perdida([390, 664], 'reduce')]),
  enviada: () => Promise.all([enviada([390, 664]), enviada([1440, 900])]),
  nota: () => Promise.all([nota([390, 664]), nota([1440, 900])]),
}
await terminar(async () => {
  for (const parte of PARTES[process.argv[2]] ? [process.argv[2]] : Object.keys(PARTES)) await PARTES[parte]()
}, 'Cenas: balcão, encontro, bandeja, bilhete e bolo desenhados no computador e no celular')
