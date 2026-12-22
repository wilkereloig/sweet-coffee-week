/*
 * Sweet Awards no navegador, contra o BUILD (vite preview): as 12 edições em
 * quatro telas e o caminho (estante, voltar, categoria, troca no fim).
 *   SCW_DIST=<pasta> node tests/awards-navegador.mjs   (build fora do projeto)
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5218
const BASE = `http://localhost:${PORT}`
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const EDICOES = ['2019.1', '2019.2', '2020.1', '2020.2', '2021.1', '2021.2', '2022', '2023', '2024', '2025', '2026.1', '2026.2']
const navegador = await chromium.launch()
async function pagina (w, h) {
  const ctx = await navegador.newContext({ viewport: { width: w, height: h } })
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const p = await ctx.newPage()
  p.setDefaultTimeout(10000)
  p.on('pageerror', (e) => falhas.push(`${w}: ${e.message}`))
  return p
}

async function telas ([w, h]) {
  const p = await pagina(w, h)
  for (const e of EDICOES) {
    await p.goto(`${BASE}/sweet-awards/${e}`)
    await p.waitForSelector('.aw-card')
    const r = await p.evaluate(async () => {
      await document.fonts.ready
      const fotos = [...document.querySelectorAll('.scw-pg--awards img')]
      fotos.forEach((x) => { x.loading = 'eager' })
      await Promise.all(fotos.map((x) => x.complete ? 0 : new Promise((ok) => { x.onload = x.onerror = ok; setTimeout(ok, 6000) })))
      const caixas = (o) => [...o.children].map((l) => l.getBoundingClientRect())
      return {
        fotos: fotos.filter((x) => !x.naturalWidth).map((x) => x.src),
        lado: document.documentElement.scrollWidth - innerWidth,
        h1: document.querySelectorAll('h1').length,
        cortado: [...document.querySelectorAll('.aw-card p, .aw-guia h2, .aw-guia a, .aw-estante b, .aw-cat h3, .aw-abre h1')].filter((x) => x.scrollWidth > x.clientWidth + 1).map((x) => x.textContent.slice(0, 40)),
        diferentes: [...document.querySelectorAll('.aw-podio')].filter((o) => caixas(o).some((q) => Math.abs(q.height - caixas(o)[0].height) > 1 || Math.abs(q.width - caixas(o)[0].width) > 1)).map((o) => o.ariaLabel),
      }
    })
    const rot = `${w} ${e}`
    confere(!r.fotos.length, `${rot}: imagem que não abriu: ${r.fotos}`)
    confere(r.lado <= 0, `${rot}: rola de lado ${r.lado}px`)
    confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
    confere(!r.cortado.length, `${rot}: texto cortado: ${r.cortado.join(' | ')}`)
    confere(!r.diferentes.length, `${rot}: cards de tamanhos diferentes: ${r.diferentes}`)
  }
  await p.context().close()
}

async function caminho ([w, h]) {
  const p = await pagina(w, h)
  const titulo = () => p.textContent('.aw-guia h2')
  const rota = () => new URL(p.url()).hash.replace('#', '') || new URL(p.url()).pathname
  await p.goto(`${BASE}/sweet-awards`)
  confere((await titulo()) === 'Cartoon', `${w}: não abriu na mais recente`)
  await p.evaluate(() => scrollTo(0, 260))
  await p.click('.aw-estante a[href$="/2021.1"]')
  await p.waitForFunction(() => document.querySelector('.aw-guia h2').textContent.startsWith('Séries'))
  await p.waitForTimeout(200)
  confere((await p.evaluate(() => scrollY)) > 150, `${w}: a estante pulou para o topo`)
  confere(rota() === '/sweet-awards/2021.1', `${w}: estante levou a ${rota()}`)
  confere((await p.locator('.aw-grupo').count()) === 2 && (await p.locator('.aw-mencao').count()) === 1, `${w}: 2021.1 sem os dois júris ou a menção`)
  confere(/Séries/.test(await p.title()), `${w}: título da aba ${await p.title()}`)
  await p.locator('.aw-guia a').nth(2).click()
  await p.waitForTimeout(1400)
  const y = await p.evaluate(() => document.querySelectorAll('.aw-cat h3')[2].getBoundingClientRect().top)
  confere(y > 80 && y < h * .45, `${w}: a categoria parou em ${Math.round(y)}`)
  await p.goBack()
  await p.waitForFunction(() => document.querySelector('.aw-guia h2').textContent === 'Cartoon').catch(() => falhas.push(`${w}: voltar não trouxe a Cartoon`))
  await p.locator('.aw-troca .scw-bt').first().click()
  await p.waitForFunction(() => document.querySelector('.aw-guia h2').textContent === 'Lovers')
  await p.waitForTimeout(500)
  const topo = await p.evaluate(() => document.querySelector('.aw-resultado').getBoundingClientRect().top)
  confere(Math.abs(topo) < 160, `${w}: a troca não voltou ao começo do resultado (${Math.round(topo)})`)
  confere((await p.locator('.aw-lovers').count()) === 0, `${w}: Super Sweet Lovers fora da Cartoon`)
  await p.context().close()
}

try {
  await Promise.all([[1440, 900], [390, 844]].map(caminho))
  await Promise.all([[1440, 900], [1024, 768], [360, 740]].map(telas))
  await telas([768, 1024])
} catch (e) { falhas.push(e.message) }
await navegador.close()
parar()
console.log(falhas.length ? `✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '✓ Sweet Awards no navegador')
process.exit(falhas.length ? 1 : 0)
