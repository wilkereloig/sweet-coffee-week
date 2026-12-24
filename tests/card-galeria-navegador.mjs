/* CardGaleria (celular) e TrilhoFotos (combos da edição no computador) no navegador: passa sozinho, só o do meio da tela; pausa, toque
   na barrinha, deslizar de lado, ampliar e movimento reduzido.
   Uso: SCW_BASE=http://localhost:3000 node tests/card-galeria-navegador.mjs */
import { chromium } from 'playwright'

const BASE = process.env.SCW_BASE || 'http://localhost:3000'
const falhas = []
const confere = (ok, oque) => { if (!ok) falhas.push(oque) }
const nav = await chromium.launch()
async function abre (rota, sel, reducedMotion = 'no-preference') {
  const ctx = await nav.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.on('pageerror', (e) => falhas.push(`${rota}: ${e.message}`))
  await p.goto(BASE + rota)
  await p.waitForSelector(sel)
  await p.waitForTimeout(900)
  await p.evaluate((s) => { document.documentElement.style.scrollSnapType = 'none'; const c = document.querySelector(s).getBoundingClientRect(); scrollTo({ top: c.top + scrollY - 60, behavior: 'instant' }) }, sel)
  await p.waitForTimeout(400)
  return p
}
const nomeDe = (p, s, n = 0) => p.evaluate(([s, n]) => document.querySelectorAll(s)[n].querySelector('.scw-cg__quem.is-atual span').textContent, [s, n])

async function podio (rota) {
  const s = '.scw-cg.is-podio'
  const p = await abre(rota, s)
  const lugares = await p.evaluate((s) => [...document.querySelector(s).querySelectorAll('.scw-sr li')].map((x) => x.textContent), s)
  confere(lugares.length >= 3, `${rota}: a lista para leitor de tela tem ${lugares.length}`)
  const [um, vizinho] = [await nomeDe(p, s), (await p.locator(s).count()) > 1 ? await nomeDe(p, s, 1) : null]
  await p.waitForTimeout(3900)
  const dois = await nomeDe(p, s)
  confere(dois !== um, `${rota}: não passou sozinho (${um})`)
  if (vizinho) confere(await nomeDe(p, s, 1) === vizinho, `${rota}: o card de baixo passou junto`)
  await p.locator(s).first().locator('.scw-cg__pausa').tap()
  await p.waitForTimeout(3900)
  confere(await nomeDe(p, s) === dois, `${rota}: passou pausado`)
  await p.locator(s).first().locator('.scw-cg__barra button').nth(2).tap()
  await p.waitForTimeout(900)
  confere(lugares[2].endsWith(await nomeDe(p, s)), `${rota}: o 3º traço não levou ao 3º`)
  const f = await p.evaluate((s) => { const c = document.querySelector(s); const x = (e) => e.getBoundingClientRect(); const foto = x(c.querySelector('.scw-cg__foto')); const img = x(c.querySelector('.scw-cg__foto .is-atual img')); const q = c.querySelector('.scw-cg__quem.is-atual'); return { cheia: Math.abs(foto.width - img.width) < 2 && Math.abs(foto.height - img.height) < 2, cabe: q.scrollWidth <= q.clientWidth + 1, toque: Math.min(...[...c.querySelectorAll('button')].map((b) => x(b).height)) } }, s)
  confere(f.cheia && f.cabe && f.toque >= 44, `${rota}: ${JSON.stringify(f)}`)
  await p.context().close()
}

async function combos () {
  const s = '.edx-gal .scw-cg'
  const p = await abre('/edicoes', s)
  const um = await nomeDe(p, s)
  await p.waitForTimeout(3700)
  const dois = await nomeDe(p, s)
  confere(dois !== um, 'combos: não passou sozinho')
  await p.evaluate((s) => { const e = document.querySelector(`${s} .scw-cg__foto`); const t = (x) => new Touch({ identifier: 1, target: e, clientX: x, clientY: 300 }); e.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, touches: [t(100)] })); e.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [t(260)] })) }, s)
  await p.waitForTimeout(900)
  confere(await nomeDe(p, s) === um, 'combos: deslizar para o lado não voltou')
  await p.locator(`${s} .scw-cg__foto`).tap()
  await p.waitForTimeout(500)
  confere(await p.evaluate((n) => { const d = document.querySelector('.edx-ampliada[open]'); return !!d && d.textContent.includes(n) }, um), 'combos: tocar na foto não ampliou a certa')
  await p.keyboard.press('Escape')
  await p.waitForTimeout(400)
  confere(await p.evaluate(() => !!document.activeElement.closest('.scw-cg')), 'combos: o foco não voltou ao card')
  await p.context().close()
}

