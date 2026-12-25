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
 *    (até 900 px é outra leitura: uma edição por vez, inteira, sem aba; ver `celular`);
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
const aberta = (p) => p.evaluate(() => document.querySelector('.ed-troca')?.dataset.atual || document.querySelector('.ed-regua [aria-current]')?.getAttribute('aria-label') || null)
const espera = (p, rotulo) => p.waitForFunction((r) => (document.querySelector('.ed-troca')?.dataset.atual || document.querySelector('.ed-regua [aria-current]')?.getAttribute('aria-label')) === r, rotulo, { timeout: 8000 }).catch(() => {})

async function tela ([w, h, reduz]) {
  const rot = `${w}×${h}${reduz ? ' reduzido' : ''}`
  const p = await pagina(w, h, reduz ? 'reduce' : undefined)
  await p.goto(`${BASE}/edicoes`)
  await p.waitForSelector('.ed-edicao')
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(1200)
  const r = await p.evaluate(() => {
    const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
    const titulo = document.querySelector('.pp-edicoes-abre h1').getBoundingClientRect()
    const logo = [...document.querySelectorAll('header img')].find((i) => i.getClientRects().length && !i.closest('main'))?.getBoundingClientRect()
    return {
      h1: document.querySelectorAll('h1').length,
      lado: document.documentElement.scrollWidth - innerWidth,
      repetidos: ids.filter((x, i) => ids.indexOf(x) !== i),
      logo: logo ? Math.round(titulo.top - logo.bottom) : 99,
      edicoes: [...document.querySelectorAll('.ed-edicao')].map((e) => ({ code: e.dataset.edicao, ficha: e.querySelector('.pp-edicoes-ficha').textContent, abas: [...e.querySelectorAll('.ed-aba')].map((a) => a.id.split('-')[1]), marcas: e.querySelector('[id^=painel-marcas]').textContent })),
    }
  })
  confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
  confere(r.lado <= 0, `${rot}: rolagem lateral de ${r.lado}px`)
  confere(!r.repetidos.length, `${rot}: ids repetidos ${r.repetidos.slice(0, 4)}`)
  confere(r.logo >= 0, `${rot}: título sobre a logo (${r.logo}px)`)
  confere(r.edicoes.map((e) => e.code).join() === EDICOES.map((e) => e.code).join(), `${rot}: ordem das edições`)
  for (const e of r.edicoes) {
    const d = detalhe(e.code)
    confere(e.ficha.replaceAll('\u00a0', ' ').includes(d.periodo.replace(/ de \d{4}$/, '')) && e.abas.join() === abasDe(d).join() && d.participantes.every((m) => e.marcas.includes(m)), `${rot}: ${e.code} incompleta`)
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
        const fim = Math.max(...[...painel.querySelectorAll('h3, p, li, button, figure, img')].filter((x) => x.getClientRects().length && !x.matches('.pp-edicoes-cenario img')).map((x) => x.getBoundingClientRect().bottom)) // a imagem do cenário passa do quadro, que a corta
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

  /* Na abertura a régua fica fora: o álbum já é a escolha. Ela entra com a primeira edição. */
  await p.evaluate(() => scrollTo({ top: document.querySelector('.ed-edicao').offsetTop, behavior: 'instant' }))
  await p.waitForSelector('.ed-regua:not([data-fora])')
  await p.waitForTimeout(500)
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

/* Celular: as 17 na abertura, uma edição aberta embaixo, lida de cima a baixo. */
async function celular ([w, h, reduz]) {
  const rot = `${w}×${h} celular`
  const p = await pagina(w, h, reduz ? 'reduce' : undefined)
  await p.goto(`${BASE}/edicoes`)
  await p.waitForSelector('.ed-lida')
  await p.waitForTimeout(1200)
  const inicio = await p.evaluate(() => ({ y: scrollY, cartoes: [...document.querySelectorAll('.pp-edicoes-album a')].map((a) => a.getAttribute('href').split('/').pop()), aberta: [...document.querySelectorAll('.ed-edicao')].map((e) => e.dataset.edicao).join() }))
  confere(inicio.y === 0, `${rot}: abriu em ${inicio.y}`)
  confere(inicio.cartoes.join() === EDICOES.map((e) => e.code).reverse().join(), `${rot}: as 17 na abertura`)
  confere(inicio.aberta === EDICOES[EDICOES.length - 1].code, `${rot}: abriu a edição ${inicio.aberta}`)
  for (const e of EDICOES) {
    const d = detalhe(e.code)
    await p.locator(`.pp-edicoes-album a[href$="/${e.code}"]`).evaluate((a) => a.click())
    await p.waitForSelector(`[id="ed-${e.code}"]`)
    await p.waitForTimeout(450)
    const r = await p.evaluate(() => {
      const a = document.querySelector('.ed-lida')
      return { n: document.querySelectorAll('.ed-edicao').length, topo: Math.round(a.getBoundingClientRect().top), foco: document.activeElement?.id, texto: a.textContent, cats: a.querySelectorAll('.pp-edicoes-lista tbody tr').length,
        abas: a.querySelectorAll('[role="tab"], .scw-faixa:not(.edx-gal__faixa)').length, lado: document.documentElement.scrollWidth - innerWidth, ids: [...document.querySelectorAll('[id]')].map((x) => x.id).filter((x, i, l) => l.indexOf(x) !== i).join() }
    })
    confere(r.n === 1 && Math.abs(r.topo) < 3 && r.foco === `ed-${e.code}-t`, `${rot}: ${e.code} abriu com ${JSON.stringify([r.n, r.topo, r.foco])}`)
    confere(d.participantes.every((m) => r.texto.includes(m)), `${rot}: ${e.code} incompleta`)
    confere(r.cats === d.premiacao.categorias.length, `${rot}: ${e.code} com ${r.cats} categorias`)
    confere(r.abas === 0 && r.lado <= 0 && !r.ids, `${rot}: ${e.code} aba, rolagem lateral ou id repetido ${JSON.stringify([r.abas, r.lado, r.ids])}`)
    confere(p.url() === `${BASE}/edicoes/${e.code}`, `${rot}: endereço ${p.url()}`)
    /* A barra acompanha a troca, e cada seta diz o nome da edição para onde leva. */
    const i = EDICOES.indexOf(e)
    const barra = await p.evaluate(() => [...document.querySelectorAll('.ed-troca__seta')].map((a) => a.textContent.replace(/\s+/g, ' ')).join('|'))
    confere(await aberta(p) === `${e.tema}, ${e.ano}`, `${rot}: a barra ficou em ${await aberta(p)}, com ${e.code} aberta`)
    confere(barra === [EDICOES[i - 1], EDICOES[i + 1]].filter(Boolean).map((x) => x.tema).join('|'), `${rot}: as setas de ${e.code} dizem ${barra}`)
  }
  /* Régua, próxima edição, o Voltar do navegador e a volta às 17. */
  const naFolha = async (c) => { await p.locator('.ed-troca__nome').evaluate((b) => b.click()); await p.locator(`.ed-folha a[href="/edicoes/${c}"]`).evaluate((a) => a.click()) }
  await naFolha('2022')
  await espera(p, 'Movies, 2022')
  await p.waitForSelector('.ed-folha', { state: 'detached', timeout: 3000 }).catch(() => {})
  confere(await p.locator('.ed-folha').count() === 0, `${rot}: a folha das 17 não fechou`)
  /* A seta da barra leva à edição seguinte no mesmo assunto; a outra desfaz. */
  await p.evaluate(() => { document.documentElement.dataset.semEncaixe = ''; scrollTo({ top: document.getElementById('painel-podio-2022').getBoundingClientRect().top + scrollY, behavior: 'instant' }) })
  await p.waitForTimeout(400)
  await p.locator('.ed-troca__seta').last().evaluate((a) => a.click())
  await espera(p, 'Trip, 2023')
  await p.waitForTimeout(900)
  confere(Math.abs(await p.evaluate(() => document.getElementById('painel-podio-2023').getBoundingClientRect().top)) < 24, `${rot}: a seta não manteve o assunto`)
  await p.locator('.ed-troca__seta').first().evaluate((a) => a.click())
  await espera(p, 'Movies, 2022')
  await p.waitForTimeout(900)
  await p.locator('.pp-edicoes-vizinhas li:last-child a').evaluate((a) => a.click())
  await espera(p, 'Trip, 2023')
  confere(await aberta(p) === 'Trip, 2023', `${rot}: a próxima de 2022 levou a ${await aberta(p)}`)
  await p.waitForTimeout(700)
  await p.goBack()
  await p.waitForSelector('[id="ed-2022"]', { timeout: 5000 }).catch(() => {})
  confere(await p.locator('[id="ed-2022"]').count() === 1 && p.url().endsWith('/2022'), `${rot}: o voltar não reabriu 2022`)
  await p.waitForTimeout(1200) // o Voltar ainda está devolvendo a altura
  await p.locator('.pp-edicoes-vizinhas > a').evaluate((a) => a.click())
  await p.waitForFunction(() => scrollY < 2, null, { timeout: 5000 }).catch(() => {})
  confere(await p.evaluate(() => scrollY) < 2, `${rot}: "Ver as 17 edições" não voltou ao começo`)
  confere(await p.evaluate(() => document.activeElement?.tagName) === 'H1', `${rot}: "Ver as 17 edições" não levou o foco`)
  /* Dois toques seguidos na régua: vale o último. Sair, recarregar: volta ao ponto da leitura. */
  await p.goto(`${BASE}/edicoes/2024`)
  await espera(p, 'Books, 2024')
  await p.waitForTimeout(900)
  const regua = (c) => p.locator(`.ed-troca a[href="/edicoes/${c}"]`).first().evaluate((a) => a.click())
  await regua('2025'); await p.waitForTimeout(80); await regua('2024')
  await p.waitForTimeout(900)
  confere(await aberta(p) === 'Books, 2024', `${rot}: dois toques seguidos pararam em ${await aberta(p)}`)
  await p.evaluate(() => scrollTo({ top: 3500, behavior: 'instant' }))
  await p.waitForTimeout(500)
  await p.reload()
  await p.waitForSelector('[id="ed-2024"]')
  await p.waitForTimeout(1300)
  const depois = await p.evaluate(() => scrollY)
  confere(Math.abs(depois - 3500) < 60, `${rot}: recarregar no meio parou em ${depois}`)
  await p.locator('.pp-edicoes-fecho .scw-bt').evaluate((a) => a.click())
  await p.waitForSelector('.ed-lida', { state: 'detached' })
  await p.goBack()
  await p.waitForSelector('[id="ed-2024"]')
  await p.waitForTimeout(1300)
  const voltou = await p.evaluate(() => scrollY)
  confere(Math.abs(voltou - 3500) < 60, `${rot}: voltar de outra página parou em ${voltou}`)
  /* Girar o aparelho mantém a edição. */
  for (const [lw, lh] of [[1024, 768], [w, h]]) {
    await p.setViewportSize({ width: lw, height: lh })
    await p.waitForTimeout(1300)
    const g = await p.evaluate(() => ({ topo: Math.round(document.getElementById('ed-2024')?.getBoundingClientRect().top ?? 9999), url: location.pathname }))
    confere(Math.abs(g.topo) < 3 && g.url === '/edicoes/2024', `${rot}: girar para ${lw} parou em ${JSON.stringify(g)}`)
  }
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
    const onde = await p.evaluate((a) => { const x = document.getElementById(`painel-${a}`); return { aberto: !x.hidden, topo: Math.round((innerWidth > 900 ? x.closest('.ed-edicao') : x).getBoundingClientRect().top) } }, aba)
    confere(onde.aberto && Math.abs(onde.topo) < 3, `${w}px: ${url} ${JSON.stringify(onde)}`)
  }
  await p.context().close()
  console.log(`  · links ${w}px`)
}

try {
  /* `computador`, `celular` ou `links` roda só a parte; sem nada, todas. */
  const partes = { computador: () => [[1440, 900], [1024, 768], [1440, 900, true]].map(tela).concat(tela([1280, 720])), celular: () => [[768, 1024], [390, 664], [375, 667, true]].map(celular), links: () => [[1440, 900], [390, 844]].map(links) }
  for (const parte of partes[process.argv[2]] ? [process.argv[2]] : Object.keys(partes)) await Promise.all(partes[parte]())
} catch (e) { falhas.push(e.message) }
await navegador.close()
parar()
console.log(falhas.length ? `\n✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '\n✓ Edições no navegador')
process.exit(falhas.length ? 1 : 0)
