/*
 * Edições no navegador — a página única, contra o BUILD de produção (vite
 * preview). A lógica pura está em edicoes.test.mjs.
 *
 *   npm run build && npm run test:edicoes-navegador
 *   SCW_DIST=<pasta> node tests/edicoes-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:3000 node tests/edicoes-navegador.mjs   (site já no ar)
 *
 * 1. em sete telas (ao mesmo tempo): um h1, as 17 edições em ordem e inteiras
 *    (período e uma aba para cada parte que ela tem), ids únicos, sem rolagem
 *    lateral; cada edição cabe na janela EM TODA ABA, com as abas à vista, e
 *    trocar de aba não rola a página nem muda a altura da tela;
 * 2. a edição abre sozinha ao entrar na tela (~1 s) e fica aberta; com movimento
 *    reduzido já nasce aberta;
 * 3. abas pelo teclado, com só a aberta na ordem do foco; a régua troca de
 *    edição na mesma aba; link direto, ?aba= e âncora antiga chegam no lugar; o voltar do navegador reabre nela.
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5216
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
const { EDICOES, detalhe } = await import('../src/pages/edicoes/acervo.js')
const { abasDe } = await import('../src/pages/edicoes/abas.js')
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }

if (!process.env.SCW_BASE) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = process.env.SCW_BASE ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const navegador = await chromium.launch()
async function pagina (w, h, reducedMotion = 'no-preference') {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h }, reducedMotion })
  await ctx.addInitScript(() => location.protocol !== 'about:' && localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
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
      edicoes: [...document.querySelectorAll('.ed-edicao')].map((e) => ({ code: e.dataset.edicao, ficha: e.querySelector('.ed-porta__ficha').textContent, abas: [...e.querySelectorAll('.ed-aba')].map((a) => a.id.split('-')[1]), marcas: e.querySelector('[id^=painel-marcas]').textContent })),
    }
  })
  confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
  confere(r.lado <= 0, `${rot}: rolagem lateral de ${r.lado}px`)
  confere(!r.repetidos.length, `${rot}: ids repetidos ${r.repetidos.slice(0, 4)}`)
  confere(r.logo >= 0, `${rot}: título sobre a logo (${r.logo}px)`)
  confere(r.edicoes.map((e) => e.code).join() === EDICOES.map((e) => e.code).join(), `${rot}: ordem das edições`)
  for (const e of r.edicoes) {
    const d = detalhe(e.code)
    confere(e.ficha.includes(d.periodo) && e.abas.join() === abasDe(d).join() && d.participantes.every((m) => e.marcas.includes(m)), `${rot}: ${e.code} incompleta`)
  }

  /* Cada edição, em cada aba: uma tela só, com as abas e o conteúdo acima da régua. */
  const cortadas = await p.evaluate(async () => {
    const ruins = []
    const dorme = (ms) => new Promise((ok) => setTimeout(ok, ms))
    for (const e of document.querySelectorAll('.ed-edicao')) {
      scrollTo({ top: e.getBoundingClientRect().top + scrollY, behavior: 'instant' })
      await dorme(1250)
      for (const aba of e.querySelectorAll('.ed-aba')) {
        const y = scrollY
        aba.click()
        await dorme(520) // a entrada da aba leva 420 ms
        const regua = document.querySelector('.ed-regua').getBoundingClientRect()
        const painel = e.querySelector('.ed-painel:not([hidden])')
        const abas = e.querySelector('.ed-abas-ed').getBoundingClientRect()
        const nome = aba.id.replace('aba-', '')
        const fim = Math.max(...[...painel.querySelectorAll('h3, p, li, button, figure, img')].filter((x) => x.getClientRects().length).map((x) => x.getBoundingClientRect().bottom))
        if (e.offsetHeight > innerHeight + 1) ruins.push(`${nome} altura ${e.offsetHeight}`)
        if (scrollY !== y) ruins.push(`${nome} rolou ${scrollY - y}`)
        if (abas.top < 0 || abas.bottom > regua.top + 1) ruins.push(`${nome} abas fora da vista`)
        if (fim > regua.top + 1) ruins.push(`${nome} sob a régua ${Math.round(fim - regua.top)}`)
        if (getComputedStyle(e.querySelector('.ed-abas-ed')).opacity !== '1') ruins.push(`${nome} não abriu`)
      }
      e.querySelector('.ed-aba').click()
    }
    return ruins
  })
  confere(!cortadas.length, `${rot}: ${cortadas.slice(0, 6).join(' · ')}`)

  /* Página nova: a porta fora da tela está fechada, menos no movimento reduzido. */
  await p.reload()
  await p.waitForSelector('.ed-edicao')
  await p.waitForTimeout(900)
  const q = await p.evaluate(async () => {
    const porta = document.querySelectorAll('.ed-porta')[4]
    const le = () => Number(getComputedStyle(porta).getPropertyValue('--p'))
    const antes = le()
    scrollTo({ top: porta.getBoundingClientRect().top + scrollY, behavior: 'instant' })
    await new Promise((ok) => setTimeout(ok, 1300))
    const dentro = le()
    scrollTo({ top: 0, behavior: 'instant' })
    await new Promise((ok) => setTimeout(ok, 200))
    return { antes, dentro, depois: le() }
  })
  confere(q.antes === (reduz ? 1 : 0) && q.dentro === 1 && q.depois === 1, `${rot}: a porta não abre ao entrar na tela (${JSON.stringify(q)})`)

  await p.locator('.ed-regua a').nth(EDICOES.findIndex((e) => e.code === '2023')).click()
  await espera(p, 'Trip, 2023')
  await p.waitForTimeout(700)
  confere(await aberta(p) === 'Trip, 2023', `${rot}: a régua levou a ${await aberta(p)}`)
  confere(await p.evaluate(() => document.activeElement?.id) === 'ed-2023-t', `${rot}: foco na edição`)
  confere(p.url() === `${BASE}/edicoes/2023`, `${rot}: endereço ${p.url()}`)

  /* Abas pelo teclado, e a régua troca de edição sem sair da aba. */
  await p.locator('[id="aba-edicao-2023"]').focus()
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('ArrowRight')
  await p.waitForTimeout(300)
  const abas = await p.evaluate(() => {
    const todas = [...document.querySelectorAll('[id="ed-2023"] .ed-aba')]
    return { foco: document.activeElement?.id, noTab: todas.filter((x) => x.tabIndex === 0).length, abertos: [...document.querySelectorAll('[id="ed-2023"] .ed-painel')].filter((x) => !x.hidden).map((x) => x.id).join(), donos: todas.every((x) => document.getElementById(x.getAttribute('aria-controls'))) }
  })
  confere(abas.foco === 'aba-podio-2023' && abas.noTab === 1 && abas.abertos === 'painel-podio-2023' && abas.donos, `${rot}: abas pelo teclado ${JSON.stringify(abas)}`)
  await p.locator('.ed-regua a').nth(EDICOES.findIndex((e) => e.code === '2022')).click()
  await espera(p, 'Movies, 2022')
  await p.waitForTimeout(700)
  confere(p.url() === `${BASE}/edicoes/2022?aba=podio`, `${rot}: a régua não manteve a aba (${p.url()})`)
  await p.locator('.ed-regua a').nth(EDICOES.findIndex((e) => e.code === '2023')).click()
  await espera(p, 'Trip, 2023')
  await p.waitForTimeout(700)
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
  for (const [url, aba] of [['/edicoes/2023?aba=podio', 'podio-2023'], ['/edicoes#marcas-2019.2', 'marcas-2019.2'], ['/edicoes/2024#gal-2024', 'combos-2024'], ['/edicoes#lancamento-2026.2', 'lancamento-2026.2']]) {
    await p.goto('about:blank').catch(() => {})
    await p.goto(BASE + url)
    await p.waitForSelector('.ed-edicao')
    await p.waitForTimeout(1300)
    const onde = await p.evaluate((a) => { const x = document.getElementById(`painel-${a}`); return { aberto: !x.hidden, topo: Math.round(x.closest('.ed-edicao').getBoundingClientRect().top) } }, aba)
    confere(onde.aberto && Math.abs(onde.topo) < 3, `${w}px: ${url} ${JSON.stringify(onde)}`)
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
