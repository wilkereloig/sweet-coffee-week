/*
 * Edições no navegador — a página única, contra o BUILD de produção (vite
 * preview). A lógica pura está em edicoes.test.mjs.
 *
 *   npm run build && npm run test:edicoes-navegador
 *   SCW_DIST=<pasta> node tests/edicoes-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:3000 node tests/edicoes-navegador.mjs   (site já no ar)
 *
 * Desde 25/12/2026 a página abre na primeira edição e mostra UMA por vez, no computador e no celular.
 *
 * 1. computador: um h1, sem rolagem lateral, ids únicos; em cada uma das 17, um assunto por tela (capa, combos,
 *    pódio, casas, lançamento, vizinhas), cada um da altura da janela e com o conteúdo acima da linha do tempo; um
 *    botão só para os combos; na capa, o texto não encosta na mesa nem sai da parede lisa;
 * 2. a linha do tempo troca de edição no mesmo assunto; rolar nunca troca; a roda passa um assunto por vez; o Voltar
 *    reabre onde estava;
 * 3. celular: ver `celular`; link direto, ?aba= e âncora antiga chegam no lugar: ver `links`;
 * 4. o fim da página: sugerir um tema ou uma casa sem nome e sem e-mail, com o envio interceptado: ver `sugere`.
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

const daRegua = (p, c) => p.locator('.ed-regua a').nth(EDICOES.findIndex((e) => e.code === c)).evaluate((a) => a.click())
const naTela = (p) => p.evaluate(() => [...document.querySelectorAll('.pp-edicoes-ed [data-tela]')].find((x) => Math.abs(x.getBoundingClientRect().top) < 3)?.id || document.querySelector('.pp-edicoes-vizinhas')?.className || null)

async function tela ([w, h, reduz]) {
  const rot = `${w}×${h}${reduz ? ' reduzido' : ''}`
  const p = await pagina(w, h, reduz ? 'reduce' : undefined)
  await p.goto(`${BASE}/edicoes`)
  await p.waitForSelector('.ed-edicao')
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(1200)
  confere(await p.evaluate(() => scrollY) === 0 && await aberta(p) === 'Início, 2016', `${rot}: abriu em ${await aberta(p)}`)

  for (const e of EDICOES) {
    const d = detalhe(e.code)
    await daRegua(p, e.code)
    await p.waitForSelector(`[id="ed-${e.code}"]`)
    await p.waitForTimeout(700)
    const r = await p.evaluate(() => {
      const ids = [...document.querySelectorAll('[id]')].map((x) => x.id), ed = document.querySelector('.ed-edicao')
      const regua = document.querySelector('.ed-regua').offsetHeight
      const y = (x) => x.getBoundingClientRect()
      const telas = [...ed.querySelectorAll('[data-tela]')].map((t) => {
        const fundo = y(t).top + innerHeight - regua
        const dentro = [...t.querySelectorAll('h2, h3, h4, p, li, a, button, video')].filter((x) => x.getClientRects().length && !x.closest('.pp-edicoes-cenario, .scw-sr, .scw-trilho__fotos > li:not(.is-atual)') && getComputedStyle(x).position !== 'absolute')
        const pior = Math.max(...dentro.map((x) => y(x).bottom)) - fundo
        return { id: t.id.split('-')[1] || 'vizinhas', alto: t.offsetHeight, sobra: Math.round(pior) }
      })
      const capa = ed.querySelector('.pp-edicoes-capa'), texto = capa.querySelector('.pp-edicoes-capa__texto > p'), botao = capa.querySelector('.pp-edicoes-capa__acao')
      const mesa = parseFloat(getComputedStyle(capa).getPropertyValue('--mesa'))
      return { h1: document.querySelectorAll('h1').length, n: document.querySelectorAll('.ed-edicao').length, lado: document.documentElement.scrollWidth - innerWidth, repetidos: ids.filter((x, i) => ids.indexOf(x) !== i), telas,
        fatos: capa.querySelector('.pp-edicoes-fatos').textContent.replaceAll('\u00a0', ' '), marcas: ed.querySelector('[id^=painel-marcas]').textContent,
        combos: [...ed.querySelectorAll('.pp-edicoes-capa a, .pp-edicoes-capa button')].filter((x) => /combos/i.test(x.textContent)).length,
        folga: Math.round(y(botao).top - y(texto).bottom), naMesa: Math.round(y(botao).top - y(capa).top - mesa), logo: Math.round(y(capa.querySelector('h2')).top) }
    })
    const q = `${rot}: ${e.code}`
    confere(r.h1 === 1 && r.n === 1, `${q}: ${r.h1} h1, ${r.n} edições na página`)
    confere(r.lado <= 0, `${q}: rolagem lateral de ${r.lado}px`)
    confere(!r.repetidos.length, `${q}: ids repetidos ${r.repetidos.slice(0, 4)}`)
    confere(r.telas.map((t) => t.id).join() === [...abasDe(d), 'vizinhas'].join(), `${q}: assuntos ${r.telas.map((t) => t.id)}`)
    confere(r.telas.every((t) => Math.abs(t.alto - h) < 2 && t.sobra <= 1), `${q}: ${r.telas.filter((t) => Math.abs(t.alto - h) >= 2 || t.sobra > 1).map((t) => `${t.id} ${t.alto}px, ${t.sobra} sob a régua`).join(' · ')}`)
    confere(r.fatos.includes(d.periodo.replace(/ de \d{4}$/, '')) && d.participantes.every((m) => r.marcas.includes(m)), `${q}: incompleta`)
    confere(r.combos === 1, `${q}: ${r.combos} botões para os combos`)
    confere(r.folga >= 16, `${q}: o texto da capa a ${r.folga}px do botão`)
  }

  /* O botão da capa leva aos combos; a linha do tempo troca de edição no mesmo assunto; o Voltar desfaz. */
  await daRegua(p, '2023')
  await espera(p, 'Trip, 2023')
  await p.waitForTimeout(700)
  confere(p.url() === `${BASE}/edicoes/2023`, `${rot}: endereço ${p.url()}`)
  await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await p.locator('.pp-edicoes-capa__acao').click()
  await p.waitForTimeout(1500)
  confere(await naTela(p) === 'painel-combos-2023', `${rot}: "Ver os combos" parou em ${await naTela(p)}`)
  await daRegua(p, '2022')
  await espera(p, 'Movies, 2022')
  await p.waitForTimeout(900)
  confere(await naTela(p) === 'painel-combos-2022', `${rot}: a linha do tempo não manteve o assunto (${await naTela(p)})`)
  if (!reduz) {
    /* Uma volta da roda, um assunto; e a edição não muda, por mais que se role. */
    for (const alvo of ['painel-podio-2022', 'painel-marcas-2022', 'pp-edicoes-vizinhas']) {
      await p.mouse.move(w / 2, h / 2)
      await p.mouse.wheel(0, 120)
      await p.waitForTimeout(1500)
      confere(await naTela(p) === alvo, `${rot}: a roda parou em ${await naTela(p)}, era ${alvo}`)
    }
    confere(await aberta(p) === 'Movies, 2022', `${rot}: rolar trocou para ${await aberta(p)}`)
    await p.locator('.pp-edicoes-porta.is-proxima a').click()
    await espera(p, 'Trip, 2023')
    await p.waitForTimeout(900)
    confere(await naTela(p) === 'painel-edicao-2023', `${rot}: a próxima edição abriu em ${await naTela(p)}`)
  } else { await daRegua(p, '2023'); await espera(p, 'Trip, 2023') }
  await p.waitForTimeout(400)
  await p.goBack()
  await espera(p, 'Movies, 2022')
  confere(await aberta(p) === 'Movies, 2022', `${rot}: o Voltar foi a ${await aberta(p)}`)
  await p.context().close()
  console.log(`  · ${rot}`)
}

