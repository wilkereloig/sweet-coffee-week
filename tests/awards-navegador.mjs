/*
 * Sweet Awards no navegador. Computador: as 12 edições, cada uma em UMA tela, e as
 * trocas de edição, júri e categoria no lugar, sem rolar. Celular e tablet em pé (no
 * WebKit, o motor do iPhone): as 12 à vista e a premiação inteira da escolhida,
 * lida descendo o dedo, sem aba, seta nem folha.
 *   SCW_DIST=<pasta> node tests/awards-navegador.mjs   (contra o build, fora do projeto)
 *   node tests/awards-navegador.mjs --base=http://localhost:3000   (servidor no ar)
 * Com o servidor no ar, dá para dividir e rodar ao mesmo tempo: --parte=toques,
 * --parte=computador e --parte=celular. Sem --parte, roda tudo.
 */
import { chromium, webkit } from 'playwright'
import { spawn, execSync } from 'node:child_process'
import { AWARDS_DADOS } from '../src/data/handoff/awardsData.js'

const PORT = 5218
const NO_AR = process.argv.find((a) => a.startsWith('--base='))?.slice(7)
const BASE = NO_AR || `http://localhost:${PORT}`
const PARTE = process.argv.find((a) => a.startsWith('--parte='))?.slice(8)
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!NO_AR) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = NO_AR ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const EDICOES = ['2019.1', '2019.2', '2020.1', '2020.2', '2021.1', '2021.2', '2022', '2023', '2024', '2025', '2026.1', '2026.2']
const [navegador, safari] = await Promise.all([chromium.launch(), webkit.launch()])
async function pagina (w, h) {
  const cel = w <= 900
  const ctx = await (cel ? safari : navegador).newContext({ viewport: { width: w, height: h }, isMobile: cel, hasTouch: cel })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.setDefaultTimeout(10000)
  p.on('pageerror', (e) => falhas.push(`${w}: ${e.message}`))
  return p
}

const abrir = async (p, e) => {
  await p.waitForSelector('.aw-estante a')
  await p.evaluate((c) => document.querySelector(`.aw-estante a[href$="/${c}"]`).click(), e)
  await p.waitForSelector(`.aw-estante a[href$="/${e}"][aria-current]`)
}
const visivel = '.aw-cat:not([hidden])'

async function telas ([w, h]) {
  const p = await pagina(w, h)
  /* Uma carga só: as outras edições se abrem pelo toque, como faz a pessoa. */
  await p.goto(`${BASE}/sweet-awards/${EDICOES[0]}`)
  for (const e of EDICOES) {
    await abrir(p, e)
    await p.waitForSelector('.aw-card:visible')
    const r = await p.evaluate(async () => {
      await document.fonts.ready
      const fotos = [...document.querySelectorAll('.scw-pg--awards img')]
      fotos.forEach((x) => { x.loading = 'eager' })
      await Promise.all(fotos.map((x) => x.complete ? 0 : new Promise((ok) => { x.onload = x.onerror = ok; setTimeout(ok, 6000) })))
      /* Todas as categorias, uma a uma: o que está escondido não tem medida. */
      const cortado = []; const diferentes = []; const fora = []
      const grupos = [...document.querySelectorAll('.aw-grupo')]
      for (const g of grupos) for (const cat of g.children) {
        const antes = grupos.map((x) => [x, x.hidden, [...x.children].map((c) => c.hidden)])
        grupos.forEach((x) => { x.hidden = x !== g; [...x.children].forEach((c) => { c.hidden = c !== cat }) })
        const cards = [...cat.querySelectorAll('.aw-card')]
        const caixas = cards.map((c) => c.getBoundingClientRect())
        if (caixas.some((q) => Math.abs(q.height - caixas[0].height) > 1 || Math.abs(q.width - caixas[0].width) > 1)) diferentes.push(cat.id)
        cards.forEach((c, n) => {
          const t = document.createRange(); t.selectNodeContents(c.querySelector('.aw-card__nome'))
          const q = t.getBoundingClientRect()
          if (q.bottom > caixas[n].bottom + 1 || q.right > caixas[n].right + 1 || q.height > caixas[n].height) fora.push(`${cat.id} ${c.textContent}`)
          if (c.querySelector('.aw-card__foto').getBoundingClientRect().height < 24) fora.push(`${cat.id} sem foto à vista`)
        })
        antes.forEach(([x, oculto, filhos]) => { x.hidden = oculto; [...x.children].forEach((c, n) => { c.hidden = filhos[n] }) })
      }
      for (const x of document.querySelectorAll('.aw-estante b, .aw-abre h1, .aw-tela [role="tab"]')) if (x.offsetWidth && x.scrollWidth > x.clientWidth + 1) cortado.push(x.textContent.slice(0, 40))
      return {
        fotos: fotos.filter((x) => !x.naturalWidth).map((x) => x.src),
        lado: document.documentElement.scrollWidth - innerWidth,
        h1: document.querySelectorAll('h1').length,
        telas: document.querySelectorAll('main [data-tela]').length,
        altura: document.querySelector('.aw-tela').offsetHeight - innerHeight,
        edicoes: document.querySelectorAll('.aw-estante a').length,
        cortado, diferentes, fora,
      }
    })
    const rot = `${w} ${e}`
    confere(!r.fotos.length, `${rot}: imagem que não abriu: ${r.fotos}`)
    confere(r.lado <= 0, `${rot}: rola de lado ${r.lado}px`)
    confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
    confere(r.telas === 1 && Math.abs(r.altura) <= 2, `${rot}: ${r.telas} tela(s), ${r.altura}px além da janela`)
    confere(r.edicoes === EDICOES.length, `${rot}: ${r.edicoes} edições na escolha`)
    confere(!r.cortado.length, `${rot}: texto cortado: ${r.cortado.join(' | ')}`)
    confere(!r.fora.length, `${rot}: não cabe no card: ${r.fora.join(' | ')}`)
    confere(!r.diferentes.length, `${rot}: cards de tamanhos diferentes: ${r.diferentes}`)
  }
  await p.context().close()
}

