/*
 * Quero participar no navegador, contra o BUILD (vite preview): a escolha, as
 * duas páginas e o caminho até cada formulário.
 *   npm run build && npm run test:participar-navegador
 *   SCW_DIST=<pasta> node tests/participar-navegador.mjs   (build fora do projeto)
 *   SCW_BASE=http://localhost:3000 node tests/participar-navegador.mjs   (servidor já no ar)
 * O envio da proposta é interceptado: nada chega ao banco.
 */
import { chromium } from 'playwright'
import { spawn, execSync } from 'node:child_process'

const PORT = 5217
const BASE = process.env.SCW_BASE || `http://localhost:${PORT}`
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
  await ctx.addInitScript(() => localStorage.setItem('scw_privacidade', JSON.stringify({ v: 1, analise: false, em: Date.now(), ate: Date.now() + 864e5 * 180 })))
  const page = await ctx.newPage()
  page.setDefaultTimeout(8000)
  page.setDefaultNavigationTimeout(20000)
  page.on('pageerror', (e) => falhas.push(`${w}×${h}: ${e.message}`))
  return page
}

/* Texto que passa da caixa que o recorta, ou página que rola de lado. */
const medir = () => {
  const fora = []
  document.querySelectorAll('.scw-pg :is(h1, h2, h3, p, dt, dd, b, strong, .scw-bt)').forEach((e) => {
    const r = e.getBoundingClientRect()
    // Fora da conta: o que não está à vista (o momento fechado, medido aberto em `caminho`) e o título só para leitor de tela.
    if (r.width < 2 || getComputedStyle(e).visibility === 'hidden' || e.closest('[inert]')) return
    for (let a = e.parentElement; a && !a.matches('.scw-pg'); a = a.parentElement) {
      const o = getComputedStyle(a).overflowX
      if (/auto|scroll/.test(o)) return
      const q = a.getBoundingClientRect()
      if (o !== 'visible' && (r.right > q.right + 1 || r.bottom > q.bottom + 1 || r.left < q.left - 1)) { fora.push(e.textContent.trim().slice(0, 30)); return }
    }
    if (getComputedStyle(e).display !== 'inline' && e.scrollWidth > e.clientWidth + 2) fora.push(e.textContent.trim().slice(0, 30))
  })
  return { fora, lado: document.documentElement.scrollWidth - innerWidth, h1: document.querySelectorAll('h1').length }
}
async function telas ([w, h, reduz]) {
  await Promise.all(['', '/casas', '/marcas'].map(async (r) => {
    const p = await pagina(w, h, reduz ? 'reduce' : undefined)
    await p.goto(`${BASE}/participar${r}`)
    await p.waitForSelector('.scw-pg h1')
    await p.evaluate(() => document.fonts.ready)
    await p.waitForTimeout(700)
    const m = await p.evaluate(medir)
    const rot = `${w}×${h}${reduz ? ' reduzido' : ''} /participar${r}`
    confere(m.h1 === 1, `${rot}: ${m.h1} h1`)
    confere(m.lado <= 0, `${rot}: rola de lado ${m.lado}px`)
    confere(!m.fora.length, `${rot}: texto cortado: ${m.fora.join(' | ')}`)
    await p.context().close()
  }))
}