/* Celular: abre na primeira; uma edição por vez, lida de cima a baixo; a escolha é a barra presa na base e a folha das 17. */
async function celular ([w, h, reduz]) {
  const rot = `${w}×${h} celular`
  const p = await pagina(w, h, reduz ? 'reduce' : undefined)
  await p.goto(`${BASE}/edicoes`)
  await p.waitForSelector('.ed-lida')
  await p.waitForTimeout(1200)
  const naFolha = async (c) => { await p.locator('.ed-troca__nome').evaluate((b) => b.click()); await p.locator(`.ed-folha a[href="/edicoes/${c}"]`).evaluate((a) => a.click()) }
  const inicio = await p.evaluate(() => ({ y: scrollY, aberta: [...document.querySelectorAll('.ed-edicao')].map((e) => e.dataset.edicao).join(), logos: [...document.querySelectorAll('.pp-cab .scw-marca')].filter((x) => getComputedStyle(x).visibility !== 'hidden').length }))
  confere(inicio.y === 0 && inicio.aberta === '2016', `${rot}: abriu a edição ${inicio.aberta}, em ${inicio.y}`)
  confere(inicio.logos === 0, `${rot}: a logo do cabeçalho por cima da capa`)
  for (const e of EDICOES) {
    const d = detalhe(e.code)
    if (e.code !== '2016') await naFolha(e.code) // a primeira já está aberta
    await p.waitForSelector(`[id="ed-${e.code}"]`)
    await p.waitForTimeout(450)
    const r = await p.evaluate(() => {
      const a = document.querySelector('.ed-lida')
      return { n: document.querySelectorAll('.ed-edicao').length, topo: Math.round(a.getBoundingClientRect().top), foco: document.activeElement?.id, texto: a.textContent, cats: a.querySelectorAll('.pp-edicoes-lista tbody tr').length,
        abas: a.querySelectorAll('[role="tab"], .scw-faixa:not(.edx-gal__faixa)').length, lado: document.documentElement.scrollWidth - innerWidth, ids: [...document.querySelectorAll('[id]')].map((x) => x.id).filter((x, i, l) => l.indexOf(x) !== i).join() }
    })
    confere(r.n === 1 && Math.abs(r.topo) < 3 && (e.code === '2016' || r.foco === `ed-${e.code}-t`), `${rot}: ${e.code} abriu com ${JSON.stringify([r.n, r.topo, r.foco])}`)
    confere(d.participantes.every((m) => r.texto.includes(m)), `${rot}: ${e.code} incompleta`)
    confere(r.cats === d.premiacao.categorias.length, `${rot}: ${e.code} com ${r.cats} categorias`)
    confere(r.abas === 0 && r.lado <= 0 && !r.ids, `${rot}: ${e.code} aba, rolagem lateral ou id repetido ${JSON.stringify([r.abas, r.lado, r.ids])}`)
    confere(e.code === '2016' || p.url() === `${BASE}/edicoes/${e.code}`, `${rot}: endereço ${p.url()}`)
    /* A barra acompanha a troca, e cada seta diz o nome da edição para onde leva. */
    const i = EDICOES.indexOf(e)
    const barra = await p.evaluate(() => [...document.querySelectorAll('.ed-troca__seta')].map((a) => a.textContent.replace(/\s+/g, ' ')).join('|'))
    confere(await aberta(p) === `${e.tema}, ${e.ano}`, `${rot}: a barra ficou em ${await aberta(p)}, com ${e.code} aberta`)
    confere(barra === [EDICOES[i - 1], EDICOES[i + 1]].filter(Boolean).map((x) => x.tema).join('|'), `${rot}: as setas de ${e.code} dizem ${barra}`)
  }
  /* Régua, próxima edição e o Voltar do navegador. */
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
  /* Dois toques seguidos na régua: vale o último. Sair, recarregar: volta ao ponto da leitura. */
  await p.goto(`${BASE}/edicoes/2024`)
  await espera(p, 'Books, 2024')
  await p.waitForTimeout(900)
  const regua = (c) => p.locator(`.ed-troca a[href="/edicoes/${c}"]`).first().evaluate((a) => a.click())
  await regua('2025'); await p.waitForTimeout(80); await regua('2024')
  await p.waitForTimeout(900)
  confere(await aberta(p) === 'Books, 2024', `${rot}: dois toques seguidos pararam em ${await aberta(p)}`)
  await p.evaluate(() => scrollTo({ top: document.getElementById('painel-podio-2024').getBoundingClientRect().top + scrollY, behavior: 'instant' })) // uma parada de verdade
  await p.waitForTimeout(900)
  const lia = await p.evaluate(() => scrollY) // o encaixe pode ter ajustado o ponto
  await p.reload()
  await p.waitForSelector('[id="ed-2024"]')
  await p.waitForTimeout(1300)
  const depois = await p.evaluate(() => scrollY)
  confere(Math.abs(depois - lia) < 60, `${rot}: recarregar no meio parou em ${depois}`)
  await p.locator('.pp-edicoes-fecho [role="radio"]').last().evaluate((a) => a.click()) // Uma casa → A casa é minha
  await p.locator('.pp-edicoes-fecho a.pp-link').evaluate((a) => a.click())
  await p.waitForSelector('.ed-lida', { state: 'detached' })
  await p.goBack()
  await p.waitForSelector('[id="ed-2024"]')
  await p.waitForTimeout(1300)
  const voltou = await p.evaluate(() => scrollY)
  confere(Math.abs(voltou - lia) < 60, `${rot}: voltar de outra página parou em ${voltou}`)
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
    const onde = await p.evaluate((a) => { const x = document.getElementById(`painel-${a}`); return { topo: Math.round((x).getBoundingClientRect().top) } }, aba)
    confere(Math.abs(onde.topo) < 3, `${w}px: ${url} ${JSON.stringify(onde)}`)
  }
  await p.context().close()
  console.log(`  · links ${w}px`)
}