async function caminho ([w, h]) {
  const p = await pagina(w, h)
  const parado = async (oque) => confere((await p.evaluate(() => scrollY)) === 0, `${w}: ${oque} rolou a página`)
  const edicao = async (c) => {
    await p.click(`.aw-estante a[href$="/${c}"]`)
    await p.waitForURL(`**/sweet-awards/${c}`)
    await p.waitForTimeout(500)
    await parado(`trocar para ${c}`)
    confere((await p.getAttribute('.aw-estante a[aria-current]', 'href')) === `/sweet-awards/${c}`, `${w}: ${c} não ficou marcada`)
  }
  const categoria = async (nome) => {
    await p.getByRole('tab', { name: nome, exact: true }).click()
    await p.waitForTimeout(200)
    await parado(`a categoria ${nome}`)
  }
  const titulo = () => p.textContent(`.aw-grupo:not([hidden]) > ${visivel} h3`)

  await p.goto(`${BASE}/sweet-awards`)
  confere(/Cartoon/.test(await p.textContent('.aw-controles h2')), `${w}: não abriu na mais recente`)
  await categoria('Super Sweet Lovers')
  confere((await p.locator('.aw-lovers li:visible').count()) === 3, `${w}: Super Sweet Lovers sem os três`)
  await categoria('Apresentação')

  /* A categoria escolhida segue na edição nova, se ela a tiver. */
  await edicao('2021.1')
  confere((await titulo()) === 'Melhor Apresentação', `${w}: a categoria não se manteve (${await titulo()})`)
  confere(/Séries/.test(await p.title()), `${w}: título da aba ${await p.title()}`)
  await p.getByRole('tab', { name: 'Júri Técnico' }).click()
  await p.waitForTimeout(200)
  await parado('o júri')
  confere((await titulo()) === 'Melhor Apresentação', `${w}: o júri trocou a categoria`)
  confere(await p.locator('#aw-juri_tecnico').isVisible() && !(await p.locator('#aw-sweet_lovers').isVisible()), `${w}: 2021.1 sem a troca de júri`)
  await categoria('Menção honrosa')
  confere((await p.locator('.aw-mencao li:visible').count()) === 4, `${w}: 2021.1 sem a menção honrosa`)

  /* Teclado. */
  await categoria('Combo')
  await p.locator('.aw-cats [aria-selected="true"]').focus()
  await p.keyboard.press('ArrowRight')
  confere((await titulo()) === 'Melhor Doce', `${w}: a seta levou a ${await titulo()}`)
  confere((await p.locator('.aw-cats [tabindex="0"]').count()) === 1, `${w}: mais de uma aba na ordem de foco`)

  await p.goBack()
  await p.waitForFunction(() => /Cartoon/.test(document.querySelector('.aw-controles h2').textContent)).catch(() => falhas.push(`${w}: voltar não trouxe a Cartoon`))
  await edicao('2026.1')
  confere((await p.locator('.aw-lovers').count()) === 0, `${w}: Super Sweet Lovers fora da Cartoon`)
  await p.goto(`${BASE}/sweet-awards/2021.2#juri_tecnico-1`)
  await p.waitForSelector('.aw-card:visible')
  confere(await p.locator('#juri_tecnico-1').isVisible(), `${w}: o link direto da categoria não a abriu`)
  await p.click('.aw-pe a')
  await p.waitForURL('**/edicoes/2021.2')
  await p.context().close()
}

