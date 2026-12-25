/*
 * A abertura desenhada da Home no navegador.
 *   npm run build && npm run test:aberturas
 *   SCW_DIST=<pasta> node tests/aberturas-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:5317 node tests/aberturas-navegador.mjs   (servidor já no ar)
 * Confere: a frase num tamanho e numa cor só; título, botões e lugares à vista, sem um cobrir o outro nem
 * a barra de abas ou o aviso de cookies; na Home, os quatro momentos da rolagem: frase, cor e botões em cada um; o toque que chega aos botões e à pausa; a cena pronta e a pausa; menos movimento e economia de dados.
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5218
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
const so = process.argv.find((a) => a.startsWith('--so='))?.slice(5)
const parte = process.argv.find((a) => a.startsWith('--parte='))?.slice(8)
const falhas = []
const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
if (!process.env.SCW_BASE) try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${PORT} já está ocupada`); process.exit(1) } catch { /* livre */ }
const args = ['vite', 'preview', '--port', String(PORT), '--strictPort']
if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
const servidor = process.env.SCW_BASE ? null : spawn('npx', args, { shell: true, stdio: 'ignore' })
const parar = () => { if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já parou */ } }
for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }

const PAGINAS = { '/': { secao: '.hm-abre', itens: '.hm-abre .scw-bt' } }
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
  const s = document.querySelector(secao), h1 = s.querySelector('h1'), faixa = document.createRange(); faixa.selectNodeContents(h1.querySelector('[data-frase]') || h1) // na Home, a frase do primeiro momento; as outras esperam escondidas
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

/* A Home contada pela rolagem: em cada parada, uma frase só, inteira, legível sobre o céu daquele momento e longe do resto. */
async function historia () {
  // Poucas telas por vez: com a máquina cheia a cena anda devagar demais e dá lugar à imagem parada.
  for (const grupo of [[[1920, 1080], [390, 664]], [[1440, 900], [320, 568]], [[1280, 720], [768, 1024]], [[1024, 768], [430, 932]]]) await Promise.all(grupo.map(async (t) => {
    const p = await pagina(t), rot = `história ${t.join('×')}`
    await p.goto(BASE); await p.waitForSelector('.hm-abre .scw-cenario[data-pronta]', { timeout: 20000 })
    const paradas = await p.evaluate(() => { document.documentElement.style.scrollSnapType = 'none'; return [0, ...[...document.querySelectorAll('.hm-abre [data-marca]')].map((e) => e.getBoundingClientRect().top + scrollY)] })
    confere(paradas.length === 4, `${rot}: ${paradas.length} momentos`)
    const ver = async (n, espera) => {
      if (!(await p.locator('.hm-abre canvas').count())) return
      await p.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), paradas[n]); await p.waitForTimeout(espera)
      if (!(await p.locator('.hm-abre canvas').count())) return // desistiu no meio: quem reprova é a última conferência
      const m = await p.evaluate(() => {
        const s = document.querySelector('.hm-abre'), r = (e) => e.getBoundingClientRect(), bate = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1
        const frases = [...s.querySelectorAll('[data-frase]')], vistas = frases.filter((e) => getComputedStyle(e).opacity > 0.02), linhas = vistas.flatMap((f) => [...f.children].map((e) => { const x = document.createRange(); x.selectNodeContents(e); return x.getBoundingClientRect() }))
        const letra = parseFloat(getComputedStyle(frases[0]).fontSize), caixa = { left: Math.min(...linhas.map((l) => l.left)), right: Math.max(...linhas.map((l) => l.right)), top: Math.min(...linhas.map((l) => l.top)) + letra * 0.2, bottom: Math.max(...linhas.map((l) => l.bottom)) - letra * 0.25 }
        const c = s.querySelector('canvas'), q = r(c), pinta = c.getContext('2d', { willReadFrequently: true }), pixel = pinta.getImageData((caixa.left + 4 - q.left) * c.width / q.width, (caixa.top - 6 - q.top) * c.height / q.height, 1, 1).data
        const luz = ([a, b, d]) => [a, b, d].map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((soma, v, i) => soma + v * [0.2126, 0.7152, 0.0722][i], 0), tinta = luz(getComputedStyle(s.querySelector('h1')).color.match(/\d+/g).map(Number)), ceu = luz(pixel)
        const outros = [...s.querySelectorAll('.scw-bt, .scw-cenario__pausa')], logo = scrollY < 40 || innerWidth > 900 ? document.querySelector('.scw-header :is(img, svg)') : null
        return { qual: frases.indexOf(vistas[0]) + 1, quantas: vistas.length, cabe: caixa.left >= 0 && caixa.right <= innerWidth && caixa.bottom < Math.min(...[...s.querySelectorAll('.scw-bt')].map((e) => r(e).top)), bate: [...outros, ...(logo ? [logo] : [])].some((e) => bate(r(e), caixa)), contraste: (Math.max(tinta, ceu) + 0.05) / (Math.min(tinta, ceu) + 0.05),
          surdos: outros.filter((e) => { const b = r(e); return !e.contains(document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2)) }).length, preso: Math.round(r(s.querySelector('.scw-quadro')).top) }
      })
      confere(m.quantas === 1 && m.qual === n + 1, `${rot}: na parada ${n + 1}, ${m.quantas} frase(s) à vista, a ${m.qual}`)
      confere(m.cabe && !m.bate, `${rot}: frase ${n + 1} cortada ou em cima da logo, da pausa ou dos botões`)
      confere(m.contraste >= 3, `${rot}: frase ${n + 1} com contraste ${m.contraste.toFixed(1)}`)
      confere(!m.surdos && !m.preso, `${rot}: parada ${n + 1}, ${m.surdos} botões sem toque, quadro em ${m.preso}`)
    }
    for (const n of [0, 1, 2, 3]) await ver(n, n === 1 ? 6500 : 4600)
    await ver(0, 4200) // e volta ao começo
    confere(await p.locator('.hm-abre canvas').count(), `${rot}: a cena desistiu (máquina ocupada?)`)
    await p.context().close()
  }))
}

try {
  /* `--parte=historia` ou `--parte=telas` roda só uma. A história mede uma cena ao vivo: rodar sem outro teste ao lado. */
  if (parte !== 'telas' && (!so || so === '/')) await historia()
  if (parte !== 'historia') await Promise.all(Object.entries(PAGINAS).filter(([r]) => !so || r === so).map(async ([rota, alvo]) => { await telas(rota, alvo); await cena(rota, alvo) }))
} finally { await navegador.close(); parar() }
console.log(falhas.length ? `\n✗ ${falhas.length} falha(s)\n${falhas.join('\n')}` : '\n✓ aberturas desenhadas: título, botões, cena, pausa e os quatro momentos da Home certos em 12 telas')
process.exit(falhas.length ? 1 : 0)
