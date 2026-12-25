/*
 * TELA A TELA — mede cada seção (`data-tela`) em seis janelas (24/12/2026).
 *   node tests/telas-navegador.mjs [--rotas=home,contato,participar/casas] [--telas=390x664,1440x810] [--print=pasta] [--base=url] [--rolar]
 * Reprova: página sem seção marcada, seção mais alta que a tela, conteúdo sob o
 * cabeçalho ou a barra de abas, galeria sem controle ou com item pela metade,
 * página que não abre no topo, texto cortado, página mais larga que a tela, erro de JavaScript. `--rolar`
 * gira a roda do mouse e confere se cada volta para no topo de uma seção.
 * No celular confere também as paradas (useParadas.js): todo texto e botão aparece
 * inteiro em pelo menos uma, e nenhuma anda menos de 12 px.
 * 375x553 (iPhone SE com as barras do Safari): altura só avisa, não reprova.
 */
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'

const op = Object.fromEntries(process.argv.slice(2).map((a) => { const [k, ...v] = a.replace(/^--/, '').split('='); return [k, v.join('=') || true] }))
const BASE = op.base || 'http://localhost:3000'
const ROTAS = op.rotas ? op.rotas.split(',').map((r) => '/' + r.replace(/^home$/, '').replace(/^\//, '')) : ['/', '/edicoes', '/curiosidades', '/sweet-awards', '/participar', '/participar/casas', '/participar/marcas', '/contato', '/guia-da-docura']
const TELAS = (op.telas || '1440x810,1366x650,1920x950,390x664,430x739,375x553,768x1024').split(',').map((t) => t.split('x').map(Number))
if (op.print) mkdirSync(op.print, { recursive: true })

const medir = () => {
  const vh = innerHeight; const vw = innerWidth
  const nav = document.querySelector('.scw-abas')
  const base = nav && nav.getClientRects().length ? nav.offsetHeight : 0
  const nome = (e) => `${e.tagName.toLowerCase()}${e.id ? '#' + e.id : ''}.${String(e.className?.baseVal ?? e.className).trim().split(/\s+/).slice(0, 2).join('.')}`
  const visivel = (e) => { const s = getComputedStyle(e); return e.getClientRects().length && s.visibility !== 'hidden' && !e.closest('.scw-sr, [aria-hidden="true"], [inert]') }
  /* Trilho de fotos com setas: a foto cortada na borda avisa que há mais, sem legenda até entrar inteira. */
  const comSetas = (e) => !!e.closest('.pp-cur-trilho')?.querySelector('.pp-setas')
  /* Página de leitura no celular (data-leitura): a seção tem a altura do conteúdo. */
  const leitura = vw <= 900 && !!document.querySelector('main [data-leitura]')
  const telas = [...document.querySelectorAll('[data-tela]')].filter((e) => e.offsetHeight)
  if (!telas.length) return [{ tela: '-', erro: 'nenhuma seção com data-tela' }]
  const saida = []
  if (leitura) {
    const fim = document.documentElement.scrollHeight - vh
    const paradas = [...document.querySelectorAll('.scw-paradas i')].map((e) => Math.min(fim, Math.round(e.getBoundingClientRect().top + scrollY)))
    if (!paradas.length) saida.push({ tela: 'paradas', erro: 'página de leitura sem paradas' })
    paradas.forEach((y, n) => { if (n && y - paradas[n - 1] < 12) saida.push({ tela: 'paradas', erro: `duas quase juntas: ${paradas[n - 1]} e ${y}` }) })
    for (const e of document.querySelectorAll('main [data-tela] :is(h1,h2,h3,p,a,button,input,textarea,select)')) {
      if (!visivel(e) || e.closest('.scw-faixa, [data-trilho]')) continue // cena presa: tests/passos-navegador.mjs
      const c = e.getBoundingClientRect(); const de = c.top + scrollY; const ate = c.bottom + scrollY
      if (c.height < 4 || c.height > vh - base - 24) continue
      if (!paradas.some((y) => de >= y - 3 && ate <= y + vh - (e.closest('[data-sem-base]') ? document.querySelector('.scw-abas').offsetHeight : base) + (e.matches('a,button') ? 10 : 3))) saida.push({ tela: 'paradas', erro: `nunca aparece inteiro: ${nome(e)} "${e.textContent.trim().slice(0, 30)}" (${Math.round(de)}–${Math.round(ate)})` })
    }
  }
  if (document.documentElement.scrollWidth > vw + 1) saida.push({ tela: 'página', erro: `mais larga que a tela: ${document.documentElement.scrollWidth}` })
  for (const [i, t] of telas.entries()) {
    const id = `${i} ${t.id || t.getAttribute('aria-labelledby') || nome(t)}`
    const r = t.getBoundingClientRect()
    const livre = leitura && !!t.closest('[data-leitura]') && !t.matches('.scw-heroi-forma, .hm-abre')
    if (livre && t.querySelector('.scw-faixa:not(.edx-gal__faixa), [role="tablist"]')) saida.push({ tela: id, erro: 'leitura no celular com galeria ou aba' })
    const presa = !!t.querySelector('[data-marca]') // cena presa, mais alta que a tela de propósito: um momento por marca
    if (r.height > vh + 2 && !livre && !presa) saida.push({ tela: id, altura: true, erro: `altura ${Math.round(r.height)} > ${vh}` })
    let fundo = 0; let topo = 1e9
    for (const e of t.querySelectorAll('h1,h2,h3,h4,p,a,button,img,video,li,dd,dt,input,textarea,figcaption')) {
      if (!visivel(e)) continue
      const c = e.getBoundingClientRect()
      if (c.width < 2) continue // só para leitor de tela
      const faixa = e.parentElement.closest('.scw-faixa')
      if (faixa) { const f = faixa.getBoundingClientRect(); if (c.right > f.right + 2 || c.left < f.left - 2) continue }
      if (!e.matches('img,video')) { fundo = Math.max(fundo, c.bottom - r.top); topo = Math.min(topo, c.top - r.top) }
      const s = getComputedStyle(e)
      if (e.matches('h1,h2,h3,h4,p,a,button,dd,dt,figcaption') && /hidden|clip/.test(s.overflow + s.overflowX) && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 4)) saida.push({ tela: id, erro: `texto cortado: ${nome(e)} "${e.textContent.trim().slice(0, 30)}"` })
      if (e.closest('[data-trilho]')) continue // espera a vez fora da tela: tests/passos-navegador.mjs confere
      if (!comSetas(e) && e.matches('h1,h2,h3,h4,p,dd,dt,button,a') && (c.right > vw + 2 || c.left < -2)) saida.push({ tela: id, erro: `sai pela lateral: ${nome(e)} "${e.textContent.trim().slice(0, 30)}"` })
    }
    if (!livre && r.height <= vh + 2 && fundo > vh - base + 1) saida.push({ tela: id, erro: `conteúdo termina em ${Math.round(fundo)}, livre até ${vh - base}` })
    for (const e of t.querySelectorAll('*')) {
      const s = getComputedStyle(e)
      if (e.matches('.scw-gcard__trilho')) continue // uma foto por vez, na largura do card: o que aparece pela metade é a passagem
      if (!/auto|scroll/.test(s.overflowX) || e.scrollWidth <= e.clientWidth + 4 || !visivel(e)) continue
      const f = e.getBoundingClientRect()
      const meios = [...e.children].filter((x) => { const c = x.getBoundingClientRect(); const v = Math.min(c.right, f.right, vw) - Math.max(c.left, f.left, 0); return v > 4 && v < c.width - 4 })
      if (meios.length && !comSetas(e)) saida.push({ tela: id, erro: `galeria com item pela metade: ${nome(e)} (${meios.length})` })
      if (!t.querySelector('[data-faixa-controle]')) saida.push({ tela: id, erro: `galeria sem controle: ${nome(e)}` })
    }
    /* Vazio: no celular e no computador a tela se preenche. */
    const cheio = (fundo - topo) / (vh - base)
    if (!livre && cheio < 0.5) saida.push({ tela: id, aviso: `conteúdo ocupa ${Math.round(cheio * 100)}% da altura` })
  }
  return saida
}

const navegador = await chromium.launch()
let falhas = 0
await Promise.all(TELAS.map(async ([w, h]) => {
  const toque = w < 900
  const ctx = await navegador.newContext({ viewport: { width: w, height: h }, isMobile: toque, hasTouch: toque })
  await ctx.route(/google-analytics|googletagmanager/, (r) => r.abort())
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 1e10 })))
  const p = await ctx.newPage()
  const erros = []
  p.on('pageerror', (e) => erros.push(String(e).slice(0, 140)))
  for (const rota of ROTAS) {
    const linhas = []
    await p.goto(BASE + rota, { waitUntil: 'load' })
    await p.waitForSelector('main h1, main h2', { timeout: 20000 })
    await p.waitForTimeout(900)
    const abriu = await p.evaluate(() => Math.round(scrollY))
    if (abriu > 2 && !/^\/(edicoes|sweet-awards)\/./.test(rota)) { falhas++; linhas.push(`  FALHA a página abriu em ${abriu}, não no topo`) } // o endereço de uma edição abre nela
    const topos = await p.evaluate(() => [...document.querySelectorAll('[data-tela]')].filter((e) => e.offsetHeight).map((e) => Math.round(e.getBoundingClientRect().top + scrollY)))
    for (const [i, y] of topos.entries()) {
      await p.evaluate((v) => scrollTo({ top: v, behavior: 'instant' }), y)
      await p.waitForTimeout(op.print ? 900 : 90)
      if (op.print) await p.screenshot({ path: `${op.print}/${rota.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${w}x${h}-${String(i).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 70 })
    }
    await p.addStyleTag({ content: '[data-mo], [data-mo-grade] > *, .scw-dado * { transform: none !important; translate: none !important; animation: none !important }' }) // mede no lugar final, não no meio da entrada
    await p.waitForTimeout(500)
    for (const a of await p.evaluate(medir)) {
      const soAvisa = a.aviso || (a.altura && h <= 560)
      if (!soAvisa) falhas++
      linhas.push(`  ${soAvisa ? 'aviso' : 'FALHA'} [${a.tela}] ${a.erro || a.aviso}`)
    }
    if (op.rolar && !toque) {
      topos.push(...await p.evaluate(() => [...document.querySelectorAll('main [data-tela] [data-marca]')].map((e) => Math.round(e.getBoundingClientRect().top + scrollY))))
      await p.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await p.mouse.move(w / 2, h / 2)
      for (let n = 0; n < Math.min(topos.length - 1, 12); n++) {
        const antes = await p.evaluate(() => scrollY)
        await p.mouse.wheel(0, 100)
        await p.waitForTimeout(1150)
        const agora = await p.evaluate(() => scrollY)
        const max = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight)
        if (agora <= antes && antes < max - 2) { falhas++; linhas.push(`  FALHA roda do mouse parou em ${antes}`); break }
        const altos = topos.some((t) => Math.abs(t - agora) <= 3) || agora >= max - 2
        if (!altos) linhas.push(`  aviso parada por dentro de uma seção em ${agora}`)
      }
    }
    if (erros.length) { falhas += erros.length; linhas.push(...erros.splice(0).map((e) => `  FALHA js ${e}`)) }
    console.log(`${linhas.length ? '✖' : '✔'} ${w}x${h} ${rota} (${topos.length} telas)${linhas.length ? '\n' + [...new Set(linhas)].join('\n') : ''}`)
  }
  await ctx.close()
}))
await navegador.close()
console.log(falhas ? `\n${falhas} falha(s)` : '\ntelas ok')
process.exit(falhas ? 1 : 0)
