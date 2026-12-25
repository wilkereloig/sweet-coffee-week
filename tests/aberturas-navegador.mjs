/*
 * As duas aberturas desenhadas (Home e Quero participar) no navegador.
 *   npm run build && npm run test:aberturas
 *   SCW_DIST=<pasta> node tests/aberturas-navegador.mjs   (build fora do projeto)
 *   npm run test:aberturas -- --so=/participar   (uma página só)
 *   SCW_BASE=http://localhost:5317 node tests/aberturas-navegador.mjs   (servidor já no ar)
 * Confere: a frase num tamanho e numa cor só; título, botões e lugares à vista, sem um cobrir o outro nem
 * a barra de abas ou o aviso de cookies; o toque que chega aos botões e à pausa; a cena pronta e a pausa; menos movimento e economia de dados.
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5218
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
const so = process.argv.find((a) => a.startsWith('--so='))?.slice(5)
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!process.env.SCW_BASE) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = process.env.SCW_BASE ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já parou */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const PAGINAS = { '/': { secao: '.hm-abre', itens: '.hm-abre .scw-bt' }, '/participar': { secao: '.qp-entrada', itens: '.qp-lugar' } }
const TELAS = [[1440, 900], [1920, 1080], [1280, 720], [1024, 768], [768, 1024], [430, 932], [390, 844], [390, 664], [375, 667], [320, 568], [844, 390], [667, 375]]
const navegador = await chromium.launch()
async function pagina ([w, h], { reduz, poupa, aviso } = {}) {
  const c = await navegador.newContext({ viewport: { width: w, height: h }, isMobile: w < 1000, hasTouch: w < 1000, reducedMotion: reduz ? 'reduce' : 'no-preference' })
  if (!aviso) await c.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now() - 1000, ate: Date.now() + 864e5 })))
  if (poupa) await c.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true } }))
  const p = await c.newPage()
  p.on('pageerror', (e) => falhas.push(`${w}×${h}: ${e.message}`))
  return p
}

/* Tudo na mesma medida da tela: o que o olho vê quando a página abre. */
const medir = ({ secao, itens }) => {
  const r = (e) => e.getBoundingClientRect(), bate = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1
  const s = document.querySelector(secao), h1 = s.querySelector('h1'), faixa = document.createRange(); faixa.selectNodeContents(h1)
  const partes = [h1, ...h1.querySelectorAll('span, em, i')].map((e) => getComputedStyle(e))
  const chao = Math.min(innerHeight, ...['.scw-abas', '.cookie-consent'].map((q) => document.querySelector(q)).filter((e) => e && r(e).height && innerWidth <= 900).map((e) => r(e).top))
  const lista = [...document.querySelectorAll(itens)], titulo = faixa.getBoundingClientRect(), letras = { left: titulo.left, right: titulo.right, top: titulo.top, bottom: titulo.bottom - parseFloat(partes[0].fontSize) * 0.25 }, // sem a perna do p e do ç
     logo = document.querySelector('.scw-header :is(img, svg)'), pausa = s.querySelector('.scw-cenario__pausa')
  return {
    corpos: [...new Set(partes.map((c) => c.fontSize))], pesos: [...new Set(partes.map((c) => c.fontWeight))], cores: [...new Set(partes.map((c) => c.color))],
    lado: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length,
    titulo: titulo.left >= 0 && titulo.right <= innerWidth && titulo.bottom < chao, logo: logo && bate(r(logo), { left: titulo.left, right: titulo.right, top: titulo.top + parseFloat(partes[0].fontSize) * 0.2, bottom: titulo.bottom }),
    itens: lista.map((e) => r(e)).filter((b) => b.left < 0 || b.right > innerWidth || b.bottom > chao + 1 || bate(b, letras)).length, n: lista.length,
    // O que o dedo acerta no meio de cada botão tem de ser o próprio botão (uma peça da cena por cima engole o toque).
    surdos: [...lista, pausa].filter((e) => { if (!e) return false; const b = r(e), q = document.elementFromPoint((b.left + b.right) / 2, Math.min((b.top + b.bottom) / 2, chao - 4)); return b.top < chao - 8 && !e.contains(q) }).map((e) => e.textContent.trim() || 'pausa'),
    pausa: !!pausa, pausaBate: !!pausa && [titulo, ...lista.map(r)].some((b) => bate(r(pausa), b)), foto: !!s.querySelector('.scw-cenario img')?.naturalWidth,
  }
}

