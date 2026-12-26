/* O que os testes de página têm em comum: servidor (ou SCW_BASE), navegadores, aviso de cookies já
   respondido e a porta de envio FALSA. Nada sai para o banco: todo POST é respondido aqui. */
import { chromium, webkit } from 'playwright'
import { spawn, execSync } from 'node:child_process'

export async function abrirTeste(nome, porta) {
  const BASE = process.env.SCW_BASE || `http://localhost:${porta}`
  const falhas = []
  const confere = (cond, m) => { if (!cond) { falhas.push(m); console.log(`  ✗ ${m}`) } }
  let servidor = null
  if (!process.env.SCW_BASE) {
    try { await fetch(BASE, { signal: AbortSignal.timeout(1500) }); console.error(`✗ a porta ${porta} já está ocupada`); process.exit(1) } catch { /* livre */ }
    const args = ['vite', 'preview', '--port', String(porta), '--strictPort']
    if (process.env.SCW_DIST) args.push('--outDir', `"${process.env.SCW_DIST}"`)
    servidor = spawn('npx', args, { shell: true, stdio: 'ignore' })
    for (let t = 0; t < 80; t++) { try { if ((await fetch(BASE)).ok) break } catch { await new Promise((r) => setTimeout(r, 350)) } }
  }
  const [chrome, safari] = await Promise.all([chromium.launch(), webkit.launch()])
  /* Celular no WebKit, o motor do iPhone; computador no Chromium. */
  async function pagina([w, h], rota, { reducedMotion = 'no-preference' } = {}) {
    const cel = w <= 900
    const ctx = await (cel ? safari : chrome).newContext({ viewport: { width: w, height: h }, isMobile: cel, hasTouch: cel, reducedMotion })
    await ctx.addInitScript(() => { if (location.protocol !== 'about:') localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })) })
    const p = await ctx.newPage()
    p.setDefaultTimeout(10000)
    p.on('pageerror', (e) => falhas.push(`${w}×${h} ${rota}: ${e.message}`))
    p.enviados = []
    p.resposta = 200
    await p.route(/supabase\.co|formspree\.io/, (r) => {
      const cab = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' }
      if (r.request().method() === 'OPTIONS') return r.fulfill({ status: 204, headers: cab })
      if (/enviar-formulario/.test(r.request().url())) p.enviados.push(r.request().postDataJSON())
      return r.fulfill({ status: p.resposta, headers: cab, contentType: 'application/json', body: p.resposta === 200 ? '{"ok":true}' : '{"error":"x"}' })
    })
    await p.goto(BASE + rota, { timeout: 30000 })
    await p.waitForSelector('main h1')
    await p.evaluate(() => document.fonts.ready)
    return p
  }
  /* Espera a rolagem parar e devolve a distância do elemento ao alto da tela. */
  async function parada(p, sel) {
    let antes = null
    for (let i = 0; i < 40; i++) {
      const y = await p.evaluate((s) => Math.round(document.querySelector(s)?.getBoundingClientRect().top ?? 9999), sel)
      if (y === antes) return y
      antes = y
      await p.waitForTimeout(180)
    }
    return antes
  }
  /* Um h1, nada de lado, id único, toque de 44 px, letra de 15 px, imagem que abre. */
  async function geral(p, rot) {
    const m = await p.evaluate(async () => {
      const pg = document.querySelector('main')
      const vis = (e) => { const s = getComputedStyle(e), r = e.getBoundingClientRect(); return r.width > 2 && r.height > 2 && s.visibility !== 'hidden' && !e.closest('.scw-sr, [inert], [aria-hidden="true"]') }
      const im = [...pg.querySelectorAll('img')].filter(vis)
      im.forEach((x) => { x.loading = 'eager' })
      await Promise.race([Promise.all(im.map((x) => x.complete || new Promise((ok) => { x.onload = x.onerror = ok }))), new Promise((ok) => setTimeout(ok, 4000))])
      const ids = [...document.querySelectorAll('[id]')].map((e) => e.id)
      return {
        h1: document.querySelectorAll('h1').length, lado: document.documentElement.scrollWidth - innerWidth, repetidos: ids.filter((x, i) => ids.indexOf(x) !== i),
        quebradas: im.filter((x) => !x.naturalWidth).map((x) => x.src.split('/').slice(-2).join('/')),
        baixos: innerWidth > 900 ? [] : [...pg.querySelectorAll('button, input, select, textarea, a')].filter(vis).filter((e) => e.getBoundingClientRect().height < 43.5 && !(e.matches('a') && getComputedStyle(e).display === 'inline')).map((e) => e.textContent.trim().slice(0, 26)),
        miudo: [...pg.querySelectorAll('h1, h2, h3, h4, p, a, b, dd, dt, small, span, label, button, li, figcaption')].filter((e) => vis(e) && [...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(e).fontSize) < 14.9).map((e) => `${e.textContent.trim().slice(0, 20)} ${getComputedStyle(e).fontSize}`),
      }
    })
    if (process.env.TEMPO) console.log(`  · ${rot} ${Math.round(performance.now() / 1000)} s`)
    confere(m.h1 === 1, `${rot}: ${m.h1} h1`)
    confere(m.lado <= 0, `${rot}: rola de lado ${m.lado}px`)
    confere(!m.repetidos.length, `${rot}: ids repetidos ${m.repetidos.slice(0, 4)}`)
    confere(!m.quebradas.length, `${rot}: imagem que não abre: ${m.quebradas.slice(0, 4)}`)
    confere(!m.baixos.length, `${rot}: alvo de toque baixo: ${m.baixos.slice(0, 5).join(' | ')}`)
    confere(!m.miudo.length, `${rot}: letra miúda: ${m.miudo.slice(0, 5).join(' | ')}`)
  }
  async function terminar(rodar, sucesso) {
    try { await rodar() } catch (e) { falhas.push(e.message) }
    /* No Windows o WebKit às vezes não responde ao fechar, com tudo já medido: 6 s e segue; o Playwright encerra o processo ao sair. */
    await Promise.race([Promise.allSettled([chrome.close(), safari.close()]), new Promise((ok) => setTimeout(ok, 6000))])
    if (servidor) try { process.platform === 'win32' ? execSync(`taskkill /pid ${servidor.pid} /T /F`, { stdio: 'ignore' }) : servidor.kill() } catch { /* já morto */ }
    console.log(falhas.length ? `\n✗ ${nome}: ${falhas.length} falha(s)\n${falhas.join('\n')}` : `✓ ${sucesso}`)
    process.exit(falhas.length ? 1 : 0)
  }
  return { BASE, confere, falhas, pagina, parada, geral, terminar }
}
