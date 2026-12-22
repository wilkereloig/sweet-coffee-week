/*
 * Edições no navegador — a linha do tempo e a história de cada edição, contra
 * o BUILD de produção (vite preview). A lógica pura está em edicoes.test.mjs.
 *
 *   npm run build && npm run test:edicoes-navegador
 *   SCW_DIST=<pasta> node tests/edicoes-navegador.mjs   (build fora do projeto)
 *
 * 1. a linha em seis telas (ao mesmo tempo): um h1, 17 edições em ordem, ano e
 *    botão inteiros na tela, régua à vista, sem rolagem horizontal da página;
 * 2. percurso: régua → edição → entrar → voltar (reabre na mesma, com foco);
 * 3. as 17 edições por link direto, no computador e no celular;
 * 4. movimento reduzido: a linha vira faixa e continua navegável.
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

async function linha ([w, h, modo, reduz]) {
  const rot = `${w}×${h}${reduz ? ' reduzido' : ''}`
  const p = await pagina(w, h, reduz ? 'reduce' : undefined)
  await p.goto(`${BASE}/edicoes`)
  await p.waitForSelector('.ed-passo')
  await p.evaluate(() => document.fonts.ready)
  await p.waitForTimeout(600)
  const r = await p.evaluate(() => {
    const fim = document.querySelector('.ed-linha__janela').getBoundingClientRect().bottom
    return {
      modo: document.querySelector('.ed-linha').dataset.modo,
      h1: document.querySelectorAll('h1').length,
      lado: document.documentElement.scrollWidth - innerWidth,
      ordem: [...document.querySelectorAll('.ed-passo')].map((e) => e.dataset.edicao),
      cortadas: [...document.querySelectorAll('.ed-passo')].filter((e) => {
        const ano = e.querySelector('.ed-passo__ano b').getBoundingClientRect()
        return e.querySelector('.scw-bt').getBoundingClientRect().bottom > fim - 6 || (innerWidth > 1000 && ano.top < 134)
      }).map((e) => e.dataset.edicao),
    }
  })
  confere(r.modo === modo, `${rot}: modo ${r.modo}`)
  confere(r.h1 === 1, `${rot}: ${r.h1} h1`)
  confere(r.lado <= 0, `${rot}: rolagem horizontal de ${r.lado}px`)
  confere(r.ordem.join() === EDICOES.map((e) => e.code).join(), `${rot}: ordem das edições`)
  confere(!r.cortadas.length, `${rot}: texto cortado em ${r.cortadas}`)

  const i = EDICOES.findIndex((e) => e.code === '2023')
  await p.locator('.ed-regua a').nth(i).click()
  await p.waitForFunction(() => /2023/.test(document.querySelector('.ed-regua [aria-current]')?.getAttribute('aria-label') || ''), null, { timeout: 8000 }).catch(() => {})
  await p.waitForTimeout(500)
  confere(await aberta(p) === 'Trip, 2023', `${rot}: a régua levou a ${await aberta(p)}`)
  await p.locator('#ed-2023 .scw-bt').click()
  await p.waitForSelector('.ed-hist')
  confere(p.url() === `${BASE}/edicoes/2023`, `${rot}: entrou em ${p.url()}`)
  await p.goBack()
  await p.waitForSelector('.ed-passo')
  await p.waitForTimeout(900)
  confere(await aberta(p) === 'Trip, 2023', `${rot}: voltou em ${await aberta(p)}`)
  confere(await p.evaluate(() => document.activeElement?.textContent) === 'Trip', `${rot}: foco ao voltar`)
  await p.context().close()
  console.log(`  · linha ${rot}`)
}

async function historias ([w, h, fatia]) {
  const p = await pagina(w, h)
  for (const e of fatia) {
    const d = detalhe(e.code)
    await p.goto(`${BASE}/edicoes/${e.code}`)
    await p.waitForSelector('.ed-hist')
    await p.waitForTimeout(250)
    const r = await p.evaluate(() => ({
      h1: document.querySelector('h1').textContent,
      foco: document.activeElement.id,
      lado: document.documentElement.scrollWidth - innerWidth,
      podio: !!document.getElementById('podio'),
      segue: document.querySelector('.ed-segue')?.getAttribute('href') || null,
      ficha: document.querySelector('.ed-capa .ed-passo__ficha').textContent,
    }))
    const rot = `${e.code} ${w}px`
    confere(r.h1 === e.tema && r.foco === 'ed-det-titulo', `${rot}: título ou foco`)
    confere(r.lado <= 0, `${rot}: rolagem horizontal de ${r.lado}px`)
    confere(r.podio === d.premiacao.teve, `${rot}: pódio`)
    confere(r.segue === (d.proxima ? `/edicoes/${d.proxima.code}` : null), `${rot}: próxima`)
    confere(r.ficha.includes(e.periodo), `${rot}: período`)
  }
  await p.context().close()
  console.log(`  · histórias ${w}px ${fatia[0].code} a ${fatia.at(-1).code}`)
}

try {
  await Promise.all([[1440, 900, 'palco'], [1280, 720, 'palco'], [1024, 768, 'palco']].map(linha))
  await Promise.all([[768, 1024, 'faixa'], [390, 844, 'faixa'], [375, 667, 'faixa'], [1440, 900, 'faixa', true]].map(linha))
  const [a, b] = [EDICOES.slice(0, 9), EDICOES.slice(9)]
  await Promise.all([[1440, 900, a], [1440, 900, b], [390, 844, a], [390, 844, b]].map(historias))
} catch (e) { falhas.push(e.message) }
await navegador.close()
parar()
console.log(falhas.length ? `\n✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '\n✓ Edições no navegador')
process.exit(falhas.length ? 1 : 0)