/* Computador: a foto na altura da tela, a casa embaixo, passa sozinho, para no mouse, arrasta, teclado, dá a volta. */
async function trilho (code, w, h) {
  const ctx = await nav.newContext({ viewport: { width: w, height: h } })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.on('pageerror', (e) => falhas.push(`${code}: ${e.message}`))
  await p.goto(`${BASE}/edicoes/${code}?aba=combos`)
  const s = `[id="ed-${code}"] .scw-trilho`
  const rot = `${code} ${w}x${h}`
  await p.waitForSelector(s)
  await p.waitForTimeout(1500)
  const le = () => p.evaluate((s) => {
    const g = document.querySelector(s); const x = (e) => e.getBoundingClientRect(); const li = g.querySelector('li.is-atual'); const quem = li.querySelector('.scw-trilho__quem'); const t = quem.querySelector('p')
    return { nome: quem.querySelector('strong').textContent, n: parseInt(g.querySelector('.scw-trilho__comando span').textContent, 10), borda: Math.round(x(li).left - x(g).left), vaza: x(t).bottom > x(quem).bottom + 1 || t.scrollWidth > t.clientWidth + 1, foto: x(li.querySelector('img')).height / x(g).height, focos: g.querySelectorAll('li:not(.is-atual) :is(a, button):not([tabindex="-1"])').length }
  }, s)
  const um = await le()
  confere(um.n === 1 && um.borda === 0 && !um.vaza && um.foto > 0.6 && um.focos === 0, `${rot}: ${JSON.stringify(um)}`)
  await p.waitForFunction((s) => !document.querySelector(`${s} .scw-trilho__comando span`).textContent.startsWith('1 '), s, { timeout: 16000 }).catch(() => falhas.push(`${rot}: não passou sozinho`))
  /* mouse por coordenada: `hover()` rola a página quando a foto está deslizando */
  const g = await p.locator(s).boundingBox()
  await p.mouse.move(g.x + 200, g.y + 200)
  await p.waitForTimeout(1200)
  const dois = await le()
  confere(dois.n === 2 && dois.borda === 0 && dois.nome !== um.nome, `${rot}: parou fora do lugar ${JSON.stringify(dois)}`)
  await p.waitForTimeout(5400)
  confere((await le()).n === 2, `${rot}: passou com o mouse em cima`)
  /* arrastar anda uma foto e não abre a ampliada */
  await p.mouse.move(g.x + 260, g.y + 200); await p.mouse.down(); await p.mouse.move(g.x + 120, g.y + 200, { steps: 6 }); await p.mouse.up()
  await p.waitForTimeout(1200)
  confere((await le()).n === 3 && !(await p.locator('.edx-ampliada[open]').count()), `${rot}: arrastar não andou uma foto`)
  /* a foto vizinha, à vista, vira a da vez */
  await p.locator(`${s} li.is-atual + li .scw-trilho__foto`).click({ position: { x: 8, y: 300 } })
  await p.waitForTimeout(1200)
  confere((await le()).n === 4, `${rot}: clicar na vizinha não andou`)
  /* última e, dela, a primeira, sem voltar tudo */
  await p.locator(`${s} .is-atual .scw-trilho__foto`).focus()
  await p.keyboard.press('End')
  await p.waitForTimeout(900)
  const total = await p.evaluate((s) => +document.querySelector(`${s} .scw-trilho__comando span`).textContent.split(' de ')[1], s)
  const fim = await le()
  confere(fim.n === total && fim.borda === 0, `${rot}: End ${JSON.stringify(fim)}`)
  await p.locator(`${s} [aria-label="Próxima foto"]`).click()
  await p.waitForTimeout(1200)
  const volta = await le()
  confere(volta.nome === um.nome && volta.borda === 0, `${rot}: da última não foi à primeira ${JSON.stringify(volta)}`)
  await p.locator(`${s} .is-atual .scw-trilho__foto`).click({ position: { x: 60, y: 200 } })
  await p.waitForTimeout(500)
  confere(await p.evaluate((n) => !!document.querySelector('.edx-ampliada[open]')?.textContent.includes(n), um.nome), `${rot}: não ampliou a certa`)
  await p.keyboard.press('Escape')
  await p.waitForTimeout(400)
  confere(await p.evaluate(() => !!document.activeElement.closest('.is-atual .scw-trilho__foto')), `${rot}: o foco não voltou à foto`)
  await ctx.close()
}

async function calmo () {
  const p = await abre('/', '.scw-cg', 'reduce')
  const um = await nomeDe(p, '.scw-cg')
  await p.waitForTimeout(3900)
  confere(await nomeDe(p, '.scw-cg') === um && await p.locator('.scw-cg__pausa').count() === 0, 'movimento reduzido: passou sozinho')
  await p.locator('.scw-cg__barra button').nth(1).tap()
  await p.waitForTimeout(200)
  confere(await nomeDe(p, '.scw-cg') !== um, 'movimento reduzido: a barrinha não leva')
  await p.context().close()
}

try { await Promise.all([podio('/'), podio('/sweet-awards'), combos(), calmo()]); await Promise.all([trilho('2023', 1440, 810), trilho('2026.2', 1280, 720), trilho('2024', 1024, 768)]) } catch (e) { falhas.push(e.message) }
await nav.close()
console.log(falhas.length ? `✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '✓ CardGaleria e TrilhoFotos')
process.exit(falhas.length ? 1 : 0)