async function telas (rota, alvo) {
  for (const aviso of [false, true]) await Promise.all(TELAS.map(async (t) => {
    const p = await pagina(t, { aviso }), rot = `${rota} ${t.join('×')}${aviso ? ' com aviso de cookies' : ''}`
    await p.goto(BASE + rota)
    await p.waitForSelector(`${alvo.secao} .scw-cenario__barra`, { state: 'attached' })
    if (aviso) await p.waitForSelector('.cookie-consent').catch(() => falhas.push(`${rot}: sem aviso`))
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(2600)
    const m = await p.evaluate(medir, alvo)
    confere(m.corpos.length === 1 && m.pesos.length === 1, `${rot}: título em mais de um tamanho ou peso (${m.corpos} · ${m.pesos})`)
    if (rota === '/') confere(m.cores.length === 1, `${rot}: título em mais de uma cor`)
    confere(m.h1 === 1 && m.lado <= 0, `${rot}: ${m.h1} h1, sobra lateral ${m.lado}`)
    confere(m.titulo && !m.logo, `${rot}: título cortado, coberto ou em cima da logo`)
    // Com o aviso aberto, no iPhone SE o segundo lugar passa por baixo dele até a escolha; no celular deitado, os dois.
    confere(m.n === 2 && m.itens <= (!aviso || rota === '/' || t[1] > 600 ? 0 : t[1] < 480 ? 2 : 1), `${rot}: ${m.itens} de ${m.n} botões cortados ou cobertos`)
    confere(!m.surdos.length, `${rot}: não recebe o toque: ${m.surdos.join(', ')}`)
    confere(!m.pausaBate, `${rot}: a pausa cobre o texto ou um botão`)
    await p.context().close()
  }))
}

async function cena (rota, alvo) {
  const pronta = (p) => p.waitForSelector(`${alvo.secao} .scw-cenario[data-pronta]`, { timeout: 15000 })
  await Promise.all([...[[1440, 900], [390, 844]].map(async (t) => {
    const p = await pagina(t); await p.goto(BASE + rota); await pronta(p)
    const pausa = p.locator('.scw-cenario__pausa'); await pausa.click()
    const quadro = () => p.evaluate(() => { const c = document.querySelector('.scw-cenario canvas'); return c.toDataURL().length + c.toDataURL().slice(-400) })
    const a = await quadro(); await p.waitForTimeout(500)
    confere(await quadro() === a, `${rota} ${t[0]}: pausada, a cena continuou`)
    confere(/Continuar/.test(await pausa.getAttribute('aria-label')), `${rota} ${t[0]}: a pausa não mudou de nome`)
    await pausa.click(); await p.waitForTimeout(700)
    confere(await quadro() !== a, `${rota} ${t[0]}: a cena não voltou a andar`)
    await p.context().close()
  }), (async () => {
    const p = await pagina([1440, 900], { reduz: true }); await p.goto(BASE + rota); await pronta(p); await p.waitForTimeout(700)
    confere(!(await p.evaluate(medir, alvo)).pausa, `${rota}: menos movimento, e a pausa apareceu`)
    await p.context().close()
  })(), ...[[1440, 900], [390, 664]].map(async (t) => {
    const p = await pagina(t, { poupa: true }); await p.goto(BASE + rota); await p.waitForTimeout(2500)
    const m = await p.evaluate(medir, alvo)
    confere(m.foto && !m.pausa && !(await p.locator('.scw-cenario canvas').count()), `${rota} ${t[0]}: economia de dados sem a imagem parada`)
    await p.context().close()
  })])
}

try {
  await Promise.all(Object.entries(PAGINAS).filter(([r]) => !so || r === so).map(async ([rota, alvo]) => { await telas(rota, alvo); await cena(rota, alvo) }))
} finally { await navegador.close(); parar() }
console.log(falhas.length ? `\n✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '\n✓ aberturas desenhadas: título, botões, cena e pausa certos em 12 telas')
process.exit(falhas.length ? 1 : 0)
