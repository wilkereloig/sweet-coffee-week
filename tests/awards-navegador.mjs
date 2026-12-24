/*
 * Sweet Awards no navegador: as 12 edições em cinco janelas, cada uma em UMA tela,
 * e as trocas de edição, júri e categoria no lugar, sem rolar.
 *   SCW_DIST=<pasta> node tests/awards-navegador.mjs   (contra o build, fora do projeto)
 *   node tests/awards-navegador.mjs --base=http://localhost:3000   (servidor no ar)
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5218
const NO_AR = process.argv.find((a) => a.startsWith('--base='))?.slice(7)
const BASE = NO_AR || `http://localhost:${PORT}`
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!NO_AR) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = NO_AR ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const EDICOES = ['2019.1', '2019.2', '2020.1', '2020.2', '2021.1', '2021.2', '2022', '2023', '2024', '2025', '2026.1', '2026.2']
const navegador = await chromium.launch()
async function pagina (w, h) {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h }, isMobile: w < 900, hasTouch: w < 900 })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.setDefaultTimeout(10000)
  p.on('pageerror', (e) => falhas.push(`${w}: ${e.message}`))
  return p
}

const visivel = '.aw-cat:not([hidden])'

async function telas ([w, h]) {
  const p = await pagina(w, h)
  for (const e of EDICOES) {
    await p.goto(`${BASE}/sweet-awards/${e}`)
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
      for (const x of document.querySelectorAll('.aw-estante b, .aw-abre h1, .aw-tela [role="tab"], .aw-passo__atual, .aw-atual')) if (x.offsetWidth && x.scrollWidth > x.clientWidth + 1) cortado.push(x.textContent.slice(0, 40))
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
  const cel = w < 900
  const p = await pagina(w, h)
  const parado = async (oque) => confere((await p.evaluate(() => scrollY)) === 0, `${w}: ${oque} rolou a página`)
  const edicao = async (c) => {
    if (cel) await p.click('.aw-atual')
    await p.click(`.aw-estante a[href$="/${c}"]`)
    await p.waitForURL(`**/sweet-awards/${c}`)
    await p.waitForTimeout(500)
    await parado(`trocar para ${c}`)
    confere((await p.getAttribute('.aw-estante a[aria-current]', 'href')) === `/sweet-awards/${c}`, `${w}: ${c} não ficou marcada`)
    if (cel) confere(!(await p.locator('.aw-folha[open]').count()), `${w}: a folha não fechou`)
  }
  const categoria = async (nome) => {
    if (cel) { await p.click('.aw-passo__atual'); await p.locator('.aw-folha__cats button', { hasText: nome }).click() } else await p.getByRole('tab', { name: nome, exact: true }).click()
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

  /* Teclado (computador) ou setas da tela (celular). */
  await categoria('Combo')
  if (cel) await p.locator('.aw-passo__seta').last().click()
  else { await p.locator('.aw-cats [aria-selected="true"]').focus(); await p.keyboard.press('ArrowRight') }
  confere((await titulo()) === 'Melhor Doce', `${w}: a seta levou a ${await titulo()}`)
  if (!cel) confere((await p.locator('.aw-cats [tabindex="0"]').count()) === 1, `${w}: mais de uma aba na ordem de foco`)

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

try {
  await Promise.all([[1440, 900], [390, 844]].map(caminho))
  await Promise.all([[1440, 810], [1024, 768], [390, 664]].map(telas))
  await Promise.all([[768, 1024], [1366, 650]].map(telas))
} catch (e) { falhas.push(e.message) }
await navegador.close()
parar()
console.log(falhas.length ? `✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '✓ Sweet Awards no navegador')
process.exit(falhas.length ? 1 : 0)