/* ---- Celular e tablet em pé: leitura contínua ------------------------------ */
async function leitura ([w, h, edicoes]) {
  const p = await pagina(w, h)
  await p.goto(`${BASE}/sweet-awards/${edicoes[0]}`)
  for (const e of edicoes) {
    await abrir(p, e)
    await p.waitForSelector(`.aw-lida[data-edicao="${e}"] .scw-podios__cat`)
    await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
    const r = await p.evaluate(async () => {
      await document.fonts.ready
      const fotos = [...document.querySelectorAll('.scw-pg--awards img')]
      await Promise.race([Promise.all(fotos.map((x) => { x.loading = 'eager'; return x.complete ? 0 : new Promise((ok) => { x.onload = x.onerror = ok }) })), new Promise((ok) => setTimeout(ok, 8000))])
      const pg = document.querySelector('.scw-pg--awards')
      const cx = (x) => x.getBoundingClientRect()
      const cortado = [...pg.querySelectorAll('h1, h2, h3, h4, .aw-estante span, .scw-podios li > span, .aw-mencao span, .aw-lovers strong')].filter((x) => {
        const t = document.createRange(); t.selectNodeContents(x)
        const q = t.getBoundingClientRect(); const c = cx(x.closest('li') || x.closest('section') || pg)
        return q.right > c.right + 1 || q.left < c.left - 1 || q.bottom > c.bottom + 1
      }).map((x) => x.textContent.slice(0, 40))
      return {
        fotos: fotos.filter((x) => !x.naturalWidth).map((x) => x.src),
        lado: document.documentElement.scrollWidth - innerWidth,
        h1: document.querySelectorAll('h1').length,
        cortado,
        cliques: [...pg.querySelectorAll('[role="tab"], dialog, .scw-faixa, .aw-lida button, [hidden]')].filter((x) => !x.closest('.scw-cg')).length,
        edicoes: [...pg.querySelectorAll('.aw-estante a')].filter((a) => cx(a).height >= 44 && cx(a).width >= 44).length,
        cats: [...pg.querySelectorAll('.scw-podios__cat')].filter((c) => cx(c).height > 90).length,
        lugares: pg.querySelectorAll('.scw-podios ol li').length,
        miudo: [...pg.querySelectorAll('h2, h3, h4, p, span, b, a')].filter((x) => x.offsetParent && !x.closest('.scw-sr') && x.textContent.trim() && parseFloat(getComputedStyle(x).fontSize) < 15).length,
        marca: pg.querySelector('.aw-estante a[aria-current]').getAttribute('href').split('/').pop(),
        invade: Math.max(cx(document.querySelector('.scw-header a')).bottom + scrollY, 0) > cx(pg.querySelector('h1')).top + scrollY + 1 && cx(document.querySelector('.scw-header a')).top + scrollY < innerHeight / 3 && scrollY < 10,
      }
    })
    const rot = `${w} ${e}`
    const ed = AWARDS_DADOS.edicoes.find((x) => x.code === e)
    confere(!r.fotos.length, `${rot}: imagem que não abriu: ${r.fotos}`)
    confere(r.lado <= 0, `${rot}: rola de lado ${r.lado}px`)
    confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
    confere(!r.cortado.length, `${rot}: texto cortado: ${r.cortado.join(' | ')}`)
    confere(!r.cliques, `${rot}: ${r.cliques} aba, folha ou carrossel no caminho da leitura`)
    confere(r.edicoes === EDICOES.length, `${rot}: ${r.edicoes} edições à vista`)
    confere(r.marca === e, `${rot}: marcada a ${r.marca}`)
    confere(r.cats === ed.cats.length, `${rot}: ${r.cats} categorias à vista, são ${ed.cats.length}`)
    confere(r.lugares === ed.cats.flatMap((c) => c.pod.flatMap((x) => x.nomes)).length, `${rot}: ${r.lugares} lugares`)
    confere(!r.miudo, `${rot}: ${r.miudo} texto(s) com menos de 15 px`)
    confere(!r.invade, `${rot}: a logo cobre o título`)
  }
  await p.context().close()
}