async function caminho ([w, h]) {
  const p = await pagina(w, h)
  const rota = () => new URL(p.url()).hash.replace('#', '') || new URL(p.url()).pathname
  const foco = () => p.evaluate(() => [document.activeElement?.tagName, scrollY])
  await p.goto(`${BASE}/participar`)
  await p.click('.qp-lugar--casas .qp-lugar__prato') // o lugar inteiro é o link; sem `force`: espera a cena abrir até ele
  await p.waitForSelector('.qp-casas')
  await p.waitForTimeout(150)
  confere(rota() === '/participar/casas', `${w}: a porta das casas levou a ${rota()}`)
  confere(String(await foco()) === 'H1,0', `${w}: foco/topo ao entrar em casas: ${await foco()}`)
  confere(!(await p.locator('#proposta, .scw-creditos').count()), `${w}: conteúdo de marca na página das casas`)
  confere((await p.getAttribute('#registro .scw-bt', 'href')) === '/quero-participar/#formulario', `${w}: registro sem a barra final ou fora do formulário`)
  await p.goBack()
  await p.waitForSelector('.qp-entrada').catch(() => falhas.push(`${w}: voltar não trouxe a escolha`))
  await p.goForward()
  await p.waitForSelector('.qp-casas')
  // Dois assuntos por tela: lado a lado no computador; no celular, um embaixo do outro, sem aba nem carrossel (24/12).
  const casas = await p.evaluate(() => {
    const vis = (e) => e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden' && getComputedStyle(e).opacity !== '0'
    const topo = (e) => Math.round(e.getBoundingClientRect().top)
    return {
      lados: ['.qp-aparece', '.qp-final'].map((s) => [...document.querySelectorAll(`${s} .scw-dupla__lado`)].filter((x) => x.offsetHeight).map(topo)),
      escondido: document.querySelectorAll('.qp-casas :is(.scw-dupla__abas, .scw-faixa, .scw-faixa-controle)').length,
      momentos: [...document.querySelectorAll('.scw-abertas__lista li > p')].filter(vis).length,
      passos: [...document.querySelectorAll('#passos li p')].filter(vis).length,
      fotosNosDados: document.querySelectorAll('.qp-publico img').length,
      dados: [...document.querySelectorAll('.qp-publico .scw-dado__numero')].map((e) => e.textContent),
    }
  })
  confere(casas.lados.every(([x, y]) => (w > 900 ? x === y : y > x)), `${w}: os dois assuntos fora do lugar: ${JSON.stringify(casas.lados)}`)
  confere(!casas.escondido, `${w}: aba ou carrossel na página das casas`)
  confere(casas.passos === 6 && (w > 900 || casas.momentos === 4), `${w}: texto escondido: ${casas.passos} passos, ${casas.momentos} momentos`)
  confere(!casas.fotosNosDados && casas.dados.length === 4 && casas.dados.every((d) => /\d/.test(d)), `${w}: dados com foto ou sem número: ${casas.dados}`)
  // "Como funciona" para no começo dos passos.
  await p.click('.scw-heroi-forma .scw-bt[href="#passos"]')
  await p.waitForFunction(() => Math.abs(document.getElementById('passos').getBoundingClientRect().top) < 3, null, { timeout: 5000 }).catch(() => falhas.push(`${w}: "Como funciona" não parou nos passos`))
  // Cada momento da campanha, aberto, mostra o texto inteiro.
  if (w > 900) {
    for (let i = 0; i < await p.locator('.scw-abertas__lista li').count(); i++) {
      await p.locator('.scw-abertas__lista button').nth(i).focus()
      await p.waitForTimeout(700)
      const m = await p.evaluate(medir)
      confere(!m.fora.length, `${w}: momento ${i + 1} cortado: ${m.fora.join(' | ')}`)
    }
  }
  // O botão da abertura vai direto ao primeiro campo do pré-cadastro.
  confere(await p.locator('.scw-abre__texto .scw-bt[href="/quero-participar/#formulario"]').count() === 1, `${w}: o botão da abertura não leva ao formulário`)
  await p.click('.qp-troca .scw-bt')
  await p.waitForSelector('.qp-marcas')
  await p.waitForTimeout(150)
  confere(rota() === '/participar/marcas', `${w}: a troca levou a ${rota()}`)
  confere(String(await foco()) === 'H1,0', `${w}: foco/topo ao trocar: ${await foco()}`)
  confere(!(await p.locator('#registro, .scw-passos').count()), `${w}: conteúdo de casa na página das marcas`)
  confere(/Patrocinar ou apoiar/.test(await p.title()), `${w}: título da aba "${await p.title()}"`)

  // Os dados: três números por extenso, sem foto nem card (24/12).
  const alcance = await p.evaluate(() => ({ fotos: document.querySelectorAll('.qp-publico img').length, n: [...document.querySelectorAll('.qp-publico .scw-dado__numero')].map((e) => e.textContent) }))
  confere(!alcance.fotos && alcance.n.length === 3 && alcance.n.every((d) => /\d{3}\.\d{3}/.test(d)), `${w}: dados das marcas: ${JSON.stringify(alcance)}`)

  // Onde a marca aparece: no computador, quatro abas com três exemplos (a seta do teclado
  // troca); no celular, os quatro grupos abertos, sem aba nem carrossel. Toda imagem abre.
  const exemplos = () => p.evaluate(async () => {
    const im = [...document.querySelectorAll('.scw-ex__lista img')]
    await Promise.all(im.map((x) => { x.loading = 'eager'; return x.decode().catch(() => {}) }))
    return { n: [...document.querySelectorAll('.scw-ex__lista li')].filter((x) => x.offsetHeight > 100).length, aba: [...document.querySelectorAll('.scw-ex [role=tab]')].findIndex((t) => t.ariaSelected === 'true'), quebradas: im.filter((x) => !x.naturalWidth).length }
  })
  if (w > 900) {
    for (let i = 0; i < 4; i++) {
      if (i) await p.keyboard.press('ArrowRight')
      else await p.locator('.scw-ex [role=tab]').first().click()
      await p.waitForTimeout(900)
      const e = await exemplos()
      confere(e.n === 3 && e.aba === i && !e.quebradas, `${w}: exemplos da aba ${i}: ${JSON.stringify(e)}`)
    }
  } else {
    const e = await exemplos()
    confere(e.n === 12 && e.aba === -1 && !e.quebradas, `${w}: exemplos no celular: ${JSON.stringify(e)}`)
    confere(!(await p.locator('.qp-marcas :is(.scw-faixa, .scw-faixa-controle, [role=tab])').count()), `${w}: aba ou carrossel na página das marcas`)
    // Uma seção nunca invade a seguinte (os grupos já passaram por cima das ações).
    confere(await p.evaluate(() => { const f = document.querySelector('.qp-feitos').getBoundingClientRect().top; return document.querySelector('.scw-ex').getBoundingClientRect().bottom <= f }), `${w}: os exemplos passam por cima das ações`)
  }
  confere((await p.locator('.qp-feitos__lista li p').count()) === 6, `${w}: faltam ações das marcas`)

  let enviado = null
  await p.route('**/functions/v1/enviar-formulario', (r) => { enviado = r.request().postDataJSON(); return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{"ok":true}' }) })
  // A proposta inteira à vista, sem partes: sete campos e um botão.
  confere((await p.locator('#proposta form :is(input, select, textarea):visible').count()) === 7 && (await p.locator('#proposta form button:visible').count()) === 1, `${w}: campo da proposta escondido`)
  await p.click('#proposta button[type=submit]')
  await p.waitForTimeout(150)
  confere((await p.locator('#proposta [aria-invalid=true]').count()) >= 3 && !enviado, `${w}: proposta vazia não foi barrada`)
  confere((await p.evaluate(() => document.activeElement?.id)) === 'cv-nome', `${w}: o erro não levou o foco ao primeiro campo`)
  await p.fill('#cv-nome', 'Teste'); await p.fill('#cv-empresa', 'Empresa Teste'); await p.fill('#cv-email', 'teste@exemplo.com')
  await p.click('#proposta button[type=submit]')
  await p.waitForSelector('#proposta [role=status]', { timeout: 4000 }).catch(() => falhas.push(`${w}: sem a confirmação do envio`))
  await p.waitForTimeout(400)
  // A confirmação tem de estar à vista: no celular ela já ficou acima da tela (24/12).
  const ok = await p.evaluate(() => { const e = document.querySelector('#proposta [role=status]'); const r = e?.getBoundingClientRect(); return { topo: Math.round(r?.top), fim: Math.round(r?.bottom), tela: innerHeight, foco: document.activeElement === e } })
  confere(ok.topo >= 0 && ok.fim <= ok.tela && ok.foco, `${w}: a confirmação do envio ficou fora da tela: ${JSON.stringify(ok)}`)
  confere(enviado?.formulario === 'apoio', `${w}: a proposta foi para "${enviado?.formulario}"`)
  await p.context().close()
}

try {
  // De três em três: 21 páginas de uma vez estouravam o tempo de carregamento.
  const tamanhos = [[1440, 900], [1280, 720], [1024, 768], [1920, 1080], [768, 1024], [390, 844], [360, 740], [390, 844, true]]
  for (let i = 0; i < tamanhos.length; i += 3) await Promise.all(tamanhos.slice(i, i + 3).map(telas))
  await Promise.all([[1440, 900], [390, 844], [375, 667]].map(caminho))
} catch (e) { falhas.push(e.message) } finally { await navegador.close(); parar() }
console.log(falhas.length ? `\n${falhas.length} falha(s):\n- ${falhas.join('\n- ')}` : '\n✓ Quero participar: três telas em oito tamanhos e os dois caminhos')
process.exit(falhas.length ? 1 : 0)