/* O fim da página. Nada sai daqui: todo POST é respondido pelo teste. */
async function sugere ([w, h]) {
  const rot = `${w}×${h} sugestão`
  const p = await pagina(w, h)
  const idos = []
  let responde = 500
  await p.route('**/*', (r) => {
    if (r.request().method() !== 'POST') return r.fallback()
    if (/pesquisa/.test(r.request().postData() || '')) idos.push(JSON.parse(r.request().postData()))
    return r.fulfill({ status: responde, contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: '{"ok":true,"data":null}' })
  })
  await p.goto(`${BASE}/edicoes#sugerir`)
  await p.waitForSelector('#sugerir h2')
  await p.waitForTimeout(1600)
  const caixa = p.locator('#sugerir'), campos = caixa.locator('input'), enviar = caixa.locator('button[type="submit"]')
  confere(Math.abs(await caixa.evaluate((e) => e.getBoundingClientRect().top)) < 3, `${rot}: o link #sugerir não parou no fim da página`)
  confere(await campos.count() === 2 && await caixa.locator('input[type="email"], [autocomplete="name"]').count() === 0, `${rot}: pede mais do que a sugestão`)
  await enviar.click()
  confere(await caixa.locator('.pp-campo__erro').count() === 1 && await campos.first().evaluate((e) => e === document.activeElement), `${rot}: vazio, não disse o que falta`)
  confere(idos.length === 0, `${rot}: enviou vazio`)
  await campos.first().fill('Novelas dos anos 90')
  confere(await campos.last().isVisible(), `${rot}: o detalhe não apareceu`)
  if (w > 900) confere(await caixa.locator('.pp-edicoes-lousa').textContent() === 'Novelas dos anos 90', `${rot}: a lousa não mostra o tema`)
  await enviar.click()
  await caixa.locator('.pp-aviso').waitFor({ timeout: 8000 }).catch(() => falhas.push(`${rot}: falhou calado`))
  confere(await campos.first().inputValue() === 'Novelas dos anos 90', `${rot}: a falha apagou o texto`)
  responde = 200
  await enviar.click()
  await caixa.locator('[role="status"] h2').waitFor({ timeout: 8000 }).catch(() => falhas.push(`${rot}: não confirmou`))
  const corpo = idos.at(-1)?.corpo
  confere(corpo?.p_email === null && corpo?.p_nome === null && corpo?.p_respostas?.sugestao === 'tema' && corpo?.p_respostas?.texto === 'Novelas dos anos 90', `${rot}: enviou ${JSON.stringify(corpo)}`)
  await p.waitForTimeout(200)
  confere(await p.evaluate(() => document.activeElement?.id) === 'pp-edicoes-fecho-t', `${rot}: o foco se perdeu depois do envio`)
  confere(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth) <= 0, `${rot}: rolagem lateral`)
  await caixa.locator('button.pp-link').click()
  confere(await campos.first().inputValue() === '', `${rot}: a outra sugestão começou com o texto da anterior`)
  await p.context().close()
  console.log(`  · ${rot}`)
}

try {
  /* `computador`, `celular`, `links` ou `sugere` roda só a parte; sem nada, todas. */
  const partes = { computador: () => [[1440, 900], [1024, 768], [1440, 900, true]].map(tela).concat(tela([1280, 720])), celular: () => [[768, 1024], [390, 664], [375, 667, true]].map(celular), links: () => [[1440, 900], [390, 844]].map(links), sugere: () => [[1440, 810], [390, 664]].map(sugere) }
  for (const parte of partes[process.argv[2]] ? [process.argv[2]] : Object.keys(partes)) await Promise.all(partes[parte]())
} catch (e) { falhas.push(e.message) }
await navegador.close()
parar()
console.log(falhas.length ? `\n✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '\n✓ Edições no navegador')
process.exit(falhas.length ? 1 : 0)
