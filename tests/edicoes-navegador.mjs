/*
 * Edições no navegador — a página única, contra o BUILD de produção (vite
 * preview). A lógica pura está em edicoes.test.mjs.
 *
 *   npm run build && npm run test:edicoes-navegador
 *   SCW_DIST=<pasta> node tests/edicoes-navegador.mjs   (build fora do projeto)
 *
 * 1. em sete telas (ao mesmo tempo): um h1, as 17 edições em ordem e inteiras
 *    (período, pódio quando houve, marcas), ids únicos, sem rolagem lateral;
 *    cada porta aberta cabe na tela e a régua fica à vista;
 * 2. a porta abre com a rolagem, e o fim de uma edição entra na seguinte;
 * 3. régua e link direto levam à edição; o voltar do navegador reabre nela.
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5216
const BASE = `http://localhost:${PORT}`
const { EDICOES, detalhe } = await import('../src/pages/edicoes/acervo.js')
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }

try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const navegador = await chromium.launch()
async function pagina (w, h, reducedMotion = 'no-preference') {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h }, reducedMotion })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const page = await ctx.newPage()
  page.on('pageerror', (e) => falhas.push(`${w}×${h}: ${e.message}`))
  return page
}
const aberta = (p) => p.evaluate(() => document.querySelector('.ed-regua [aria-current]')?.getAttribute('aria-label') || null)
const espera = (p, rotulo) => p.waitForFunction((r) => document.querySelector('.ed-regua [aria-current]')?.getAttribute('aria-label') === r, rotulo, { timeout: 8000 }).catch(() => {})

async function tela ([w, h, reduz]) {
  const rot = `${w}×${h}${reduz ? ' reduzido' : ''}`
  const p = await pagina(w, h, reduz ? 'reduce' : undefined)
  await p.goto(`${BASE}/edicoes`)
  await p.waitForSelector('.ed-edicao')
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(1200)
  const r = await p.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
    const titulo = document.querySelector('.ed-abre h1').getBoundingClientRect()
    const logo = [...document.querySelectorAll('header img')].find((i) => i.getClientRects().length && !i.closest('main'))?.getBoundingClientRect()
    return {
      h1: document.querySelectorAll('h1').length,
      lado: document.documentElement.scrollWidth - innerWidth,
      repetidos: ids.filter((x, i) => ids.indexOf(x) !== i),
      logo: logo ? Math.round(titulo.top - logo.bottom) : 99,
      edicoes: [...document.querySelectorAll('.ed-edicao')].map((e) => ({ code: e.dataset.edicao, ficha: e.querySelector('.ed-porta__ficha').textContent, podio: !!e.querySelector('.scw-podio'), marcas: !!e.querySelector('.edx-marcas'), fotos: !!e.querySelector('.edx-gal') })),
    }
  })
  confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
  confere(r.lado <= 0, `${rot}: rolagem lateral de ${r.lado}px`)
  confere(!r.repetidos.length, `${rot}: ids repetidos ${r.repetidos.slice(0, 4)}`)
  confere(r.logo >= 0, `${rot}: título sobre a logo (${r.logo}px)`)
  confere(r.edicoes.map((e) => e.code).join() === EDICOES.map((e) => e.code).join(), `${rot}: ordem das edições`)
  for (const e of r.edicoes) {
    const d = detalhe(e.code)
    confere(e.ficha.includes(d.periodo) && e.marcas && e.fotos && e.podio === d.premiacao.teve, `${rot}: ${e.code} incompleta`)
  }

  /* Cada porta, já aberta: tudo dela cabe entre o topo e a régua. */
  const cortadas = await p.evaluate(async () => {
    const ruins = []
    for (const e of document.querySelectorAll('.ed-edicao')) {
      const porta = e.querySelector('.ed-porta')
      const preso = porta.firstElementChild
      const curso = porta.offsetHeight - preso.offsetHeight
      scrollTo({ top: porta.getBoundingClientRect().top + scrollY + Math.max(0, curso) * 0.9, behavior: 'instant' })
      await new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok)))
      const regua = document.querySelector('.ed-regua').getBoundingClientRect()
      const ficha = porta.querySelector('.ed-porta__ficha').getBoundingClientRect()
      const ano = porta.querySelector('.ed-porta__ano').getBoundingClientRect()
      const lado = porta.querySelector('.ed-porta__conta').scrollWidth - porta.querySelector('.ed-porta__conta').clientWidth
      if (getComputedStyle(porta.querySelector('.ed-porta__conta')).opacity !== '1' || ficha.bottom > regua.top || ano.top < 0 || lado > 1 || regua.bottom > innerHeight + 1) ruins.push(`${e.dataset.edicao}(${Math.round(regua.top - ficha.bottom)})`)
    }
    return ruins
  })
  confere(!cortadas.length || h < 600, `${rot}: porta cortada em ${cortadas}`)

  if (!reduz) {
    const q = await p.evaluate(async () => {
      const [a, b] = [...document.querySelectorAll('.ed-edicao')].slice(3, 5)
      const porta = b.querySelector('.ed-porta')
      const topo = porta.getBoundingClientRect().top + scrollY
      const le = async (y) => { scrollTo({ top: y, behavior: 'instant' }); await new Promise((ok) => setTimeout(ok, 120)); return Number(porta.style.getPropertyValue('--p')) }
      return { fecho: await le(topo - innerHeight * 0.3), meio: await le(topo + (porta.offsetHeight - porta.firstElementChild.offsetHeight) / 2), sobe: Math.round(a.getBoundingClientRect().bottom - porta.getBoundingClientRect().top) }
    })
    confere(q.fecho === 0 && q.meio > 0.4 && q.meio < 0.6, `${rot}: a porta não abre com a rolagem (${q.fecho}, ${q.meio})`)
    confere(q.sobe > 0, `${rot}: a edição seguinte não sobe sobre a anterior`)
  }

  await p.locator('.ed-regua a').nth(EDICOES.findIndex((e) => e.code === '2023')).click()
  await espera(p, 'Trip, 2023')
  await p.waitForTimeout(700)
  confere(await aberta(p) === 'Trip, 2023', `${rot}: a régua levou a ${await aberta(p)}`)
  confere(await p.evaluate(() => document.activeElement?.id) === 'ed-2023-t', `${rot}: foco na edição`)
  confere(p.url() === `${BASE}/edicoes/2023`, `${rot}: endereço ${p.url()}`)
  await p.evaluate(() => { history.pushState(null, '', '/contato'); dispatchEvent(new PopStateEvent('popstate')) })
  await p.waitForSelector('.ed-edicao', { state: 'detached' })
  await p.goBack()
  await p.waitForSelector('.ed-edicao')
  await p.waitForTimeout(900)
  confere(await aberta(p) === 'Trip, 2023', `${rot}: voltou em ${await aberta(p)}`)
  await p.context().close()
  console.log(`  · ${rot}`)
}

async function links ([w, h]) {
  const p = await pagina(w, h)
  for (const e of EDICOES.filter((_, i) => i % 4 === 0)) {
    await p.goto(`${BASE}/edicoes/${e.code}`)
    await espera(p, `${e.tema}, ${e.ano}`)
    await p.waitForTimeout(500)
    confere(await aberta(p) === `${e.tema}, ${e.ano}`, `${w}px: o link ${e.code} abriu em ${await aberta(p)}`)
    confere(await p.evaluate(() => document.activeElement?.id) === `ed-${e.code}-t`, `${w}px: foco no link ${e.code}`)
  }
  await p.context().close()
  console.log(`  · links ${w}px`)
}

try {
  await Promise.all([[1440, 900], [1280, 720], [1024, 768], [768, 1024]].map(tela))
  await Promise.all([[390, 844], [375, 667], [1440, 900, true]].map(tela).concat([[1440, 900], [390, 844]].map(links)))
} catch (e) { falhas.push(e.message) }
await navegador.close()
parar()
console.log(falhas.length ? `\n✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '\n✓ Edições no navegador')
process.exit(falhas.length ? 1 : 0)