async function toque ([w, h]) {
  const p = await pagina(w, h)
  /* O resultado encosta no alto da janela, e a rolagem já parou. */
  const noResultado = async (oque) => {
    const y = await p.waitForFunction(() => {
      const t = Math.round(document.querySelector('.aw-lida').getBoundingClientRect().top)
      const parou = window.__t === t; window.__t = t
      return parou && Math.abs(t) <= 4
    }, null, { polling: 150, timeout: 5000 }).then(() => 0, () => p.evaluate(() => document.querySelector('.aw-lida').getBoundingClientRect().top))
    confere(y === 0, `${w}: ${oque} parou a ${y}px do resultado`)
  }
  await p.goto(`${BASE}/sweet-awards`)
  await p.waitForSelector('.aw-lida h2')
  await p.waitForTimeout(400)
  confere((await p.evaluate(() => scrollY)) === 0, `${w}: sem link, não abriu no alto`)
  confere(/Cartoon/.test(await p.textContent('.aw-lida h2')), `${w}: não abriu na mais recente`)
  confere((await p.locator('.aw-lovers li:visible').count()) === 3, `${w}: Super Sweet Lovers sem os três`)
  await p.tap('.aw-estante a[href$="/2021.1"]')
  await p.waitForURL('**/sweet-awards/2021.1')
  await noResultado('tocar na 2021.1')
  confere(/Séries/.test(await p.textContent('.aw-lida h2')) && /Séries/.test(await p.title()), `${w}: a edição não trocou`)
  confere((await p.locator('.scw-podios__trilha').allTextContents()).join() === 'Sweet Lovers,Júri Técnico', `${w}: 2021.1 sem os dois júris, o público primeiro`)
  confere((await p.locator('.aw-mencao li:visible').count()) === 4, `${w}: 2021.1 sem a menção honrosa`)
  confere((await p.locator('.aw-lovers').count()) === 0, `${w}: Super Sweet Lovers fora da Cartoon`)
  await p.locator('.aw-lida__pe a').first().tap()
  await p.waitForFunction(() => scrollY === 0).catch(() => falhas.push(`${w}: "Escolher outra edição" não subiu`))
  await p.tap('.aw-estante a[aria-current]')
  await noResultado('tocar na edição já aberta')
  await p.goBack()
  await p.waitForFunction(() => /Cartoon/.test(document.querySelector('.aw-lida h2').textContent)).catch(() => falhas.push(`${w}: voltar não trouxe a Cartoon`))
  await p.goto(`${BASE}/sweet-awards/2021.2`)
  await p.waitForSelector('.aw-lida h2')
  await noResultado('o link direto da 2021.2')
  await p.locator('.aw-lida__pe a').last().tap()
  await p.waitForURL('**/edicoes/2021.2')
  await p.context().close()
}

const CHEIAS = ['2019.1', '2020.1', '2021.1', '2021.2', '2026.2'] // as que mais variam
const PARTES = {
  toques: () => Promise.all([caminho([1440, 900]), toque([390, 664]), toque([768, 1024])]),
  computador: () => Promise.all([[1440, 810], [1024, 768], [1366, 650]].map(telas)),
  celular: () => Promise.all([leitura([390, 664, EDICOES]), leitura([320, 568, EDICOES]), leitura([768, 1024, EDICOES]).then(() => leitura([430, 932, CHEIAS]))]),
}
try {
  for (const [nome, rodar] of Object.entries(PARTES)) {
    if (PARTE && PARTE !== nome) continue
    const t0 = Date.now()
    await rodar()
    console.log(`  ${nome}: ${Math.round((Date.now() - t0) / 1000)} s`)
  }
} catch (e) { falhas.push(e.message) }
await Promise.all([navegador.close(), safari.close()])
parar()
console.log(falhas.length ? `✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '✓ Sweet Awards no navegador')
process.exit(falhas.length ? 1 : 0)
